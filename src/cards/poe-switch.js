/* Carte « Switch PoE » — custom:appliance-poe-switch-card
 * Switchs PoE gérés dans le cloud (SSCPOE / Steamemo : GPS208, GPS204V, GPS105S…) : face avant dessinée en SVG avec ses ports
 * (LED de liaison verte qui clignote avec le trafic, LED PoE orange qui respire quand le port alimente un appareil).
 * Une seule option `prefix` (ex. gps208xxxx_arubg3l) retrouve toutes les entités : switch.<prefix>_<n>_poe / _extend,
 * sensor.<prefix>_<n>_link / _power / _rx / _tx, ports LAN <prefix>_lan<n>_*, <prefix>_total_power et <prefix>_voltage.
 * UniFi models (usw_…): entities of Home Assistant's UniFi Network integration, by prefix or port by port (`ports`).
 * Un clic sur un port le sélectionne : détail (liaison, PoE, puissance, débits) et boutons PoE / Extend (confirmation avant de couper le PoE).
 */
(() => {
  const TAG = 'appliance-poe-switch-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n poe_switch*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  // modèles : nombre de ports PoE et de ports LAN (liaison montante)
  const MODELS = { gps208: { poe: 8, lan: 2, label: 'GPS208' }, gps204v: { poe: 4, lan: 2, label: 'GPS204V' }, gps105s: { poe: 4, lan: 1, label: 'GPS105S' },
    // UniFi (Ubiquiti): plain port numbers, entities named as by Home Assistant's UniFi Network integration (see _mk)
  };

  const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  /*@part unifi-front*/
  const { pill, mark, poeIn, usb, usbc, jack, key, name, STEEL, GREY, dark } = UFR;
  // Desk switches, straight from the front, in millimetres, after the dimensions and front pictures of store.ui.com, drawn by UFR.front(). size: width, height of the case (without feet);
  // cor: width and height of the rounding above and below; lip: where the front ends and the lower rim begins; face: colour of the front, its two sides; rim: colours of the lower rim;
  // led: state light; fr: metal frames of the sockets [x, y, width, height], met: their colours; ports: [first port, columns, rows, centre of the first socket, its upper edge, pitch, options]:
  // r: rounding of a plain flat case, instead of cor, lip and rim · steel: sheet metal case · dot (port): [x, y], the link light stands apart from its port, l 7: no light at the socket · lcd: small screen [x, y, side], glass: its colour · slots: air slots [x, width] · foot: [x, width] of each · under: arrow below the reset hole
  // webs: the air slots are bridged twice · cage: SFP sockets, their three greys · stack: two rows of SFP sockets, their lights (arrows) in between · pin: colour of long, visible contacts · one: the port has no PoE light of its own, the printed bolt lights up · s size of a socket · l lights at the socket (2: PoE and link, 4: the same, narrower, 5: link, and PoE only while it is on, 1: link, 3: small link light, 0: above the socket) · y2 lower edge of the second row, upside down · ny, ny2 baselines of the numbers · bolt number of plus signs · pair: one line of numbers, 1/2, for both rows · dx: numbers moved sideways · big: larger arrows between the stacked cages, their upper edge · of: what an empty stacked cage shows: cap (grey dust cover), open (dark, seen from the front) or q (the same for QSFP, 18.6 wide, both numbers above) · latch: height of the dark catch of a dust cover · solo: QSFP with one number above and one below, m: distance of the arrows · ay: upper edge of the small arrows · w: width of a single cage seen level · tag: printed before the SFP number, instead of the port number · bl: height of a light bar above the socket, bw its width · flip: arrows of the stacked cages the other way round · ears: slots of a case with rack ears · oled: long small screen · back: the rear, drawn below the front · sn (model): names printed at the SFP ports · at: x of the number of a port on its own · left: the place under the finger reaches this much further to the left, for a number beside the socket · mid: where the two rows part under the finger, instead of half the height
  // names: names on the ports instead of their numbers · tile (port): field of that port on the screen [x, y, width, height], coloured by its speed · far: the SFP socket of a combo port stands elsewhere: its own place under the finger, its light stays dark · fifth argument of key(): extra space before the words
  // tone: night (dark case, pale lettering) or old (US models: dark lettering, port lights dark while off) · grad: shading of a flat case, top to bottom · led ['ring', x, y, side, width, rounding]: square light · fh: height of the feet
  const WHITE = { face: ['#f3f4f5', '#d3d5d6', '#d6d8d8'], rim: ['#bcbebf', '#989a9b'], cor: [13, 6, 16, 6.2] }, G8 = { ...WHITE, size: [212.9, 32.3], lip: 27.9, led: [11.5, 14.6, 1.3], met: ['#b4b8bb', '#a3a7ab'], fr: [[16.8, 7.8, 116.8, 13.6], [138.8, 7.8, 17, 13.8]], reset: [196.3, 15.4], under: 1 };
  const g8 = (l, bolt, extra) => ({ ...G8, ports: [[1, 8, 1, 24.6, 8, 14.47, { s: .96, l, ny: 25.3, bolt, n: 4.2 }], [9, 1, 1, 147.3, 8.1, 38, { s: .98, l: 2, ny: 25.3, combo: [161, 11.6], at: 157.2, n: 4.2 }]], art: `${pill(16.8, 25.9, 116.8, 1.8, '2.5G')}${pill(138.8, 25.9, 37.6, 1.8, '10G COMBO')}${poeIn(138.8, 3.5, 17, 2.1, 147.3)}<path d="M139.2 22.6v.5q0 .8 .8 .8H154M160.4 23.9H175.2q.8 0 .8 -.8v-.5" fill="none" stroke="#a3a8ad" stroke-width=".3"/>${extra}` });
  // rack cases with ears are one plate with four slots cut through it
  const EARS = [5.6, 467.9].flatMap((x) => [2.5, 34.3].map((y) => [x, y]));
  const KP = [['#a9adb0', 'OFF'], ['#ff8a2a', 'ON']], KL = [['#a9adb0', 'DOWN'], ['#ff8a2a', '10/100'], ['#7be56b', '1000']];
  const PRO8 = { size: [248, 43.6], cor: [21, 6.1, 21, 5.7], lip: 43, face: ['#f5f6f7', '#e4e6e7', '#d9dbdb'], rim: ['#d6d8d9', '#b9bcbe'], lcd: [25.5, 10.1, 23.7], foot: [[40.5, 167]], reset: [225.9, 31.1] };
  const pro8 = (b, o) => ({ ...PRO8, fr: [[60.4, 13.9, 117.7, 13.4]], ports: [[1, 6, 1, 68.3, 14.3, 14.55, { s: .98, l: 1, one: 1, ny: 33, bolt: 1, n: 4.6 }], [7, 2, 1, 155.6, 14.3, 14.55, { s: .98, l: 1, one: 1, ny: 33, bolt: b, n: 4.6 }], [9, 2, 1, 197, 17.5, 18, { cage: ['#222528', '#0d0f10', '#43474b'], ny: 33, n: 4.6 }]], ...o });
  const max16 = (bolt) => ({ ...STEEL, size: [325.1, 43.5], slots: [[36.4, 64.7], [104.1, 64.5], [171.7, 64.7], [239.4, 64.7]], fr: [[36.4, 21.2, 115.3, 12.9], [153.9, 21.2, 115.4, 12.9]], reset: [310.2, 37.9],
    ports: [[1, 8, 1, 44.1, 21.7, 14.3, { s: .96, l: 2, ny: 38, bolt, n: 4.4 }], [9, 4, 1, 161.6, 21.7, 14.3, { s: .96, l: 2, ny: 38, bolt, n: 4.4 }], [13, 4, 1, 218.8, 21.7, 14.3, { s: .96, l: 2, ny: 38, bolt: bolt * 2, n: 4.4 }], [17, 2, 1, 280.5, 24.5, 16, { cage: GREY, ny: 39.2, n: 3.6 }]],
    art: `${name(bolt ? 6 : 7.8, 17.4, 38.2, 'USW', 'Pro Max', bolt && 25.6, '#2f3235')}${dark(211.7, 39.4, 57.6, '2.5G')}${dark(273, 39.9, 31.1, '10G')}` });
  // rack cases of the standard and Pro range: blocks of 12 sockets, 87.6 mm apart, and one or two stacks of SFP sockets. bolt: [first port, last port, number of plus signs]
  const slots5 = rep(5, (i) => [+(36.2 + i * 77.6).toFixed(1), 74.8]), stack = (n, c, x, p = 16.05) => [n, c, 2, x, 9.1, p, { stack: 1, y2: 24.7, ny: 7.9, ny2: 37.9, n: 3.5 }], cages = (x, c, p = 16.05) => rep(c, (i) => [+(x - 7.45 + i * p).toFixed(2), 8.8, 14.9, 25.4]);
  const rack = (n, pro, bolts, o = {}) => { const x0 = 299 - (n / 12 - 1) * 87.6, c = n / 24, x = c === 2 ? 397.95 : 413.6, poe = bolts.length, P = { s: .94, l: 4, y2: 33.9, ny: 7.9, ny2: 37.9, n: 3.5, ...(pro && { pin: '#7d6146' }) };
    return { ...STEEL, size: [442.4, 43.4], face: pro ? ['#c2c3c6', '#b5b6b9'] : ['#b5b7b9', '#a7a9ab'], met: pro ? ['#adaeb1', '#9fa0a3'] : ['#acaeb0', '#a0a2a4'], slots: slots5, webs: !pro && c === 1, lcd: [5, 10, 23.1], reset: [427.4, 37.6], fr: [...rep(n / 12, (i) => [+(x0 + i * 87.6).toFixed(1), 8.8, 87.5, 25.4]), ...cages(x, c)],
      ports: [...rep(n / 12, (i) => [1 + i * 12, 6, 2, +(x0 + 8.7 + i * 87.6).toFixed(1), 9.2, 14, { ...P, bolt: bolts }]), stack(n + 1, c, x)],
      art: `${name(pro ? (poe ? 9 : 11.4) : poe ? 11.9 : 13.4, pro ? 10.7 : 6.3, 38.3, 'USW', pro ? 'Pro' : '', poe && (pro ? 21.9 : 20.4), '#2f3235')}${pro ? dark(x - 7.45, 39, c * 16.05 - 1.15, '10G') : ''}`, ...o }; };
  // rack cases of the Pro Max and Enterprise range: three blocks of 8 columns, one row (24) or two (48); mb: plate of the 2.5G ports [x, width]. Pro Max: sockets lit from inside; Enterprise: dark ones, with a link light only
  const wide = (two, ent, bolt, [mx, mw]) => { const poe = !!bolt, l = ent ? 5 : 2, ink = '#2f3235', plate = ent ? '#97999b' : undefined, pin = ent ? '#4c3a30' : '#80614b', P = two ? { s: .94, l, y2: 33.9, ny: 7.9, ny2: 37.6, n: 3.5, bolt, pin } : { s: .95, l, ny: 37.6, bolt, n: 4.2, pin };
    return { ...STEEL, size: [442.4, 43.4], face: ent ? ['#bcbdbf', '#b5b6b8'] : ['#afb0b2', '#a8a9ab'], met: ent ? (two ? ['#bfc0c2', '#b4b6b7'] : ['#b2b3b5', '#9b9c9d']) : two ? ['#b3b4b6', '#a7a8aa'] : ['#a4a5a7', '#8e8f91'], glass: ent ? '#10111f' : '#35363c', slots: slots5, lcd: [4.9, 9.9, 23.1], reset: [427.3, two ? 38 : 37.5],
      fr: two ? [...[36.5, 152.1, 267.7].map((x) => [x, 8.6, 115.5, 25.3]), ...cages(397.3, 2, 16.2)] : [36.5, 153.9, 271.2].map((x) => [x, 20.9, 115.3, 12.9]),
      ports: [...(two ? [45.3, 160.9, 276.7] : [44.4, 161.7, 278.9]).map((x, i) => [1 + i * (two ? 16 : 8), 8, two ? 2 : 1, x, two ? 9.2 : 21.3, two ? 13.98 : 14.28, P]), two ? stack(49, 2, 397.3, 16.2) : [25, 2, 1, 397.6, 24, 16.2, { cage: ['#33363a', '#08090a', '#5d6165'], ny: 38.3, n: 3 }]],
      art: `${ent ? name(8.5, 12.9, 38, 'Enterprise', '', 23.7, ink) : name(poe ? 6.7 : 8.5, 16.4, 38, 'USW', 'Pro Max', poe && 25.4, ink)}${dark(mx, 38.9, mw, '2.5G', plate)}${dark(two ? 389.8 : 390, 38.9, 31.2, '10G', plate)}` }; };
  // Pro HD, Pro XG and Enterprise Campus: the same cases. hd: four stacked SFP+ sockets beside one row; two: two rows further apart, one line of numbers for both (pair); pale: lighter metal; label: name(…) under the screen; plates: [x, width, speed]
  const fast = (two, hd, pale, bolt, label, plates) => { const B = wide(two, 0, bolt, [0, 0]), y = two ? 39.8 : hd ? 38.3 : 38.5, st = (o) => [two ? 49 : 25, 2, 2, 397.2, two ? 9.9 : 8.9, 16.3, { ...stack(1, 1, 1)[6], n: 3, ...o }];
    return { ...B, face: ['#afb0b2', '#a7a8aa'], met: pale ? ['#b3b4b6', '#a7a8aa'] : ['#a4a5a7', '#8e8f91'], glass: undefined, reset: [427.2, two ? 39.1 : hd ? 37.3 : pale ? 38.2 : 37.3],
      fr: two ? [...[36.5, 152.1, 267.7].map((x) => [x, 6.4, 115.5, 28.3]), ...cages(397.2, 2, 16.3).map(([x, , w]) => [x, 9.5, w, 25.1])] : [...B.fr, ...(hd ? cages(397.2, 2, 16.3).map(([x, , w]) => [x, 8.4, w, 25.3]) : [])],
      ports: [...B.ports.slice(0, 3).map(([n, c, r, x, , p, g]) => [n, c, r, x, two ? 6.6 : 21.3, p, two ? { ...g, y2: 34.4, ny2: 38.1, n: 2.7, pair: 1 } : bolt > 2 ? { ...g, n: 3.7, dx: -1 } : g]), two ? st({ y2: 25.4, ny: 7.6, ny2: 38.1, big: 20.8 }) : hd ? st({ y2: 24.2, ny: 7.1, ny2: 37.3, n: 2.8 }) : B.ports[3]],
      art: name(...label, '#2a2c2f') + plates.map(([x, w, t]) => dark(x, y, w, t, '#8f9193')).join('') }; };
  const XG = [[36.6, 115.1, '2.5G'], [154, 232.6, '10G'], [390.1, 31, '25G']], XG2 = [[36.6, 115.4, '2.5G'], [152.5, 230.8, '10G'], [389.6, 31, '25G']], HD = [[36.6, 320.2, '2.5G'], [358.4, 28.2, '10G'], [389.7, 31.2, '10G']];
  // Enterprise Campus S: the same cases with stacked SFP28 sockets on every model, and 32 ports of 2.5G on the 48
  const campS = (two, bolt) => { const B = fast(two, 1, 0, bolt, [bolt ? 7.4 : 8.8, 15.8, 38.2, 'Enterprise', 'S', bolt && 25.4], two ? [[36.6, 230.8, '2.5G'], [267.9, 115.4, '10G'], [389.6, 31, '25G']] : XG), last = B.ports[3];
    return { ...B, face: ['#bdbfc1', '#b4b5b7'], ...(two && { met: ['#909193', '#898b8c'] }), lcd: [5.1, 10, 23.1], reset: [427.7, two ? 39.6 : 38.6], ports: [...B.ports.slice(0, 3), two ? last : [...last.slice(0, 6), { ...last[6], big: 19.9 }]] }; };
  // aggregation: rack cases with stacked SFP sockets only
  const aggr = (o) => ({ ...STEEL, size: [442.4, 43.4], face: ['#bcbec0', '#b3b5b7'], slots: slots5, lcd: [5, 10, 23.1], reset: [427.4, 38.2], ...o }), sfs = (n, c, x, p, o) => [n, c, 2, x, 8.9, p, { stack: 1, y2: 24.3, ny: 7.4, ny2: 37.1, n: 3.2, ...o }];
  const screws = (x0, p) => rep(6, (i) => { const x = +(x0 + (i >> 1) * p + i % 2 * 4).toFixed(1); return `<circle cx="${x}" cy="21.4" r=".95" fill="#77797b" stroke="#55585a" stroke-width=".2"/><path d="M${x} 20.6v1.6" stroke="#3c3e40" stroke-width=".35"/>`; }).join('');
  // ECS Core and EAV XG 24: blocks of 2 x 2 QSFP28 sockets with air holes between the arrows, numbers above and below
  const quad = (n, x) => [n, 2, 2, x, 9.1, 19, { stack: 1, of: 'q', solo: 1, m: 6.8, big: 20.1, y2: 24.8, ny: 7.4, ny2: 36.9, n: 2.8 }], holes = (l) => `<path d="${l.map((x) => rep(8, (i) => `M${(x - 4.75 + (i >> 1) * 2.55).toFixed(2)} ${i % 2 ? 22 : 20.35}h1.9v1.1h-1.9z`).join('')).join('')}" fill="#0c0d0e"/>`;
  // Enterprise AV: the same case in dark grey, pale lettering
  const NIGHT = { ...STEEL, tone: 'night', size: [442.4, 43.4], face: ['#4a4b4c', '#424344'], lcd: [5.1, 10.1, 23.1], reset: [427.6, 38.6] }, PALE = '#a9acb6', bar = (x, y, w, t) => pill(x, y, w, 1.7, t, undefined, '#9598a1');
  // US models: light sheet metal, dark lettering; the key of the port lights stands in lines: x, y, side of the light, name, [distance, colour, meaning]
  const INK = '#3b3c3e', says = (x, y, t, s = 1.6) => mark(x, y, s, t, INK, 'start'), lamps = (x, y, side, t, l) => `${side < 0 ? '' : `<path d="M${x} ${y + .9}h1.1v-.6h1.9v.6h1.1v2.2h-4.1z" fill="none" stroke="${INK}" stroke-width=".18"/><rect x="${x + (side ? 2.5 : .15)}" y="${y + .95}" width="1.45" height=".75" fill="${INK}"/>${says(x + 4.7, y + 2.1, t)}`}${l.map(([d, c, n]) => `<rect x="${x + d}" y="${y + 1}" width="1.7" height="1.1" rx=".25" fill="${c}"/>${says(x + d + 2.3, y + 2.1, n)}`).join('')}`;
  const ways = (x, y, d = 0, s, ten, flip) => [INK, '#7bd95f', ...(ten ? ['#fff'] : [])].map((c, i) => `<path d="${flip ? `M${x} ${y + i * 2.2}h1.7l-.85 1.3zM${x + 1.9 + d} ${y + 1.3 + i * 2.2}h1.7l-.85 -1.3z` : `M${x} ${y + 1.3 + i * 2.2}h1.7l-.85 -1.3zM${x + 1.9 + d} ${y + i * 2.2}h1.7l-.85 1.3z`}" fill="${c}"${i > 1 ? ` stroke="${INK}" stroke-width=".12"` : ''}/>${says(x + 4.1 + d * 2, y + 1.2 + i * 2.2, ['DOWN', '1G', '10G'][i], s)}`).join('');
  const US = { steel: true, tone: 'old', r: .9, met: ['#c3c4c4', '#adaeae'] };
  // US-8 and US-8-60W: the same case; x and y of the sockets differ by half a millimetre
  const us8 = (x, y, p, c, foot, art) => ({ ...US, size: [148, 29], face: [c[1], c[2]], grad: [[0, c[0]], [.05, c[1]], [.93, c[2]], [1, c[3]]], fh: 1.7, foot, led: [1.85, 9, 1.65, 14.1], fr: [[12.5, y - 1, 64.2, 13.7], [76.9, y - 1, 63.8, 13.7]], ports: [0, 1].map((i) => [1 + i * 4, 4, 1, x[i], y, p[i], { s: .98, l: 2, ny: 26.5, n: 2.7 }]), art });
  // US-24-500W, US-48-500W and US-48-750W: one plate, 485 mm wide with its ears. us48: x of the first socket, distance of the blocks and their middle bar, baselines of the numbers
  const EAR = { ...US, size: [485, 43.7], r: 2.4, ears: EARS }, plate = (x, w, y) => `<path fill-rule="evenodd" d="M${x} 2.9h${w}v36.6h-${w}zM${x + .5} ${y}v26.2h15v-26.2z" fill="#fdfdfd"/>`, SN = ['SFP+ 1', 'SFP+ 2', 'SFP 1', 'SFP 2'];
  const us48 = (x, st, y, y2, ny, ny2, [a, b, sy, sy2, ay], g, o) => ({ fr: [...rep(4, (i) => [+(x - 8.8 + i * st).toFixed(1), y - 1, +(st - .1).toFixed(1), +(y2 - y + 1.6).toFixed(1)]), ...[a, b].map((c) => [+(c - 7.5).toFixed(1), sy - .4, 15, +(sy2 - sy + 10.1).toFixed(1)])],
    ports: [...rep(4, (i) => [1 + i * 12, 6, 2, +(x + i * st).toFixed(1), y, 14.03, { s: .95, l: 4, y2, ny, ny2, n: 2.2 }]), [49, 2, 2, a, sy, +(b - a).toFixed(1), { stack: 1, y2: sy2, ay, ny, ny2, n: 2.2, ...g }]], ...o });
  const panel = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".7" fill="#fff" opacity=".22"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".7" fill="none" stroke="#9a9b9d" stroke-width=".2"/>`;
  const cap = (x, y, w, t, at, solid) => `<rect x="${x}" y="${y}" width="${w}" height="3.1" rx="1.55" fill="${solid ? '#1f1f21' : 'none'}" stroke="#1f1f21" stroke-width=".25"/><text x="${at}" y="${y + 2.4}" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="2.3" font-weight="600" textLength="${t.length * .95}" lengthAdjust="spacingAndGlyphs" fill="${solid ? '#f1f2f3' : '#1f1f21'}">${t}</text>`;
  // WAN: lettering, globes beside the two internet ports, "ISP" beside the third
  const fix = (w, text) => text.replace('<text', `<text textLength="${w}" lengthAdjust="spacingAndGlyphs"`); // same width in every font
  const ha = (a, b, y, c, ny) => `<text x="25" y="23" font-family="system-ui,-apple-system,sans-serif" font-size="3.1" font-weight="700" textLength="21.4" lengthAdjust="spacingAndGlyphs" fill="#1f2123">High Availability</text>${[a, b].map((x) => `<circle cx="${x}" cy="${y}" r="1.35" fill="#c4cbe0" stroke="#3a5bb8" stroke-width=".28"/><path d="M${x - 1.3} ${y}h2.6M${x} ${y - 1.3}v2.6M${x - 1.05} ${y - .75}h2.1M${x - 1.05} ${y + .75}h2.1" stroke="#3a5bb8" stroke-width=".18"/><ellipse cx="${x}" cy="${y}" rx=".62" ry="1.35" fill="none" stroke="#3a5bb8" stroke-width=".18"/>`).join('')}${fix(4.3, mark(c + .5, ny, ny > 38 ? 2.6 : 2.9, 'ISP', '#33373a', 'start'))}`;
  // back of the Mission Critical: two outlets, battery input, mains input, and in between the charge of the battery
  const ups = () => `${[[17.6, 1], [69.3, 2]].map(([x, n]) => `<g class="outl" data-i="${n - 1}"><title></title>${mark(x + 12.2, 10.9, 2.05, 'Output: 110V~0.72A, 60Hz', '#4b4f52')}<rect x="${x}" y="12.5" width="24.4" height="24.5" rx="1.1" fill="#5a5b5b" stroke="#232425" stroke-width=".35"/><path d="M${x + 3.8} 14.4h4.2v10.5h-4.2zM${x + 16.6} 15.2h4.2v9.4h-4.2z" fill="#6a6b6b"/><path d="M${x + 5.2} 15.4h2.1v8.8h-2.1zM${x + 18} 16.2h2.1v7.1h-2.1z" fill="#0b0b0c"/><path d="M${x + 8.6} 35.3V31.4a3.6 3.6 0 0 1 7.2 0V35.3Z" fill="#6a6b6b"/><path d="M${x + 9.7} 34.2V31.6a2.55 2.55 0 0 1 5.1 0V34.2Z" fill="#0b0b0c"/>
    <g class="use"><rect x="${x + 2.6}" y="13.6" width="19.4" height="22" rx="4.5" fill="#24272a" stroke="#4c5257" stroke-width=".4"/><rect x="${x + 6.6}" y="17.4" width="11.4" height="14.4" rx="3" fill="#33383c"/><path d="M${x + 13.4} 19.2l-4.2 5.9h2.9l-1 4.7 4.5 -6.2h-3z" fill="#ffc02e"/></g>
    <g class="no"><circle cx="${x + 12.2}" cy="24.7" r="8.6" fill="#3b4046" stroke="#fff" stroke-width="1.5"/><path d="M${x + 7} 29.9L${x + 17.4} 19.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>
    ${mark(x + 9.5, 40.9, 2.5, n, '#3b3e40')}<rect class="ol" x="${x + 11.1}" y="38.6" width="2.5" height="2.5" rx=".5"/><rect x="${x - 2}" y="8" width="28.4" height="35" fill="transparent"/></g>`).join('')}
    <rect class="inb" x="315" y="11.6" width="34" height="26.3" rx="1.2" fill="#565858" stroke="#232425" stroke-width=".35"/><rect x="317" y="13.5" width="30" height="22.4" rx="2" fill="#1c1d1e"/><rect x="319" y="18" width="20.6" height="13" rx="1.6" fill="#101112"/><path d="M321.2 20.8h7.8v7.6h-7.8z" fill="#8e2f31"/><path d="M329.3 20.8h7.2v7.6h-7.2z" fill="#2a2b2c"/><path d="M322.6 21.7h5.2v2.4h-5.2zM322.2 25.4h6v2.2h-6z" fill="#b04345"/><path d="M330.6 21.7h5v2.4h-5zM330.2 25.4h5.6v2.2h-5.6z" fill="#3a3b3c"/>${mark(332, 41.2, 2.3, '48VDC Battery', '#4b4f52')}
    <rect class="ina" x="375.2" y="11.6" width="34.2" height="26.3" rx="1.2" fill="#565858" stroke="#232425" stroke-width=".35"/><rect x="377" y="13.5" width="30.4" height="22.4" rx="2.4" fill="#363839"/><path d="M379 20.4L383.6 16.4H399.4L403.6 20.4V31Q403.6 33 401.6 33H381Q379 33 379 31Z" fill="#17181a"/><path d="M388.2 20.4h2.1v7h-2.1zM381.3 24.2h2.1v6.9h-2.1zM395.1 24.2h2.1v6.9h-2.1z" fill="#8d9092"/><path d="M388.2 20.4h2.1v4.4h-2.1zM381.3 24.2h2.1v4.4h-2.1zM395.1 24.2h2.1v4.4h-2.1z" fill="#45484a"/>${mark(392.3, 41.2, 2.2, 'Input: 100-240V~4.4A Max, 50/60Hz', '#4b4f52')}
    ${[351, 411.2].map((x) => `<rect x="${x}" y="20.6" width="5.5" height="8.2" rx=".5" fill="#aeb0b2" stroke="#5f6264" stroke-width=".25"/><path d="M${x + 3} 20.8h2.3v7.8h-2.3z" fill="#c6c8ca"/>`).join('')}
    <g class="noac"><circle cx="392.3" cy="24.7" r="8.6" fill="#3b4046" stroke="#fff" stroke-width="1.5"/><path d="M387.1 29.9L397.5 19.5" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></g>
    <g class="batt"><rect x="186" y="12.4" width="58" height="23.6" rx="4" fill="#26292c"/><rect x="245" y="19.4" width="3.6" height="9.6" rx="1.4" fill="#26292c"/><rect x="188.2" y="14.6" width="53.6" height="19.2" rx="2.4" fill="#e9ebec"/><rect class="lvl" x="188.2" y="14.6" width="53.6" height="19.2" rx="2.4"/><text id="psbat" x="215" y="29.3" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="14" font-weight="700" fill="#17191b"></text></g>`;
  const R16 = { s: .94, l: 2, y2: 33.9, ny: 7.9, ny2: 37.9, n: 3.5, bolt: [[1, 8, 1]] };
  // Industrial range, dark cases with a drawing of their own. shape: outline, body: what is drawn inside it, up: height above the case, kind: extra class of the drawing, with its own largest width, chip: place of the state icon; ports with lie: sockets on their side, x2: second column, nx: numbers, lamp: light of an SFP port
  const SANS = 'font-family="system-ui,-apple-system,sans-serif"', INK9 = '#8f9296', bolt9 = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK9}"/><path d="M${x + .3} ${y - 1.1}l-1.15 1.3h.8l-.3 1 1.2 -1.35h-.8z" fill="#2c2d2e"/>`;
  const turn9 = (x, y) => `<circle cx="${x}" cy="${y - 3.35}" r=".8" fill="#050606"/><path d="M${x + .95} ${y + .55}a1.1 1.1 0 1 1 .1 -.8M${x + 1.6} ${y - .7}l-.5 .95 -.9 -.4" fill="none" stroke="${INK9}" stroke-width=".3"/>`;
  const IND = { size: [235, 59.6], r: .5, tone: 'night', kind: 'ind', face: ['#2c2e30', '#232527'], grad: [[0, '#4b5054'], [.12, '#3c4043'], [.8, '#33373a'], [1, '#26292b']], met: ['#c3c9ce', '#a7aeb4'], led: ['ring', 20.2, 22.3, 23.3, 1.7, 2],
    shape: 'M11 0H224Q232.6 0 233.3 8.6L235 58.8Q235 59.6 234.2 59.6H.8Q0 59.6 0 58.8L1.7 8.6Q2.4 0 11 0Z',
    body: `<path d="M11 0H224Q232.6 0 233.3 8.6L235 58.8Q235 59.6 234.2 59.6H.8Q0 59.6 0 58.8L1.7 8.6Q2.4 0 11 0Z" fill="url(#ps-uface)"/><path d="M10 .5H225" stroke="#8b9297" stroke-width=".45" opacity=".6"/><path d="M6 59.5L7.4 10.2Q7.7 6.4 11.4 6.4H223.6Q227.3 6.4 227.6 10.2L229 59.5Z" fill="#111314"/><path d="M8.2 9.6Q8.4 7.2 10.8 7.2H224.2Q226.6 7.2 226.8 9.6L227.9 55.6Q227.9 57.2 226.3 57.2H8.7Q7.1 57.2 7.1 55.6Z" fill="#2b2d2f"/><path d="M10.8 7.4H224.2" stroke="#5a5f63" stroke-width=".3"/><rect x="13.4" y="15.7" width="208.4" height="37.2" rx="4.8" fill="#242628" stroke="#0e1011" stroke-width=".6"/><path d="M17 52.9H218" stroke="#4c5155" stroke-width=".35"/><path d="M17 16.2H218" stroke="#0a0b0c" stroke-width=".7" opacity=".7"/>`,
    fr: [[54.1, 36.6, 63.4, 13.7], [117.6, 36.6, 63.3, 13.7], [189.1, 24.8, 16.5, 25.5]],
    ports: [...[62.1, 125.9].map((x, i) => [1 + i * 4, 4, 1, x, 38, 15.63, { l: 4, ny: 34.6, bolt: 2, n: 3.6 }]), [9, 1, 2, 197.4, 26, 22, { s: .98, l: 1, y2: 49.2, ny: 32.4, ny2: 45.4, at: 184.2, left: 5.7, mid: 37.6, n: 3.6 }]],
    art: `<text x="24" y="49.9" ${SANS} font-size="2.7" textLength="11.4" lengthAdjust="spacingAndGlyphs" fill="${INK9}"><tspan font-weight="700">USW</tspan> Ind</text>${bolt9(37.8, 49, 1.55)}${[[97.6, 'PoE'], [117.3, 'LINK']].map(([x, t]) => `${mark(x, 26.5, 1.55, t, INK9, 'start')}${(t === 'PoE' ? [['#5b5f62', 'OFF', 3.4], ['#ff8a2a', 'ON', 9.2]] : [['#5b5f62', 'DOWN', 4.2], ['#ff8a2a', '10/100', 11.9], ['#7be56b', '1G', 19.6]]).map(([c, n, dx]) => `<rect x="${x + dx}" y="25.2" width="1.5" height="1.3" rx=".25" fill="${c}"/>${mark(x + dx + 2, 26.5, 1.55, n, INK9, 'start')}`).join('')}<path d="M${x - 5.2} 25h1.1v-.5h1.7v.5h1.1v2h-3.9z" fill="none" stroke="${INK9}" stroke-width=".25"/><path d="M${t === 'PoE' ? x - 5 : x - 2.9} 25h1.4v.8h-1.4z" fill="${INK9}"/>`).join('')}${key(207.8, 23.4, .9, [[0, 1, 'LINK', [['#5b5f62', 'DOWN'], ['#ff8a2a', '10/100'], ['#7be56b', '1G']]]], INK9)}${turn9(211.3, 49.6)}` };
  // DIN rail switches, 52 or 60 mm wide, with the clip for the rail that shows above the case; m: distance of the sockets from the edge
  const dinr = (w, h, m, o) => { const shape = `M.4 0H${m + 11.6}V-7.3q0 -.4 .4 -.4h13.9q.4 0 .4 .4V0H${w - .4}q.4 0 .4 .4V${h - .5}L${w - 3} ${h}H3L0 ${h - .5}V.4q0 -.4 .4 -.4Z`, c = w / 2, u = o.u;
    return { size: [w, h], r: .4, up: 7.7, tone: 'night', kind: 'din', shape, chip: [c + 10, o.cy, c + 10, o.cy + 15, .62], face: ['#343434', '#2d2d2d'], grad: [[0, '#383838'], [.5, '#323232'], [.9, '#2f2f2f'], [1, '#3a3a3a']], met: ['#e0e1e3', '#c9cbcd'], led: [c - 13.3, 10.1, 26.6, .9],
      body: `<path d="${shape}" fill="url(#ps-uface)"/><rect x="${m + 11.6}" y="-7.7" width="14.7" height="7.7" rx=".4" fill="#29292a"/><path d="M${m + 12} -7.4h13.9" stroke="#66696a" stroke-width=".4"/><path d="M${m + 15.5} 0q0 -2.4 2.4 -2.4h2q2.4 0 2.4 2.4z" fill="#c3c5c6"/><path d="M${m + 17} -.5q.4 -1.2 1.8 -1.3" fill="none" stroke="#fff" stroke-width=".45" stroke-linecap="round"/><path d="M0 .3H${w}" stroke="#6d7072" stroke-width=".45"/><path d="M.3 .6V${h - .6}M${w - .3} .6V${h - .6}" stroke="#535657" stroke-width=".35"/><path d="M0 ${h - 1.9}H${w}V${h - .5}L${w - 3} ${h}H3L0 ${h - .5}Z" fill="#1c1d1e" opacity=".55"/>`,
      fr: [[m, 15.8, 25.2, 59.4], ...(o.fr || [])], ports: [[1, 2, 4, m + .5, 18.2, 14.09, { lie: 1, s: .935, l: o.poe ? 4 : 5, x2: m + 24.7, nx: o.nx, ny: 5.6, n: 3, bolt: 2 }], o.sfp],
      art: `<text x="${o.poe ? c - 13.9 : c - 11.8}" y="7.1" ${SANS} font-size="2.8" textLength="23.6" lengthAdjust="spacingAndGlyphs" fill="${INK9}"><tspan font-weight="700">USW</tspan> Industrial DIN</text>${o.poe ? bolt9(c + 12.25, 6.1, 1.55) : ''}${o.art || ''}${usb(m + .2, u)}${mark(m + 4.7, u + 6.3, 1.8, 'CONSOLE', INK9)}${turn9(m + 3.6, u + 13.1)}` }; };
  const din8 = (poe) => dinr(52, 139.2, 13.5, { poe, u: 120.8, cy: 107, nx: 8.7, sfp: [9, 1, 2, 13.2, 80.4, 20.2, { lie: 1, nx: 8.7, ny: 8.7, n: 3, cage: poe ? ['#9c9d9e', '#77797b', '#3b3d3e'] : ['#111213', '#060707', '#26282a'], lamp: (i, y) => `M26.4 ${+(y + 6.4).toFixed(2)}h1.5q.4 0 .4 .4v1.8q0 .4 -.4 .4h-1.5q-.4 0 -.4 -.4v-1.8q0 -.4 .4 -.4z` }] });
  const plate9 = (x, y, h, t, a) => `<rect x="${x}" y="${y}" width="2.1" height="${h}" rx=".4" fill="#80818a"/><text transform="translate(${x + 1.05} ${y + h / 2}) rotate(${a})" y=".65" text-anchor="middle" ${SANS} font-size="1.9" font-weight="700" fill="#fff">${t}</text>`;
  const DESK = {
    ind: IND, din8: din8(0), din8p: din8(1),
    din25: dinr(60, 150.1, 17.4, { poe: 1, u: 131.9, cy: 112, nx: 13, fr: [[17.4, 84.3, 25.4, 14.8]], art: [7, 50.9].map((x, i) => plate9(x, 46, 27.2, '2.5G', i ? -90 : 90) + plate9(x, 84.2, 15.1, '10G', i ? -90 : 90)).join(''),
      sfp: [9, 2, 1, 17.4, 84.1, 19, { lie: 1, x2: 42.8, nx: 13, ny: 8.6, n: 3, cage: ['#101112', '#2f3133', '#08090a'], lamp: (i, y) => (i ? `M28.6 ${+(y + 2.4).toFixed(2)}v3l2.9 -1.5z` : `M31.5 ${+(y + 9.9).toFixed(2)}v3l-2.9 -1.5z`) }] }),
    r16p: rack(24, 0, [[1, 8, 1]], { met: ['#cbccce', '#bfc0c3'], fr: [[258.4, 8.8, 63.8, 25.4], [322.4, 8.8, 64, 25.4], ...cages(413.6, 1)], ports: [[1, 4, 2, 266.7, 9.2, 15.75, R16], [9, 4, 2, 330.8, 9.2, 15.75, R16], stack(17, 1, 413.6)] }),
    r24: rack(24, 0, []), r24p: rack(24, 0, [[1, 16, 1]]), r48: rack(48, 0, []), r48p: rack(48, 0, [[1, 32, 1]]),
    p24: rack(24, 1, []), p24p: rack(24, 1, [[1, 16, 1], [17, 24, 2]]), p48: rack(48, 1, []), p48p: rack(48, 1, [[1, 40, 1], [41, 48, 2]]),
    m24: wide(0, 0, 0, [271.3, 115.1]), m24p: wide(0, 0, [[1, 8, 1], [9, 24, 2]], [271.3, 115.1]), m48: wide(1, 0, 0, [267.7, 115.4]), m48p: wide(1, 0, [[1, 24, 1], [25, 32, 2], [33, 40, 1], [41, 48, 2]], [267.7, 115.4]), e24p: wide(0, 1, 1, [212.4, 174]), e48p: wide(1, 1, 1, [36.6, 346.6]),
    hd24: fast(0, 1, 0, 0, [8.9, 15.9, 37.7, 'USW', 'Pro HD', 0], HD), hd24p: fast(0, 1, 0, 2, [7, 16, 37.7, 'USW', 'Pro HD', 25.3], HD),
    xg24: fast(0, 0, 1, 0, [9.1, 15.9, 37.9, 'USW', 'Pro XG', 0], XG), xg24p: fast(0, 0, 1, 3, [7, 16, 38, 'USW', 'Pro XG', 25.4], XG), xg48: fast(1, 0, 1, 0, [10, 15.8, 38.1, 'USW', 'Pro XG', 0], XG2), xg48p: fast(1, 0, 1, 3, [7.9, 16, 38.1, 'USW', 'Pro XG', 26.2], XG2),
    ecs24p: fast(0, 0, 0, 3, [8.1, 13.5, 37.9, 'Enterprise', '', 24.1], XG), ecs48p: fast(1, 0, 0, 3, [8.9, 13.5, 38.1, 'Enterprise', '', 24.9], XG2),
    ecs24s: campS(0, 0), ecs24sp: campS(0, 3), ecs48s: campS(1, 0), ecs48sp: campS(1, 3),
    agg: aggr({ webs: true, met: ['#c6c8ca', '#bec0c2'], fr: rep(4, (i) => [+(347.4 + i * 19.57).toFixed(1), 8.5, 15.1, 25.5]), ports: [sfs(1, 4, 354.95, 19.57, { of: 'cap', latch: .4 })], art: name(13.7, 6.2, 38, 'USW', '', 0, '#2a2c2f') + dark(347, 38.5, 74, '10G', '#96999b') }),
    proagg: aggr({ met: ['#cccdcf', '#c4c6c8'], fr: [[173.9, 8.5, 212.8, 25.5], [390, 8.5, 15.1, 25.5], [406.1, 8.5, 15.1, 25.5]], ports: [sfs(1, 14, 181.4, 15.22, { of: 'cap', latch: 1.1 }), sfs(29, 2, 397.55, 16.15, { of: 'cap', latch: 1.1, big: 19.9 })],
      art: `${name(11.4, 10.8, 38, 'USW', 'Pro', 0, '#2a2c2f')}${dark(174, 38.5, 212.5, '10G', '#a4a6a8')}${dark(390, 38.5, 31, '25G', '#a4a6a8')}${rep(13, (i) => `<path d="M${(188.66 + i * 15.22).toFixed(2)} 8.8h.7v24.9h-.7z" fill="#131415"/>`).join('')}` }),
    xgagg: aggr({ face: ['#b4b5b6', '#abacad'], met: ['#babbbb', '#b4b5b5'], fr: [[190.9, 8.5, 114.7, 25.3], [306.4, 8.5, 114.7, 25.3]], ports: [198.4, 313.8].map((x, i) => sfs(1 + i * 16, 8, x, 14.26, { of: 'open', big: 19.9 })), art: `${name(9, 15.8, 38, 'USW', 'Pro XG', 0, '#2a2c2f')}${dark(190.9, 38.6, 230.3, '25G', '#909293')}<path d="M305.6 8.7h.8v24.9h-.8z" fill="#0d0e0f"/>` }),
    ecsagg: aggr({ face: ['#abacae', '#a5a6a8'], met: ['#98999a', '#959697'], slots: rep(5, (i) => [+(31.8 + i * 81.5).toFixed(1), 78.4]), reset: [422.4, 38.2], fr: [...[32.1, 147.4, 262.7].map((x) => [x, 8.5, 115.2, 25.4]), [378, 8.5, 57.9, 25.4]],
      ports: [...[39.7, 155, 270.3].map((x, i) => sfs(1 + i * 16, 8, x, 14.27, { of: 'open', big: 19.9 })), sfs(49, 3, 388, 19, { of: 'q', big: 19.9, ny2: 7, ny: 7, n: 3 })],
      art: `${name(6.4, 13.3, 37.9, 'Enterprise', '', 0, '#2a2c2f')}<rect x="20.7" y="35.3" width="6.5" height="3.3" rx="1.65" fill="#2a2c2f"/>${mark(23.95, 37.75, 2.1, '100G', '#c9cbcd')}${dark(32.2, 40, 345.3, '25G', '#8e9092')}${dark(378, 40, 57.7, '100G', '#8e9092')}${screws(386, 19)}` }),
    // USW-Leaf: grey and blue bars below the ports (25G, 100G) instead of plates
    leaf: aggr({ face: ['#c0c1c3', '#b7b8ba'], met: ['#b9babb', '#aeafb0'], slots: [29.4, 111.7, 194.3, 276.8, 359.4].map((x) => [x, 79.2]), lcd: [5.1, 10.3, 24.7], reset: undefined, fr: [...[32.4, 147.5, 262.6].map((x) => [x, 8.6, 115, 25.4]), [379.1, 8.6, 57.6, 25.4]],
      ports: [...[39.6, 154.7, 269.8].map((x, i) => sfs(1 + i * 16, 8, x, 14.39, { of: 'open', big: 19.9 })), sfs(49, 3, 388.7, 19.2, { of: 'q', big: 19.9, ny2: 7, ny: 7, n: 3 })],
      art: `${name(10.7, 12.6, 38.6, 'USW', 'Leaf', 0, '#2a2c2f')}<rect x="24.5" y="36.3" width="2.5" height="2.5" rx=".5" fill="#2a2c2f"/><rect x="32.4" y="41.7" width="344.6" height=".8" fill="#8f9294"/><rect x="379.1" y="41.5" width="57.4" height="1" fill="#1aa3cf"/>${mark(422.4, 37.7, 1.5, 'RESET', '#33373a')}<circle cx="422.4" cy="39.5" r=".85" fill="#17191a"/>${mark(431.9, 37.7, 1.5, 'CONSOLE', '#33373a')}<g transform="translate(427.4 38.1) scale(1 .85)">${usb(0, 0)}</g>${screws(386.7, 19.2)}` }),
    core: aggr({ face: ['#bbbcbd', '#b4b5b6'], met: ['#7b7d7f', '#6b6c6e'], slots: rep(5, (i) => [+(32 + i * 81.4).toFixed(1), 78.3]), lcd: [5.2, 10.1, 23.1], reset: [427.9, 38.7], fr: rep(8, (i) => [+(32.2 + i * 52.1).toFixed(1), 8.7, 38.8, 25.5]), ports: rep(8, (i) => quad(1 + i * 4, +(42.1 + i * 52.1).toFixed(1))),
      art: `${name(6.8, 19.8, 38.3, 'Enterprise', 'Core', 0, '#2a2c2f')}${dark(32, 40.5, 404, '100G', '#7f8082')}${holes(rep(16, (i) => 42.1 + (i >> 1) * 52.1 + i % 2 * 19))}` }),
    av24: { ...NIGHT, met: ['#c9cbcd', '#b3b5b7'], slots: rep(5, (i) => [+(36.6 + i * 80.4).toFixed(1), 77.3]), fr: [[36.6, 21, 115.2, 12.9], [153.9, 21, 115.2, 12.9], [271.3, 21, 115.2, 12.9], [397.3, 8.7, 38.6, 25.3]],
      ports: [...[44.2, 161.6, 278.9].map((x, i) => [1 + i * 8, 8, 1, x, 21.5, 14.29, { s: .95, l: 2, ny: 38.1, bolt: 3, n: 3.2, dx: -1, pin: '#c98a4e' }]), quad(25, 407)],
      art: `${name(3.6, 22.6, 38.3, 'Enterprise AV', 'XG', 28.7, PALE, '#3c3d3e')}${bar(36.6, 40.2, 350, '10G')}${bar(397, 40.2, 39, '100G')}${holes([407, 426])}` },
    avf: { ...NIGHT, met: ['#d3d5d6', '#c4c6c8'], slots: rep(5, (i) => [+(32 + i * 81.4).toFixed(1), 78.3]), fr: [...rep(5, (i) => [+(86.5 + i * 58.35).toFixed(1), 24.2, 57.6, 9.9]), [397.4, 24.2, 38.5, 9.9]],
      ports: [...rep(5, (i) => [1 + i * 4, 4, 1, +(93.9 + i * 58.35).toFixed(1), 24.3, 14.27, { cage: 1, w: 14.1, ny: 38.8, n: 2.8 }]), [21, 2, 1, 407, 24.3, 19.1, { cage: 1, w: 18.9, ny: 36.9, n: 2.8 }]],
      art: `${name(4.1, 25.2, 38.3, 'Enterprise AV', 'Fiber', 0, PALE)}${bar(86.3, 40.2, 291.2, '10G')}${bar(397.1, 40.2, 38.9, '100G')}` },
    us8: us8([21, 85.5], 10, [15.93, 15.73], ['#e8e9eb', '#d4d5d7', '#cfd0d2', '#b3b4b6'], [[8.3, 12.9], [125.5, 12.5]], cap(14.4, 4.1, 13.3, 'PoE IN', 21.05) + cap(125.8, 3.8, 13, 'PoE OUT', 132.3, 1)),
    us8p: us8([20.5, 84.7], 9.8, [15.8, 15.8], ['#dfe1e6', '#c7cad1', '#c2c5cc', '#a9acb3'], [[9.5, 12.7], [126, 12.7]], cap(78.2, 3.8, 60.5, 'PoE OUT', 108.5, 1)),
    us8w: { ...US, size: [235, 41.2], face: ['#e2e2e4', '#c3c3c5'], grad: [[0, '#cdcdcf'], [.03, '#f3f3f4'], [.1, '#e2e2e4'], [.84, '#dfdfe1'], [.95, '#c4c4c6'], [1, '#a5a5a7']], fh: 1.8, foot: [[20.8, 12.1], [202.1, 12.1]], met: ['#a3a5a7', '#97999b'], led: ['ring', 8.7, 7.5, 25.6, 1.6], fr: [[53.2, 18.1, 64.4, 13.9], [117.8, 18.1, 63.9, 13.9], [197, 6, 15.1, 25.6]],
      ports: [[1, 4, 1, 61.6, 18.6, 15.77, { s: .97, l: 2, ny: 35, n: 2.6 }], [5, 4, 1, 126.2, 18.6, 15.7, { s: .97, l: 2, ny: 35, n: 2.6 }], [9, 1, 2, 204.5, 6.3, 26.5, { stack: 1, y2: 22.1, ay: 18.1, ny: 11.9, ny2: 27.2, n: 2.6, at: 193.9 }]],
      art: `${lamps(152.9, 9.1, 0, 'PoE', [[9, INK, 'OFF'], [14.9, '#e8891c', 'PoE+'], [21.4, '#8ee06a', '24V']])}${lamps(152.9, 13.2, 1, 'LINK', [[9, INK, 'DOWN'], [17, '#e8891c', '10/100'], [24.7, '#8ee06a', '1G']])}${ways(213.7, 6)}<circle cx="217.3" cy="27.7" r=".95" fill="#1d1e20"/><path d="M221.7 28.6a1.35 1.35 0 1 1 .1 -1.5M222.2 26.2l-.4 1.2 -1.1 -.4" fill="none" stroke="${INK}" stroke-width=".28"/>` },
    us16: { ...US, size: [443, 43], face: ['#d6d6dc', '#d0d0d6'], grad: [[0, '#f2f2f6'], [.05, '#d8d8de'], [.95, '#d0d0d6'], [1, '#a9a9ae']], met: ['#bdb8b3', '#a8a39e'], led: ['ring', 3.8, 7.5, 25.8, 1.5, 1.8], fr: [[262.4, 6.8, 64, 26.4], [326.6, 6.8, 64, 26.4], [411.9, 7, 15.2, 25.8]],
      ports: [...[270.5, 334.4].map((x, i) => [1 + i * 8, 4, 2, x, 7.8, 15.66, { s: .97, l: 4, y2: 32.3, ny: 5.1, ny2: 37.3, n: 2.7 }]), [17, 1, 2, 419.5, 7.4, 17, { stack: 1, y2: 23.2, ay: 19, ny: 5.1, ny2: 37.4, n: 2.7, tag: 'SFP ' }]],
      art: `<rect x="5.3" y="9" width="22.8" height="22.8" rx="1" fill="#e5e5ea"/>${fix(14.9, says(55.8, 22.3, 'SWITCH 16', 2.7))}<rect x="71.8" y="19.4" width="7.7" height="3.7" rx=".6" fill="${INK}"/>${mark(75.65, 22.2, 2.6, '150W', '#f4f4f5')}${key(249.8, 6.2, 1.4, [[0, 0, 'PoE', [['#f4f5f6', 'OFF'], ['#eea63c', 'PoE+'], ['#7fd98a', '24V']]]], INK, 1.8)}${key(396.5, 6.2, 1.4, [[0, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#eea63c', '10/100'], ['#7fd98a', '1000']]]], INK, 1.8)}${ways(430.2, 18, .8, 1.5)}<circle cx="432.9" cy="28.9" r="1" fill="#141416"/>${says(435.5, 29.4, 'RESET', 1.6)}` },
    us24: { ...US, size: [443, 42.9], face: ['#d8d9dc', '#d3d4d7'], grad: [[0, '#f5f6f7'], [.05, '#d9dadd'], [.95, '#d3d4d7'], [1, '#b1b2b5']], met: ['#d3d0cb', '#c2bfba'], led: ['ring', 3.1, 8.5, 26.2, 2.2, 1.8], fr: [[214.7, 7.5, 87.3, 26.5], [302.6, 7.5, 88, 26.5], [412.6, 7.5, 15.2, 26]],
      ports: [...[223.5, 311.2].map((x, i) => [1 + i * 12, 6, 2, x, 8.6, 14.07, { s: .95, l: 4, y2: 33.4, ny: 5.5, ny2: 37.8, n: 2.4, dx: .9 }]), [25, 1, 2, 420.2, 7.9, 17, { stack: 1, y2: 24.2, ay: 19.9, ny: 5.5, ny2: 38, n: 2.4, dx: .8, tag: 'SFP ' }]],
      art: `<rect x="4.6" y="10" width="23.2" height="23.2" rx="1" fill="#e6e7ea"/>${mark(64, 23.2, 2.6, 'SWITCH 24', INK)}${key(394.6, 8.5, 1, [[0, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#e09a1a', '10/100'], ['#74cf52', '1000']]]], INK)}${ways(432.2, 19, .8, 1.4)}<circle cx="434" cy="29.5" r="1" fill="#141416"/>${says(437.2, 30, 'RESET', 1.4)}` },
    us24p: { ...EAR, face: ['#e6e6e8', '#e2e2e4'], grad: [[0, '#f3f3f4'], [.05, '#e8e8ea'], [.95, '#e0e0e2'], [1, '#b4b4b6']], met: ['#c9c4be', '#b0aca7'], led: ['ring', 23, 9, 25.4, 1.4, 1.8], fr: [[235.2, 8.2, 87.5, 26.4], [323, 8.2, 87.6, 26.4], [432.6, 8.3, 15.1, 26]],
      ports: [...[244, 331.4].map((x, i) => [1 + i * 12, 6, 2, x, 9.2, 14.07, { s: .95, l: 4, y2: 34, ny: 6.6, ny2: 38, n: 2.4 }]), [25, 1, 2, 440.2, 8.7, 17, { stack: 1, y2: 24.6, ay: 20.4, flip: 1, ny: 6.6, ny2: 38, n: 2.4, tag: 'SFP ' }]],
      art: `<rect x="24.6" y="10.6" width="22.2" height="22.2" rx=".8" fill="#f0f0f1"/>${fix(14.3, says(75, 23.4, 'SWITCH 24', 2.6))}<rect x="90.4" y="20.6" width="8.4" height="3.5" rx=".6" fill="${INK}"/>${mark(94.6, 23.3, 2.5, '500W', '#f4f4f5')}${key(223, 7.8, 1.27, [[0, 0, 'PoE', [['#f4f5f6', 'OFF'], ['#e09a1a', 'PoE+'], ['#74cf52', '24V']]]], INK)}${key(417.6, 7.8, 1.27, [[0, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#e09a1a', '10/100'], ['#74cf52', '1000']]]], INK)}${ways(451.7, 17.7, .8, 1.5, 0, 1)}<circle cx="454.3" cy="30.4" r="1" fill="#141416"/>${says(457.4, 30.9, 'RESET', 1.5)}` },
    us24q: { ...EAR, face: ['#e2e3e4', '#dddedf'], grad: [[0, '#efeff0'], [.04, '#e2e3e4'], [.95, '#dddedf'], [1, '#a9aaab']], met: ['#a0a1a4', '#939497'], led: ['ring', 23.6, 8.8, 25.5, 1.5, 2], fr: [[235.4, 8.3, 87.7, 26.2], [323.3, 8.3, 87.5, 26.2], [432.8, 8.3, 15.1, 26]],
      ports: [...[244.3, 331.8].map((x, i) => [1 + i * 12, 6, 2, x, 9.3, 14.05, { s: .95, l: 4, y2: 34.1, ny: 7.4, ny2: 37.8, n: 2.4 }]), [25, 1, 2, 440.4, 8.7, 17, { stack: 1, y2: 24.6, ay: 20.4, ny: 7.4, ny2: 37.8, n: 2.4 }]],
      art: `<rect x="25.1" y="10.3" width="22.5" height="22.5" rx=".8" fill="#e8e9ea"/>${key(412.4, 8.4, 1, [[0, 0, 'PoE', [[INK, 'OFF'], ['#ee8a24', 'PoE+'], ['#8ee06a', '24V']]], [15.1, 1, 'LINK', [[INK, 'DOWN'], ['#ee8a24', '10/100'], ['#8ee06a', '1G']]]], INK)}${ways(449.9, 8.3, .2, 1.4)}<circle cx="454.1" cy="30.6" r="1" fill="#141416"/>${says(456.2, 31.1, 'RESET', 1.6)}` },
    us48: { ...US, size: [443, 42.9], face: ['#e2e3e7', '#dcdde1'], grad: [[0, '#f3f4f6'], [.05, '#e4e5e9'], [.95, '#dcdde1'], [1, '#aeafb2']], met: ['#d3d0cb', '#b9b6b2'], led: ['ring', 3.4, 8.2, 26.3, 2.1, 2], ...us48(50.1, 87.7, 8.6, 33.4, 5.6, 38, [404.5, 421, 8.2, 24, 20], { tag: 1 }),
      art: `<rect x="5" y="9.8" width="23.1" height="23.1" rx="1" fill="#eff0f3"/>${plate(396.5, 16, 7.7)}${mark(18, 38.8, 2.2, 'SWITCH 48', INK)}${key(31.7, 7.4, 1.1, [[0, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#ee5a1f', '10/100'], ['#6fbf3a', '1000']]]], INK)}${ways(431.8, 17.9, .6, 1.4, 1)}<circle cx="434.4" cy="29.5" r="1" fill="#141416"/>${says(436.7, 30, 'RESET', 1.4)}` },
    us48p: { ...EAR, face: ['#dfe0e1', '#dbdcdd'], grad: [[0, '#ececee'], [.04, '#dfe0e1'], [.95, '#dbdcdd'], [1, '#a9aaab']], met: ['#a6a8aa', '#999b9d'], led: ['ring', 24, 9.1, 25.6, 1.55, 2], ...us48(69.75, 87.45, 9.6, 34.2, 7.4, 37.8, [424.3, 440.6, 9, 24.7, 20.9]),
      art: `<rect x="25.6" y="10.7" width="22.4" height="22.4" rx=".8" fill="#e6e7e8"/>${key(51.8, 9.1, 1.03, [[0, 0, 'PoE', [[INK, 'OFF'], ['#ee8a24', 'PoE+'], ['#8ee06a', '24V']]], [14.6, 1, 'LINK', [[INK, 'DOWN'], ['#ee8a24', '10/100'], ['#8ee06a', '1G']]]], INK)}${dark(416.8, 39.2, 15.1, '10G', '#b2b4b6')}${ways(449.8, 8.9, .2, 1.4, 1)}<circle cx="454.3" cy="30.6" r="1" fill="#141416"/>${says(456.2, 31.1, 'RESET', 1.6)}` },
    us48q: { ...EAR, face: ['#e4e4e6', '#dedee0'], grad: [[0, '#f1f1f3'], [.05, '#e6e6e8'], [.95, '#dedee0'], [1, '#aeaeb0']], met: ['#a9a7a6', '#8f8d8c'], led: ['ring', 24, 9.3, 26, 1.6, 2], ...us48(71, 87.75, 9.6, 34.2, 7.2, 38.2, [425.8, 441.9, 9.4, 24.8, 21], { tag: 1, flip: 1 }),
      art: `<rect x="25.6" y="10.9" width="22.8" height="22.8" rx=".8" fill="#eeeeef"/>${plate(417.8, 16, 8.9)}${fix(9, says(5.2, 26.6, 'SWITCH 48', 1.7))}<rect x="14.7" y="24.9" width="4.9" height="2.1" rx=".5" fill="${INK}"/>${mark(17.15, 26.5, 1.55, '750W', '#f4f4f5')}${key(52.9, 9, 1.05, [[0, 0, 'PoE', [['#f4f5f6', 'OFF'], ['#e8b81c', 'PoE+'], ['#3fae49', '24V']]], [14.6, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#e8b81c', '10/100'], ['#3fae49', '1000']]]], INK)}${ways(452.6, 19, .9, 1.5, 1, 1)}<circle cx="455.1" cy="31.2" r="1" fill="#141416"/>${says(458.4, 31.7, 'RESET', 1.5)}` },
    // US-L2: panel: lighter field around the reset hole
    xg16: { ...US, size: [442.4, 43], face: ['#d7d7da', '#d2d2d5'], grad: [[0, '#eeeef0'], [.05, '#d9d9dc'], [.95, '#d0d0d3'], [1, '#9b9b9e']], met: ['#c6c7c9', '#b2b3b5'], led: ['ring', 3.3, 8.2, 25.7, 1.2, 2], fr: [...rep(6, (i) => [+(189.1 + i * 28.05).toFixed(1), 6.6, 15.4, 27.1]), [349.8, 19.5, 63.8, 14.6]],
      ports: [[1, 6, 2, 196.8, 7, 28.05, { stack: 1, dot: (n) => [36.2 + n * 5.58, 21.7], y2: 24, ny: 4.4, ny2: 38, n: 2.4, dx: -1 }], [13, 4, 1, 358.1, 20.9, 15.7, { s: .95, l: 7, left: -.9, dot: (n) => [68.5 + n * 5.5, 21.7], ny: 38.3, n: 2.4 }]],
      art: `<rect x="4.5" y="9.4" width="23.3" height="23.3" rx=".9" fill="#e4e4e7"/>${rep(16, (i) => mark(i < 12 ? 41.8 + i * 5.58 : 140 + (i - 12) * 5.5, 26.2, 2.2, i + 1, INK)).join('')}${[[109.8, 'SFP+'], [163.2, 'RJ45']].map(([x, t]) => says(x + 2.6, 18.4, t, 1.8) + [['#85878a', 'DOWN'], ['#a5c83a', '1G'], ['#fff', '10G']].map(([c, n], i) => `<rect x="${x}" y="${19.5 + i * 2.5}" width="1.7" height="1.9" rx=".35" fill="${c}"/>${says(x + 2.6, 21.1 + i * 2.5, n, 1.8)}`).join('')).join('')}${rep(6, (i) => { const x = +(189.8 + i * 28.05).toFixed(1); return `<rect x="${x}" y="16.2" width="14" height="7.9" fill="#26282a"/><path d="M${x} 16.5h4l.8 -.6h4.6l.8 .6H${x + 14}M${x} 23.7h4l.8 -.5h4.6l.8 .5H${x + 14}" fill="none" stroke="#b9bbbd" stroke-width=".45"/>`; }).join('')}<circle cx="421.8" cy="29.7" r="1" fill="#141416"/>${says(424.4, 30.3, 'RESET', 1.8)}` },
    usl24: { ...US, size: [442.4, 43.7], face: ['#cbcbcc', '#c6c6c7'], grad: [[0, '#dededf'], [.05, '#cbcbcc'], [.95, '#c5c5c6'], [1, '#9c9c9d']], met: ['#bdbdbe', '#a9a9aa'], led: ['ring', 3.8, 8.4, 26, 1.4, 2], fr: [[211.6, 8.6, 87.1, 26], [299.5, 8.6, 86.7, 26], [406.1, 8.5, 15, 25.9]],
      ports: [...[220.1, 307.8].map((x, i) => [1 + i * 12, 6, 2, x, 9.6, 14.02, { s: .95, l: 4, y2: 33.7, ny: 7, ny2: 38.4, n: 2.4 }]), [25, 1, 2, 413.6, 8.9, 17, { stack: 1, y2: 24.7, ay: 20.6, flip: 1, ny: 7, ny2: 38.4, n: 2.4, tag: 'SFP ' }]],
      art: `<rect x="5.3" y="9.9" width="23" height="23" rx=".9" fill="#dcdcde"/>${fix(17.4, says(56.1, 23.9, 'SWITCH L2-24', 2.5))}<rect x="74.4" y="21.1" width="5.5" height="3.6" rx=".6" fill="${INK}"/>${mark(77.15, 23.8, 2.4, 'PoE', '#f4f4f5')}${key(199.7, 8, 1.5, [[0, 0, 'PoE', [['#f4f5f6', 'OFF'], ['#ee8a24', 'PoE+']]]], INK, 1.2)}${key(390.6, 8, 1.5, [[0, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#ee8a24', '10/100'], ['#7be56b', '1000']]]], INK, 1.2)}${panel(423.4, 8.8, 9.4, 25.6)}${ways(433.7, 19.9, .1, 1.1)}<circle cx="428.1" cy="30.4" r="1" fill="#141416"/>${mark(428.1, 38.4, 1.7, 'RESET', INK)}` },
    usl48: { ...US, size: [481, 43.7], r: 2.4, ears: [3, 466.8].flatMap((x) => [1.8, 34.4].map((y) => [x, y])), face: ['#c8c8c8', '#c2c2c3'], grad: [[0, '#dcdcdc'], [.05, '#c8c8c8'], [.95, '#c1c1c2'], [1, '#98989a']], met: ['#b9b9ba', '#a5a5a6'], led: ['ring', 22.9, 8.8, 25.9, 1.5, 2], ...us48(64.6, 87.45, 9.6, 33.8, 6.4, 38, [416.8, 433.4, 9.1, 24.8, 20.8], { tag: 1, flip: 1 }),
      art: `<path d="M18.7 .4V43.3M462.2 .4V43.3" stroke="#8d8e90" stroke-width=".5"/><path d="M19.2 .4V43.3M461.7 .4V43.3" stroke="#fff" stroke-width=".3" opacity=".6"/><rect x="24.4" y="10.3" width="22.9" height="22.9" rx=".9" fill="#dcdcde"/>${plate(408.5, 16.6, 8.7)}${fix(11.2, says(34.2, 40.8, 'SWITCH L2-48', 1.6))}<rect x="46" y="39.1" width="3.6" height="2.3" rx=".4" fill="${INK}"/>${mark(47.8, 40.8, 1.5, 'PoE', '#f4f4f5')}${key(49.9, 8.4, .98, [[0, 0, 'PoE', [['#f4f5f6', 'OFF'], ['#ee8a24', 'PoE+']]], [13.9, 1, 'LINK', [['#f4f5f6', 'DOWN'], ['#ee8a24', '10/100'], ['#6fd25c', '1000']]]], INK, .8)}${panel(442.7, 8.9, 9, 25.6)}${ways(452.7, 19.2, .2, 1.2, 1)}<circle cx="447.1" cy="30.6" r="1" fill="#141416"/>${mark(447.1, 38, 1.6, 'RESET', INK)}` },
    // Mission Critical: its back, with the battery input and two outlets, is drawn when one of them is given
    mission: { ...STEEL, size: [442, 43.4], face: ['#cacbcd', '#c4c6c7'], met: ['#a8a9ab', '#9fa0a2'], slots: rep(5, (i) => [+(36.4 + i * 77.4).toFixed(1), 74.6]), webs: [25.2, 49.6], lcd: [5.1, 10.1, 23.1], reset: [427.3, 37.7], fr: [[258.2, 20.9, 63.8, 13.6], [322.3, 20.9, 63.8, 13.6], [403.9, 20.9, 16.7, 13.6]],
      ports: [[1, 4, 1, 266.5, 21.6, 15.77, { s: .96, l: 2, ny: 37.9, bolt: 1, n: 3.6 }], [5, 4, 1, 330.7, 21.6, 15.7, { s: .96, l: 2, ny: 37.9, bolt: 2, n: 3.6 }], [9, 1, 1, 412.2, 21.6, 17, { s: .96, l: 2, ny: 37.9, n: 3.6 }]],
      art: `${name(5.1, 19.3, 38.3, 'Mission Critical', '', 26.7, '#2a2c2f')}<rect x="404.4" y="17.3" width="15.8" height="2.3" rx="1.15" fill="#c4c6c8" stroke="#85888b" stroke-width=".2"/><circle cx="405.6" cy="18.45" r=".6" fill="#17191a"/>${mark(412.2, 15.9, 2.3, 'NANO SIM', '#4b4f52')}`,
      back: { slots: [17.8, 96.8, 175.7, 254.6, 333.6].map((x) => [x, 75.8]), art: [11, 220.7, 430.7].map((x) => `<circle cx="${x}" cy="38" r="3" fill="#b3b5b7" stroke="#6f7274" stroke-width=".2"/><path d="M${x - 1.4} 38h2.8M${x} 36.6v2.8" stroke="#5a5d5f" stroke-width=".5"/>`).join('') + ups() } },
    wan: aggr({ slots: [], lcd: undefined, face: ['#c9caca', '#c0c1c1'], met: ['#c9caca', '#c0c1c1'], led: [16.7, 21.8, 1.4], reset: [427.8, 37.2], fr: [], ports: [[1, 2, 1, 368.3, 24.1, 17.1, { cage: ['#55585b', '#1a1b1c', '#7c8083'], bl: 14.7, bw: 15.2, ny: 38.4, n: 2.7, dx: -1.8 }], [3, 1, 1, 413.9, 24.1, 17.1, { cage: ['#55585b', '#1a1b1c', '#7c8083'], ny: 38.4, n: 2.7, dx: -2.3 }]],
      art: ha(368.9, 385.9, 37.45, 412.8, 38.4) + dark(360.7, 39.3, 32.3, '10G', '#8f9191') + dark(406.4, 39.3, 15.1, '10G', '#8f9191') }),
    wanrj: aggr({ slots: [], lcd: undefined, face: ['#c9caca', '#c0c1c1'], met: ['#a4a5a5', '#979898'], led: [16.7, 21.8, 1.4], reset: [427.8, 37.3], fr: [[359, 20.7, 16.8, 13.5], [377.8, 20.7, 16.6, 13.5], [404.6, 20.6, 16.9, 13.6]], ports: [[1, 2, 1, 367.4, 21.4, 18.7, { s: .96, l: 0, bl: 11.6, bw: 16.7, ny: 37.6, n: 3, dx: -1.8 }], [3, 1, 1, 413, 21.4, 17.4, { s: .96, l: 1, ny: 37.6, n: 3, dx: -2.3 }]],
      art: ha(368, 386.7, 36.6, 411.9, 37.6) + dark(359, 38.9, 35.4, '10G', '#8f9191') + dark(404.6, 38.9, 16.9, '10G', '#8f9191') }),
    // LR 8: port 9 is one port with two sockets (RJ45 or SFP)
    lr8: { ...STEEL, size: [210, 43.7], r: 4.2, face: ['#bcbdbe', '#b6b7b7'], met: ['#cdcecf', '#bcbdbe'], slots: [[36.6, 74.5], [114, 74.4]], lcd: [5.2, 10.2, 23.1], reset: [195.2, 37.1], fr: [[36.6, 20.6, 115.4, 13], [154.4, 20.5, 16.7, 13.5]],
      ports: [[1, 8, 1, 44.4, 21.2, 14.28, { s: .95, l: 2, ny: 38, bolt: 3, n: 3.2, dx: -1.2 }], [9, 1, 1, 162.8, 21.3, 37, { s: .96, l: 1, ny: 37.7, combo: [173.7, 24.1, 1], at: 171.4, n: 3.2 }]],
      art: `${name(9.8, 10.4, 38.4, 'USW', 'LR', 22.4, '#17181a')}<path d="M154.4 35.6q0 .9 .9 .9H169M173.8 36.5H187.7q.9 0 .9 -.9" fill="none" stroke="#3b3e40" stroke-width=".25"/>${dark(154.3, 39, 34.3, 'COMBO', '#999b9d')}` },
    // Device Bridge Switch: the case of the Flex 2.5G 8, with a small colour screen
    udbsw: { ...G8, size: [212.9, 32.5], cor: [13, 5.6, 16, 7.4], lip: 28.1, led: undefined, oled: [20.6, 9.7, 21.1, 10.1], met: ['#c0c4c7', '#b0b4b7'], fr: [[53.5, 7.9, 117, 13.3]], reset: [196.2, 14.8], ports: [[1, 8, 1, 61.3, 8.3, 14.48, { s: .98, l: 2, ny: 24.1, bolt: 1, n: 3.6 }]],
      art: `${pill(53.5, 25, 101.1, 1.9, '2.5G')}${pill(156.2, 25, 14.4, 1.9, '10G')}${jack(185.5, 14.8, 3.15)}${mark(185.5, 21.3, 2.1, 'Input: 54VDC')}` },
    xg6: { ...US, size: [268.1, 30.8], face: ['#e1e1e2', '#dfdfe0'], grad: [[0, '#f4f4f5'], [.05, '#e2e2e3'], [.95, '#dfdfe0'], [1, '#adaeaf']], fh: 1, foot: [[34.5, 12.5], [221.2, 12.5]], met: ['#a2a4a6', '#96989a'], led: [5.5, 6.9, 1.4, 17.2], fr: [[87.6, 8.6, 16.7, 13.4], ...rep(4, (i) => [+(112.5 + i * 24.97).toFixed(1), 8.4, 16.8, 13.7])],
      ports: [[1, 4, 1, 121, 10, 24.97, { s: .94, l: 6, ny: 25.1, n: 2.6, dx: -1.2, bolt: 2, pin: '#6a4231' }], [5, 2, 1, 219.9, 11.9, 22.9, { cage: ['#6f7274', '#1a1b1c', '#94989b'], ny: 25.9, n: 2.6 }]],
      art: `<path d="M89.6 12.6H92.1V10.2H93.6V9.1H98.6V10.2H100V12.6H102.3V20.1H89.6Z" fill="#161718" stroke="#5d6062" stroke-width=".35"/><path d="M93.3 12.9H99.3V15H93.3Z" fill="#232426"/><path d="${rep(8, (i) => `M${(92.5 + i * .98).toFixed(2)} 19.8L${(93 + i * .94).toFixed(2)} 16.6`).join('')}" stroke="#7a5a3c" stroke-width=".34"/>
        ${lamps(136.6, 2.7, 0, 'PoE', [[8.1, INK, 'OFF'], [14, '#fff', 'PoE++']])}${lamps(158.7, 2.7, 1, 'LINK', [[9, INK, 'DOWN'], [17, '#8ee06a', '100/1G'], [24.9, '#fff', '2.5/5/10G']])}${lamps(223, 2.7, -1, '', [[0, INK, 'DOWN'], [8.2, '#8ee06a', '1G'], [13.4, '#fff', '10G']])}
        ${mark(95.95, 25.1, 2, 'CONSOLE', INK)}${mark(258.6, 15.8, 2, 'RESET', INK)}<circle cx="258.6" cy="17.9" r=".95" fill="#1d1e20"/>${mark(258.6, 22.2, 2, 'CONSOLE', INK)}${usb(254, 23.4)}${pill(112.6, 27.1, 92, 1.8, '10G', undefined, '#b9bbbd')}${pill(212.4, 27.1, 38.3, 1.8, '10G', undefined, '#b9bbbd')}` },
    flexxg: { ...WHITE, size: [185, 31.4], cor: [17, 3.6, 16, 4.2], lip: 30.8, face: ['#f5f6f7', '#e9ebec', '#e2e4e5'], rim: ['#cfd2d4', '#b4b8ba'], led: [22.1, 15.5, 1.55], met: ['#e0e1e4', '#cbccce'], fr: [[46.3, 7.7, 17.3, 14], [81.1, 7.7, 65.4, 14]], foot: [[25.1, 134.7]], reset: [150.6, 24.9],
      ports: [[1, 1, 1, 54.9, 8.2, 26, { l: 1, ny: 25.6, n: 4.4 }], [2, 4, 1, 89.75, 8.2, 16.03, { l: 1, ny: 25.6, n: 4.4 }]], art: `${poeIn(46.3, 26.4, 17.3, 2, 55)}${pill(81.1, 26.4, 65.4, 2, '10G')}` },
    pro8: pro8(2, { met: ['#b3b7bb', '#a2a7ab'], art: `${name(30, 10.9, 39.4, 'USW', 'Pro', 43, '#a0a4a7')}${pill(188.9, 37.2, 33.4, 2, '10G')}` }),
    ent8: pro8(1, { met: ['#e3e5e7', '#d2d4d6'], art: `${name(28.4, 13.1, 39.4, '', 'Enterprise', 43.8, '#a0a4a7')}${pill(60.4, 37.2, 117.7, 2, '2.5G')}${pill(188.9, 37.2, 33.4, 2, '10G')}` }),
    xg8: { size: [210.4, 43.4], r: 9, face: ['#f6f6f8', '#efeff1'], led: [14, 21.6, 1.55], met: ['#cfd1d4', '#bcbec1'], slots: [[21.6, 53.8], [78.4, 53.8], [135.1, 53.8]], fr: [[21.6, 19.9, 115.4, 13]], foot: [[31, 20.3], [158.6, 20.3]], reset: [195.4, 31.6], under: 1,
      ports: [[1, 8, 1, 29.2, 20.4, 14.28, { s: .96, l: 2, ny: 38.4, bolt: 2, n: 4.6 }], [9, 2, 1, 164.3, 23.3, 17.05, { cage: GREY, ny: 38.7, n: 4.6 }]], art: `${pill(21.6, 39.7, 115.4, 1.9, '10G')}${pill(156.8, 39.7, 32.1, 1.9, '10G')}` },
    xg10: { ...STEEL, size: [442.4, 43.4], slots: [36.3, 113.8, 191.2, 268.7, 346].map((x) => [x, 74.5]), fr: [[224.9, 21, 64.2, 13.4], [289.3, 21, 64, 13.4], [353.5, 21, 32.6, 13.4]], reset: [426.7, 37.7],
      ports: [[1, 4, 1, 233.4, 21.6, 15.75, { s: .96, l: 2, ny: 38.4, bolt: 3, n: 4.6 }], [5, 4, 1, 297.6, 21.6, 15.75, { s: .96, l: 2, ny: 38.4, bolt: 3, n: 4.6 }], [9, 2, 1, 361.7, 21.6, 15.75, { s: .96, l: 2, ny: 38.4, bolt: 3, n: 4.4 }], [11, 2, 1, 397, 24.5, 16, { cage: GREY, ny: 39.2, n: 3.6 }]],
      art: `${name(6.8, 15.8, 38, 'USW', 'Pro XG', 24.9, '#2f3235')}${dark(224.9, 39.5, 161.2, '10G')}${dark(389.4, 39.9, 31.1, '10G')}` },
    max16: max16(0), max16p: max16(1),
    ultra: { ...WHITE, size: [203, 32], lip: 27.5, led: [16.9, 14.4, 1.55], met: ['#bbbfc3', '#aeb2b6'], fr: rep(7, (i) => [+(24.7 + i * 22.76).toFixed(2), 7.4, 17.1, 14]), reset: [182.4, 24.1], ports: [[1, 7, 1, 33.25, 7.7, 22.76, { l: 2, ny: 26, bolt: 1, n: 4.6 }]],
      // port 8, the uplink, is at the back
      back: { ports: [[8, 1, 1, 177.6, 8.4, 22.76, { l: 3, ny: 24.2, s: .97, n: 4.6 }]], fr: [[171.1, 8.1, 13, 11.6]], art: `${jack(24.9, 14.6, 3.8)}${mark(24.9, 22, 2.1, 'Input: 54VDC')}` } },
    lite8: { ...WHITE, size: [163.7, 31], lip: 28.7, rim: ['#dfe0e1', '#c1c3c4'], led: [12.8, 14.9, 1.3], met: ['#e9eaec', '#dcdee0'], fr: [[16.3, 8.1, 65.3, 13.9], [81.8, 8.1, 65.7, 13.9]], ports: [[1, 4, 1, 24.8, 8.7, 16.15, { l: 2, ny: 26.9, bolt: 1, n: 4.6 }], [5, 4, 1, 90.3, 8.7, 16.15, { l: 2, ny: 26.9, n: 4.6 }]], art: key(149, 4.6, 1.02, [[0, 0, 'PoE', KP], [9.8, 1, 'LINK', KL]]) },
    lite16: { size: [192, 43.6], cor: [18.5, 10.6, 19, 8.6], lip: 42, face: ['#e3e4e5', '#dcddde', '#dedfe0'], rim: ['#f3f4f4', '#dfe1e2'], led: [21.7, 22.3, 1.55], met: ['#494b4c', '#646768'], fr: [[30.2, 9.2, 65.5, 26.2], [95.9, 9.2, 66, 26.2]], reset: [166, 39.4],
      ports: [[1, 4, 2, 38.8, 10.2, 16.2, { l: 2, s: .95, y2: 34.4, ny: 7.8, ny2: 39.8, bolt: 1, n: 4.4 }], [9, 4, 2, 104.7, 10.2, 16.2, { l: 2, s: .95, y2: 34.4, ny: 7.8, ny2: 39.8, n: 4.4 }]], art: key(163.8, 8.4, 1.1, [[0, 0, 'PoE', KP], [15, 1, 'LINK', KL]]) },
    flexmini: { ...WHITE, size: [107, 20.7], cor: [9.4, 5, 11, 5.4], lip: 18.7, face: ['#e7e7e8', '#e3e3e4', '#d9dadb'], rim: ['#a5a5a6', '#8b898a'], led: [8.7, 9, 1], met: ['#ccced0', '#b7b9bb'], fr: [[12.1, 2, 16.9, 13.6], [29.2, 2, 65.7, 13.6]], ports: [[1, 1, 1, 20.6, 2.6, 16.6, { s: .98, l: 1, ny: 18, at: 14.3, white: 1, n: 2.5 }], [2, 4, 1, 37.6, 2.6, 16.2, { s: .98, l: 1, ny: 18.35, n: 3.2 }]],
      art: `${poeIn(12.1, 16, 16.9, 2.4, 22.2)}${key(96, 2.6, 1.05, [[0, 1, 'LINK', KL]])}` },
    flex: { ...WHITE, size: [122.5, 27.6], cor: [13, 5.6, 15, 5.4], lip: 25.8, face: ['#dcdedf', '#e3e4e5', '#e4e5e6'], rim: ['#9d9fa0', '#8b8d8e'], met: ['#c6c7cc', '#bcbdc2'], led: [23.4, .35, 10, 1.5], fr: [[18.9, 8, 84.9, 13.4]],
      ports: [[1, 5, 1, 29, 8.3, 16.2, { l: 0, s: 1.06, ny: 24.1, n: 2.9, bolt: 0 }]], hole: [15.7, 2.8, 91.3, 22] },
    flex5: { ...WHITE, size: [117.1, 20.6], cor: [10.8, 5.1, 12, 5.3], lip: 18.3, led: [9.1, 9.8, 1], met: ['#b6babd', '#a4a8ab'], fr: [[12.6, 1.8, 64.4, 13.7], [77.2, 1.8, 17, 13.7]], ports: [[1, 4, 1, 21.2, 2.4, 15.95, { s: .97, l: 1, ny: 18.05, n: 3.2 }], [5, 1, 1, 85.7, 2.4, 16.4, { s: .97, l: 2, ny: 17.75, at: 79.5, white: 1, n: 2.5 }]], art: `${poeIn(77.4, 15.8, 16.8, 2.3, 87.4)}${usbc(97.3, 7.7)}` },
    flex8: g8(1, 0, usbc(181.2, 13.8)), flex8p: g8(2, 2, `${jack(185.7, 14.8, 3.6)}${mark(185.7, 21.6, 1.8, 'Input: 54VDC')}`),
  };
  // more models: front, label, PoE ports, other RJ45 ports, SFP ports, then: at first PoE port, eth sockets lit from inside (Etherlighting), q how many of the SFP ports are QSFP, sn names of the SFP ports as printed, first: the SFP ports have the lowest numbers, ups battery and outlets
  const ETH = { eth: true };
  for (const [id, front, label, poe, lan, sfp = 0, o] of [
    ['usw_ultra', 'ultra', 'USW Ultra', 7, 1], ['usw_lite_8_poe', 'lite8', 'USW Lite 8 PoE', 4, 4],
    ['usw_16_poe', 'r16p', 'USW 16 PoE', 8, 8, 2], ['usw_24_poe', 'r24p', 'USW 24 PoE', 16, 8, 2], ['usw_48_poe', 'r48p', 'USW 48 PoE', 32, 16, 4],
    ['usw_24', 'r24', 'USW 24', 0, 24, 2], ['usw_48', 'r48', 'USW 48', 0, 48, 4], ['usw_lite_16_poe', 'lite16', 'USW Lite 16 PoE', 8, 8],
    ['usw_flex', 'flex', 'USW Flex', 4, 1, 0, { at: 2 }], ['usw_flex_mini', 'flexmini', 'USW Flex Mini', 0, 5], ['usw_flex_xg', 'flexxg', 'USW Flex XG', 0, 5],
    ['usw_flex_2_5g_5', 'flex5', 'USW Flex 2.5G 5', 0, 5], ['usw_flex_2_5g_8', 'flex8', 'USW Flex 2.5G 8', 0, 9], ['usw_flex_2_5g_8_poe', 'flex8p', 'USW Flex 2.5G 8 PoE', 8, 1], ['udb_switch', 'udbsw', 'Device Bridge Switch', 8, 0],
    ['usw_pro_8_poe', 'pro8', 'USW Pro 8 PoE', 8, 0, 2], ['usw_pro_24', 'p24', 'USW Pro 24', 0, 24, 2], ['usw_pro_24_poe', 'p24p', 'USW Pro 24 PoE', 24, 0, 2], ['usw_pro_48', 'p48', 'USW Pro 48', 0, 48, 4], ['usw_pro_48_poe', 'p48p', 'USW Pro 48 PoE', 48, 0, 4],
    ['usw_pro_max_16', 'max16', 'USW Pro Max 16', 0, 16, 2, ETH], ['usw_pro_max_16_poe', 'max16p', 'USW Pro Max 16 PoE', 16, 0, 2, ETH], ['usw_pro_max_24', 'm24', 'USW Pro Max 24', 0, 24, 2, ETH], ['usw_pro_max_24_poe', 'm24p', 'USW Pro Max 24 PoE', 24, 0, 2, ETH], ['usw_pro_max_48', 'm48', 'USW Pro Max 48', 0, 48, 4, ETH], ['usw_pro_max_48_poe', 'm48p', 'USW Pro Max 48 PoE', 48, 0, 4, ETH],
    ['usw_pro_hd_24', 'hd24', 'USW Pro HD 24', 0, 24, 4, ETH], ['usw_pro_hd_24_poe', 'hd24p', 'USW Pro HD 24 PoE', 24, 0, 4, ETH],
    ['usw_pro_xg_8_poe', 'xg8', 'USW Pro XG 8 PoE', 8, 0, 2, ETH], ['usw_pro_xg_10_poe', 'xg10', 'USW Pro XG 10 PoE', 10, 0, 2, ETH], ['usw_pro_xg_24', 'xg24', 'USW Pro XG 24', 0, 24, 2, ETH], ['usw_pro_xg_24_poe', 'xg24p', 'USW Pro XG 24 PoE', 24, 0, 2, ETH], ['usw_pro_xg_48', 'xg48', 'USW Pro XG 48', 0, 48, 4, ETH], ['usw_pro_xg_48_poe', 'xg48p', 'USW Pro XG 48 PoE', 48, 0, 4, ETH],
    ['usw_enterprise_8_poe', 'ent8', 'USW Enterprise 8 PoE', 8, 0, 2], ['usw_enterprise_24_poe', 'e24p', 'USW Enterprise 24 PoE', 24, 0, 2], ['usw_enterprise_48_poe', 'e48p', 'USW Enterprise 48 PoE', 48, 0, 4],
    ['ecs_24_poe', 'ecs24p', 'ECS 24 PoE', 24, 0, 2, ETH], ['ecs_48_poe', 'ecs48p', 'ECS 48 PoE', 48, 0, 4, ETH], ['ecs_24s', 'ecs24s', 'ECS 24S', 0, 24, 4, ETH], ['ecs_24s_poe', 'ecs24sp', 'ECS 24S PoE', 24, 0, 4, ETH], ['ecs_48s', 'ecs48s', 'ECS 48S', 0, 48, 4, ETH], ['ecs_48s_poe', 'ecs48sp', 'ECS 48S PoE', 48, 0, 4, ETH],
    ['usw_aggregation', 'agg', 'USW Aggregation', 0, 0, 8], ['usw_pro_aggregation', 'proagg', 'USW Pro Aggregation', 0, 0, 32], ['usw_pro_xg_aggregation', 'xgagg', 'USW Pro XG Aggregation', 0, 0, 32], ['usw_leaf', 'leaf', 'USW-Leaf', 0, 0, 54, { q: 6 }], ['ecs_aggregation', 'ecsagg', 'ECS Aggregation', 0, 0, 54, { q: 6 }], ['ecs_core', 'core', 'ECS Core', 0, 0, 32, { q: 32 }],
    ['eav_xg_24_poe', 'av24', 'EAV XG 24 PoE', 24, 0, 4, { ...ETH, q: 4 }], ['eav_fiber', 'avf', 'EAV Fiber', 0, 0, 22, { q: 2 }],
    ['usw_mission_critical', 'mission', 'USW Mission Critical', 8, 1, 0, { ups: true }], ['usw_wan', 'wan', 'USW WAN', 0, 0, 3], ['usw_wan_rj45', 'wanrj', 'USW WAN RJ45', 0, 3],
    ['usw_lr_8_poe', 'lr8', 'USW LR 8 PoE', 8, 1], ['usw_industrial', 'ind', 'USW Industrial', 8, 2], ['usw_industrial_din_8', 'din8', 'USW Industrial DIN 8', 0, 8, 2], ['usw_industrial_din_8_poe', 'din8p', 'USW Industrial DIN 8 PoE', 8, 0, 2], ['usw_industrial_din_2_5g_8_poe', 'din25', 'USW Industrial DIN 2.5G 8 PoE', 8, 0, 2],
    ['us_8', 'us8', 'US-8', 1, 7, 0, { at: 8 }], ['us_8_60w', 'us8p', 'US-8-60W', 4, 4, 0, { at: 5 }], ['us_8_150w', 'us8w', 'US-8-150W', 8, 0, 2], ['us_16_150w', 'us16', 'US-16-150W', 16, 0, 2], ['us_24', 'us24', 'US-24', 0, 24, 2], ['us_24_250w', 'us24q', 'US-24-250W', 24, 0, 2], ['us_24_500w', 'us24p', 'US-24-500W', 24, 0, 2],
    ['us_48', 'us48', 'US-48', 0, 48, 4, { sn: SN }], ['us_48_500w', 'us48p', 'US-48-500W', 48, 0, 4], ['us_48_750w', 'us48q', 'US-48-750W', 48, 0, 4, { sn: SN }], ['us_16_xg', 'xg16', 'US-16-XG', 0, 4, 12, { first: true }], ['us_l2_24_poe', 'usl24', 'US-L2-24-POE', 24, 0, 2], ['us_l2_48_poe', 'usl48', 'US-L2-48-POE', 48, 0, 4, { sn: SN }], ['us_xg_6_poe', 'xg6', 'US-XG-6POE', 4, 0, 2],
  ]) MODELS[id] = { poe, lan, sfp, label: 'UniFi ' + label, uf: true, desk: DESK[front], ...o };
  const DOWN_RE = /^(off|down|false|no|0|none|disconnected|unplugged|no.?link|nolink|unavailable|unknown|)$/i;
  // states of `entity` in which the switch is off the network ("connected" is online)
  const OFFLINE_RE = /^(off|offline|down|false|0|disconnected|not_home)$/i;

  const UF = window.applianceUnifi; // states of the UniFi devices (card-helpers.js)
  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--ps-ok:var(--appliance-ok-color,#43a047);--ps-warn:var(--appliance-warn-color,#ffa000);--ps-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--ps-ok) 20%,transparent);color:var(--ps-ok)}
.online.onbat .badge{background:color-mix(in srgb,var(--ps-warn) 22%,transparent);color:var(--ps-warn)}.online.onbat.lowbat .badge{background:color-mix(in srgb,var(--ps-alert) 20%,transparent);color:var(--ps-alert)}
.offline .badge,.unavailable .badge{background:color-mix(in srgb,var(--ps-alert) 20%,transparent);color:var(--ps-alert)}
svg{display:block;width:100%;max-width:calc(560px * var(--illus-scale,1));height:auto;margin:6px auto 0;overflow:visible}
.port{cursor:pointer}
.sock{fill:#15181c;stroke:#5b636c;stroke-width:1}.lan .sock{stroke:#7a8cff}
.pin{fill:#c9a24a}
.led{fill:#2b3138;transition:fill .3s}
.up .ll{fill:#3ddc6a;filter:drop-shadow(0 0 2px #3ddc6a)}
.up.traf .ll{animation:psblink var(--tr,1s) steps(1) infinite}
.poe .pl{fill:#7a5a1a}
.act .pl{fill:#ffb300;filter:drop-shadow(0 0 3px #ffb300);animation:psbreath 2.4s ease-in-out infinite}
.num{font:600 7.5px/1 sans-serif;fill:#aeb7c0;text-anchor:middle}
.sel .sock{stroke:var(--primary-color,#03a9f4);stroke-width:2}
.sel .selr{opacity:1}.selr{opacity:0;fill:none;stroke:var(--primary-color,#03a9f4);stroke-width:1.2;stroke-dasharray:3 2}
.dim{opacity:.35}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
/* UniFi: white case, lights set in the top corners of each socket, a plug in the ports in use */
.uf .sock{fill:#c6ccd3;stroke:#8f98a3;stroke-width:.8}.uf .sel .sock{stroke:var(--primary-color,#03a9f4);stroke-width:2}
.uf .num{font-size:8.5px;fill:#7d8792}.uf .led{fill:#4b535d}
.plug{opacity:0;transition:opacity .3s}.up .plug{opacity:1}
.uf .up .ll{fill:#2fe06a}.uf .poe .pl{fill:#8a641c}.uf .act .pl{fill:#ffa51f}
.sysx{fill:#a9b1bb}.sys{fill:var(--ledc,#2f9bff);opacity:0;filter:drop-shadow(0 0 3px var(--ledc,#2f9bff));transition:fill .3s}
/* link speed: orange below 1 Gbit/s, green, blue above; sockets lit from inside (Etherlighting); port switched off */
.uf .up.slow .ll{fill:#ff9f1a;filter:drop-shadow(0 0 2px #ff9f1a)}.uf .up.fast .ll{fill:#38b6ff;filter:drop-shadow(0 0 2px #38b6ff)}
.eth{fill:#8d959f}.up .eth{fill:#f4fbff}.eth ~ .plug .pb{fill:#e6f4ff;stroke:#9fc3de}
.shut{opacity:0;transition:opacity .3s}.adm0 .shut{opacity:1}
${UFR.css}
/* Mission Critical: battery and outlets */
.chg{fill:none;stroke:#3ddc6a;stroke-width:1.5;stroke-dasharray:var(--chg,0) 100}.nobat .chg{stroke:none}.onbat .chg{stroke:#ffb02e}.lowbat .chg{stroke:#ff4b3e}
.lvl{fill:#58cf72;transform-origin:188.2px 0;transform:scaleX(calc(var(--chg,0)/100));transition:transform .6s,fill .3s}.onbat .lvl{fill:#ffb02e}.lowbat .lvl{fill:#ff6a5c}.lowbat.onbat .batt{animation:psbreath 1.4s ease-in-out infinite}.nobat .batt{opacity:.55}
.mains .ina{stroke:#35c95f;stroke-width:1.6}.onbat .inb{stroke:#ff9d1f;stroke-width:1.6;animation:psbreath 2.4s ease-in-out infinite}.noac,.outl .no,.outl .use{opacity:0;transition:opacity .3s}.onbat .noac,.outl.off .no,.outl.pow .use{opacity:1}
.outl{cursor:pointer}.outl.none{cursor:default}.ol{fill:#6d7174;stroke:#3d4042;stroke-width:.25}.outl.on .ol{fill:#5b86ff;stroke:#2f5be0;filter:drop-shadow(0 0 1.6px #4b7bff)}.outl.gone{opacity:.4}
svg.din{max-width:calc(var(--dw) * var(--illus-scale,1))}.online .sys{opacity:1}
.lcd,.lcdx{opacity:0;transition:opacity .4s}.online .lcd,.offline .lcdx{opacity:1}.lcdx{fill:#ff3b30}.offline .lcdx{animation:psblink 1.2s steps(1) infinite}.ufs .lcd,.ufs .lcdx{opacity:0}
${UFR.dead}
${UF.css}${UF.panelCss}.ctrls{display:flex;justify-content:center;gap:6px;margin-top:8px}.ctrls:empty{display:none}
.ctrls button{width:34px;height:34px;border-radius:50%;border:0;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;color:var(--primary-text-color);background:var(--secondary-background-color,rgba(127,127,127,.18));--mdc-icon-size:19px;padding:0}
.ctrls button.on{background:#4db2ff;color:#fff}.compact .ctrls{margin-top:4px}.compact .ctrls button{width:21px;height:21px;--mdc-icon-size:13px}
@keyframes psblink{0%,100%{opacity:1}50%{opacity:.25}}
@keyframes psbreath{50%{opacity:.45}}
.noanim *{animation:none!important}
.detail{margin-top:8px;padding:8px 10px;border-radius:12px;background:var(--ac-tile-bg,rgba(127,127,127,.09));font-size:12px;color:var(--primary-text-color)}
.detail.hint{color:var(--secondary-text-color);text-align:center}
.detail .dh{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:600;font-size:13px}
.detail .dg{display:grid;grid-template-columns:repeat(auto-fit,minmax(80px,1fr));gap:4px 10px;margin-top:6px;color:var(--secondary-text-color)}
.detail .dg b{display:block;color:var(--primary-text-color);font-weight:600}
.detail .btns{display:flex;gap:6px;margin-top:8px}
.detail button{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif)}
.detail button.on{background:#ffb300;color:#2a2112}
.detail button.hide{display:none}.detail button:disabled{opacity:.45;cursor:default}.detail button ha-icon{--mdc-icon-size:16px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact svg{margin-top:3px}.compact .tiles{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
`;

  const TILES = [['total', 'mdi:flash'], ['voltage', 'mdi:sine-wave'], ['poe', 'mdi:ethernet-cable'], ['links', 'mdi:lan-connect']];
  // UniFi: what Home Assistant knows of the switch itself, [tile, icon, option]
  const UF_TILES = [['devices', 'mdi:devices'], ['cpu', 'mdi:cpu-64-bit'], ['memory', 'mdi:memory'], ['cpu_temp', 'mdi:thermometer'], ['uptime', 'mdi:clock-outline'], ['firmware', 'mdi:package-up']];

  // Mission Critical: its battery and outlets, [tile, icon, option, unit, decimals]
  const UPS_TILES = [['charge', 'mdi:battery', 'charge', '%', 0], ['runtime', 'mdi:timer-sand', 'runtime'], ['power', 'mdi:flash', 'power', 'W', 0], ['input', 'mdi:power-plug', 'input_voltage', 'V', 0], ['output', 'mdi:sine-wave', 'output_voltage', 'V', 0], ['bypass', 'mdi:debug-step-over', 'bypass_voltage', 'V', 0], ['output_current', 'mdi:current-ac', 'output_current', 'A', 1], ['power_factor', 'mdi:angle-acute', 'power_factor', '', 2]];

  class ApplianceSwitchPoeCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        entity_voltage: 'sensor@voltage+one',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), m = ids.map((i) => /^switch\.(.+?)_(?:1|lan1)_(?:poe|extend)$/.exec(i)).find(Boolean);
      return { model: 'gps208', prefix: m ? m[1] : '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { model: 'gps208', show_status: true, show_total: true, show_voltage: true, show_poe: true, show_links: true, ...c };
      this._model = MODELS[this._c.model] || MODELS.gps208;
      const p = String(this._c.prefix || '').trim().replace(/^(sensor|switch)\./, '').replace(/_+$/, '');
      this._p = p;
      // entités dérivées du préfixe : liste suivie par applianceChanged (le préfixe seul n'est pas un identifiant d'entité)
      this._ports = [];
      const uf = this._model.uf;
      const at = this._model.at || 1; // number of the first PoE port
      const { first, sfp = 0 } = this._model, rj = this._model.poe + this._model.lan, d = first ? sfp : 0, cages = () => { for (let i = 1; i <= sfp; i++) { const n = (first ? 0 : rj) + i; this._ports.push({ ...this._mk('lan', n, `${n}`, `sfp_${i}`), sfp: i }); } };
      if (first) cages();
      for (let i = 1; uf && i <= rj; i++) this._ports.push(this._mk(i >= at && i < at + this._model.poe ? 'poe' : 'lan', i + d, `${i + d}`));
      for (let i = 1; !uf && i <= this._model.poe; i++) this._ports.push(this._mk('poe', i, `${i}`));
      for (let i = 1; !uf && i <= this._model.lan; i++) this._ports.push(this._mk('lan', i, `lan${i}`));
      if (!first) cages();
      const all = this._ports.flatMap((o) => [o.link, o.rx, o.tx, o.ext, o.poe, o.pw, o.cyc, o.adm, o.dev]).filter(Boolean);
      this._tot = this._c.entity_total_power || (p && !uf ? `sensor.${p}_total_power` : '');
      this._volt = this._c.entity_voltage || (p && !uf ? `sensor.${p}_voltage` : '');
      const c1 = this._c, list = (v) => (Array.isArray(v) ? v.slice(0, 2) : []);
      this._outs = list(c1.outlets); this._extra = this._model.ups ? [...UPS_TILES.map(([, , o]) => c1['entity_' + o]), ...this._outs, ...list(c1.outlets_power)].filter(Boolean) : [];
      this._ups = this._extra.length > 0;
      this._watch = { ids: [...all, this._c.entity, this._tot, this._volt, ...(uf ? [...UF_TILES.map(([k]) => this._c['entity_' + k]), this._c.entity_led, this._c.entity_reboot] : []), ...this._extra].filter(Boolean) };
      this._sel = this._sel && this._ports.some((o) => o.key === this._sel) ? this._sel : '';
      this._built = false;
      if (this._hass) this._render();
    }
    // entités d'un port : PoE (1…n) ou LAN (lan1…)
    _mk(kind, n, tag, id = `port_${n}`) {
      const p = this._p, e = (d, s) => (p ? `${d}.${p}_${tag}_${s}` : '');
      const own = Object((this._c.ports || {})[tag]); // `ports`: entities given port by port, first choice
      if (this._model.uf) {
        const u = (d, s) => (p ? `${d}.${p}_${id}_${s}` : ''), poe = kind === 'poe';
        return { kind, n, key: `${kind}${n}`, name: own.name, dev: own.device, link: own.link || u('sensor', 'link_speed'), rx: own.rx || u('sensor', 'rx'), tx: own.tx || u('sensor', 'tx'), ext: '', adm: own.port || (p ? `switch.${p}_${id}` : ''), // adm: the port itself, on or off
          poe: poe ? own.poe || u('switch', 'poe') : '', pw: poe ? own.power || u('sensor', 'poe_power') : '', cyc: poe ? own.power_cycle || u('button', 'power_cycle') : '' };
      }
      return { kind, n, key: `${kind}${n}`, link: e('sensor', 'link'), rx: e('sensor', 'rx'), tx: e('sensor', 'tx'), ext: e('switch', 'extend'),
        poe: kind === 'poe' ? e('switch', 'poe') : '', pw: kind === 'poe' ? e('sensor', 'power') : '' };
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._watch); this._hass = h; if (ch) this._render(); else if (this._built && this._sel) this._follow(); }
    // open port: its device has readings of its own (link speed, uptime), which are not in the list of followed entities
    _follow() { if (this._devHtml(this._ports.find((p) => p.key === this._sel)) !== this._dev) this._detail(this._root.getElementById('psdetail')); }
    _devHtml(o) { return o && o.dev ? UF.device(this._hass, String(o.dev), (k) => this._t(k), window.applianceLocale(this._c, this._hass), () => this._sel && this._follow(), o.name) : ''; }
    getCardSize() { return 4; }
    getGridOptions() { return { columns: 12, min_columns: 4, rows: 'auto', min_rows: 1 }; }

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? UF.t(l, k) ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { const s = this._st(id); if (!this._ok(s)) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || '').trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _on(id) { const s = this._st(id); return this._ok(s) && /^(on|true|1)$/i.test(String(s.state).trim()); }
    _more(id) { window.applianceMore(this, id); }

    // face avant : n ports PoE, un espace, puis les ports LAN. Repères : largeur variable × 100.
    _svg() {
      if (this._model.uf) return this._desk();
      const m = this._model, W = 40, M = 18, gap = 16, w = M * 2 + m.poe * W + gap + m.lan * W;
      const cell = (o, i, x) => `<g class="port ${o.kind}" data-k="${o.key}" transform="translate(${x} 0)">
        <rect class="selr" x="1" y="26" width="${W - 2}" height="58" rx="5"/>
        <circle class="led ll" cx="12" cy="36" r="2.4"/>${o.kind === 'poe' ? '<circle class="led pl" cx="28" cy="36" r="2.4"/>' : ''}
        <rect class="sock" x="7" y="44" width="26" height="22" rx="3"/><path class="pin" d="M11 47h18v2H11z"/><path class="pin" d="M12 56h16v1.6H12zM12 60h16v1.6H12z" opacity=".7"/>
        <text class="num" x="20" y="79">${o.kind === 'lan' ? 'LAN' + o.n : o.n}</text><rect x="0" y="22" width="${W}" height="64" fill="transparent"/></g>`;
      let x = M, out = '';
      this._ports.forEach((o, i) => { if (o.kind === 'lan' && o.n === 1) x += gap; out += cell(o, i, x); x += W; });
      return `<svg viewBox="0 0 ${w} 100" role="img" aria-label="${esc(this._c.name || this._t('name'))}">
        <rect x="2" y="6" width="${w - 4}" height="90" rx="9" fill="#2a2f36" stroke="#4a525b" stroke-width="1.5"/>
        <rect x="2" y="6" width="${w - 4}" height="14" rx="9" fill="#39404a"/><rect x="2" y="14" width="${w - 4}" height="6" fill="#39404a"/>
        <text x="${M}" y="16.5" font-family="sans-serif" font-size="8" font-weight="700" fill="#cfd6dd" letter-spacing=".6">PoE SWITCH · ${m.label}</text>
        <circle cx="${w - 16}" cy="13" r="2.4" class="led pwr" fill="#3ddc6a"/>
        <text x="${M + m.poe * W + gap / 2 + 0.5}" y="94" class="num" style="font-size:6.5px;opacity:.8">${esc(this._t('uplink'))}</text>
        ${out}</svg>`;
    }

    // UniFi: one socket, 34 × 29, with its lights and the plug of a port in use
    _sock(o) {
      return `<rect class="sock" width="34" height="29" rx="2.5"/><path${this._model.eth ? ' class="eth"' : ''} d="M3 9.5H10.5V3H23.5V9.5H31V26H3Z" fill="#101318"/>
        <path d="M7 26v-5m2.9 5v-5m2.9 5v-5m2.9 5v-5m2.9 5v-5m2.9 5v-5m2.9 5v-5m2.9 5v-5" stroke="#c9a24a" stroke-width="1.1"/>
        <g class="plug"><rect x="12.5" y="4.5" width="9" height="7" rx="1.2" fill="#aeb8c3"/><rect class="pb" x="4.5" y="10" width="25" height="15" rx="1.8" fill="url(#ps-ufplug)" stroke="#7f8a96" stroke-width=".6"/><path d="M7.5 10.6v5M10 10.6v5M12.5 10.6v5M15 10.6v5M19 10.6v5M21.5 10.6v5M24 10.6v5M26.5 10.6v5" stroke="#b08d3c" stroke-width=".8" opacity=".7"/><rect x="9.5" y="12.4" width="15" height="11.2" rx="2.4" fill="#2f6fc4"/><path d="M12 15.6h10M12 18h10M12 20.4h10" stroke="#1c4c8f" stroke-width="1"/></g>
        <rect class="led ll" x="25.3" y="2.6" width="6.2" height="4.6" rx=".9"/>${o.kind === 'poe' ? '<rect class="led pl" x="2.5" y="2.6" width="6.2" height="4.6" rx=".9"/>' : ''}
        <g class="shut"><circle cx="17" cy="16" r="9" fill="#59626d" stroke="#fff" stroke-width="1.6"/><path d="M11.5 21.5L22.5 10.5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></g>`;
    }

    _desk() {
      const m = this._model;
      return UFR.front(m.desk, { id: 'ps', ports: this._ports, name: (o) => esc(this._name(o)), title: esc(this._c.name || this._t('name')), eth: m.eth, ups: m.ups, bat: this._ups, sn: m.sn, uplink: esc(this._t('uplink')) });
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="pstitle"></div><div class="badge" id="psbadge"></div></div>
        ${this._svg()}
        ${this._model.uf ? '<div class="ctrls" id="psctrls"></div>' : ''}<div class="detail hint" id="psdetail"></div>
        <div class="tiles">${[...TILES, ...(this._model.uf ? UF_TILES : []), ...(this._ups ? UPS_TILES : [])].map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      root.querySelectorAll('.port').forEach((g) => g.addEventListener('click', () => {
        this._sel = this._sel === g.dataset.k ? '' : g.dataset.k;
        this._render();
      }));
      // small sockets on a phone: a tap beside a port picks the nearest one
      const svg = root.querySelector('svg');
      if (this._model.uf) svg.addEventListener('click', (e) => { const g = !e.target.closest('.port') && UF.near(svg, '.port', e, 24); if (g) { this._sel = g.dataset.k; this._render(); } });
      root.getElementById('psdetail').addEventListener('click', (e) => {
        const b = e.target.closest('[data-step],[data-more],[data-close]'); if (!b) return;
        if ('close' in b.dataset) { this._sel = ''; this._render(); return; }
        if (b.dataset.more) { this._more(b.dataset.more); return; }
        const at = this._ports.findIndex((p) => p.key === this._sel), n = this._ports.length, step = Number(b.dataset.step);
        this._sel = this._ports[(at + step + n) % n].key; this._render();
        root.querySelector(`#psdetail [data-step="${step}"]`).focus({ preventScroll: true });
      });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ total: this._tot, voltage: this._volt }[el.dataset.k] || this._c['entity_' + ((this._ups && UPS_TILES.find((t) => t[0] === el.dataset.k)) || [, , el.dataset.k])[2]])));
      root.querySelectorAll('.outl').forEach((g) => g.addEventListener('click', (e) => { e.stopPropagation(); if (this._outs[g.dataset.i]) this._more(this._outs[g.dataset.i]); }));
      root.getElementById('psctrls')?.addEventListener('click', (e) => {
        const b = e.target.closest('button'), id = b && this._c['entity_' + b.dataset.k]; if (!id) return;
        if (b.dataset.k === 'led') this._hass.callService('homeassistant', 'toggle', { entity_id: id });
        else if (window.confirm(`${this._t('restart')} – ${this._c.name || this._model.label}?`)) this._hass.callService('button', 'press', { entity_id: id });
      });
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _name(o) { return o.kind === 'lan' && !this._model.uf ? `LAN ${o.n}` : `${this._t('port')} ${o.n}${o.sfp ? ` (${this._model.sn ? this._model.sn[o.sfp - 1] : `SFP ${o.sfp}`})` : ''}${o.name ? ` · ${o.name}` : ''}`; }
    // liaison : texte d'état, vitesse numérique (Mbit/s) → « 1 G », sinon l'état tel quel
    _link(o) {
      if (this._off) return { up: false, txt: this._t('down') };
      const s = this._st(o.link), a = this._st(o.adm);
      if (a && a.state === 'off') return { up: false, txt: this._t('off'), adm: false }; // the port is switched off
      if (this._model.uf && !this._ok(s) && this._pw(o) > 0.05) return { up: true, txt: this._t('up') }; // no link speed, but the port powers a device
      if (!this._ok(s)) return { up: false, txt: '--' };
      const raw = String(s.state).trim(), n = parseFloat(raw.replace(',', '.'));
      if (isFinite(n) && /^[\d.,]+$/.test(raw)) return { up: n > 0, n, txt: n <= 0 ? this._t('down') : n >= 1000 ? `${this._fmt(n / 1000, 1)} G` : `${this._fmt(n)} M` };
      const up = !DOWN_RE.test(raw);
      return { up, txt: /^(on|up|true|connected|link)$/i.test(raw) ? this._t('up') : /^(off|down|false)$/i.test(raw) ? this._t('down') : raw };
    }
    // power of a port; nothing while the switch is offline (its sensors keep their last value)
    _pw(o) { return this._off ? NaN : this._num(o.pw); }
    // PoE of a port: its switch, or on UniFi (where that switch is disabled by default) the power it delivers
    _poe(o) { return this._off || !o.poe ? false : this._model.uf && !this._ok(this._st(o.poe)) ? this._pw(o) > 0.05 : this._on(o.poe); }
    _traffic(o) { const a = this._num(o.rx), b = this._num(o.tx); return (isNaN(a) ? 0 : a) + (isNaN(b) ? 0 : b); }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const uf = this._model.uf, main = this._st(c.entity);
      const known = this._watch.ids.some((i) => this._ok(this._st(i)));
      const key = !uf ? '' : c.entity ? UF.key(main, this._st(c.entity_reboot), this._st(c.entity_firmware)) : known ? 'connected' : 'unavailable';
      this._off = uf && c.entity ? UF.base(key) !== 'online' : this._ok(main) && OFFLINE_RE.test(String(main.state).trim());
      let up = 0, poeOn = 0, sum = NaN;
      this._ports.forEach((o) => {
        const g = r.querySelector(`.port[data-k="${o.key}"]`); if (!g) return;
        const l = this._link(o), pw = this._pw(o), poe = this._poe(o), act = poe && (isNaN(pw) ? l.up : pw > 0.05), tr = this._traffic(o);
        const blind = uf && !this._ok(this._st(o.rx)) && !this._ok(this._st(o.tx)); // rates not known: a port in use blinks slowly
        if (!isNaN(pw)) sum = (sum || 0) + pw;
        if (l.up) up++; if (poe) poeOn++;
        g.classList.toggle('up', l.up); g.classList.toggle('poe', poe); g.classList.toggle('act', act); g.classList.toggle('traf', l.up && (tr > 0 || blind));
        g.classList.toggle('slow', l.n > 0 && l.n < 1000); g.classList.toggle('fast', l.n > 1000); g.classList.toggle('adm0', l.adm === false);
        g.classList.toggle('sel', this._sel === o.key);
        g.style.setProperty('--tr', blind ? `${1.3 + (o.n * 7 % 5) * .17}s` : `${Math.max(.15, Math.min(1.4, 1.4 - Math.log10(1 + tr) * .45)).toFixed(2)}s`);
        g.classList.toggle('dim', !known);
      });
      card.className = `${uf ? UF.base(key) : this._off ? 'offline' : known ? 'online' : 'unavailable'}${uf ? ' uf' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      if (uf) this._device(key);
      r.getElementById('pstitle').textContent = c.name || this._t('name');
      const lcd = r.getElementById('psup'); if (lcd) lcd.textContent = up; // screen of the rack models: ports up
      const badge = r.getElementById('psbadge'); badge.textContent = uf && !/^(connected|disconnected)$/.test(key) ? this._t(key) : this._off ? this._t('offline') : known ? `${up}/${this._ports.length} ${this._t('up').toLowerCase()}` : this._t('unavailable'); badge.style.display = c.show_status === false ? 'none' : '';
      this._detail(r.getElementById('psdetail'));
      const power = this._ups && this._battery(key, badge);
      const sums = uf && !this._tot, tot = sums ? sum : this._num(this._tot), byPort = this._p || c.ports;
      const vol = this._num(this._volt);
      const V = {
        total: [this._tot || (sums && this._ports.some((o) => this._st(o.pw))), // kept while the switch is offline, so that the card keeps its height
          this._fmt(tot, tot < 10 ? 1 : 0), this._unit(this._tot, 'W'), 'show_total'],
        voltage: [this._volt, this._fmt(vol, 1), this._unit(this._volt, 'V'), 'show_voltage'],
        poe: [this._model.poe && byPort, `${poeOn}/${this._model.poe}`, '', 'show_poe'],
        links: [byPort, `${up}/${this._ports.length}`, '', 'show_links'],
      };
      if (uf) {
        const num = (k, u, d = 0) => { const id = c['entity_' + k]; V[k] = [this._st(id), this._fmt(this._num(id), d), this._unit(id, u)]; };
        num('devices', ''); num('cpu', '%'); num('memory', '%'); num('cpu_temp', '°C');
        Object.assign(V, power);
        V.uptime = [this._st(c.entity_uptime), window.applianceUptime(this._st(c.entity_uptime), window.applianceLocale(c, this._hass)), ''];
        V.firmware = [this._st(c.entity_firmware), UF.firmware(this._st(c.entity_firmware))[1], ''];
      }
      r.querySelectorAll('.tile:not(.extra)').forEach((el) => {
        const [id, val, unit, opt] = V[el.dataset.k];
        el.classList.toggle('hide', !id || c[opt] === false);
        el.querySelector('.lbl').textContent = this._l(el.dataset.k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }

    // Mission Critical: mains or battery (from the input voltage), charge, outlets. Shown as long as Home Assistant has their values, but not on a switch that is offline
    _battery(key, badge) {
      const c = this._c, r = this._root, run = key !== 'disconnected' && key !== 'unavailable', num = (k) => (run ? this._num(c['entity_' + k]) : NaN), lim = (v, d) => (v == null || v === '' ? d : Number(v));
      const ch = num('charge'), vin = num('input_voltage'), out = vin < lim(c.mains_min, 80), low = ch < lim(c.battery_low, 20), st = out ? (low ? 'low_battery' : 'on_battery') : '';
      const cl = this._card.classList, set = (k, on) => cl.toggle(k, on);
      set('nobat', isNaN(ch)); set('mains', vin >= lim(c.mains_min, 80)); set('onbat', out); set('lowbat', low);
      this._card.style.setProperty('--chg', isNaN(ch) ? 0 : Math.max(0, Math.min(100, ch)));
      const bt = r.getElementById('psbat'); if (bt) bt.textContent = isNaN(ch) ? '--' : `${this._fmt(ch)}%`;
      if (st && key === 'connected') badge.textContent = this._t(st);
      r.querySelectorAll('.outl').forEach((g) => {
        const i = g.dataset.i, id = this._outs[i], v = run && id ? String((this._st(id) || {}).state) : '', w = run ? window.applianceWatts(this._st((c.outlets_power || [])[i])) : NaN;
        g.setAttribute('class', `outl ${v === 'on' || v === 'off' ? v : id ? 'gone' : 'none'}${v !== 'off' && w > .5 ? ' pow' : ''}`);
        g.querySelector('title').textContent = [id && ((this._st(id) || {}).attributes || {}).friendly_name, isNaN(w) ? '' : `${this._fmt(w)} W`].filter(Boolean).join(' · ');
      });
      const u = this._unit(c.entity_runtime, 's').toLowerCase(), rt = this._num(c.entity_runtime), m = Math.round(u === 'h' ? rt * 60 : u === 'min' ? rt : rt / 60);
      return Object.fromEntries(UPS_TILES.map(([k, , o, unit, d]) => [k, [c['entity_' + o], k === 'runtime' ? (isNaN(m) ? '--' : m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`) : this._fmt(this._num(c['entity_' + o]), d), k === 'runtime' ? '' : this._unit(c['entity_' + o], unit)]]));
    }

    // UniFi: state of the switch, its light, a newer firmware, and the buttons of its LED light and restart
    _device(key) {
      const c = this._c, led = this._st(c.entity_led), on = !!led && led.state === 'on', box = this._root.getElementById('psctrls');
      UF.show(this._card, key); UF.led(this._card, led); this._card.classList.toggle('dead', key === 'disconnected'); this._card.classList.toggle('lit', key !== 'disconnected' && /^o/.test(UF.base(key))); this._card.classList.toggle('fwnew', UF.firmware(this._st(c.entity_firmware))[0]);
      const btns = c.show_controls === false ? [] : [['led', on ? 'mdi:led-on' : 'mdi:led-off', on, led], ['reboot', 'mdi:restart', false, this._st(c.entity_reboot)]].filter((b) => b[3]);
      const html = btns.map(([k, icon, lit]) => { const l = esc(this._l(k === 'reboot' ? 'restart' : k)); return `<button class="${lit ? 'on' : ''}" data-k="${k}" title="${l}" aria-label="${l}"${key === 'unavailable' ? ' disabled' : ''}><ha-icon icon="${icon}"></ha-icon></button>`; }).join('');
      if (box._html !== html) { box._html = html; box.innerHTML = html; }
    }

    // détail du port sélectionné : liaison, PoE, puissance, débits, boutons PoE / Extend
    _detail(box) {
      const o = this._ports.find((p) => p.key === this._sel);
      if (!o) { box.className = 'detail hint'; box.textContent = this._t('hint'); return; }
      const l = this._link(o), pw = this._pw(o), rx = this._num(o.rx), tx = this._num(o.tx), poe = this._poe(o), ext = o.ext ? this._on(o.ext) : false;
      const uf = this._model.uf, has = (id) => !uf || !!this._st(id); // UniFi: only what Home Assistant has for this port
      const name = this._name(o);
      const cy = this._st(o.cyc), canCycle = !this._off && !!cy && cy.state !== 'unavailable'; // "unknown": never pressed yet
      box.className = 'detail';
      const btn = (a, k) => `<button type="button" class="udb" ${a} title="${esc(this._t(k))}" aria-label="${esc(this._t(k))}">${UF.sign(k)}</button>`;
      this._dev = this._devHtml(o);
      box.innerHTML = `${uf ? `<div class="udh">${btn('data-step="-1"', 'p_prev')}<span>${esc(name)}</span><i>${esc(l.txt)}</i>${btn('data-step="1"', 'p_next')}${btn('data-close', 'p_close')}</div>${this._dev}` : `<div class="dh"><span>${esc(name)}</span><span>${esc(l.txt)}</span></div>`}
        <div class="dg">${o.kind === 'poe' && (has(o.poe) || has(o.pw)) ? `<div>PoE<b>${esc(this._t(poe ? 'on' : 'off'))}</b></div><div>${esc(this._t('power'))}<b>${this._fmt(pw, pw < 10 ? 1 : 0)} ${esc(this._unit(o.pw, 'W'))}</b></div>` : ''}
          ${has(o.rx) || has(o.tx) ? `<div>↓ rx<b>${this._fmt(rx, 1)} ${esc(this._unit(o.rx, ''))}</b></div><div>↑ tx<b>${this._fmt(tx, 1)} ${esc(this._unit(o.tx, ''))}</b></div>` : ''}</div>
        <div class="btns"><button id="bpoe" class="${poe ? 'on' : ''}${o.poe && this._st(o.poe) ? '' : ' hide'}"><ha-icon icon="mdi:flash"></ha-icon>PoE ${esc(this._t(poe ? 'on' : 'off'))}</button>${cy ? `<button id="bcyc"${canCycle ? '' : ' disabled'}><ha-icon icon="mdi:restart"></ha-icon>${esc(this._t('restart'))}</button>` : ''}
          <button id="bext" class="${ext ? 'on' : ''}${o.ext && this._st(o.ext) ? '' : ' hide'}"><ha-icon icon="mdi:arrow-expand-horizontal"></ha-icon>${esc(this._t('extend'))} ${esc(this._t(ext ? 'on' : 'off'))}</button></div>`;
      const sw = (id, ask) => () => {
        const on = this._on(id);
        if (ask && on && !window.confirm(this._t('confirm_off').replace('{port}', name))) return;
        this._hass.callService('switch', on ? 'turn_off' : 'turn_on', { entity_id: id });
      };
      if (o.poe) box.querySelector('#bpoe').addEventListener('click', sw(o.poe, true));
      const cyc = box.querySelector('#bcyc');
      if (cyc) cyc.addEventListener('click', () => { if (window.confirm(this._t('confirm_restart').replace('{port}', name))) this._hass.callService('button', 'press', { entity_id: o.cyc }); });
      if (o.ext) box.querySelector('#bext').addEventListener('click', sw(o.ext, false));
    }
  }
  customElements.define(TAG, ApplianceSwitchPoeCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSwitchPoeCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => { this._c = e.detail.value; this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true })); });
        this.appendChild(this._form);
      }
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } }, { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'gps208', selector: { select: { mode: 'dropdown', options: Object.entries(MODELS).map(([value, m]) => ({ value, label: `${m.label} (${[[m.poe, 'PoE'], [m.lan, 'LAN'], [(m.sfp || 0) - (m.q || 0), 'SFP'], [m.q, 'QSFP']].filter(([n]) => n > 0).map((p) => p.join(' ')).join(' + ')})` })) } } },
        { name: 'prefix', selector: { text: {} } },
        { name: 'entity', selector: { entity: {} } }, { name: 'ports', selector: { object: {} } },
        ...((MODELS[this._c.model] || {}).uf ? [...UF_TILES.map(([k]) => [k, k === 'firmware' ? 'update' : 'sensor']), ['led', 'light'], ['reboot', 'button']].map(([k, domain]) => ({ name: 'entity_' + k, selector: { entity: { domain } } })) : []),
        ...((MODELS[this._c.model] || {}).ups ? [...UPS_TILES.map(([, , o]) => ({ name: 'entity_' + o, selector: { entity: { domain: 'sensor' } } })), ...[['outlets', 'switch'], ['outlets_power', 'sensor']].map(([name, domain]) => ({ name, selector: { entity: { domain, multiple: true } } })),
          ...[['battery_low', 100, 20, '%'], ['mains_min', 250, 80, 'V']].map(([name, max, def, unit_of_measurement]) => ({ name, default: def, selector: { number: { min: 0, max, step: 1, mode: 'box', unit_of_measurement } } }))] : []),
        { name: 'entity_total_power', selector: { entity: { domain: 'sensor' } } }, { name: 'entity_voltage', selector: { entity: { domain: 'sensor' } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('compact', false), bool('animations'), bool('show_total'), bool('show_voltage'), bool('show_poe'), bool('show_links')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => { const l = window.applianceLang(T, this._c, this._hass); return T[l][`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass); };
    }
  }
  customElements.define(TAG + '-editor', ApplianceSwitchPoeCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Switch PoE (SSCPOE / Steamemo GPS208, GPS204V, GPS105S, UniFi USW) : face avant avec ports, LED de liaison et PoE, puissance, débits ; un clic sur un port le détaille et pilote son PoE.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/poe-switch.md',
  });
})();
