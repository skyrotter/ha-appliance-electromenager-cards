/* « Door access » card — custom:appliance-door-access-card
 * A door with its reader or hub: door open or closed, lock, access granted or refused, doorbell, lock rule, lockdown and evacuation.
 * Display only, on purpose: it never locks, unlocks or opens anything, not even with tap_action, hold_action, extra_controls or a menu in
 * a tile, and it does not open the details of an entity that could. Lock and door are only shown as known when an entity reports them. */
(() => {
  const TAG = 'appliance-door-access-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n door_access*/{};

  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`), lost = (v) => v === 'unavailable' || v === 'unknown';
  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);
  const own = (o, k) => (o && Object.hasOwn(o, k || '') ? o[k] : undefined), f2 = (n) => +n.toFixed(2);
  // entities with nothing to press in their details
  const READ = /^(binary_sensor|sensor|event|image)\./;

  /* ---- drawing kit ---- */
  const DOWN = 'x2="0" y2="1"', lg = (id, st, dir = '') => `<linearGradient id="da-${id}" ${dir}>${st.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
  const rr = (x, y, w, h, r, a) => `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx="${r}" ${a}/>`;
  const say = (x, y, t, size, fill, a = '') => `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="middle" ${a}>${t}</text>`;
  const L = 68, R = 188, DT = 26, DB = 262, CX = 284, CY = 142; // door leaf; middle of the reader

  /* ---- readers and hubs: straight from the front, in mm, sizes of the data sheets (docs: t = top left of the front) ---- */
  // shadow on the wall, body, thin rim and a light edge at the top
  const slab = (w, h, r, fill, rim, glass) => `${rr(0, 0, w, h, r, `class="da-body" fill="${rim}"`)}${rr(glass, glass, w - 2 * glass, h - 2 * glass, Math.max(.5, r - glass), `fill="url(#da-${fill})"`)}`;
  const edge = (w, h, r, g, c, o) => rr(g, g, w - 2 * g, h - 2 * g, Math.max(.5, r - g), `fill="none" stroke="${c}" stroke-opacity="${o}" stroke-width=".35"`);
  // light bar: a dark slot, the light, its bright core
  const bar = (x, y, w, h, c, white) => `${rr(x - .25, y - .25, w + .5, h + .5, h / 2 + .25, `fill="${white ? '#aab1b6' : '#0b0d0e'}"`)}${rr(x, y, w, h, h / 2, `class="led" style="--own:${c}"`)}${rr(x + .8, y + h * .3, w - 1.6, h * .34, h * .17, 'class="core"')}`;
  const sheen = (w, h, r, id, o) => `<clipPath id="da-${id}">${rr(0, 0, w, h, r, '')}</clipPath><path clip-path="url(#da-${id})" d="M0 0H${w}L0 ${f2(h * .62)}Z" fill="#fff" opacity="${o}"/>`;
  const SKIN = lg('k', [[0, '#464d4f'], [.5, '#3b4143'], [1, '#34393b']], DOWN) + lg('w', [[0, '#fafbfc'], [.5, '#f5f6f8'], [1, '#eceff1']], DOWN) + lg('km', [[0, '#444'], [.5, '#3b3b3b'], [1, '#333']], DOWN);

  const SMALL = (w) => `${slab(40, 93, 6.2, w ? 'w' : 'k', w ? '#fdfdfd' : '#2b2f31', 1.1)}${edge(40, 93, 6.2, 1.1, w ? '#a9b0b5' : '#7f888c', w ? .7 : .55)}${sheen(40, 93, 6.2, 'c1', w ? .1 : .015)}${bar(7.4, 83, 25.2, 2.1, w ? '#6cceff' : '#82cbff', w)}`;

  const DOTS = (s, r) => [-1, 0, 1].flatMap((x) => [-1, 0, 1].map((y) => `<circle cx="${f2(x * s)}" cy="${f2(y * s)}" r="${r}" fill="#dbe4f2" stroke="none"/>`)).join('');
  const ICO5 = [[11.9, '<rect x="-1.4" y="-1.1" width="2.8" height="2.2" rx=".35"/><path d="M-.8 -.5H.8"/>'], [16, '<rect x="-.8" y="-1.3" width="1.6" height="2.6" rx=".35"/><path d="M-.2 .8H.2"/>'], [20.2, '<rect x="-.4" y="-1.3" width="1.6" height="2.6" rx=".35"/><path d="M-.6 -.9Q-1.6 -.4 -1.5 .5L-.6 1.3"/>'], [24.3, '<rect transform="rotate(28)" x="-.75" y="-1.2" width="1.5" height="2.4" rx=".35"/><path d="M-1.4 -.2L-.6 -1.3M1.4 .2L.6 1.3"/>'], [28.5, DOTS(.95, .36)]];
  const PRO = (g2) => (w) => `<defs>${lg('p1', [[0, '#17191b'], [.3, '#060708'], [.62, '#0a1220'], [1, '#2a3d6b']], DOWN)}${lg('p2', [[0, '#61a5e4'], [1, '#165fcb']], DOWN)}${lg('p3', [[0, '#363c3d'], [.45, '#292d2e'], [1, '#1f2122']], DOWN)}${lg('p4', [[0, '#e0e0e2'], [1, '#d6d7d9']], DOWN)}${lg('p5', [[0, '#2b3345'], [1, '#1d2f57']], DOWN)}</defs>
${slab(40.4, 160, 4.5, w ? 'p4' : 'p3', w ? '#f6f7f8' : '#303435', .95)}${edge(40.4, 160, 4.5, .95, w ? '#7b8286' : '#0c0d0d', w ? .75 : .9)}
<circle cx="6" cy="10" r=".5" fill="#050505"/><circle cx="34.1" cy="10" r=".5" fill="#050505"/>
<circle cx="20.2" cy="10" r="4.2" fill="${w ? '#6b6c70' : '#2c3031'}"/><circle cx="20.2" cy="10" r="2.7" fill="${w ? '#7b7c82' : '#3a3f42'}"/><circle cx="20.2" cy="10" r="1.9" fill="${w ? '#5c5e66' : '#23262b'}"/><circle cx="20.2" cy="10" r="1" fill="#16181d"/><path d="M18.6 8.9A2 2 0 0 1 20.6 8" fill="none" stroke="#7f93e8" stroke-width=".45" stroke-linecap="round" opacity=".7"/><circle cx="20.7" cy="9.6" r=".25" fill="#dfe6ff"/>
${g2 && !w ? '<path d="M28 9.2H28.5M28 11.2H28.5" stroke="#6a7072" stroke-width=".35"/>' : rr(27.05, 7.4, 2.45, 5.2, 1.2, `fill="${w ? '#38393c' : '#232627'}" stroke="${w ? '#a5a7aa' : '#151718'}" stroke-width=".2"`)}
${rr(7.35, 24.6, 25.7, 115.6, 1.5, 'class="glass" fill="url(#da-p1)"')}
<g class="page">${say(20.2, 47.6, '', 3.1, '#e6e8ea', 'class="nm" font-weight="700"')}
${rr(12, 59.8, 16.4, 37.6, 8.2, 'fill="url(#da-p5)"')}<g fill="none" stroke-width=".55" stroke-linecap="round" stroke-linejoin="round" stroke="#d9dde2"><path d="M18.2 72.8L20.2 70.8L22.2 72.8"/><path d="M18.2 75L20.2 73L22.2 75" opacity=".75"/><path d="M18.2 77.2L20.2 75.2L22.2 77.2" opacity=".5"/></g>
<circle cx="20.2" cy="89.2" r="8.2" fill="url(#da-p2)"/><path d="M17.1 92.3Q17.9 91.6 17.9 88.9Q17.9 86 20.2 86T22.5 88.9Q22.5 91.6 23.3 92.3M20.2 85.8V85.3" fill="none" stroke="#e9eaec" stroke-width="1.35"/><path d="M19 92.3H21.4Q21.2 93.2 20.2 93.2T19 92.3Z" fill="#e9eaec"/>
${say(20.2, 112, 'NFC', 2.6, '#dfe3e9', 'font-weight="600"')}<g fill="none" stroke="#dfe3e9" stroke-width=".4" stroke-linecap="round"><path d="M16.4 109.2Q15 111 16.4 113M24 109.2Q25.4 111 24 113M15.2 108.2Q13.2 111 15.2 114M25.2 108.2Q27.2 111 25.2 114"/></g>
${rr(9.1, 124, 22.2, 6.4, 3.2, 'fill="#4d566b"')}<g transform="translate(14.2 127.2)">${DOTS(.8, .3)}</g>${say(21.7, 128.1, 'Unlock PIN', 2.1, '#eef0f3', 'font-weight="600"')}
<g fill="none" stroke="#dbe4f2" stroke-width=".28" stroke-linecap="round">${ICO5.map(([x, d]) => `<g transform="translate(${x} 135.3)">${d}</g>`).join('')}</g></g>
<path d="${w ? 'M7.35 26.1A1.5 1.5 0 0 1 8.85 24.6H31.55A1.5 1.5 0 0 1 32.8 25.4L24 74L7.35 124Z' : 'M7.35 26.1A1.5 1.5 0 0 1 8.85 24.6H31.55A1.5 1.5 0 0 1 33.05 26.1V60L7.35 87Z'}" fill="#fff" opacity=".05"/>${bar(7.7, 149.3, 25, 2.2, w ? '#0cb0ff' : g2 ? '#53cdf7' : '#00c8ff', w)}`;

  const NINE = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '\u00d7', '0', '\u2713'];
  const sign = (t, x, y, c, s, a) => (t === '\u00d7' ? `<path d="M${x - s} ${y - s}L${x + s} ${y + s}M${x + s} ${y - s}L${x - s} ${y + s}" stroke="${c}" stroke-width="${f2(s * .34)}" fill="none" stroke-linecap="round"/>` : t === '\u2713' ? `<path d="M${f2(x - s * 1.2)} ${y}L${f2(x - s * .3)} ${f2(y + s * .9)}L${f2(x + s * 1.3)} ${f2(y - s)}" stroke="${c}" stroke-width="${f2(s * .34)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>` : say(x, f2(y + s * 1.22), t, f2(s * 3.4), c, a));
  const FLEX = (w) => `${slab(88, 88, 10, w ? 'f2' : 'f1', w ? '#fafbfb' : '#262727', 1)}${edge(88, 88, 10, 1, w ? '#6d7478' : '#101010', w ? .8 : .9)}<defs>${lg('f1', [[0, '#454646'], [.5, '#3f3f40'], [1, '#393a3a']], DOWN)}${lg('f2', [[0, '#eaebed'], [1, '#e5e7e9']], DOWN)}</defs>${sheen(88, 88, 10, 'c2', w ? .12 : .03)}
<g class="keys">${NINE.map((t, i) => sign(t, [21.7, 44, 66.3][i % 3], [12.7, 27.1, 41.8, 56.2][Math.floor(i / 3)], '#fff', 1.85, 'stroke="#fff" stroke-width=".22"')).join('')}</g>${bar(31.3, 79.3, 25.5, 2.4, '#08bdff', w)}`;

  // keypad with fingerprint: a little narrower at the top; the face ends in round corners above a darker foot
  const FINGER = (w) => {
    const top = 'M8 0H37Q43.6 0 43.9 6L45 109', face = `${top}Q45 115.8 38.5 115.8H6.5Q0 115.8 0 109L1.1 6Q1.4 0 8 0Z`;
    return `<defs>${lg('g1', w ? [[0, '#f2f3f4'], [1, '#f4f5f7']] : [[0, '#6c6c6c'], [.5, '#666'], [1, '#5c5c5d']], DOWN)}${lg('g2', w ? [[0, '#aeb0b2'], [.12, '#c3c5c7'], [.88, '#c3c5c7'], [1, '#aeb0b2']] : [[0, '#262626'], [.12, '#3a3a3a'], [.88, '#383838'], [1, '#242424']])}<radialGradient id="da-g3" cy=".46" r=".56"><stop offset="0" stop-color="${w ? '#e9ebec' : '#747474'}"/><stop offset=".6" stop-color="${w ? '#eceeef' : '#4b4b4b'}"/><stop offset="1" stop-color="${w ? '#dfe2e4' : '#333'}"/></radialGradient>${lg('g4', w ? [[0, '#cfd2d4'], [.11, '#c6c9cb'], [.12, '#b4b8ba'], [.3, '#c3c6c8'], [.6, '#e6e8ea'], [1, '#f0f2f4']] : [[0, '#2c2c2c'], [.11, '#262626'], [.12, '#020202'], [.32, '#060606'], [.6, '#202021'], [1, '#2a2a2b']], DOWN)}${lg('g5', [[0, '#000', .34], [.08, '#000', 0], [.92, '#000', 0], [1, '#000', .34]])}</defs>
<path class="da-body" d="${top}L43.7 119.5Q43 126.2 36.5 126.200H8.500Q2 126.2 1.3 119.500L0 109L1.1 6Q1.4 0 8 0Z" fill="url(#da-g2)"/><path d="${face}" fill="url(#da-g1)" stroke="${w ? '#fff' : '#7d7d7d'}" stroke-width=".25"/>
<g class="keys">${NINE.map((t, i) => { const x = [9.7, 22.5, 35.3][i % 3], y = [8.7, 21.8, 34.9, 48.4][Math.floor(i / 3)]; return `<circle cx="${x}" cy="${y}" r="4.7" fill="url(#da-g3)" stroke="${w ? '#777c80' : '#0d0d0d'}" stroke-width="${w ? .28 : .5}"/>${sign(t, x, y - .1, '#fff', .98, 'stroke="#fff" stroke-width=".16"')}`; }).join('')}<path d="M21.8 24.300H23.2" stroke="${w ? '#aeb3b6' : '#1c1c1c'}" stroke-width=".5" stroke-linecap="round"/></g>
${rr(8.4, 67.1, 28, 35, 1.8, 'fill="url(#da-g4)"')}${rr(8.4, 67.1, 28, 35, 1.8, `fill="url(#da-g5)" opacity="${w ? .3 : 1}"`)}<path d="M9.9 90.700Q22.4 86.8 34.9 90.7" fill="none" stroke="#fff" stroke-opacity="${w ? .9 : .3}" stroke-width=".7" stroke-linecap="round"/>
<ellipse cx="22.4" cy="97.4" rx="7.4" ry="3.4" fill="${w ? '#e6e8ea' : '#2f2f30'}" stroke="${w ? '#d3d6d9' : '#181818'}" stroke-width=".35"/>${bar(8.4, 107.9, 28.2, 2.2, w ? '#8fbaff' : '#86a4ff', w)}`;
  };
  const RETRO = (w) => `${slab(45, 117, 6, w ? 'w' : 'km', w ? '#d8dcdf' : '#2f2f2f', .25)}${bar(10, 102, 25.2, 2.4, '#7490ff', w)}`;
  const ULTRA = () => `<defs>${lg('u1', [[0, '#eef0f1'], [.6, '#f3f4f5'], [1, '#f8f9fa']], DOWN)}</defs>${slab(45, 126, 6.8, 'u1', '#dfe3e5', .25)}${bar(9.8, 114, 25.2, 2.1, '#00aeff', true)}`;
  // no light on the front: it shines on the wall from behind the rounded body
  const LITE = () => `<defs>${lg('t1', [[0, '#eef0f1'], [.5, '#e7e9eb'], [1, '#eceeef']])}<filter id="da-t3"><feGaussianBlur stdDeviation="1.3"/></filter><clipPath id="da-t4">${rr(0, 0, 40, 94.9, 20, '')}</clipPath></defs>${rr(-.2, -.2, 40.4, 95.3, 20.2, 'class="led back" style="--own:#3a6cff"')}${slab(40, 94.9, 20, 't1', '#e3e6e8', .2)}<g clip-path="url(#da-t4)" fill="none" filter="url(#da-t3)">${rr(3, 3, 34, 88.9, 17, 'stroke="#fcfdfd" stroke-width="3.5"')}${rr(-.3, -.3, 40.6, 95.5, 20.3, 'stroke="#b4babe" stroke-width="1.8"')}</g>`;

  /* hubs: printed words and lines in pale grey, small holes with a light behind them */
  const INK = '#a9afb4', word = (x, y, t, s = 1.9, a = 'end', c = INK) => `<text x="${x}" y="${f2(y + s * .36)}" font-size="${s}" fill="${c}" text-anchor="${a}">${t}</text>`;
  const HUB = lg('h1', [[0, '#f7f8f9'], [.5, '#f5f6f8'], [1, '#f9fafb']], DOWN) + lg('h2', [[0, '#a3a5a7'], [.5, '#b3b4b6'], [1, '#a6a8aa']]) + lg('h4', [[0, '#eceeef'], [.5, '#fafafa'], [1, '#eef0f1']]) + lg('h5', [[0, '#b5b7b8'], [.4, '#a2a4a5'], [1, '#aeb0b1']], DOWN) + lg('h6', [[0, '#fff'], [1, '#e6e8e9']], DOWN) + lg('h7', [[0, '#c9ccce'], [.35, '#e9ebec'], [1, '#f2f3f4']]) + lg('h8', [[0, '#c9cccd'], [1, '#e4e6e7']], DOWN);
  const lamp = (x, y, k = '', r = .85) => `<circle class="hl ${k}" cx="${x}" cy="${y}" r="${r}"/>`, dot = (x, y, r, c = '#19a7ff') => `<circle class="led" style="--own:${c}" cx="${x}" cy="${y}" r="${r}"/>`, hole = (x, y, r = .75) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#141618"/>`;
  const ink = (x, y, d, s = 1, w = .28) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
  const SIGN = { power: '<path d="M-.7 -.8A1.15 1.15 0 1 0 .7 -.8M0 -1.3V-.1"/>', again: '<path d="M.5 1.1A1.25 1.25 0 1 1 1.2 -.2M.7 -.7L1.2 -.1L1.8 -.6"/>', bolt: '<path d="M.5 -1.4L-.9 .3H.2L-.5 1.4L.9 -.3H-.2Z"/>', no: '<path d="M.5 -1.4L-.9 .3H.2L-.5 1.4L.9 -.3H-.2ZM-1.2 -1.2L1.2 1.2"/>', move: '<path d="M-1.4 -1.1H.7V1.1H-1.4ZM1.2 -.5Q1.5 0 1.2 .5M1.7 -.9Q2.2 0 1.7 .9"/><circle cx="-.35" r=".55"/>', press: '<path d="M-.3 .5V-1A.35 .35 0 0 1 .4 -1V0L1.2 .3V1.1L.9 1.6H-.3L-1.1 .5L-.7 .3ZM-.8 -.7A.9 .9 0 1 1 .9 -.7"/>', doors: '<path d="M-1.4 -1.2H-.2V1.2H-1.4ZM.2 -1.2H1.4V1.2H.2ZM-1.1 -.8H-.5V.8H-1.1ZM.5 -.8H1.1V.8H.5Z"/>', run: '<path d="M-1.4 1.2V-1.2H.2V-.6M-1.4 1.2H-.2M.2 1.2L.6 .3L1.4 1.1M.6 .3L.9 -.5L1.5 0"/><circle cx="1.1" cy="-1" r=".25"/>', slideDoor: '<path d="M-1.4 -1.2H1.4V1.2H-1.4ZM0 -1.2V1.2M-.4 0H-1L-.8 -.2M.4 0H1L.8 -.2"/>', siren: '<path d="M-1.2 1.2H1.2M-.9 1.2V-.3A.9 .9 0 0 1 .9 -.3V1.2M0 -.3V.5"/>', gate: '<path d="M-1.3 1.3V-1.2H-.5V1.3ZM-.5 -1H1.6M-.5 -.5H1.6M.2 -1V-.5M.9 -1V-.5"/>', out: '<path d="M-1.4 1.2V-1.2H.1V1.2ZM.5 0H1.7M1.3 -.4L1.7 0L1.3 .4"/>', lockDoor: '<path d="M-.7 -1.3H.7V1.3H-.7Z"/><path d="M.7 -.4L-.2 0L.7 .4Z" fill="currentColor"/>', link: '<path d="M-1.1 -.6L-1.7 0L-1.1 .6M1.1 -.6L1.7 0L1.1 .6M-.5 0H-.4M.4 0H.5"/>' };
  const box = (w, h, r) => `${slab(w, h, r, 'h1', '#d9dcdf', .25)}${edge(w, h, r, .5, '#fff', .9)}`;
  // terminals at the side in their recess: n rows, side -1 left, 1 right; white: rows with a white plug
  const rows = (y, n, side, words, white = () => false) => {
    const p = 7.334, H = n * p, X = (v, w = 0) => f2(side < 0 ? v : 126 - v - w);
    return `<g transform="${side < 0 ? '' : 'translate(126 0) scale(-1 1)'}">${rr(16, y, 8.7, H, .4, 'fill="url(#da-h7)"')}<path d="M16 ${y}H23.7L18.2 ${y + 2.6}V${f2(y + H)}H16Z" fill="#50565a" opacity=".42"/><path d="M23.7 ${y}L18.2 ${y + 2.6}" stroke="#fff" stroke-width=".25" opacity=".7"/>${rr(16, y, 1.3, H, 0, 'fill="#4c5154"')}</g>${[...Array(n)].map((_, i) => { const v = y + i * p, pale = white(i), u = side < 0 ? 13.1 : 112.9; return `${rr(X(0, 16.2), v + .12, 16.2, p - .24, .3, `fill="url(#da-${pale ? 'h4' : 'h2'})"`)}<path d="M${X(10.7)} ${f2(v + .12)}V${f2(v + p - .12)}" stroke="${pale ? '#8f9598' : '#5f6467'}" stroke-width=".3"/><path d="M${u - 1.2} ${f2(v + p - .9)}V${f2(v + 2.7)}Q${u - 1.2} ${f2(v + 1.2)} ${u} ${f2(v + 1.2)}T${u + 1.2} ${f2(v + 2.7)}V${f2(v + p - .9)}" fill="${pale ? '#fff' : '#a6a8aa'}" stroke="${pale ? '#aab0b3' : '#7b8083'}" stroke-width=".35"/><path d="M${X(0, 16.2)} ${f2(v + p)}h16.2" stroke="${pale ? '#4b5053' : '#4d5255'}" stroke-width=".3"/>${word(side < 0 ? 5.3 : 120.6, v + p / 2, words[i % words.length], words[i % words.length].length > 1 ? 2.3 : 3.2, 'middle', pale ? '#8d9397' : '#f1f2f3')}`; }).join('')}`;
  };
  const rule = (y, a, b) => `<path d="M${a} ${y}H${b}" stroke="#c9cdd0" stroke-width=".25"/>`;
  const ports = (x) => x.map((v, i) => `${lamp(v, 7.2)}${word(v - 1, 11.4, i + 1, 2.1)}${ink(v + .5, 11.4, SIGN.bolt, .85)}${ink(v + 2, 10.6, '<path d="M-.5 0H.5M0 -.5V.5"/>')}`).join('');
  const PM = ['+', '\u2212'], NO = ['NO', 'COM', 'NC'];
  const bigHub = (left, right, wl, wr) => `${ports([53.8, 67.9, 81.7, 96])}${ink(27.7, 11.3, SIGN.power)}${rule(43.8, 1.5, 58.7)}${[58.2, 72.9, 87.6, 102.2, 117.1, 131.8].map((y) => rule(y, 26.2, 58.7)).join('')}${word(51, 51, 'RESET')}${ink(53.8, 51, SIGN.again)}${hole(57.9, 51)}${left.map(([t, s, k], i) => { const y = [65.6, 80.3, 95, 109.7, 124.3][i]; return `${word(51, y, t)}${ink(53.8, y, SIGN[s])}${lamp(57.9, y, k)}`; }).join('')}${right}${rows(58.2, 10, -1, PM, wl)}${rows(43.8, 12, 1, NO, wr)}`;
  const DOORHUB = () => `<defs>${HUB}</defs>${box(126, 174.9, 18.5)}${rr(26.8, .3, 1.8, 7.8, .5, 'class="led" style="--own:#0fd0fb"')}
${bigHub([['12V = 0.33A', 'bolt'], ['MOTION', 'move'], ['BUTTON', 'press'], ['DOOR POSITION', 'doors', 'door'], ['EMERGENCY', 'run', 'emg']], `${[43.8, 87.6, 131.8].map((y) => rule(y, 67, 99.6)).join('')}${rule(65.6, 77, 99.6)}${rule(109.6, 77, 99.6)}${lamp(67.9, 65.6, 'lock')}${word(70, 65.6, 'LOCK', 1.9, 'start')}${lamp(67.9, 109.6)}${word(70, 109.6, 'AUX', 1.9, 'start')}${word(94.9, 53.3, 'NO POWER')}${word(94.9, 55.9, '(DRY)')}${ink(97.7, 54.6, SIGN.no)}${word(94.9, 76.7, '12V = 1A')}${ink(97.7, 76.7, SIGN.bolt)}${word(94.9, 98.6, 'DOOR OPERATOR')}${ink(97.7, 98.6, SIGN.slideDoor)}${word(94.9, 119.6, 'SIREN/CHIME')}${word(94.9, 122.1, '12V = 0.33A')}${ink(97.7, 120.8, SIGN.siren)}`)}`;
  const GATE = () => `<defs>${HUB}</defs>${box(126, 175, 18.5)}${dot(27.7, 7.2, .8)}
${bigHub([['GATE EXIT REQUEST', 'gate'], ['GATE POSITION', 'doors'], ['SIDE DOOR EXIT REQUEST', 'out'], ['SIDE DOOR POSITION', 'doors', 'door'], ['EMERGENCY', 'run', 'emg']], `${[43.8, 65.6, 87.6, 109.6, 131.8].map((y) => rule(y, 67, 99.6)).join('')}${[[54.6, 'GATE OPERATOR 1', 'gate'], [76.7, 'GATE OPERATOR 2', 'gate'], [97.3, 'SIDE DOOR LOCK', 'lockDoor', 'lock'], [120.6, 'AUX', 'no']].map(([y, t, s, k]) => `${lamp(67.9, y, k)}${word(95, y, t)}${ink(97.7, y, SIGN[s])}`).join('')}${word(95, 99.9, '12V = 1A')}`, (i) => i > 3, (i) => i > 5)}`;
  // sliding switch: w x h, knob at k
  const slide = (x, y, w, h, kx, ky, r) => `${rr(x - w / 2, y - h / 2, w, h, Math.min(w, h) / 2, 'fill="#c2c6c8" stroke="#b0b5b8" stroke-width=".25"')}${rr(x - w / 2 + .5, y - h / 2 + .7, w - 1, h - 1.1, Math.min(w, h) / 2 - .5, 'fill="#eceeef"')}<circle cx="${kx}" cy="${ky + .25}" r="${r}" fill="#555b5f" opacity=".55"/><circle cx="${kx}" cy="${ky}" r="${r}" fill="#fcfcfd" stroke="#c9cdd0" stroke-width=".15"/>`;
  // terminals in a row: grey or white cells with the clamp above (up) or below the word
  const teeth = (x, y, w, h, n, words, white = () => false, up = false) => `${rr(x - .15, y, w * n + .3, h, .2, 'fill="#4c5154"')}${[...Array(n)].map((_, i) => { const pale = white(i), a = x + i * w, c = h * .35, v = up ? y : y + h - c; return `${rr(a + w * .03, y + .1, w * .94, h - .2, .15, `fill="url(#da-${pale ? 'h6' : 'h5'})"`)}${rr(a + w * .03, v + .1, w * .94, c - .2, .15, `fill="${pale ? '#eef0f1' : '#969899'}"`)}${rr(a + w * .16, v + c * .34, w * .68, c * .36, c * .17, `fill="${pale ? '#fff' : '#a4a6a7'}" stroke="${pale ? '#b9bec1' : '#6f7476'}" stroke-width="${f2(w * .045)}"`)}${words ? word(f2(a + w / 2), up ? y + h * .68 : y + h * .3, words[i % words.length], f2(w * (words[i % words.length].length > 1 ? .3 : .42)), 'middle', pale ? '#c9cdd0' : '#fff') : ''}`; }).join('')}`;
  const MINI = () => `<defs>${HUB}</defs>${box(66, 113, 6.8)}${dot(16.5, 7.8, .75, '#2f9bff')}${ink(16.5, 11.6, SIGN.power, 1.1)}${[[32.9, 1], [49.5, 2]].map(([x, n]) => `${lamp(x, 7.8, '', .72)}${word(x - 1, 11.6, n, 2.3)}${ink(x + .4, 11.6, SIGN.bolt, .9)}${ink(x + 1.8, 10.9, '<path d="M-.5 0H.5M0 -.5V.5"/>')}`).join('')}
${word(26, 62.4, 'DRY', 1.8, 'end', '#9aa0a5')}${slide(33.1, 62.4, 10.5, 6, 35, 62.4, 2.25)}${word(39.8, 62.4, '12V = 1A', 1.8, 'start', '#9aa0a5')}${lamp(14.7, 85, '', .72)}${lamp(32.9, 85, 'lock', .72)}${lamp(51.2, 85, 'door', .72)}
${rr(6.8, 89.2, 52.4, 6.9, .2, 'fill="url(#da-h8)"')}<path d="M22 90.7V94.4M43.9 90.7V94.4" stroke="#b7bcbf" stroke-width=".2"/>${word(14.6, 92.5, 'EXIT REQUEST', 1.6, 'middle', '#999fa3')}${word(33, 92.5, 'LOCK', 1.6, 'middle', '#999fa3')}${word(51.4, 91.6, 'DOOR', 1.6, 'middle', '#999fa3')}${word(51.4, 93.5, 'POSITION', 1.6, 'middle', '#999fa3')}
${rr(6.8, 96, 52.4, 17, 0, 'fill="#3d4245"')}${teeth(7.4, 96.6, 7.31, 16.2, 7, ['+', '\u2212', 'NO', 'COM', 'NC', '+', '\u2212'], undefined, true)}`;
  // two doors: plugs at both sides of the body (100 mm wide), names of the wires printed beside them; no light for door or lock
  const RETROHUB = () => {
    const plug = (n, x, y, pale) => `${rr(x, y, 10.2, 5.07 * n, .4, `fill="${pale ? '#d3d5d6' : '#8d8f90'}"`)}${[...Array(n)].map((_, i) => { const v = y + (i + .5) * 5.07; return `${rr(x + .5, v - 2.3, 9.2, 4.6, .5, `fill="${pale ? '#eceded' : '#a3a5a6'}"`)}${rr(x + 1.3, v - 1.1, 1.3, 2.2, .1, 'fill="#5c6164"')}<circle cx="${x + 6}" cy="${f2(v)}" r="1.85" fill="#8b8e90" stroke="#4e5356" stroke-width=".3"/><path d="M${x + 6} ${f2(v - 1.7)}V${f2(v + 1.7)}" stroke="#3f4447" stroke-width=".45"/>`; }).join('')}`;
    const side = `${plug(7, 0, 27.3)}${plug(7, 0, 62.4)}${plug(3, 0, 98, true)}`, LAB = [[26.6, ['D0/B', 'D1/A', 'RLED', 'GLED', '12V', 'GND', 'BEEP']], [62.4, NO], [77.6, PM], [87.8, PM], [98.1, NO, true]];
    const strip = (x) => LAB.map(([y, w, pale]) => `${rr(x, y, 5, w.length * 5.07 - .1, .3, pale ? 'fill="none" stroke="#c6cacf" stroke-width=".2"' : 'fill="#b4b9c0"')}${w.map((t, i) => word(x + 2.5, f2(y + (i + .5) * 5.07), t, t.length > 1 ? 1.5 : 2.2, 'middle', pale ? '#b1b6bb' : '#fff')).join('')}`).join('');
    const bottom = (x) => `<g transform="translate(${x} 139.5)">${rr(0, 0, 10.1, 9, .3, 'fill="#b9bbbc"')}${[0, 1].map((i) => `<circle cx="${2.55 + i * 5}" cy="4" r="1.7" fill="#a0a3a5" stroke="#4e5356" stroke-width=".3"/><path d="M${.9 + i * 5} 4h3.3" stroke="#3f4447" stroke-width=".45"/>${rr(1.6 + i * 5, 6.9, 2, 1.1, .1, 'fill="#6d7275"')}`).join('')}</g>`;
    return `<defs>${HUB}${lg('h9', [[0, '#eff1f2'], [1, '#ebedef']], DOWN)}</defs>${side}<g transform="translate(120 0) scale(-1 1)">${side}</g>${bottom(65.4)}${bottom(82.6)}<g transform="translate(10 0)">${slab(100, 140, 16.5, 'h9', '#d3d7da', .25)}
${ink(25.7, 6.4, SIGN.power)}${dot(25.7, 9.8, .75)}${ink(74.3, 6.4, SIGN.again)}${hole(74.3, 9.8, .55)}${word(3.1, 23.9, 1, 3, 'middle')}${word(96.8, 23.9, 2, 3, 'middle')}${strip(.7)}${strip(94.3)}
${[[44.4, 'READER'], [69.8, 'LOCK'], [82.5, 'DOOR POSITION'], [92.6, 'EXIT REQUEST'], [105.7, 'AUX']].map(([y, t]) => word(7.3, y, t, 1.9, 'start') + word(92.7, y, t)).join('')}${[[17, 21.4, 'start'], [83, 78.6, 'end']].map(([x, u, a]) => `${slide(x, 69.7, 5.2, 9.2, x, 69.7, 2.2)}${['12V', 'DRY', '24V'].map((t, i) => word(u, 67.9 + i * 2, t, 1.4, a)).join('')}`).join('')}
${[25.7, 39.8].map((x, i) => `${ink(x, 127, SIGN.link, .9)}${lamp(x, 130, '', .7)}${word(x, 133.1, i + 1, 1.8, 'middle')}`).join('')}${[[60.4, 'EMERGENCY'], [77.7, 'DC in 12-24V']].map(([x, t]) => `${word(x, 130, t, 1.9, 'middle')}${rr(x - 5, 132.8, 10, 5.1, .3, 'fill="none" stroke="#c6cacf" stroke-width=".2"')}${word(x - 2.5, 135.3, '+', 2, 'middle')}${word(x + 2.5, 135.3, '\u2212', 2, 'middle')}`).join('')}</g>`;
  };
  // cabinet of the Enterprise Access Hub, its door turned away to the left: terminals of eight doors, those of the first one show this door
  const EAH = () => {
    const unit = (x, y, w, n, no, lamps, sw) => { const W = 7.4, a = y + 24; return `${teeth(x, y, W, 18, n, ['+', '\u2212', '+', '\u2212', 'NO', 'COM', 'NC'], (i) => i > 6)}${rr(x, y + 18, w, 7.6, .4, 'fill="url(#da-h6)"')}${rr(x + 3, y + 21, 9, .9, .4, 'fill="#c6cacd"')}${rr(x + 18.5, y + 20.3, 7, .8, .4, 'fill="#c6cacd"')}${rr(x + 18, y + 22, 8, .8, .4, 'fill="#c6cacd"')}${rr(x + 38, y + 21, 6, .9, .4, 'fill="#c6cacd"')}${rr(x + .3, a + 3, w - .6, 26.5, .8, 'fill="none" stroke="#dcdfe1" stroke-width=".6"')}${lamps.map((v, i) => lamp(f2(x + v), a + 8.5, no === 1 ? ['', 'door', 'lock'][i] : '', 1.7)).join('')}${ink(f2(x + lamps[0]), a + 20, SIGN.out, 1.5, .4)}${ink(f2(x + lamps[1]), a + 20, SIGN.doors, 1.4, .4)}${slide(f2(x + sw), a + 20, 10, 6, f2(x + sw - 2), a + 20, 2.7)}${rr(x + w / 2 - 3, a + 28, 6, 3, 0, 'fill="#f7f8f9"')}${word(f2(x + w / 2), a + 29.5, no, 4, 'middle')}`; };
    return `<defs>${HUB}${lg('e2', [[0, '#8f9394'], [.18, '#a9adae'], [1, '#d2d4d4']], DOWN)}${lg('e3', [[0, '#d4d7d9'], [.35, '#fafbfb'], [1, '#e8ebec']])}${lg('e4', [[0, '#f0f2f3'], [.7, '#fbfcfc'], [1, '#e1e4e6']])}${lg('e5', [[0, '#9a9d9e'], [1, '#d0d2d3']], DOWN)}</defs>${slab(379, 355, 14, 'h1', '#c4c9cc', .7)}
${rr(12, .7, 19, 353.6, 6, 'fill="url(#da-e3)"')}${rr(357, .7, 21.3, 353.6, 13, 'fill="url(#da-e4)"')}${rr(357, .7, 8, 353.6, 0, 'fill="#f1f3f4"')}<path d="M31 1V354M357 1V354" stroke="#c9cdd0" stroke-width=".9"/>${rr(371.5, 136, 7, 82, 1, 'fill="#6b706f"')}${rr(373.5, 141, 3, 72, .8, 'fill="#c9cdce"')}
${rr(0, 3, 9, 349, 4, 'fill="#e3e7e9" stroke="#c0c6c9" stroke-width=".8"')}${rr(1.4, 5, 2, 345, 1, 'fill="#fff" opacity=".8"')}${[34, 268].map((y) => `${rr(9, y + 10, 8, 42, 1, 'fill="#cdd2d4" stroke="#9aa1a5" stroke-width=".6"')}${rr(9, y, 21, 4, 1.5, 'fill="#eceff0" stroke="#9aa1a5" stroke-width=".6"')}<circle cx="13" cy="${y + 16}" r="1.2" fill="#83898c"/><circle cx="13" cy="${y + 45}" r="1.2" fill="#83898c"/>`).join('')}
${rr(31, 103.6, 326, 48, 0, 'fill="url(#da-e2)"')}<path d="M31 103.6L36 107V151H31ZM357 103.600L352 107V151H357Z" fill="#fff" opacity=".28"/>${rr(31, .7, 326, 103, 0, 'fill="url(#da-h1)"')}<path d="M31 103.7H357" stroke="#7e8486" stroke-width="1"/>${[78.7, 154, 232, 307].map((x) => `<path d="M${x - 15} 103.7H${x + 15}Q${x + 11} 107.4 ${x} 107.400T${x - 15} 103.7Z" fill="#7a8082"/>`).join('')}
${rr(33, 150.5, 322, 61, .5, 'fill="#f7f8f9"')}${[55.2, 120.8, 186.4, 252].map((x, i) => unit(x, 150.5, 51.8, 7, i + 1, [7.4, 22, 40.6], 41)).join('')}${teeth(318, 150.5, 7.5, 18, 2, null, () => true)}${lamp(325.6, 183, 'emg', 1.7)}${ink(325.6, 194.5, SIGN.run, 1.5, .4)}
<path d="M31 211H357" stroke="#dfe2e4" stroke-width=".8"/>${[33, 115.5, 197.8, 280.6].map((x, i) => unit(x, 211, 74.3, 10, i + 5, [8, 23, 41, 63], 41)).join('')}
${rr(184.3, 269.6, 20, 2.2, 1.1, 'class="led" style="--own:#2f9bff"')}${rr(111, 283.8, 166.5, 70, 1, 'fill="url(#da-e5)"')}<path d="M111 283.8L117 287V345L111 353.800ZM277.5 283.800L271.5 287V345L277.5 353.8Z" fill="#fff" opacity=".45"/><path d="M111 353.8L117 345.500H271.500L277.5 353.8Z" fill="#eceeef"/><path d="M117 345.500H271.5" stroke="#6f7577" stroke-width=".7"/><path d="M111 353.800V283.800H277.500V353.8" fill="none" stroke="#6f7577" stroke-width=".9"/><circle cx="194.3" cy="286.5" r="2.7" fill="#fff" stroke="#a9aeb1" stroke-width=".4"/><ellipse cx="189" cy="350.5" rx="20" ry="2" fill="none" stroke="#c9cdd0" stroke-width=".7"/>`;
  };

  // name, drawing, width, height, scale, kind: r reader, p reader with a screen, h hub
  const DEV = {
    generic: ['', () => GENERIC(), 40, 96, 1.85, 'r'],
    unifi_g3_reader: ['UniFi G3 Reader', SMALL, 40, 93, 2, 'r'], unifi_g3_reader_pro: ['UniFi G3 Reader Pro', PRO(false), 40.4, 160, 1.22, 'p'], unifi_g3_reader_flex: ['UniFi G3 Reader Flex', FLEX, 88, 88, 1.3, 'r'], unifi_g3_reader_fingerprint: ['UniFi G3 Reader Fingerprint', FINGER, 45, 126.2, 1.54, 'r'],
    unifi_retrofit_reader: ['UniFi Retrofit Reader', RETRO, 45, 117, 1.65, 'r'], unifi_retrofit_reader_fingerprint: ['UniFi Retrofit Reader Fingerprint', FINGER, 45, 126.2, 1.54, 'r'],
    unifi_g2_reader: ['UniFi G2 Reader', SMALL, 40, 93, 2, 'r'], unifi_g2_reader_pro: ['UniFi G2 Reader Pro', PRO(true), 40.4, 160, 1.22, 'p'], unifi_reader_lite: ['UniFi Reader Lite', LITE, 40, 94.9, 2, 'r'], unifi_access_ultra: ['UniFi Access Ultra', ULTRA, 45, 126, 1.54, 'r'],
    unifi_door_hub: ['UniFi Door Hub', DOORHUB, 126, 174.9, 1.11, 'h'], unifi_door_hub_mini: ['UniFi Door Hub Mini', MINI, 66, 113, 1.7, 'h'], unifi_gate_hub: ['UniFi Gate Hub', GATE, 126, 175, 1.11, 'h'], unifi_retrofit_hub: ['UniFi Retrofit Hub', RETROHUB, 120, 140, 1.24, 'h'], unifi_enterprise_access_hub: ['UniFi Enterprise Access Hub', EAH, 379, 355, .4, 'h'],
  };
  // no brand: a plain slab with a light, as a Wiegand reader of any make
  const GENERIC = () => `<defs>${lg('n1', [[0, '#3f4347'], [.22, '#2b2e31'], [.8, '#202326'], [1, '#17191b']], DOWN)}</defs>${slab(40, 96, 5, 'n1', '#3d4246', .5)}${edge(40, 96, 5, .8, '#fff', .2)}${sheen(40, 96, 5, 'n2', .045)}${rr(5, 21, 30, 69, 3, 'fill="#000" fill-opacity=".16" stroke="#fff" stroke-opacity=".07" stroke-width=".5"')}${bar(11, 9.6, 18, 3, '#8f979e')}`;
  const BOTH = ['unifi_g3_reader', 'unifi_g3_reader_pro', 'unifi_g3_reader_flex', 'unifi_g3_reader_fingerprint', 'unifi_retrofit_reader', 'unifi_retrofit_reader_fingerprint', 'unifi_g2_reader', 'unifi_g2_reader_pro']; // sold in black and in white
  const HUBS = Object.keys(DEV).filter((m) => DEV[m][5] === 'h'), MODELS = Object.keys(DEV).filter((m) => !HUBS.includes(m)).flatMap((m) => (BOTH.includes(m) ? [m, `${m}_white`] : [m]));
  const devOf = (m) => { const w = /_white$/.test(m), d = DEV[m.replace(/_white$/, '')]; return { title: d[0] && d[0] + (BOTH.includes(m.replace(/_white$/, '')) ? (w ? ' (white)' : ' (black)') : ''), art: d[1](w), w: d[2], h: d[3], k: d[4], kind: d[5], x: f2(CX - d[2] * d[4] / 2), y: f2(CY - d[3] * d[4] / 2), cx: CX, cy: CY, white: w }; };
  /* The reader is what people use; the hub it is wired to can be drawn smaller beside it, with the cable between them.
     Readers with a network port fit the hubs with network ports. Retrofit Readers and readers of other makes (Wiegand) only fit the Retrofit Hub. Access Ultra is reader and hub in one.
     `none`: a door opened without a UniFi Access reader (intercom, number plate, exit button), so the hub stands alone; the Retrofit Hub always needs a reader.
     help.ui.com: "Choosing a UniFi Access Reader", "Choosing a UniFi Access Control Hub", "Configuring the UniFi Retrofit Hub". */
  const hubsFor = (model) => (/access_ultra/.test(model) ? [] : HUBS.filter((h) => /retrofit/.test(h) === /retrofit|generic/.test(model)));
  const hubOf = (c) => { const fit = hubsFor(c.model); return c.model === 'none' ? (fit.includes(c.hub) ? c.hub : fit[0]) : c.show_hub === false || (!c.hub && c.show_hub !== true) ? '' : !c.hub ? fit[0] || '' : fit.includes(c.hub) ? c.hub : ''; };
  const devFor = (c) => {
    const hub = hubOf(c); if (!hub || c.model === 'none') return devOf(hub || c.model);
    const d = devOf(c.model);
    const h = devOf(hub), k = f2(Math.min(152 / d.h, 68 / d.w)), hk = +Math.min(72 / h.w, 84 / h.h).toFixed(4), gap = 12, left = 281 - (d.w * k + gap + h.w * hk) / 2, cy = 148, hx = left + d.w * k + gap, hy = 84 - h.h * hk / 2, end = f2(left + d.w * k - 3), mid = hx + h.w * hk * .5, top = f2(hy + h.h * hk - 3), wy = f2(Math.min(196, cy + d.h * k / 2 - 22)); // the cable enters the side of the reader, also of a low one
    const wire = (o, w, col) => `<path d="M${f2(mid - o)} ${top}V${f2(wy - 18)}Q${f2(mid - o)} ${wy - o} ${f2(mid - 18)} ${wy - o}H${end}" stroke="${col}" stroke-width="${w}"/>`;
    return { ...d, k, x: f2(left), y: f2(cy - d.h * k / 2), cx: f2(left + d.w * k / 2), cy, beside: h.title,
      hub: `<g class="wire" fill="none">${wire(0, 3, '#737d85')}${wire(.6, 1, '#c3cace')}</g><g class="box"><g class="hub" transform="translate(${f2(hx)} ${f2(hy)}) scale(${hk})">${h.art}</g></g>` };
  };

  /* ---- the door ---- */
  const DOOR = `<ellipse cx="128" cy="268" rx="92" ry="7" fill="#000" opacity=".28"/>${rr(56, 14, 144, 252, 3, 'class="da-frame" fill="url(#da-d2)"')}${rr(56.5, 14.5, 143, 251, 3, 'fill="none" stroke="#fff" stroke-opacity=".7"')}${rr(L - 2, DT - 2, R - L + 4, DB - DT + 4, 0, 'fill="#23282c"')}
<g class="room">${rr(L, DT, R - L, DB - DT, 0, 'fill="url(#da-d3)"')}<path d="M${L} ${DB}L${L + 30} 214H${R}V${DB}Z" fill="#8a5d2c" opacity=".55"/><rect class="shade" x="0" y="${DT}" width="26" height="${DB - DT}" fill="url(#da-d5)"/></g>
<g class="leaf"><rect y="${DT}" width="${R - L}" height="${DB - DT}" fill="url(#da-d1)"/><rect x="1" y="${DT + 1}" width="${R - L - 2}" height="${DB - DT - 2}" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.6"/>
${rr(24, 48, 72, 92, 3, 'fill="#39454f"')}${rr(28, 52, 64, 84, 2, 'fill="url(#da-d4)"')}<path d="M34 132L70 54H84L48 134Z" fill="#fff" opacity=".18"/>${rr(24, 164, 72, 74, 3, 'fill="none" stroke="#2f3a43" stroke-width="2"')}${rr(25.5, 165.5, 72, 74, 3, 'fill="none" stroke="#fff" stroke-opacity=".14"')}
${rr(101, 140, 11, 34, 3, 'fill="#c3c9cd"')}${rr(86, 152, 24, 6, 3, 'fill="#eef1f2"')}${rr(86, 156, 24, 2.5, 1.2, 'fill="#8d969c"')}</g>
${rr(R + 1, 138, 7, 38, 2, 'class="strike"')}${rr(R - 7, 162, 14, 6, 1, 'class="bolt" fill="#e8ecee"')}`;
  const DEFS = `<defs>${lg('d1', [[0, '#5c6b78'], [.12, '#6f7f8d'], [.75, '#5a6976'], [1, '#465360']])}${lg('d2', [[0, '#d9dcde'], [.5, '#f3f4f5'], [1, '#b9bec2']])}${lg('d3', [[0, '#ffe7b0'], [.7, '#f3bf6c'], [1, '#a8763a']], DOWN)}${lg('d4', [[0, '#dff0f8', .85], [.45, '#8db0c2', .75], [1, '#47606e', .85]], 'x2="1" y2="1"')}${lg('d5', [[0, '#000', .45], [1, '#000', 0]])}${SKIN}<radialGradient id="da-halo"><stop class="hs" offset=".25" stop-opacity=".62"/><stop class="hs" offset="1" stop-opacity="0"/></radialGradient></defs>`;

  /* ---- marks, 24 x 24 around 0,0 ---- */
  const pad = (shut, t = '') => `<rect class="fl" x="-9" y="-2" width="18" height="13" rx="2.6"/><path d="M-5.4 -2V${shut ? '-5.6A5.4 5.4 0 0 1 5.4 -5.6V-2' : '-7.400A5.4 5.4 0 0 1 4.9 -9.4'}" stroke-width="2.8"/>${t || '<path class="hole" d="M0 3V6"/>'}`;
  const ASK = '<path d="M-3 -3.600Q-3 -7 0 -7Q3.4 -7 3.4 -3.800Q3.4 -1.4 0 0V2M0 6V6.3"/>', CROSS = '<path d="M-5 -5L5 5M5 -5L-5 5"/>', NOLINK = '<path d="M-10 -3.500A14.5 14.5 0 0 1 10 -3.500M-5.6 1.600A8 8 0 0 1 5.6 1.6"/><circle class="fl" cy="6.6" r="1.8"/><path d="M-10 -10L10 10" stroke-width="2.6"/>';
  const inside = (d) => `<g class="hole">${d}</g>`;
  const LOCK = {
    locked: [pad(1), 'steel'], unlocked: [pad(0), 'green'], locking: [pad(1, inside('<path d="M-3 4.500H3M1 2.500L3 4.500L1 6.5"/>')), 'blue go'], unlocking: [pad(0, inside('<path d="M3 4.500H-3M-1 2.500L-3 4.500L-1 6.5"/>')), 'blue go'],
    jammed: [pad(1, inside('<path d="M0 .8V5M0 8V8.2"/>')), 'red go'], open: [`<path d="M-8 10V-10H3V10M-10.5 10H10.500M3 -8L9 -5.500V10"/><circle class="fl" cx="-.6" cy="1" r="1.5"/>`, 'green'], opening: [`<path d="M-8 10V-10H3V10M-10.5 10H10.5"/><path d="M6 0H11M9 -2.400L11.4 0L9 2.4"/>`, 'blue go'],
    unknown: [`<rect x="-9" y="-2" width="18" height="13" rx="2.6" stroke-dasharray="3 2.2"/><path d="M-5.4 -2V-5.600A5.4 5.4 0 0 1 5.4 -5.600V-2" stroke-dasharray="3 2.2"/><g transform="translate(0 4.9) scale(.62)">${ASK}</g>`, 'pale'], unavailable: [`<rect x="-9" y="-2" width="18" height="13" rx="2.6"/><path d="M-5.4 -2V-5.600A5.4 5.4 0 0 1 5.4 -5.600V-2"/><g transform="translate(0 4.5) scale(.66)">${CROSS}</g>`, 'gone'],
  };
  const P = (shut) => `<g transform="translate(-3.4 1.6) scale(.74)">${pad(shut)}</g>`, CLK = '<circle class="paper" cx="6.2" cy="-4.6" r="5.4"/><path d="M6.2 -7.600V-4.600H8.6"/>', PIN = '<path d="M3.2 -10H9.600M6.4 -10V-4M3 -4H9.800M6.4 -4V2"/>', FACE = '<path d="M-9 -4.800Q-5 -8.6 -1 -4.800V.8Q-1.6 5.4 -5 6.600Q-8.4 5.4 -9 .8Z"/><path d="M-6.7 -1.800V-1.400M-3.3 -1.800V-1.400M-6.5 2.400Q-5 3.6 -3.5 2.4"/>', CARD = '<rect x="-8.4" y="-3" width="11" height="8.4" rx="1.5"/>';
  const RULE = {
    keep_lock: [P(1) + PIN, 'amber'], keep_unlock: [P(0) + PIN, 'green'], custom: [P(0) + CLK, 'cyan'], schedule: ['<rect x="-9" y="-7" width="18" height="16" rx="2.4"/><path d="M-9 -2.400H9M-4.4 -9.400V-5M4.4 -9.400V-5M-4.4 5L-1 1.800L1.4 4L5 .8"/>', 'blue'], lock_early: [P(1) + CLK, 'violet'], lock_now: [`${P(1)}<path d="M7.4 -11L3.8 -4.400H8.600L5 2"/>`, 'red'], none: ['<circle r="8.6"/><path d="M-4 0H4"/>', 'pale'],
  };
  const SYS = { lockdown: '<path d="M0 -11.500C3.5 -9.5 7 -8.6 10 -8.400V.6C10 6.4 5.8 10 0 12C-5.8 10 -10 6.4 -10 .6V-8.400C-7 -8.6 -3.5 -9.5 0 -11.500Z"/><rect class="fl" x="-4.4" y="-1" width="8.8" height="6.8" rx="1.2"/><path d="M-2.8 -1V-3A2.8 2.8 0 0 1 2.8 -3V-1"/>', evacuation: '<path d="M4 -10.500H10V10.500H4"/><circle class="fl" cx="-2.4" cy="-8" r="2"/><path d="M-9 -1.500L-5.6 -4.500L-1.4 -3.600L-3 2L.6 5V10M-3 2L-5 5.600L-9 6.600M-1.4 -3.600L1 -.4H4.4"/>' };
  const EV = { granted: ['<path d="M-8 .5L-2.5 6L8.5 -6.5" stroke-width="3.6"/>', 'green'], denied: ['<path d="M-7 -7L7 7M7 -7L-7 7" stroke-width="3.6"/>', 'red'], incomplete: ['<circle class="fl" cx="-7" r="2.2"/><circle class="fl" r="2.2"/><circle class="fl" cx="7" r="2.2"/>', 'amber'], entry: ['<path d="M1 -10H9V10H1M-10 0H3M-1.5 -4.500L3 0L-1.5 4.5"/>', ''], exit: ['<path d="M-1 -10H-9V10H-1M-3 0H10M5.5 -4.500L10 0L5.5 4.5"/>', ''], ring: ['<path class="fl" d="M-7.5 5Q-5 2.6 -5 -2Q-5 -8 0 -8T5 -2Q5 2.6 7.5 5Z"/><path d="M-2.5 8.400Q0 10.6 2.5 8.400M-10.5 -6.500Q-12 -2.5 -10.5 1.500M10.5 -6.500Q12 -2.5 10.5 1.5"/>', 'blue'], gone: [NOLINK, 'gone'] };
  // settings of a reader (Access Advanced) and of a gate; same signs as the intercoms of the video doorbell card
  const SET = {
    nfc: `${CARD}<path d="M4.4 -4.400Q6.4 -2 4.4 .6M6.8 -6.400Q9.8 -2 6.8 2.4"/>`, bt_button: '<path d="M-7.4 -4L-.6 3L-4 6.600V-6.600L-.6 -3L-7.4 4"/><circle cx="5.4" cy="0" r="3.2"/><circle class="fl" cx="5.4" cy="0" r=".7"/>', bt_tap: '<path d="M-7.4 -4L-.6 3L-4 6.600V-6.600L-.6 -3L-7.4 4M3 -3.400Q5 0 3 3.400M5.8 -5.400Q9 0 5.8 5.4"/>',
    pin_code: [-5, 0, 5].flatMap((x) => [-6, -2, 2].map((y) => `<circle class="fl" cx="${x}" cy="${y}" r=".9"/>`)).join('') + '<circle class="fl" cy="6" r=".9"/>', wave: '<path d="M-4.6 1V-4.400M-1.8 0V-6.800M1 0V-6.600M3.8 1V-4.600M-4.6 1L-7 -.6M3.8 0V3Q3.8 7.4 -.4 7.400Q-3.4 7.4 -5 4.600L-7 -.6M6.4 -7Q8.4 -5.4 8.2 -2.800M-6.6 -7Q-8.6 -5.4 -8.4 -3.2"/>',
    qr_code: '<path d="M-7 -7H-1.400V-1.400H-7ZM1.4 -7H7V-1.400H1.400ZM-7 1.400H-1.400V7H-7ZM2 2H3.200M6 2H6.800M4 4.400H5M2 7H2.800M6.6 6.600H6.9"/>', touch_pass: '<rect x="-7.4" y="-7.6" width="8.6" height="15.2" rx="1.8"/><path d="M-4 5H-2.200M4 -3Q5.8 0 4 3M6.6 -5Q9.4 0 6.6 5"/>', face_unlock: '<path d="M-7.6 -4.400V-7.600H-4.400M4.4 -7.600H7.600V-4.400M7.6 4.400V7.600H4.400M-4.4 7.600H-7.600V4.400M-3 -2.400V-1.200M3 -2.400V-1.200M0 -2V.8H-.8M-3 3.200Q0 5.2 3 3.2"/>',
    double_driveway_mode: '<path d="M-8 -7H8V7H-8ZM0 -7V-3M0 -1V1M0 3V7M-4 4V-3M-6 -1L-4 -3.400L-2 -1M4 -4V3M2 1L4 3.400L6 1"/>', face_anti_spoofing: FACE, pin_keypad_layout: '', nfc_enrollment: CARD, gate_mode: '', entity_type: '', other: '<circle r="3"/><path d="M0 -8V-5M0 5V8M-8 0H-5M5 0H8M-5.6 -5.600L-3.5 -3.500M3.5 3.500L5.6 5.600M-5.6 5.600L-3.5 3.500M3.5 -3.500L5.6 -5.6"/>',
  };
  const VAL = {
    face_anti_spoofing: Object.fromEntries(['no_far', 'no_medium', 'medium_near', 'high_near'].map((k, n) => [k, [0, 1, 2, 3].map((i) => `<path d="M${2.4 + i * 2.3} 7V${4.4 - i * 3.6}"${i > n ? ' opacity=".22"' : ''}/>`).join('')])),
    pin_keypad_layout: { standard: [-5, 0, 5].flatMap((x) => [-5, 0, 5].map((y) => `<circle class="fl" cx="${x}" cy="${y}" r="1.2"/>`)).join(''), shuffle: '<path d="M-7.6 -4.400H-4.400L3.2 4.400H7M-7.6 4.400H-4.400L3.2 -4.400H7M4.8 -6.800L7.4 -4.400L4.8 -2M4.8 2L7.4 4.400L4.8 6.8"/>' },
    nfc_enrollment: { idle: '', waiting: '<path class="go" d="M4.6 -4.400Q6.6 -2 4.6 .6M7 -6.400Q10 -2 7 2.4"/>', assigned: '<path class="green" d="M2 -3.600L4.4 -1.200L9 -6.6"/>', conflict: '<path class="amber" d="M5.8 -8.400L10.2 .4H1.400ZM5.8 -5V-3M5.8 -1.200V-1"/>', timeout: '<g transform="translate(.4 1)"><circle cx="5.4" cy="-4" r="3.9"/><path d="M5.4 -6V-4H7"/></g>', failed: '<path class="red" d="M3 -8L9 -2M9 -8L3 -2"/>', cancelled: '<path class="red" d="M-10.5 8L4.6 -6" stroke-width="2.6"/>' },
    gate_mode: { momentary: '<path d="M-9 5H-3V-5H3V5H9"/>', three_button: '<rect x="-4.6" y="-9" width="9.2" height="18" rx="2.4"/><circle class="fl" cy="-5" r="1.2"/><circle class="fl" r="1.2"/><circle class="fl" cy="5" r="1.2"/>' },
    entity_type: { lock: '<path d="M-5.5 9V-9H5.5V9M-8.5 9H8.5"/><circle class="fl" cx="2.6" cy=".6" r="1.3"/>', /* a door: a padlock would look like a lock state */ garage: '<path d="M-9 9V-3L0 -9L9 -3V9M-5.5 9V0H5.500V9M-5.5 3H5.500M-5.5 6H5.5"/>', gate: '<path d="M-9 9V-8M9 9V-8M-9 -4H9M-9 5H9M-4.5 -4V5M0 -4V5M4.5 -4V5"/>' },
  };
  const HUE = { waiting: 'blue', assigned: 'green', conflict: 'amber', timeout: 'steel', failed: 'red', cancelled: 'pale', idle: 'pale' };
  const put = (x, y, s, cls, d) => `<g class="mk ${cls}" transform="translate(${f2(x)} ${f2(y)}) scale(${s})">${d}</g>`;
  // on / off entity: lit, or dim and struck out; an entity that is gone or not known never looks like either
  const flag = (x, y, s, d, v, hot) => (v === 'on' ? put(x, y, s, hot, d) : put(x, y, s, v === 'off' ? 'pale' : v === 'unavailable' ? 'gone' : 'ask', v === 'off' ? `${d}<path class="cut" d="M-10 10L10 -10"/>` : `<g opacity=".32">${d}</g>${v === 'unavailable' ? CROSS : ASK}`));

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--da-ok:var(--appliance-ok-color,#43a047);--da-alert:var(--appliance-alert-color,#db4437);--da-warn:var(--appliance-warn-color,#ffa000);transition:box-shadow .5s}
.title{font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.say,.sub{text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.say{font-size:16px;line-height:22px;height:22px;font-weight:600;color:var(--primary-text-color)}.sub{font-size:12px;line-height:16px;height:16px;color:var(--secondary-text-color)}
.ok .say.good{color:var(--da-ok)}.warn .say{color:var(--da-warn)}.alert .say{color:var(--da-alert)}
ha-card.alert{box-shadow:0 0 0 1px color-mix(in srgb,var(--da-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--da-alert) 30%,transparent)}
.tiles{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.tile{box-sizing:border-box;flex:1 1 max(68px,30%);display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center}.tile[data-k="last_access"],.tile[data-k="last_ring"],.tile[data-k="rule"]{flex-basis:max(104px,30%)}.tile.see{cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tile.hide{display:none}
svg.da{display:block;width:calc(100% * var(--illus-scale,1));max-width:calc(420px * var(--illus-scale,1));height:auto;margin:4px auto 2px;cursor:pointer;font-family:Arial,Helvetica,sans-serif}
/* compact: small fixed places; the picture takes the height that is left */
ha-card.compact{display:flex;flex-direction:column;padding:6px}.compact .title{flex:none;font-size:12px;line-height:16px}.compact .tiles,.compact .sub{display:none}.compact .say{flex:none;font-size:12px;line-height:16px;height:16px}.compact svg.da{flex:1 1 130px;min-height:0;height:auto;margin:3px auto 0}
/* the door: only the leaf moves, the frame stays */
.leaf{transform:translate(${L}px,0) scale(1,1);transition:transform .6s ease}.shade{transition:transform .6s ease;transform:translate(${R}px,0)}.room{opacity:0;transition:opacity .4s}
.door-open .leaf{transform:translate(${L}px,0) scale(.34,1)}.door-open .shade{transform:translate(${f2(L + (R - L) * .34)}px,0)}.door-opening .leaf,.door-closing .leaf{transform:translate(${L}px,0) scale(.68,1)}.door-opening .shade,.door-closing .shade{transform:translate(${f2(L + (R - L) * .68)}px,0)}.door-open .room,.door-opening .room,.door-closing .room{opacity:1}
.door-unknown .leaf{opacity:.24}.door-unavailable .leaf{opacity:.12}.strike{fill:#6d767d}.bolt{opacity:0;transition:opacity .3s}.lock-locked .strike,.lock-locking .strike{fill:#8f989e}.lock-unlocked .strike,.lock-open .strike{fill:#35b46b}.lock-jammed .strike{fill:#e5484d}
.lock-locked:is(.door-closed,.door-unknown) .bolt{opacity:1}.lock-jammed:is(.door-closed,.door-unknown) .bolt{opacity:1;fill:#ff8a80}
.fr{fill:none;stroke-width:4;opacity:0}.fr.l{stroke:#ff3b30}.fr.e{stroke:#22c55e}.sys-lockdown .fr.l,.sys-evacuation .fr.e{opacity:1}
/* light of the reader: colours of the maker's guide */
.da-body{filter:drop-shadow(0 1.400px 2px rgba(0,0,0,.42))}
.led{fill:var(--led,var(--own));filter:drop-shadow(0 0 1.200px var(--led,var(--own)))}.led.back{filter:drop-shadow(0 0 2.4px var(--led,var(--own))) drop-shadow(0 0 1.2px var(--led,var(--own)))}.led.ring{fill:none;stroke:var(--led,var(--own));stroke-width:1.6}.core{fill:#fff;opacity:.14}.hs{stop-color:var(--led,transparent)}.halo{opacity:0}
.l-granted{--led:#2f8bff}.l-denied{--led:#ff3b30}.l-lockdown{--led:#ff2a1f}.l-evacuation{--led:#22d16a}.l-enroll{--led:#58a6ff}.l-ring{--led:#4db2ff}.l-off{--led:#3a4045}.l-off .led,.l-off .hl{filter:none}.l-off .core{opacity:0}
:is(.l-granted,.l-denied,.l-lockdown,.l-evacuation,.l-enroll,.l-ring) .halo{opacity:1}:is(.l-granted,.l-denied,.l-lockdown,.l-evacuation,.l-enroll,.l-ring) .led.ring{stroke-width:3.6}
.l-granted :is(.led,.core,.halo),.l-denied :is(.led,.core,.halo){animation:datwice 1.800s linear infinite}.l-lockdown :is(.led,.core,.halo){animation:dastrobe .9s steps(1,end) infinite}.l-enroll :is(.led,.core,.halo){animation:dabreathe 2.600s ease-in-out infinite}.da .hub :is(.led,.core),.kind-h :is(.led,.core){animation:none}
/* the hub beside a reader keeps its own lights */
.kind-h .halo{display:none}.kind-h:is(.l-granted,.l-denied,.l-lockdown,.l-evacuation,.l-enroll,.l-ring){--led:initial}.hub{--led:initial}.hub .da-body{filter:none}.box{filter:drop-shadow(0 .8px 1.3px rgba(0,0,0,.5))}.l-off .hub{--led:#3a4045}.dead .box{filter:none}
.waves{fill:none;stroke:#4db2ff;stroke-width:3;stroke-linecap:round}.waves path{animation:dawave 1.200s ease-in-out infinite}.waves path:nth-child(2){animation-delay:.2s}
.hl{fill:#e2e5e8;stroke:#b9bfc3;stroke-width:.2}.door-closed .hl.door{fill:#fff;stroke:#5f95c4;stroke-width:.35}.door-open .hl.door,.door-opening .hl.door,.door-closing .hl.door,:is(.l-granted,.lock-unlocked,.lock-unlocking,.lock-open,.lock-opening) .hl.lock,:is(.sys-lockdown,.sys-evacuation) .hl.emg{fill:#fff;stroke:#3fa9ff;stroke-width:.7;filter:drop-shadow(0 0 1.600px #1e90ff);animation:dablink .7s steps(1,end) infinite}
.screen{opacity:0}.page{transition:opacity .2s}.busy .page{opacity:.1}.l-off .page,.l-off .keys{opacity:.12}.dead :is(.art,.house,.hub,.wire){filter:grayscale(1);opacity:.42}
.mk{fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;color:#90a3b0}.mk .fl{fill:currentColor}.hole{stroke:var(--card-background-color,#1c1c1c)}.paper{fill:var(--card-background-color,#1c1c1c)}
.steel{color:#8fa3b1}.green{color:#2fb566}.red{color:#f0463c}.amber{color:#f09a1a}.blue{color:#3b97f3}.cyan{color:#17a9bd}.violet{color:#9a6cf0}.pale{color:#8d989f}.gone{color:#8a9197}.ask{color:#c9a020}.mk path.green,.mk path.red,.mk path.amber{stroke:currentColor}.cut{stroke-width:2.6}.row .mk:not(.pale,.gone,.ask,.blue,.green,.amber,.red){color:var(--primary-text-color,#444)}
.go{animation:dablink .8s steps(1,end) infinite}
@keyframes datwice{0%,12%,24%,60%,100%{opacity:1}6%,18%{opacity:.12}}@keyframes dastrobe{0%{opacity:1}50%{opacity:.12}}@keyframes dabreathe{0%,100%{opacity:1}50%{opacity:.25}}@keyframes dawave{0%,100%{opacity:1}50%{opacity:.25}}@keyframes dablink{0%{opacity:1}50%{opacity:.35}}
.noanim *{animation:none!important;transition:none!important}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;
  const TILES = [['door', 'mdi:door'], ['lock', 'mdi:lock'], ['rule', 'mdi:calendar-lock'], ['last_access', 'mdi:card-account-details-outline'], ['last_ring', 'mdi:doorbell']];
  // the ways to identify oneself that may be named; anything else could be the name of a person or of a card
  const WAYS = /^(nfc|pin|pin[ _]?code|face|face[ _]?unlock|fingerprint|mobile|mobile[ _]?(tap|button|unlock)|bt[ _]?(tap|button)|touch[ _]?pass|qr|qr[ _]?code|wave|hand[ _]?wave|remote|remote[ _]?unlock|button|rex|key|license[ _]?plate|call|intercom)$/i;

  class ApplianceDoorAccessCard extends HTMLElement {
    // config under its usual name: card-mod (findConfig) reads node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const h = hass || {}, all = Object.keys(h.states || {}), key = (i) => ((h.entities || {})[i] || {}).translation_key, f = (re, d) => all.find((i) => i.startsWith(d) && re.test(key(i) || '')) || '';
      return { model: 'generic', entity_door: f(/^access_door_dps$/, 'binary_sensor.') || all.find((i) => /^binary_sensor\./.test(i) && ((h.states[i] || {}).attributes || {}).device_class === 'door') || '', entity_access: f(/^(access|access_event|access_result)$/, 'event.'), entity_doorbell: f(/^(doorbell|doorbell_event|access_doorbell)$/, 'event.') };
    }
    // Read-only discovery. Leave access and alarm controls explicit.
    static get deviceRules() { return { entity_door: 'binary_sensor@door;binary_sensor:door_open' }; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      // display only: whatever could press, switch or choose something is dropped here, before any shared helper reads it
      const { tap_action, hold_action, double_tap_action, extra_controls, ...safe } = c; // eslint-disable-line no-unused-vars
      if (Array.isArray(safe.extra_tiles)) safe.extra_tiles = safe.extra_tiles.map((i) => (i && typeof i === 'object' ? { ...i, dropdown: false } : i));
      this._c = { event_seconds: 15, ...safe };
      if (this._c.model !== 'none' && !MODELS.includes(this._c.model)) this._c.model = 'generic';
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    disconnectedCallback() { clearTimeout(this._late); }
    connectedCallback() { if (this._built && this._hass) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const o = this._c.labels; return o && o[k] != null && o[k] !== '' ? String(o[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _v(id) { const s = this._st(id); return s ? String(s.state) : 'unavailable'; }
    // details only of entities without a control: those of a lock, a cover, a switch or a select could unlock the door
    _more(id) { if (id && READ.test(id)) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _title() { return this._c.name || (this._c.model === 'none' ? devFor(this._c) : devOf(this._c.model)).title || this._t('name'); }
    _say(s) {
      const raw = String(s.state), h = this._hass;
      try { const t = h.formatEntityState && h.formatEntityState(s); if (t && t !== raw) return t; } catch (e) { /* raw value */ }
      const t = raw.replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1);
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : `${d.toLocaleDateString(loc, { day: 'numeric', month: 'short' })} ${time}`;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' }), d = devFor(this._c), halo = `<ellipse class="halo" cx="${d.cx}" cy="${d.cy}" rx="${f2(Math.min(70, d.w * d.k / 2 + 36))}" ry="${f2(Math.min(132, d.h * d.k / 2 + 36))}" fill="url(#da-halo)"/>`;
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="title"></div>
        <svg class="da" viewBox="0 0 360 290" role="img" text-rendering="geometricPrecision">${DEFS}${d.hub ? halo : ''}<g class="house">${DOOR}${rr(55, 13, 146, 254, 4, 'class="fr l"')}${rr(60, 18, 136, 244, 2, 'class="fr e"')}</g>
        ${d.hub || halo}<g class="art" transform="translate(${d.x} ${d.y}) scale(${d.k})">${d.art}</g><g class="fx"></g></svg>
        <div class="say"></div><div class="sub"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div></ha-card>`;
      this._root = root; this._card = root.querySelector('ha-card'); this._svg = root.querySelector('svg.da'); this._d = d; this._built = true;
      this._svg.addEventListener('click', () => { const c = this._c; this._more([c.entity_door, ...list(c.entity_access), ...list(c.entity_doorbell), c.entity_rule].find((id) => id && READ.test(id))); });
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(el.dataset.id)));
    }

    // the newest of some events: what it says, whether it is still shown
    _event(ids, ring) {
      const hold = Math.max(1, Number(this._c.event_seconds) || 15); let best = null;
      list(ids).forEach((id) => {
        const s = this._st(id), a = (s && s.attributes) || {}, v = this._v(id);
        if (/^binary_sensor\./.test(id)) { if (v === 'on') best = { kind: 'ring', fresh: true, at: Date.now(), id }; return; } // it rings as long as it says so
        const at = Date.parse(v), type = String(a.event_type || ''); if (!at) return;
        if (best && best.at > at) return;
        const res = String(a.result || '').toUpperCase(), way = /exit/i.test(`${type} ${a.direction || ''}`) ? 'exit' : /(^|_)entry|\bentry|^in$/i.test(`${type} ${a.direction || ''}`) ? 'entry' : '';
        const kind = /stop|end/i.test(type) ? 'stop' : ring || /ring|doorbell/i.test(type) ? 'ring' : res === 'INCOMPLETE' ? 'incomplete' : /den|block|fail|reject/i.test(`${type} ${res}`) || (res && res !== 'ACCESS' && !/grant|success/i.test(type)) ? 'denied' : 'granted';
        const age = (Date.now() - at) / 1000; best = { kind, way: /granted|denied|incomplete/.test(kind) ? way : '', at, id, s, fresh: age > -60 && age < hold };
        if (best.fresh) this._due.push(hold - age);
      });
      return best;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, t = (k) => this._t(k), d = this._d; this._due = [];
      const raw = c.entity_door ? this._v(c.entity_door) : '', cover = /^cover\./.test(c.entity_door || ''), stuck = cover && ((this._st(c.entity_door) || {}).attributes || {}).obstruction_detected === true;
      const door = !c.entity_door || raw === 'unknown' ? 'unknown' : { on: 'open', off: 'closed', open: 'open', closed: 'closed', opening: 'opening', closing: 'closing' }[raw] || 'unavailable';
      const lk = c.entity_lock ? this._v(c.entity_lock) : 'unknown', lock = own(LOCK, lk) ? lk : 'unknown';
      const acc = this._event(c.entity_access), bell = this._event(c.entity_doorbell, true), ringing = [bell, acc].find((e) => e && e.fresh && e.kind === 'ring' && !(acc && acc !== e && acc.fresh && acc.at >= e.at && acc.kind !== 'ring') && !(bell && bell !== e && bell.kind === 'stop' && bell.at >= e.at));
      const ev = acc && acc.fresh && /granted|denied|incomplete/.test(acc.kind) && !ringing ? acc : ringing || null;
      const rv = c.entity_rule ? this._v(c.entity_rule) : '', rule = !rv ? '' : rv === 'unavailable' ? rv : own(RULE, rv) && rv !== 'none' ? rv : rv === 'unknown' || rv === 'reset' || rv === 'none' ? 'none' : 'custom';
      const sys = ['lockdown', 'evacuation'].map((k) => [k, c[`entity_${k}`] ? this._v(c[`entity_${k}`]) : '']), on = Object.fromEntries(sys.map(([k, v]) => [k, v === 'on']));
      const all = [c.entity_door, c.entity_lock, ...list(c.entity_access), ...list(c.entity_doorbell), c.entity_rule, c.entity_lockdown, c.entity_evacuation].filter(Boolean), dead = all.length > 0 && all.every((id) => this._v(id) === 'unavailable'), evs = [...list(c.entity_access), ...list(c.entity_doorbell)], cut = evs.length > 0 && evs.every((id) => this._v(id) === 'unavailable');

      // settings of the reader, below it
      const inds = list(c.indicators).slice(0, 14).map((id) => {
        const s = this._st(id), v = this._v(id), key = ((this._hass.entities || {})[id] || {}).translation_key || '', k = own(SET, key) != null ? key : Object.keys(SET).sort((a, b) => b.length - a.length).find((n) => new RegExp(`(^|[._])${n}$`).test(id)) || 'other';
        return { id, k, v, s };
      });
      const enroll = inds.some((i) => i.k === 'nfc_enrollment' && i.v === 'waiting');
      const light = dead ? 'off' : on.evacuation ? 'evacuation' : on.lockdown ? 'lockdown' : ev ? { granted: 'granted', denied: 'denied', incomplete: 'denied', ring: 'ring' }[ev.kind] : enroll ? 'enroll' : 'idle';

      let fx = put(27, 52, 1.35, LOCK[lock][1], LOCK[lock][0]);
      if (rule) fx += rule === 'unavailable' ? flag(27, 111, 1.35, RULE.none[0], rule) : put(27, 111, 1.35, RULE[rule][1], RULE[rule][0]);
      sys.forEach(([k, v], i) => { if (v) fx += flag(27, 170 + i * 59, 1.35, SYS[k], v, k === 'lockdown' ? 'red go' : 'green go'); });
      // on the door: not known, gone, moving, blocked
      if (door === 'unknown') fx += put(128, 144, 3, 'steel', ASK); else if (door === 'unavailable') fx += put(128, 144, 3, 'gone', CROSS);
      if (/ing$/.test(door)) fx += put(169, 144, 1.5, 'go', `<g stroke="#6b4a1e">${door === 'opening' ? '<path d="M8 0H-8M-2 -6L-8 0L-2 6"/>' : '<path d="M-8 0H8M2 -6L8 0L2 6"/>'}</g>`);
      if (stuck) fx += put(128, 226, 1.3, 'red go', '<path d="M0 -10L11 9H-11Z" fill="#fff"/><path d="M0 -3.500V3M0 5.900V6.1"/>');
      if (ev) { const e = EV[ev.kind]; fx += ev.way ? put(d.cx - 17, 21, 1.25, e[1], e[0]) + put(d.cx + 17, 21, 1.25, e[1], EV[ev.way][0]) : put(d.cx, 21, ev.kind === 'ring' ? 1.35 : 1.4, e[1], e[0]); } else if (dead || cut) fx += put(d.cx, 21, 1.3, 'gone', NOLINK);
      if (ev && ev.kind === 'ring' && d.kind !== 'h') { const a = d.w * d.k / 2; fx += `<g class="waves">${[1, -1].map((m) => (d.hub ? [4, 8] : [6, 12]).map((o, i) => { const x = f2(d.cx + m * (a + o)), h = 16 + i * 9; return `<path d="M${x} ${d.cy - h}Q${f2(x + m * (4 + i * 2))} ${d.cy} ${x} ${d.cy + h}"/>`; }).join('')).join('')}</g>`; }
      // a reader with a screen says it there as well
      if (d.kind === 'p' && !dead) {
        const e = on.evacuation ? [SYS.evacuation, '#5ef09a'] : on.lockdown ? [SYS.lockdown, '#ff7b72'] : ev ? [EV[ev.kind][0], { granted: '#8fd0ff', denied: '#ff7b72', incomplete: '#ffc466', ring: '#8fd0ff' }[ev.kind]] : enroll ? [SET.nfc, '#8fd0ff'] : null;
        if (e) fx += `<g class="mk" style="color:${e[1]}" transform="translate(${d.cx} ${f2(d.y + 82 * d.k)}) scale(${f2(d.k * .86)})">${e[0]}</g>`;
      }
      const n = inds.length, size = n <= 4 ? 34 : 20, per = 7;
      inds.forEach(({ k, v, s }, i) => {
        const line = Math.floor(i / per), inLine = Math.min(per, n - line * per), x = CX + (i % per - (inLine - 1) / 2) * size, y = n <= per ? 264 : 254 + line * 20, z = n <= 4 ? 1.2 : .86, sym = own(own(VAL, k), v);
        const g = own(VAL, k) ? (sym == null ? '' : SET[k] + sym) : v === 'on' || v === 'off' ? SET[k] : `<g transform="translate(-3 -3) scale(.6)">${SET[k]}</g><text x="2" y="9" text-anchor="middle" stroke="none" fill="currentColor" font-size="9" font-weight="700">${esc(String(v).slice(0, 4))}</text>`;
        fx += `<g class="row">${lost(v) ? flag(x, y, z, SET[k] || SET.other, v) : own(VAL, k) ? put(x, y, z, k === 'nfc_enrollment' ? own(HUE, v) || '' : '', g || SET.other) : v === 'on' || v === 'off' ? flag(x, y, z, SET[k], v, '') : put(x, y, z, '', g)}</g>`;
      });
      const svg = this._svg, nm = svg.querySelector('.nm'); if (nm) { const n14 = [...(c.name || '')]; const n = n14.length > 14 ? `${n14.slice(0, 13).join('').trim()}…` : n14.join('');
        nm.textContent = n; nm.setAttribute('font-size', f2(Math.min(3, 23.2 / [...n].reduce((l, ch) => l + (/[ijltfrI.,:'! ]/.test(ch) ? .34 : /[a-z0-9]/.test(ch) && !/[mw]/.test(ch) ? .58 : .9), 1)))); } // the name stays on the screen, whatever the font
      svg.setAttribute('class', `da kind-${d.kind} door-${door} lock-${lock} l-${light}${dead ? ' dead' : ''}${d.kind === 'p' && (ev || enroll || on.lockdown || on.evacuation) ? ' busy' : ''}${sys.map(([k]) => (on[k] ? ` sys-${k}` : '')).join('')}`);
      svg.querySelector('.fx').innerHTML = fx;
      clearTimeout(this._late); this._late = this._due.length ? setTimeout(() => this.isConnected && this._render(), Math.min(...this._due) * 1000 + 200) : 0;

      /* words: one line for what matters most, one for the detail. Both keep their height when they are empty */
      const low = (x) => x.charAt(0).toLocaleLowerCase(this._lang()) + x.slice(1), doorS = this._st(c.entity_door), lockS = this._st(c.entity_lock), until = c.entity_rule_until && Date.parse(this._v(c.entity_rule_until)), ruleText = rule === 'none' ? t('no_rule') : rule === 'unavailable' ? t(rule) : rule ? this._say(this._st(c.entity_rule)) : '';
      const lockText = lock === 'open' ? t('unlatched') : lock === 'opening' ? t('unlatching') : t(lock), doorText = door === 'unknown' ? t('door_unknown') : door === 'unavailable' ? t('door_unavailable') : t(door), known = c.entity_lock && !lost(lock);
      const both = !c.entity_door && known ? lockText : known && /^(open|closed)$/.test(door) ? `${doorText}, ${low(lockText)}` : doorText;
      const evWord = ev && { granted: 'access_granted', denied: 'access_denied', incomplete: 'access_incomplete', ring: 'ring' }[ev.kind];
      const [cls, say] = on.evacuation ? ['alert', t('evacuation')] : on.lockdown ? ['alert', t('lockdown')] : dead ? ['off', t('unavailable')] : ev ? [{ granted: 'ok', ring: 'warn', denied: 'alert', incomplete: 'warn' }[ev.kind], t(evWord)] : lock === 'jammed' ? ['alert', t('jammed')] : stuck ? ['alert', t('obstructed')] : ['ok', both];
      const a = (ev && ev.s && ev.s.attributes) || {}, who = c.show_person === true && a.actor ? String(a.actor) : '', how = String(a.authentication || ''), way = ev && ev.way ? t(ev.way) : '';
      const sub = dead ? '' : on.evacuation || on.lockdown ? both : ev ? [way, who, how && (WAYS.test(how.trim()) || c.show_person === true) ? how.replace(/_/g, ' ') : ''].filter(Boolean).join(', ') : jammedOr(lock, stuck) ? both
        : rule && !/^(none|unavailable)$/.test(rule) ? `${t('rule')}: ${ruleText}${until ? `, ${low(t('until').replace('{time}', this._time(this._v(c.entity_rule_until))))}` : ''}` : doorS && !lost(raw) && doorS.last_changed ? t('since').replace('{time}', this._time(doorS.last_changed)) : '';
      this._card.className = `${cls}${c.compact ? ' compact' : ''}${c.animations === false ? ' noanim' : ''}`;
      const q = (x) => this._root.querySelector(x), title = q('.title'); title.textContent = this._title(); title.title = this._title();
      q('.say').textContent = say; q('.say').className = `say${ev && ev.kind === 'granted' ? ' good' : ''}`; q('.sub').textContent = sub; q('.sub').style.display = c.show_detail === false ? 'none' : ''; q('.say').style.display = c.show_status === false ? 'none' : '';
      svg.setAttribute('aria-label', [this._title(), say, sub, d.beside].filter(Boolean).join(', '));

      const la = c.entity_last_access ? this._st(c.entity_last_access) : acc && acc.s, V = {
        door: [c.entity_door, door === 'unknown' || door === 'unavailable' ? t(door) : doorText], lock: [c.entity_lock, lockText], rule: [c.entity_rule, ruleText],
        last_access: [c.entity_last_access || (acc && acc.id) || list(c.entity_access)[0], (la && this._time(la.state)) || '--'], last_ring: [(bell && bell.id) || list(c.entity_doorbell).find((i) => /^event\./.test(i)), (bell && bell.s && bell.kind === 'ring' && this._time(bell.s.state)) || '--'],
      };
      this._root.querySelectorAll('.tile[data-k]').forEach((el) => {
        const k = el.dataset.k, [id, val] = V[k]; el.dataset.id = id || ''; el.classList.toggle('hide', !id || c[`show_${k}`] === false); el.classList.toggle('see', READ.test(id || ''));
        el.querySelector('.lbl').textContent = this._l(k); el.querySelector('.v').textContent = val;
      });
    }
  }
  const jammedOr = (lock, stuck) => lock === 'jammed' || stuck;
  customElements.define(TAG, ApplianceDoorAccessCard);

  /* ---- visual editor ---- */
  class ApplianceDoorAccessCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const c = { ...e.detail.value }, fit = hubsFor(c.model || 'generic');
          // the switch hides the hub and keeps the choice; another reader gets a hub that works with it
          if (c.model === 'none') { delete c.show_hub; if (!fit.includes(c.hub)) c.hub = fit[0]; } else if (c.show_hub && !fit.includes(c.hub)) { if (fit[0]) c.hub = fit[0]; else { delete c.hub; delete c.show_hub; } } else if (!c.show_hub && !c.hub) delete c.show_hub;
          this._c = c;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const c = { model: 'generic', ...this._c }, fit = hubsFor(c.model), shown = hubOf(c), tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] }, multi = ['entity_access', 'entity_doorbell', 'indicators'];
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } }), bool = (name, def = true) => ({ name, default: def, selector: { boolean: {} } });
      this._form.hass = this._hass;
      this._form.data = { ...this._c, ...(fit.length && c.model !== 'none' ? { show_hub: !!shown } : {}), ...(shown ? { hub: shown } : {}), ...Object.fromEntries(multi.filter((k) => this._c[k] != null).map((k) => [k, list(this._c[k])])) };
      this._form.computeHelper = s => s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined;
      this._form.schema = [
        ...(window.applianceDeviceWrap ? [{ name: 'device', selector: { device: { multiple: true } } }] : []),
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'model', default: 'generic', selector: { select: { mode: 'dropdown', options: [...MODELS.map((value) => ({ value, label: devOf(value).title || tr.model_generic })), { value: 'none', label: tr.model_none }] } } },
        ...(fit.length && c.model !== 'none' ? [{ name: 'show_hub', selector: { boolean: {} } }] : []),
        ...(shown ? [{ name: 'hub', selector: { select: { mode: 'dropdown', options: fit.map((value) => ({ value, label: devOf(value).title })) } } }] : []),
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass), ...(window.applianceControlsSizeField ? [window.applianceControlsSizeField] : []),
        { name: 'extra_tiles', selector: { object: {} } },
        ent('entity_door', ['binary_sensor', 'cover']), ent('entity_lock', ['lock']), ent('entity_access', ['event'], true), ent('entity_doorbell', ['event', 'binary_sensor'], true),
        { name: 'event_seconds', default: 15, selector: { number: { min: 1, max: 600, step: 1, mode: 'box', unit_of_measurement: 's' } } },
        ent('entity_rule', ['sensor', 'select']), ent('entity_rule_until', ['sensor']), ent('entity_lockdown', ['switch', 'binary_sensor']), ent('entity_evacuation', ['switch', 'binary_sensor']), ent('entity_last_access', ['sensor']), ent('indicators', ['switch', 'select', 'sensor', 'binary_sensor', 'number'], true),
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_person', false), bool('show_status'), bool('show_detail'), ...TILES.map(([k]) => bool(`show_${k}`)), bool('compact', false), bool('animations')] },
      ];
      this._form.computeLabel = (s) => tr[`f_${s.name}`] ?? (s.name.startsWith('show_') ? tr[s.name.slice(5)] : undefined) ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', ApplianceDoorAccessCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Animated door with its reader, and its hub if wanted: open or closed, lock, access granted or refused, doorbell, lock rule, lockdown. Display only.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-access.md',
  });
})();
