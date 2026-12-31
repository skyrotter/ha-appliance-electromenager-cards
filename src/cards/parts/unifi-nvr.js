  /* UniFi Protect recorders for appliance-nvr-card, seen straight from the front and drawn in millimetres (data sheet sizes).
   * build.js pastes this file into camera.js. A recorder is drawn once and never moves: the states only change its lights, its screen, the
   * marks on its bays and the panel above it (storage, load, alarm…), whose places depend on the entities of the card, not on their states.
   * NVU.key(model) → key or ''; NVU.svg(key); NVU.feed(svg, data) draws the states. Original drawings, no logo. */
  const NVU = (() => {
    const n = (v) => +v.toFixed(2), stops = (l) => l.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? '' : ` stop-opacity="${a}"`}/>`).join('');
    const lin = (id, l, flat) => `<linearGradient id="ID-${id}" x1="0" y1="0" x2="${flat ? 1 : 0}" y2="${flat ? 0 : 1}">${stops(l)}</linearGradient>`;
    const rect = (x, y, w, h, r, f, more = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"${r ? ` rx="${r}"` : ''} fill="${f}"${more}/>`;
    const text = (x, y, s, t, f = '#3b3d42', more = '') => `<text x="${n(x)}" y="${n(y)}" font-size="${s}" fill="${f}"${more}>${t}</text>`;
    const mid = ' text-anchor="middle"', bold = ' font-weight="700"';
    const warn = '<path class="tri" d="M0 -8.6 L9.6 7.6 H-9.6Z"/><path class="ex" d="M0 -3.4 V2.4 M0 5 V5.1"/>';
    /* one drive bay: door (one or two parts), its light, and what is wrong with the drive. k: size of the mark */
    const bay = (i, x, y, w, h, lx, split) => {
      const door = split ? `${rect(x, y, split, h, .3, 'url(#ID-d)')}${rect(x + split + .7, y, w - split - .7, h, .5, 'url(#ID-d)')}` : rect(x, y, w, h, .3, 'url(#ID-d)');
      return `<g class="nb" data-b="${i}">${door}${rect(x, y, split || w, .5, 0, '#fff', ' opacity=".5"')}${rect(x, y + h - .7, w, .7, 0, '#000', ' opacity=".12"')}<rect class="nb-t" x="${x}" y="${n(y)}" width="${w}" height="${n(h)}" rx=".5"/>
        <circle class="nb-h" cx="${n(lx)}" cy="${n(y + h / 2)}" r="1.7"/><circle class="nb-l" cx="${n(lx)}" cy="${n(y + h / 2)}" r="1"/><g class="nb-m" transform="translate(${n(x + (split || w) / 2)} ${n(y + h / 2)}) scale(${n(h / 24)})"><g class="m-bad">${warn}</g><g class="m-na"><path d="M-7 -7 L7 7 M7 -7 L-7 7"/></g><g class="m-unk"><path d="M-4 -4.4 A4.2 4.2 0 1 1 0 1.4 V3.4 M0 7.4 V7.5"/></g></g></g>`;
    };
    // dark gap beside a door, with the grey latch of the drive tray in it
    const gap = (x, y, w, h) => `${rect(x, y, w, h, 0, '#0c0d0f')}${rect(x + w * .3, y + h * .2, w * .28, h * .6, 0, '#6d7077')}`;
    const slots = (y, l, h = 1.35) => l.map(([a, b]) => rect(a, y, b - a, h, h / 2, '#141518')).join('');
    // vents of the G2: a slot with a row of small holes
    const mesh = (y, l, h) => l.map(([a, b]) => `${rect(a, y, b - a, h, h / 2, '#26282b')}<path d="M${a + 1.6} ${n(y + h / 2)}H${b - 1}" stroke="#85888d" stroke-width="${n(h * .42)}" stroke-dasharray=".7 2.1"/>`).join('');
    const reset = (x, y, s = 2) => `<circle cx="${x}" cy="${y}" r=".95" fill="#2a2c30"/>${text(x + 2, y + s * .36, s, 'RESET', '#4b4e54')}`;
    const floor = (w, h, a = 6) => `<ellipse cx="${w / 2}" cy="${h}" rx="${n(w / 2 + a)}" ry="${n(a / 2.4)}" fill="url(#ID-s)"/>`;
    const shade = `<radialGradient id="ID-s">${stops([[0, '#000', .6], [.75, '#000', .42], [1, '#000', 0]])}</radialGradient>`;
    const VENT = [0, 1, 2, 3, 4].map((i) => [36.4 + 77.6 * i, 111 + 77.6 * i]), jack = (x, y) => `${rect(x, y, 16.8, 13.9, .5, '#b9bbbf', ' stroke="#7c7f85" stroke-width=".4"')}${rect(x + .7, y + .7, 4, 2.9, .3, '#d9dadc')}<path d="M${x + 1.8} ${y + 3.8}H${x + 4.4}V${y + 2}H${x + 6}V${y + .8}H${x + 10.8}V${y + 2}H${x + 12.4}V${y + 3.8}H${x + 15}V${y + 11.4}H${x + 1.8}Z" fill="#111316"/><path d="M${x + 4} ${y + 11}V${y + 8.2}M${x + 5.5} ${y + 11}V${y + 8.2}M${x + 7} ${y + 11}V${y + 8.2}M${x + 8.5} ${y + 11}V${y + 8.2}M${x + 10} ${y + 11}V${y + 8.2}M${x + 11.5} ${y + 11}V${y + 8.2}M${x + 13} ${y + 11}V${y + 8.2}" stroke="#6b6450" stroke-width=".5"/><rect class="nl g" x="${x + 12.2}" y="${y + 1.6}" width="3.8" height="2.1" rx=".3"/>`;

    /* 442 x 44 and 442 x 87 mm: flat silver steel front, light bar at the top left (NVR) or touchscreen (NVR Pro) */
    const steel = (h) => `<defs>${lin('b', [[0, '#eceded'], [.02, '#dcdcdf'], [.5, '#d0d0d3'], [.96, '#c6c6ca'], [1, '#8f9196']])}${lin('d', [[0, '#d6d6d9'], [1, '#c9c9cd']])}${shade}</defs>${floor(442, h)}${rect(0, 0, 442, h, .8, 'url(#ID-b)', ' stroke="#909298" stroke-width=".4"')}${rect(.8, .5, 440.4, .6, 0, '#fff', ' opacity=".75"')}`;
    const row = (x0, y, h, first, count, x1) => `${rect(x0, y - .6, x1 - x0, h + 1.2, .4, '#0c0d0f')}${gap(x0, y - .3, 2.6, h + .6)}${Array.from({ length: count }, (_, i) => `${i ? gap(x0 + 108.4 * i, y - .3, 2.7, h + .6) : ''}${bay(first + i, n(x0 + 2.7 + 108.4 * i), y, 105.2, h, x0 + 98.9 + 108.4 * i)}`).join('')}`;
    const nums = (x0, y, first, count) => Array.from({ length: count }, (_, i) => text(x0 + 55.2 + 108.4 * i, y, 2.1, first + 1 + i, '#4b4e54', mid)).join('');
    const unvr = () => `${steel(44)}<rect class="nl b" x="4.9" y="2.9" width="23.4" height="1.5" rx=".7"/>${slots(2.9, VENT)}${row(4.1, 8.5, 27.6, 0, 4, 437.6)}${text(13.4, 42, 2.9, 'NVR', '#2b2d31', bold)}${nums(4.1, 41.4, 0, 4)}${reset(427, 40.7)}`;
    const cam = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})"><rect x="-2.6" y="-5" width="5.2" height="10.4" rx="2.6" fill="#f2f4f6"/><circle cy="-2.2" r="2.3" fill="#1b4f9c"/><circle cy="-2.2" r="1" fill="#7fb6ff"/></g>`;
    const touch = `<g>${rect(4.5, 12.9, 23.6, 23.5, 2.2, '#07080f', ' stroke="#5d6066" stroke-width=".3"')}<g class="scr"><g class="s-ok"><path d="M16.3 13.4V19M16.3 30.3V35.9M5 24.6H10.7M21.9 24.6H27.6" stroke="#5b46c8" stroke-width=".35" opacity=".9"/><circle cx="16.3" cy="24.6" r="5.6" fill="#0b1022" stroke="#2f6fd0" stroke-width=".4"/>${cam(16.3, 24.8, .62)}
        <path d="M8 18.8V17.2H9.2V16.4H11.2V17.2H12.4V18.8H11.4V19.4H9V18.8Z" fill="#f0f2f5"/><rect x="21.4" y="15.9" width="3" height="3.6" rx=".3" fill="none" stroke="#7fb6ff" stroke-width=".5"/><path d="M22.2 17.2H23.6M22.2 18.3H23.6" stroke="#7fb6ff" stroke-width=".4"/><circle cx="10" cy="31.4" r="1.7" fill="#5b9bf0"/><circle cx="22.9" cy="31.4" r="1.6" fill="none" stroke="#b9c6f2" stroke-width=".4"/><path d="M22.9 31V32.4M22.9 30.4V30.5" stroke="#b9c6f2" stroke-width=".5"/></g>
        <g class="s-bad" transform="translate(16.3 24.8)">${warn}</g></g><path d="M4.5 27V15.1A2.2 2.2 0 0 1 6.7 12.9H21Z" fill="#fff" opacity=".05"/></g>`;
    const unvrPro = () => `${steel(87.4)}${slots(2.8, VENT)}${slots(83, VENT)}${touch}${text(16.3, 41, 3, `<tspan font-weight="700">NVR</tspan> Pro`, '#2b2d31', mid)}${row(36.2, 10.2, 28.8, 0, 3, 362.1)}${nums(36.2, 43.2, 0, 3)}${row(3.9, 48, 28.8, 3, 4, 437.4)}${nums(3.9, 80.9, 3, 4)}
      ${text(394.4, 17, 2.2, 1, '#4b4e54', mid)}${text(412.9, 17, 2.2, 2, '#4b4e54', mid)}${jack(386.1, 20.6)}<rect class="nl w" x="411.7" y="19.1" width="2.4" height="2.4" rx=".3"/>${rect(405.5, 24.3, 15, 10.2, .4, '#8f8f93', ' stroke="#5c5e63" stroke-width=".4"')}${rect(406.4, 28.8, 8.8, 4.8, 0, '#17181b')}${rect(415.6, 25.4, 4, 8, 0, '#3a3335')}<path d="M410.4 25.6H414V29H410.4Z" fill="#3c3e42" stroke="#aaacb0" stroke-width=".3"/><path d="M409.8 34.3H416.2L415.4 36.2H410.6Z" fill="#6d6f74"/>${rect(405.5, 38.2, 15, 1.7, 0, '#85878c')}${text(413, 39.6, 1.6, '10G', '#eee', mid)}${reset(427, 83.7)}`;

    /* 442.4 mm G2: rounded aluminium frame, bright upper edge, doors with a separate latch */
    const g2 = (h, rows, name, top, vent, line, foot, vh) => {
      const frame = `M9 0H433.4Q442.4 0 442.4 9V${h - 9}Q442.4 ${h} 433.4 ${h}H9Q0 ${h} 0 ${h - 9}V9Q0 0 9 0Z`, y0 = rows[0] - .7, y1 = rows[rows.length - 1] + 28.2, bh = 27.6;
      const vents = [[38.1, 111.4], [115.2, 220.2], [223.8, 328.6], [332.2, 436]];
      return `<defs>${lin('f', [[0, '#8b8d90'], [.03, '#b9bbbe'], [.5, '#a4a6a9'], [1, '#77797c']])}${lin('k', [[0, '#56585b'], [.003, '#626467'], [.0085, '#6f7174'], [.0125, '#6f7174', 0], [.9875, '#6f7174', 0], [.9915, '#6f7174'], [.997, '#626467'], [1, '#56585b']], true)}${lin('t', [[0, '#96989b'], [.18, '#d2d3d5'], [.62, '#cfd0d2'], [.68, '#ffffff'], [.86, '#fafafa'], [1, '#bcbdbf']])}${lin('o', [[0, '#b2b3b5'], [.3, '#8d8f92'], [.62, '#96989a'], [.8, '#a0a2a4'], [1, '#6c6e71']])}${lin('d', [[0, '#c6c6c8'], [1, '#b8b9bb']])}${shade}</defs>
        ${floor(442.4, h)}<path d="${frame}" fill="url(#ID-f)"/><path d="M9 .3H433.4Q440 .6 440 ${n(y0)}H2.4Q2.4 .6 9 .3Z" fill="url(#ID-t)"/><path d="M2.6 ${n(y1)}H439.8V${h - 7}Q439.2 ${h - .3} 433.4 ${h - .3}H9Q3.2 ${h - .3} 2.6 ${h - 7}Z" fill="url(#ID-o)"/><path d="${frame}" fill="url(#ID-k)" stroke="#5c5e61" stroke-width=".5"/>
        <path d="M7.4 ${n(vent - 1.9)}H436.4Q437.8 ${vent} 436.4 ${n(vent + vh + 1)}H7.4Q4.4 ${n(vent + .8)} 7.4 ${n(vent - 1.9)}Z" fill="none" stroke="#8d8f92" stroke-width=".35"/><circle class="nl b" cx="8.6" cy="${n(vent + vh / 2)}" r="1.15"/>${text(11.4, vent + vh / 2 + 1, 2.8, `<tspan font-weight="700">NVR</tspan> ${name}`, '#2b2d31', ' font-style="italic" letter-spacing=".15"')}${mesh(vent, vents, vh)}${mesh(foot, vents.map(([a, b], i) => (i === 3 ? [a, 412.5] : [a, b])), vh)}
        ${rows.length > 1 ? rect(4.2, y0, 434, y1 - y0, 0, '#bebfc1') : ''}${rows.map((y, r) => `${rect(4.2, y - .7, 434, bh + 1.4, .8, '#0c0d0f')}${gap(4.2, y - .3, 2.2, bh + .6)}${[0, 1, 2, 3].map((i) => `${i ? gap(3.7 + 108.4 * i, y - .3, 2.4, bh + .6) : ''}${bay(r * 4 + i, n(6.5 + 108.4 * i), y, 105, bh, 102.6 + 108.4 * i, 86.7)}`).join('')}`).join('')}
        ${line.map((y, r) => [0, 1, 2, 3].map((i) => text(58.5 + 108.4 * i, y, 2, r * 4 + i + 1, '#3b3d42', mid)).join('')).join('')}${reset(427.3, n(foot + vh / 2), 1.9)}`;
    };

    /* 481.4 x 132 mm, 3U: sixteen bays between two rack handles. The Core has the same front without the port for a bezel */
    const envr = (name, port) => {
      const handle = (x, flip) => `<g transform="translate(${x} 0)${flip ? ' scale(-1 1)' : ''}">${rect(19.4, 2, 6, 128, 0, 'url(#ID-r)')}<path d="M21.2 14V122" stroke="#55575b" stroke-width="1"/><path d="M23 14V122" stroke="#c9cacc" stroke-width=".5"/><path d="M2.6 0H17.6Q19.6 .4 19.6 3V129Q19.6 131.6 17.6 132H2.6Q0 131.6 0 129V3Q0 .4 2.6 0Z" fill="url(#ID-h)" stroke="#6f7175" stroke-width=".4"/><path d="M.6 4.6H19.2V3Q19 .8 17.4 .5H2.8Q.8 .8 .6 3Z" fill="#fff" opacity=".45"/><path d="M.6 126H19.2V129Q19 131.2 17.4 131.6H2.8Q.8 131.2 .6 129Z" fill="#000" opacity=".14"/><path d="M3.1 .3V131.7M16.1 .3V131.7" stroke="#4d4f53" stroke-width=".8"/>${[12.2, 123.4].map((y) => `<circle cx="22.4" cy="${y}" r="2.1" fill="#94969a" stroke="#5a5c60" stroke-width=".5"/><circle cx="21.9" cy="${y - .5}" r=".8" fill="#d6d7d9"/>`).join('')}</g>`;
      const X = [30.4, 137.2, 243.4, 349.4], bh = 27.7, ry = (r) => n(12 + 28.55 * r), cap = ['1/5/9/13', '2/6/10/14', '3/7/11/15', '4/8/12/16'];
      return `<defs>${lin('b', [[0, '#d2d3d5'], [.05, '#c0c1c3'], [1, '#aeafb2']])}${lin('d', [[0, '#bababc'], [1, '#b0b0b2']])}${lin('h', [[0, '#8f9194'], [.12, '#cccdcf'], [.2, '#c2c3c5'], [.6, '#bcbdbf'], [.8, '#b0b1b4'], [1, '#8c8e92']], true)}${lin('r', [[0, '#6b6d71'], [.5, '#9b9da1'], [1, '#a9aaad']], true)}${shade}</defs>
        ${floor(481.4, 132)}${rect(19, .8, 443.4, 130.6, .6, 'url(#ID-b)', ' stroke="#7b7d81" stroke-width=".4"')}${rect(25, 128.2, 432, 2.8, 0, '#8d8f93', ' opacity=".55"')}${handle(0)}${handle(481.4, true)}
        <rect class="nl b" x="29.1" y="3.6" width="23" height="1.6" rx=".6"/>${slots(3.7, [0, 1, 2, 3, 4].map((i) => [59.9 + 76 * i, 133 + 76 * i]), 1.4)}${text(30.4, 9.4, 3, name, '#2b2d31')}${cap.map((t, i) => text([82.1, 189, 293.8, 400.7][i], 9.2, 2.1, t, '#5a5d63', mid)).join('')}${reset(428.5, 8.3)}${port ? `${rect(438.3, 2.7, 14.5, 8.4, 1.8, '#4d4f54', ' stroke="#3b3d41" stroke-width=".4"')}${rect(439.4, 3.6, 12.3, 6.6, 1.2, '#43454a')}<circle cx="454.8" cy="6.7" r="1.3" fill="none" stroke="#6b6d72" stroke-width=".35"/>` : ''}
        ${rect(27.6, 11.3, 426, 115.3, .4, '#0c0d0f')}${X.map((x, c) => `${rect(x - (c ? 2 : 2.2), 12, .8, 113.8, 0, '#4b4d53')}${[0, 1, 2, 3].map((r) => bay(r * 4 + c, x, ry(r), c ? 103.9 : 104.2, bh, x + 94.4)).join('')}`).join('')}`;
    };

    /* 220 x 47 mm: white, round corners, grey tapered foot, small screen in the middle */
    const drive = '<path d="M-4 -4.6H4L5 2.4V5H-5V2.4Z M-5 2.4H5" fill="none" stroke-width="1.1" stroke-linejoin="round"/><circle cy="-1" r="2" fill="none" stroke-width="1"/>';
    const sign = `<g class="s-ok"><path class="good" d="M-3.6 .2 L-1 3 L4 -3.2"/></g><g class="s-bad" transform="scale(.62)">${warn}</g><path class="s-na" d="M-3 -3L3 3M3 -3L-3 3"/><g class="s-unk"><path d="M-2.4 -2A2.4 2.4 0 1 1 1 .4Q0 1 0 2"/><path d="M0 4.4V4.5"/></g>`;
    const instant = () => `<defs>${lin('b', [[0, '#c6c8ca'], [.012, '#d9dbdc'], [.03, '#eceeef'], [.05, '#f5f6f7'], [.95, '#f5f6f7'], [.97, '#eceeef'], [.988, '#dcdedf'], [1, '#c9cbcd']], true)}${lin('u', [[0, '#fff', .5], [.4, '#fff', 0], [1, '#8f9aa5', .14]])}${lin('g', [[0, '#77797b'], [.13, '#7d7f81'], [.16, '#8f9193'], [1, '#86888a']])}${lin('m', [[0, '#1c1b3a'], [1, '#04042a']])}${shade}</defs>${floor(220, 47.2, 5)}
      <path d="M0 38.4H220L209.4 46.6Q208.8 47.1 208 47.1H12Q11.2 47.1 10.6 46.6Z" fill="url(#ID-g)"/><path d="M1.2 0H218.8Q220 0 220 1.2V38.6H0V1.2Q0 0 1.2 0Z" fill="url(#ID-b)"/><path d="M1.2 0H218.8Q220 0 220 1.2V38.6H0V1.2Q0 0 1.2 0Z" fill="url(#ID-u)"/>${rect(1, .2, 218, .5, 0, '#fff', ' opacity=".9"')}
      <g transform="translate(.6 .3)">${rect(96.9, 11.4, 25, 14.8, 7.4, 'url(#ID-m)', ' stroke="#1a1b22" stroke-width=".5"')}<g class="scr"><path d="M103 16.4H116M101 20.9H118" stroke="#4a4a78" stroke-width=".18"/><text class="t-pct" x="109.4" y="15.3" font-size="2.7" fill="#fff" font-weight="700" text-anchor="middle"></text><g transform="translate(101.9 18.7) scale(.3)" stroke="#dfe4ff">${drive}</g>${text(104.3, 19.6, 2.5, 'HDD', '#fff', bold)}<g transform="translate(115.4 18.7) scale(.46)">${sign}</g><g transform="translate(107 23.4) scale(.3)" fill="none" stroke="#fff" stroke-width="1.3"><rect x="-5" y="-3.4" width="7" height="6.8" rx="1.4"/><path d="M2 -.8L5 -3V3L2 .8Z" fill="#fff"/></g><text class="t-cam" x="110" y="24.4" font-size="2.5" fill="#fff" font-weight="700"></text></g><path d="M99 24.2A7.4 7.4 0 0 1 104.3 11.4H114.5A7.4 7.4 0 0 1 118.5 12.7Z" fill="#fff" opacity=".1"/></g>`;

    /* 131.2 x 27.1 mm: black glass in a silver frame, grey-scale screen at the right */
    const cloudkey = () => `<defs>${lin('b', [[0, '#ededee'], [.5, '#e4e4e5'], [1, '#d6d6d8']])}${lin('g', [[0, '#202021'], [.5, '#1b1b1c'], [1, '#171718']])}${shade}</defs>${floor(131.2, 27.1, 3)}${rect(0, 0, 131.2, 27.1, 7.2, 'url(#ID-b)', ' stroke="#9b9da2" stroke-width=".2"')}${rect(1, .9, 129.2, 25.3, 6.3, 'url(#ID-g)', ' stroke="#0b0b0c" stroke-width=".25"')}<path d="M7 1.2H124" stroke="#fff" stroke-width=".15" opacity=".14"/><path d="M85.3 1.2V26" stroke="#0a0a0b" stroke-width=".35"/><path d="M85.6 1.2V26" stroke="#fff" stroke-width=".12" opacity=".16"/>
      ${rect(90, 5.3, 35.5, 13.4, .4, '#111112')}<g class="scr">${text(92, 8.2, 2.1, 'UniFi Protect', '#545457')}<g transform="translate(93.6 10.9) scale(.27)" stroke="#f4f4f4">${drive}</g><text class="t-pct" x="95.8" y="11.8" font-size="2.6" fill="#f6f6f6"></text><circle cx="121.9" cy="8.7" r="2.5" fill="#f4f4f4"/><g transform="translate(121.7 8.7) scale(.26)" fill="none" stroke="#161617" stroke-width="1.6"><rect x="-5" y="-3.4" width="7" height="6.8" rx="1.4"/><path d="M2 -.8L5 -3V3L2 .8Z" fill="#161617"/></g><path d="M90 13.3H125.5M98.4 13.8V18.5" stroke="#4d4d50" stroke-width=".2"/><path d="M92.6 17.2A1.2 1.2 0 0 1 92.6 14.9A1.7 1.7 0 0 1 95.8 14.9A1.2 1.2 0 0 1 96.2 17.2Z" fill="none" stroke="#f4f4f4" stroke-width=".24"/><g class="oled" transform="translate(102.4 16) scale(.4)">${sign}</g><g transform="translate(115.6 16) scale(.3)" fill="none" stroke="#5c5c5f" stroke-width="1.2"><rect x="-5" y="-3.4" width="7" height="6.8" rx="1.4"/><path d="M2 -.8L5 -3V3L2 .8Z"/></g><text class="t-cam" x="118.6" y="16.9" font-size="2.5" fill="#f6f6f6"></text></g>
      ${text(107.7, 23.4, 2.6, 'Cloud Key Plus', '#66666a', `${mid} font-weight="600"`)}<path d="M1 14V7.2A6.3 6.3 0 0 1 7.3 .9H123.9A6.3 6.3 0 0 1 126 1.3L52 26.2H7.3A6.3 6.3 0 0 1 1 19.9Z" fill="#fff" opacity=".045"/>`;

    // [name in the editor, width, height, bays, drawing]
    const M = {
      unifi_unvr: ['UniFi NVR (UNVR)', 442, 44, 4, unvr], unifi_unvr_pro: ['UniFi NVR Pro (UNVR-Pro)', 442, 87.4, 7, unvrPro],
      unifi_unvr_g2: ['UniFi NVR G2', 442.4, 43.7, 4, () => g2(43.7, [8.3], 'G2', 0, 2.9, [37.6], 39.1, 1.5)], unifi_unvr_g2_pro: ['UniFi NVR G2 Pro', 442.4, 87.4, 8, () => g2(87.4, [12, 47.7], 'G2 Pro', 0, 4.7, [42.4, 46.4], 80.9, 1.6)],
      unifi_envr: ['UniFi Enterprise NVR (ENVR)', 481.4, 132, 16, () => envr('<tspan font-weight="700">Enterprise</tspan> NVR', true)], unifi_envr_core: ['UniFi Enterprise NVR Core', 481.4, 132, 16, () => envr('<tspan font-weight="700">Enterprise</tspan> NVR Core')],
      unifi_unvr_instant: ['UniFi NVR Instant', 220, 47.2, 1, instant], unifi_cloudkey_plus: ['UniFi CloudKey+ (HDD, SSD)', 131.2, 27.1, 1, cloudkey],
    };
    const key = (m) => { const k = String(m ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '_'); return Object.hasOwn(M, k) ? k : ''; };
    let seq = 0;
    const svg = (k) => { const [, w, h, , draw] = M[k]; return `<svg xmlns="http://www.w3.org/2000/svg" class="nu" role="img" text-rendering="geometricPrecision" data-m="${k}" viewBox="${n(-w * .016)} 0 ${n(w * 1.032)} ${h}"><g class="np"></g><g class="nd" font-family="Inter,'Helvetica Neue',Arial,sans-serif">${draw()}</g></svg>`.replaceAll('ID-', `nu${++seq}-`); };

    /* ---- panel above the recorder, 460 units wide on every model ---- */
    const lost = (v) => v === 'unavailable' || v === 'unknown', has = (v) => v !== undefined && !lost(v), num = (v) => (has(v) ? parseFloat(v) : NaN), clip = (v, a, b) => Math.min(b, Math.max(a, v));
    const G = {
      cpu: '<rect x="-5" y="-5" width="10" height="10" rx="1.6"/><path d="M-2.4 -5V-8M2.4 -5V-8M-2.4 5V8M2.4 5V8M-5 -2.4H-8M-5 2.4H-8M5 -2.4H8M5 2.4H8"/>', memory: '<path d="M-8.4 -4.4H8.4V4.4H-8.4ZM-5 -1.8V1.8M-1.7 -1.8V1.8M1.7 -1.8V1.8M5 -1.8V1.8M-6 4.4V7M-2 4.4V7M2 4.4V7M6 4.4V7"/>', temperature: '<path d="M-2.4 -6.6A2.4 2.4 0 0 1 2.4 -6.6V1.6A4.6 4.6 0 1 1 -2.4 1.6Z"/><circle cy="5" r="2.2" class="f"/>',
      uptime: '<circle r="9.4"/><path d="M0 -5.6V0L4 2.6"/>', capacity: '<rect x="-9.4" y="-7.4" width="18.8" height="14.8" rx="2"/><path d="M-5.4 -7.4V7.4M5.4 -7.4V7.4M-9.4 -2.6H-5.4M-9.4 2.4H-5.4M5.4 -2.6H9.4M5.4 2.4H9.4"/>',
      degraded: '<path d="M-7 -9H7L9 3.4V9H-9V3.4ZM-9 3.4H9"/><path class="bolt" d="M1.6 -7.4L-3 -1.6H2L-1.6 2.6"/>', nearly_full: '<path d="M-8 -9H8V9H-8Z"/><path class="f lv" d="M-6 -6.4H6V7H-6Z"/>', analytics: '<path d="M-9 9H9M-6.4 9V1M-1.6 9V-4M3.2 9V-1M8 9V-8"/>', insights: '<path d="M-3 5.4C-3 2.4 -6 1.6 -6 -2.6A6 6 0 0 1 6 -2.6C6 1.6 3 2.4 3 5.4ZM-2.4 9H2.4"/>', profile: '<path d="M-9 -5.6H9M-9 0H9M-9 5.6H9"/><circle class="f" cx="-3" cy="-5.6" r="2.2"/><circle class="f" cx="4" r="2.2"/><circle class="f" cx="-5" cy="5.6" r="2.2"/>',
    };
    const shield = 'M0 -11L9.4 -7.4V-.6C9.4 5.6 5 9.4 0 11.4C-5 9.4 -9.4 5.6 -9.4 -.6V-7.4Z', ask = '<path class="q" d="M-3 -3.6A3.2 3.2 0 1 1 0 1V2.6M0 6V6.1"/>', cross = '<path class="x" d="M-11 11L11 -11"/>', dim = (i) => `<g class="dm">${i}</g><g transform="translate(8 6) scale(.95)">${ask}</g>`;
    const REC = { always: '<circle class="f" r="7.4"/>', detections: '<path d="M-11 0H-6L-3 -8L2 8L5 0H11"/>', schedule: '<circle r="9"/><path d="M0 -5V0L3.6 2.4"/><circle class="f" cx="8" cy="8" r="3.4"/>', adaptive: '<path d="M-7 8L-1.4 -8H-.6L5 8M-5 3H3"/><circle class="f" cx="9" cy="-7" r="2.8"/>', never: '<circle r="7.4"/><path class="x" d="M-10 10L10 -10"/>' };
    const recOf = (v) => ({ on: 'always', true: 'always', recording: 'always', off: 'never', false: 'never', idle: 'never' }[v] || (Object.hasOwn(REC, v) ? v : 'always'));
    const g = (cls, s) => `<g class="${cls}">${s}</g>`;
    // one mark: its width never depends on the state
    const WIDE = { uptime: 80, capacity: 80, profile: 104 }, wide = (k) => WIDE[k] || 40;
    const mark = (k, v, t, esc) => {
      const gone = v === 'unavailable' ? 'na' : lost(v) ? 'unk' : '';
      if (/^(cpu|memory|temperature)$/.test(k)) {
        const x = num(v), l = isNaN(x) ? '' : x >= t[1] ? 'bad' : x >= t[0] ? 'warn' : 'good', p = n(clip(x || 0, 0, 100) * .75);
        return g(`ring ${gone || l}`, `<circle class="tr" r="17" pathLength="100" stroke-dasharray="75 100" transform="rotate(135)"/>${gone ? '' : `<circle class="ar" r="17" pathLength="100" stroke-dasharray="${p} 100" transform="rotate(135)"/>`}<g transform="scale(.94)">${gone === 'unk' ? dim(G[k]) : G[k]}</g>${gone === 'na' ? cross : ''}`);
      }
      if (k === 'alarm') {
        const s = gone || (/^armed/.test(v) ? 'armed' : v);
        const inner = { disarmed: '<path d="M-4 1.6H4V6.4H-4ZM-2.4 1.6V-1.6A2.4 2.4 0 0 1 2.2 -2.4"/>', armed: '<path class="k" d="M-4.6 .2L-1.2 3.8L5 -3.6"/>', arming: '<circle class="f" cx="-4.4" r="1.4"/><circle class="f" r="1.4"/><circle class="f" cx="4.4" r="1.4"/>', pending: '<path d="M0 -5.6V1.4M0 5V5.1"/>', triggered: '<path class="k" d="M0 -5.6V1.4M0 5V5.1"/>', na: cross, unk: `<g transform="scale(.9)">${ask}</g>` }[s] || '';
        return g(`al ${s}`, `<g class="sh"><path class="bd" d="${shield}"/>${inner}</g>${s === 'triggered' ? '<path d="M-13 -9Q-16.6 0 -13 9M13 -9Q16.6 0 13 9"/>' : ''}`);
      }
      if (k === 'recording') return g(`rc ${gone || recOf(v)}`, gone === 'na' ? `<circle r="7.4"/>${cross}` : gone ? dim('<circle r="7.4"/>') : REC[recOf(v)]);
      if (WIDE[k]) return g(`tx ${gone || 'val'}`, `<g transform="translate(${n(14 - wide(k) / 1.72)} 0)">${gone === 'unk' ? dim(G[k]) : G[k]}${gone === 'na' ? cross : ''}</g><text x="${n(30 - wide(k) / 1.72)}" y="6.6">${gone ? '' : esc(String(t ?? v).length > 8 ? `${String(t).slice(0, 7)}…` : t ?? v)}</text>`);
      const on = /^(on|true|1)$/i.test(v), fault = k === 'degraded' || k === 'nearly_full';
      return g(`fl ${fault ? 'ft ' : ''}${gone || (on ? 'on' : 'off')} ${k}`, `${gone === 'unk' ? dim(G[k]) : G[k]}${gone === 'na' || (!gone && !on && !fault) ? cross : ''}${fault && !gone && !on ? '<path class="tick" d="M3.6 8L6.4 11L12 4.6"/>' : ''}`);
    };
    /* d: { dead, run, big (compact card: larger marks), bays: [state…], used, split: [[kind, %]…], res: [[label, %]…], marks: [[key, state, text or limits]…], cams } */
    const feed = (el, d, esc) => {
      const [, w, h] = M[el.dataset.m], K = w / 460, B = d.big ? 1.5 : 1; let y = 3, s = '';
      if (d.used !== undefined) {
        const gone = d.used === 'unavailable' ? 'na' : lost(d.used) ? 'unk' : '', p = clip(num(d.used) || 0, 0, 100), X = d.big ? 42 : 34, W = d.big ? 326 : 354, H = d.big ? 22 : 15, m = y + 1 + H / 2;
        const parts = d.split.filter(([, v]) => has(v)), sum = parts.reduce((a, [, v]) => a + (parseFloat(v) || 0), 0), scale = sum > 0 ? p / sum : 0;
        let x = X; const seg = gone ? '' : scale ? parts.map(([k, v]) => { const l = W * (parseFloat(v) || 0) * scale / 100, t = `<rect class="sg ${k}" x="${n(x)}" y="${y + 1}" width="${n(l)}" height="${H}"/>${l > 26 ? `<g class="sk" transform="translate(${n(x + l / 2)} ${m}) scale(${d.big ? .85 : .6})">${{ continuous: '<circle class="f" r="6"/>', detections: REC.detections, timelapse: '<path class="f" d="M-9 -6L-1 0L-9 6ZM0 -6L8 0L0 6Z"/>' }[k]}</g>` : ''}`; x += l; return t; }).join('') : `<rect class="sg all" x="${X}" y="${y + 1}" width="${n(W * p / 100)}" height="${H}"/>`;
        s += `<g class="st ${gone || (d.full ? 'full' : '')}"><g class="ic" transform="translate(${d.big ? 20 : 16} ${m}) scale(${d.big ? 1.35 : .95})">${G.degraded.replace(/<path class="bolt".*$/, '<circle cy="-3" r="3.4"/>')}</g><clipPath id="${el.dataset.m}-c${el.dataset.n || (el.dataset.n = ++seq)}"><rect x="${X}" y="${y + 1}" width="${W}" height="${H}" rx="${H / 2}"/></clipPath><rect class="bg" x="${X}" y="${y + 1}" width="${W}" height="${H}" rx="${H / 2}"/><g clip-path="url(#${el.dataset.m}-c${el.dataset.n})">${seg}</g>${gone === 'unk' ? `<g transform="translate(${X + W / 2} ${m})">${ask}</g>` : ''}<text class="pc" x="456" y="${m + 6.5 * (d.big ? 1.4 : 1)}" text-anchor="end">${gone ? '' : `${Math.round(p)} %`}</text></g>`; y += d.big ? 28 : 21;
      }
      if (d.res.length) {
        const X = d.big ? 42 : 34, W = d.big ? 326 : 354, H = d.big ? 18 : 12, m = y + H / 2; let x = X;
        s += `<g class="rs"><rect class="bg" x="${X}" y="${y}" width="${W}" height="${H}" rx="3"/>${d.res.map(([k, v]) => { if (!has(v)) return ''; const l = W * clip(parseFloat(v) || 0, 0, 100) / 100, t = `<rect class="sr r${k}" x="${n(x)}" y="${y}" width="${n(Math.max(0, l - 1.5))}" height="${H}" rx="3"/>${l > 28 ? `<text x="${n(x + l / 2)}" y="${m + (d.big ? 5.4 : 3.8)}" text-anchor="middle">${k}</text>` : ''}`; x += l; return t; }).join('')}${d.res.filter(([, v]) => lost(v)).map(([k, v], i) => `<g class="${v === 'unavailable' ? 'na' : 'unk'}" transform="translate(${(d.big ? 376 : 394) + i * (d.big ? 44 : 30)} ${m}) scale(${d.big ? 1.4 : 1})"><text class="lb" x="0" y="4.6">${k}</text>${v === 'unavailable' ? '<path class="x" d="M-1 7L17 -7"/>' : '<path class="q" d="M-1 9H17"/>'}</g>`).join('')}</g>`; y += d.big ? 24 : 17;
      }
      let row = [], rw = 0; const flush = () => { let x = 230 - rw / 2; row.forEach(([k, v, t]) => { const q = wide(k) * B; s += `<g class="mk1" data-k="${k}" transform="translate(${n(x + q / 2)} ${y + 19 * B}) scale(${.86 * B})">${mark(k, v, t, esc)}</g>`; x += q + 4; }); if (row.length) y += 38 * B; row = []; rw = 0; };
      d.marks.forEach((m) => { const q = wide(m[0]) * B + 4; if (rw + q > 462) flush(); row.push(m); rw += q; }); flush();
      const top = y > 3 ? n((y + 7) * K) : 0, H = n(top + h + w * .016);
      el.setAttribute('viewBox', `${n(-w * .016)} 0 ${n(w * 1.032)} ${H}`);
      const panel = el.querySelector('.np'), body = el.querySelector('.nd'), html = `<g transform="scale(${+K.toFixed(4)})">${s}</g>`;
      if (panel._h !== html) { panel.innerHTML = html; panel._h = html; }
      body.setAttribute('transform', `translate(0 ${top})`);
      el.querySelectorAll('.nb').forEach((b) => { b.setAttribute('class', `nb ${d.bays[b.dataset.b] || 'none'}`); });
      const bad = d.bays.includes('bad'), one = d.bays.find((v) => v !== 'none');
      el.setAttribute('class', `nu${d.big ? ' big' : ''}${d.dead ? ' dead' : ''}${bad ? ' sbad' : ''}${M[el.dataset.m][3] === 1 && one !== 'ok' && !bad ? ` snone ${one === 'unavailable' ? 'dna' : one === 'unknown' ? 'dunk' : ''}` : ''}${d.run ? ' run' : ''}`);
      el.querySelectorAll('.t-pct').forEach((t) => { t.textContent = has(d.used) ? `${Math.round(num(d.used))} %` : ''; });
      el.querySelectorAll('.t-cam').forEach((t) => { t.textContent = has(d.cams) ? Math.round(num(d.cams)) : ''; });
    };
    const css = `
.unvr .stage{max-width:calc(500px * var(--illus-scale,1));min-height:0;padding:10px 12px 12px}.unvr .ph{width:100%;max-width:100%}.unvr .ph .nu{display:block;width:100%;height:auto;overflow:visible}.unvr .ph:has(.nu[data-m=unifi_unvr_instant]){max-width:88%}.unvr .ph:has(.nu[data-m=unifi_cloudkey_plus]){max-width:84%}
.unvr .head{flex-wrap:nowrap}.unvr .title{min-width:0;display:block;white-space:nowrap;text-overflow:ellipsis}.unvr .badge{max-width:62%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;flex:none}
.unvr.compact .stage{padding:5px 6px}.unvr.compact .stage.dr .ph{height:100%;max-width:100%;align-items:center;justify-content:center}.unvr.compact .stage.dr .nu{height:100%;max-height:100%}
.nu .nd{transition:opacity .5s,filter .5s}.nu.dead .nd{filter:grayscale(1) brightness(.62)}
.nl{transition:fill .4s}.nl.b{fill:#4fb4ff;filter:drop-shadow(0 0 1.6px #2f9bff)}.nl.g{fill:#53e06c;filter:drop-shadow(0 0 1px #3fd35a)}.nl.w{fill:#fff;filter:drop-shadow(0 0 1px #fff)}.nu.dead .nl{fill:#3a3d42;filter:none}
.scr{transition:opacity .5s}.nu.dead .scr{opacity:0}.good{fill:none;stroke:#3ddc74;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.oled .good{stroke:#f4f4f4}.oled .tri{fill:#f4f4f4!important}.oled .ex{stroke:#111!important}
.nu .tri{fill:#ff4136;stroke:#ff4136;stroke-width:1.6;stroke-linejoin:round}.nu .ex{fill:none;stroke:#fff;stroke-width:2.6;stroke-linecap:round}.nu .s-bad{display:none}.sbad .s-bad{display:inline}.sbad .s-ok,.snone .s-ok,.nu .s-na,.nu .s-unk{display:none}.dna .s-na,.dunk .s-unk{display:inline}.nu .s-na,.nu .s-unk{fill:none;stroke:#b9bcc4;stroke-width:1.5;stroke-linecap:round}.nu .s-unk{stroke:#ffd24a}
.nb-l{fill:#fff;transition:fill .4s}.nb-h{fill:#fff;opacity:.38;filter:blur(.5px)}.nb-t,.nb-m>g{display:none}.nb-m path{fill:none;stroke-linecap:round;stroke-linejoin:round;stroke-width:2.4}
.nb.bad .nb-l{fill:#ff2d20;r:1.6px}.nb.bad .nb-h{fill:#ff2d20;opacity:.55;r:4.4px}.nb.bad .nb-t{display:inline;fill:#ff3b30;opacity:.34}.nb.bad .m-bad{display:inline}
.nb.none .nb-l{fill:#6f7277}.nb.none .nb-h{opacity:0}.nb.unavailable .nb-l,.nb.unknown .nb-l{fill:#6f7277}.nb.unavailable .nb-h,.nb.unknown .nb-h{opacity:0}
.nb.unavailable .nb-t{display:inline;fill:#1c1f24;opacity:.42}.nb.unavailable .m-na{display:inline;stroke:#eef1f4}.nb.unknown .nb-t{display:inline;fill:#ffc400;opacity:.3}.nb.unknown .m-unk{display:inline;stroke:#5a4300}
.nu.dead .nb-l{fill:#4a4d52}.nu.dead .nb-h{opacity:0}
.nu.run .nb.ok .nb-l{animation:nudisk calc(var(--hz,1.4s)*1.7) steps(1) infinite}.nu.run .nb.ok:nth-of-type(2n) .nb-l{animation-delay:-.5s}.nu.run .nb.ok:nth-of-type(3n) .nb-l{animation-delay:-1.1s}@keyframes nudisk{0%,100%{opacity:1}42%{opacity:.35}50%{opacity:1}66%{opacity:.35}74%{opacity:1}}
.np{fill:none;stroke:#dfe6ec;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;color:#dfe6ec}.np text{fill:#f2f5f8;stroke:none;font:700 17px/1 Inter,'Helvetica Neue',Arial,sans-serif}.np .f{fill:currentColor;stroke:none}
.np .rs text{font-size:10.5px}.np .pc{font-size:19px}.big .np .pc{font-size:28px}.big .np .rs text{font-size:15px}.np .bg{fill:rgba(255,255,255,.14);stroke:none}.np .sg,.np .sr{stroke:none}.sg.all,.sg.continuous{fill:#2f8cff}.sg.detections{fill:#ff9f1a}.sg.timelapse{fill:#9b6bff}.np .sk{stroke:#fff;stroke-width:2.4;color:#fff}.np .st.full .sg{fill:#f0412f}.np .st.full .detections{fill:#ff7d63}.np .st.full .timelapse{fill:#ffb3a3}.np .st.full .pc{fill:#ff7466}
.np .st.na .bg,.np .rs .na .bg{fill:none;stroke:#98a1aa;stroke-width:1.6;stroke-dasharray:6 6}.np .st.unk .bg{fill:rgba(255,213,79,.16);stroke:#ffd54f;stroke-width:1.6;stroke-dasharray:.2 6}.np .st.na .ic{stroke:#79828b}
.rHD{fill:#138a8a}.r4K{fill:#3f5bd6}.np .rs .na .lb{fill:#98a1aa}.np .rs .unk .lb{fill:#ffd54f}
.np .dm{stroke:#a9955a;color:#a9955a}.al.unk{stroke:#a9955a}.np .q{stroke:#ffd54f;stroke-width:2.6}.np .x{stroke:#98a1aa;stroke-width:2.2}
.ring circle.tr{stroke:rgba(255,255,255,.18);stroke-width:4.4}.ring circle.ar{stroke-width:4.4;stroke:#39c46a}.ring.warn .ar{stroke:#ffb020}.ring.bad .ar{stroke:#ff4b3e}.ring.bad{stroke:#ff8478;color:#ff8478}.ring.na,.tx.na,.fl.na,.al.na,.rc.na{stroke:#79828b;color:#79828b}.ring.na .tr{stroke:#79828b;stroke-width:2.4;stroke-dasharray:4 5}.ring.unk .tr{stroke:#ffd54f;stroke-width:3;stroke-dasharray:.2 6}.ring.na circle.tr,.ring.unk circle.tr{opacity:.9}
.fl.off{stroke:#8a939c;color:#8a939c}.fl.on.analytics,.fl.on.insights{stroke:#58a6ff;color:#58a6ff}.fl.ft.off{stroke:#b9c2ca;color:rgba(185,194,202,.35)}.fl .bolt{display:none}.fl.on .bolt{display:inline;stroke-width:2.6}.fl.ft.on{stroke:#ff5a4d;color:#ff5a4d;stroke-width:2.4}.fl.ft .tick{stroke:#3ddc74;stroke-width:2.8}.fl.ft.off .lv{clip-path:inset(62% 0 0 0)}
.al .bd{fill:rgba(255,255,255,.05)}.al.disarmed{stroke:#46d07a}.al.armed{stroke:#58a6ff}.al.armed .bd{fill:#1f6fe0}.al .k{stroke:#fff;stroke-width:2.8}.al.arming{stroke:#ffb020;color:#ffb020}.unvr.blank .badge{background:var(--secondary-background-color);color:var(--secondary-text-color)}.unvr.alarm_wait .badge{background:color-mix(in srgb,#ffa000 24%,transparent);color:#ffa000}.al.pending{stroke:#ffb020}.al.pending .bd{fill:rgba(255,176,32,.35)}.al.triggered{stroke:#ff5a4d}.al.triggered .bd{fill:#e53323}.al.triggered .sh,.al.pending .sh{animation:cmfast 1s steps(2) infinite}
.rc.always,.rc.recording{color:#ff4b3e;stroke:#ff4b3e}.rc.detections,.rc.schedule,.rc.adaptive{stroke:#ff8a80;color:#ff4b3e}.rc.never{stroke:#8a939c}
@media (prefers-reduced-motion:reduce){.nu *{animation:none!important;transition:none!important}}
`;
    return { M, key, svg, feed, css, options: Object.entries(M).map(([value, [label]]) => ({ value, label })), bays: (k) => M[k][3] };
  })();
