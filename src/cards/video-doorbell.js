/* Carte « Sonnette vidéo » — custom:appliance-video-doorbell-card
 * Умный видеодомофон / дверной звонок: последнее нажатие, движение/посетитель/посылка, заряд батареи,
 * Wi-Fi сигнал, управление звонком/замком/подсветкой и живой снимок с камеры (или анимированная сцена крыльца).
 */
(() => {
  const TAG = 'appliance-video-doorbell-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n video_doorbell*/{};
  const esc = window.applianceEsc || ((s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

  const CSS = `
:host{display:block;height:100%}
ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden;
  --db-ok:var(--appliance-ok-color,#43a047);--db-ring:#29b6f6;--db-warn:var(--appliance-warn-color,#ffa000);--db-alert:var(--appliance-alert-color,#db4437);--db-c:var(--db-ok)}
ha-card.ringing{--db-c:var(--db-ring);box-shadow:0 0 0 1.5px color-mix(in srgb,var(--db-ring) 70%,transparent),0 0 22px color-mix(in srgb,var(--db-ring) 32%,transparent)}
ha-card.person{--db-c:#ff5252;box-shadow:0 0 0 1px color-mix(in srgb,#ff5252 60%,transparent),0 0 16px color-mix(in srgb,#ff5252 24%,transparent)}
ha-card.package{--db-c:#ab47bc;box-shadow:0 0 0 1px color-mix(in srgb,#ab47bc 60%,transparent),0 0 16px color-mix(in srgb,#ab47bc 24%,transparent)}
ha-card.motion{--db-c:var(--db-warn);box-shadow:0 0 0 1px color-mix(in srgb,var(--db-warn) 60%,transparent),0 0 16px color-mix(in srgb,var(--db-warn) 24%,transparent)}
ha-card.unavailable{--db-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:color-mix(in srgb,var(--db-c) 20%,transparent);color:var(--db-c);white-space:nowrap}
.stage{display:flex;align-items:stretch;gap:8px;margin-top:6px;cursor:pointer}
.unit{flex:0 0 calc(84px * var(--illus-scale,1));width:calc(84px * var(--illus-scale,1));display:flex;align-items:center;justify-content:center}
.unit svg{display:block;width:100%;height:auto;overflow:visible}
.unit.alone{margin:0 auto;flex:0 0 calc(108px * var(--illus-scale,1));width:calc(108px * var(--illus-scale,1))}
.viewport{position:relative;flex:1 1 140px;min-width:0;min-height:112px;border-radius:12px;overflow:hidden;background:radial-gradient(ellipse at 50% 45%,#242c38,#12171f 80%);display:flex;align-items:center;justify-content:center}
.viewport img,.viewport svg.scene{display:block;width:100%;height:100%;max-height:calc(146px * var(--illus-scale,1));object-fit:cover}
.viewport.hide{display:none}
.vf{position:absolute;inset:6px;pointer-events:none;border-radius:6px;--c:rgba(255,255,255,.45);
  background:linear-gradient(var(--c),var(--c)) 0 0/12px 2px,linear-gradient(var(--c),var(--c)) 0 0/2px 12px,
  linear-gradient(var(--c),var(--c)) 100% 0/12px 2px,linear-gradient(var(--c),var(--c)) 100% 0/2px 12px,
  linear-gradient(var(--c),var(--c)) 0 100%/12px 2px,linear-gradient(var(--c),var(--c)) 0 100%/2px 12px,
  linear-gradient(var(--c),var(--c)) 100% 100%/12px 2px,linear-gradient(var(--c),var(--c)) 100% 100%/2px 12px;background-repeat:no-repeat}
.ringing .vf,.person .vf,.motion .vf,.package .vf{--c:var(--db-c)}
.live{position:absolute;left:10px;top:9px;display:flex;align-items:center;gap:4px;padding:2px 6px;border-radius:8px;background:rgba(0,0,0,.55);color:#fff;font:700 9px/1 sans-serif;letter-spacing:.4px}
.live i{width:6px;height:6px;border-radius:50%;background:#43a047;animation:dbblink 1.8s ease-in-out infinite}
.ringing .live i{background:var(--db-ring);animation:dbblink .5s steps(2) infinite}
.unavailable .live{display:none}
.det{position:absolute;left:8px;bottom:8px;display:none;align-items:center;gap:4px;padding:3px 7px;border-radius:10px;background:color-mix(in srgb,var(--db-c) 88%,#000);color:#fff;font:600 10.5px/13px sans-serif}
.det ha-icon{--mdc-icon-size:14px}
.ringing .det,.person .det,.package .det,.motion .det{display:flex}
.lastov{position:absolute;right:8px;bottom:8px;padding:2px 6px;border-radius:8px;background:rgba(0,0,0,.55);color:#e4ebf5;font:500 10px/13px sans-serif;max-width:56%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.lastov:empty{display:none}
/* doorbell unit SVG animations */
.btn-ring{fill:none;stroke:var(--db-c);stroke-width:2.8;filter:drop-shadow(0 0 4px var(--db-c));transition:stroke .3s}
.idle .btn-ring{animation:dbreathe 3s ease-in-out infinite}
.ringing .btn-ring{stroke-width:3.6;animation:dbping .7s ease-in-out infinite alternate}
.rwave{fill:none;stroke:var(--db-ring);stroke-width:2;opacity:0}
.ringing .rwave{animation:dbwave 1.5s ease-out infinite}
.rwave.w2{animation-delay:.75s!important}
.bell-ico{transform-origin:55px 128px;pointer-events:none}
.bell-act .bell-hit{cursor:pointer}.bell-act .bell-hit:hover{fill:rgba(255,255,255,.08)}
.ringing .bell-ico{animation:dbshake .35s ease-in-out infinite}
/* Ring models: light ring of the button, off at rest, blue light running clockwise while it rings */
.rg-on{opacity:0;transition:opacity .3s}.ringing .rg-on{opacity:1;filter:drop-shadow(0 0 3px #35b4ff)}
.ringing .rg-spin{animation:rgspin 1.2s linear infinite}
@keyframes rgspin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.rg-spin{animation:none!important}}
/* Ring models: on a narrow card the drawing gives way, not the signs beside it */
.stage.rs .unit{flex-shrink:1;min-width:0}.stage.rs{text-rendering:geometricPrecision}
/* Ring models: camera in the colour of the detection, blue while somebody watches (orange: starting, red: failed), gauges beside the doorbell */
.rg-tint,.rg-wv,.rg-lv{opacity:0;transition:opacity .3s}.rg-tint{fill:var(--db-c)}.rg-wv{fill:none;stroke:var(--db-c);stroke-width:1.8}.rg-lv{fill:none;stroke:#35b4ff;stroke-width:2.2;filter:drop-shadow(0 0 3px #35b4ff)}
.motion .rg-tint,.person .rg-tint,.package .rg-tint{opacity:.6}.motion .rg-wv,.person .rg-wv,.package .rg-wv{opacity:.85;animation:rgwv 1.6s ease-out infinite}
.seen .rg-tint,.seen .rg-wv{--db-c:var(--db-warn)}.who .rg-tint,.who .rg-wv{--db-c:#ff5252}.seen .rg-tint{opacity:.6}.seen .rg-wv{opacity:.85;animation:rgwv 1.6s ease-out infinite}
.watch .rg-lv,.starting .rg-lv,.failed .rg-lv{opacity:1}.watch .rg-lv{animation:dbreathe 2s ease-in-out infinite}.starting .rg-lv{stroke:#ffb02e;animation:dbblink .8s infinite}.failed .rg-lv{stroke:#ff5a4d;stroke-dasharray:3 4}.recording .rg-lv{stroke:#ff5a4d}.recording .rg-tint{fill:#ff5a4d;opacity:.5}
@keyframes rgwv{from{opacity:.95;transform:scale(1)}to{opacity:0;transform:scale(1.7)}}
/* one line for the name and the badge: a longer badge must not make the card higher */
.head:has(+.rs){flex-wrap:nowrap}.head:has(+.rs) .title{display:block;min-width:0;white-space:nowrap;text-overflow:ellipsis}.head:has(+.rs) .badge{flex:0 0 auto;max-width:70%;overflow:hidden;text-overflow:ellipsis}
.rs .live{visibility:hidden}.watch:not(.recording) .rs .live,.ringing .rs .live{visibility:visible}.ringing .rs .lastov{visibility:hidden}.stage.rs{min-height:calc(152px * var(--illus-scale,1))}.marks{--ms:min(1,var(--illus-scale,1));position:relative;z-index:1;flex:0 0 auto;width:calc(21px * var(--mc,0) * var(--ms));height:calc(105px * var(--ms));align-self:center;margin-left:-8px;display:flex;flex-flow:column wrap-reverse;align-content:flex-start;gap:calc(4px * var(--ms));pointer-events:none}.stage:has(.unit.alone){justify-content:center}.unit.alone:has(~.marks){margin:0}
.mark{display:block;width:calc(17px * var(--ms,1));height:calc(17px * var(--ms,1))}.rs .mark{opacity:.72}.rs .mark.hot{opacity:1}.rs .mark path[stroke='#fff']{stroke-width:3.6}.unavailable .marks svg{filter:none}.mark.blink{animation:dbblink 1.2s infinite}
@media (prefers-reduced-motion:reduce){.rg-wv,.rg-lv,.mark{animation:none!important}}
.ir-led{fill:#ff3b30;opacity:0;transition:opacity .3s}.night .ir-led{opacity:.85}
.cam-led{fill:#43a047}.ringing .cam-led{fill:var(--db-ring)}.person .cam-led{fill:#ff5252}.motion .cam-led{fill:var(--db-warn)}
.bat-warn{opacity:0}.lowbat .bat-warn{opacity:1;animation:dbblink 1.2s infinite}
.visitor,.parcel,.rad-wave{opacity:0;transition:opacity .3s}
.ringing .visitor,.person .visitor{opacity:1}
.package .parcel{opacity:1}
.motion .rad-wave{opacity:.8;animation:dbwave 1.8s ease-out infinite}
.night .scene-sky{fill:#0e172a}.night .scene-moon{opacity:1}.scene-moon{opacity:0}
.unavailable svg{filter:grayscale(.8) opacity(.55)}
.noanim *{animation:none!important;transition:none!important}
@media (prefers-reduced-motion:reduce){ha-card:not([data-force-motion]) *{animation:none!important;transition:none!important}}
.ctrls{display:flex;gap:6px;margin-top:8px;flex-wrap:wrap}.ctrls.hide{display:none}
.ctrls button{flex:1 1 0;display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:10px;padding:6px 8px;cursor:pointer;background:var(--secondary-background-color);color:var(--primary-text-color);font:500 11.5px/15px var(--paper-font-body1_-_font-family,inherit)}
.ctrls button.on{background:color-mix(in srgb,var(--db-c) 24%,var(--secondary-background-color));color:var(--db-c)}
.ctrls button ha-icon{--mdc-icon-size:15px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(84px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile.extra{flex-direction:column-reverse}:host([tile-order="name"]) .tile.extra{flex-direction:column}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.on .v,.tile.on .l{color:var(--db-c)}.tile.warn .v{color:var(--db-warn)}.tile.bad .v,.tile.bad .l{color:var(--db-alert)}
ha-card.compact{display:flex;flex-direction:column;padding:6px}
.compact .head{flex:none}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}
.compact .stage{margin-top:4px;gap:6px}.compact .viewport{min-height:82px}.compact .tiles{gap:3px;margin-top:4px}.compact .tile{padding:2px 5px;border-radius:8px}.compact .tile .v{font-size:12px;line-height:15px;margin-top:0}
@keyframes dbblink{50%{opacity:.2}}
@keyframes dbreathe{0%,100%{opacity:.55}50%{opacity:1}}
@keyframes dbping{from{opacity:.6;transform:scale(.97)}to{opacity:1;transform:scale(1.04)}}
@keyframes dbwave{0%{opacity:.8;transform:scale(.75)}100%{opacity:0;transform:scale(1.85)}}
@keyframes dbshake{0%,100%{transform:rotate(0)}25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
`;

  const UNIT_SVG = (label) => `<svg viewBox="0 0 110 180" role="img" aria-label="${esc(label)}"><defs>
    <linearGradient id="dbbody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#353d49"/><stop offset=".6" stop-color="#21262e"/><stop offset="1" stop-color="#14181e"/></linearGradient>
    <radialGradient id="dblens" cx=".38" cy=".35"><stop offset="0" stop-color="#5d7b9e"/><stop offset=".45" stop-color="#162130"/><stop offset="1" stop-color="#05070a"/></radialGradient>
    <radialGradient id="dbsh"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="55" cy="173" rx="34" ry="5" fill="url(#dbsh)"/>
    <rect x="20" y="8" width="70" height="160" rx="18" fill="url(#dbbody)" stroke="#535d6b" stroke-width="1.4"/>
    <rect x="24" y="12" width="62" height="152" rx="15" fill="none" stroke="rgba(255,255,255,.08)" stroke-width="1"/>
    <!-- объектив камеры -->
    <circle cx="55" cy="48" r="22" fill="#0d1015" stroke="#454e59" stroke-width="1.5"/>
    <circle cx="55" cy="48" r="14" fill="url(#dblens)"/>
    <circle cx="50" cy="43" r="3.2" fill="#fff" opacity=".32"/>
    <circle class="cam-led" cx="55" cy="21" r="2.2"/>
    <!-- ИК-диоды ночной подсветки -->
    <circle class="ir-led" cx="37" cy="40" r="1.6"/><circle class="ir-led" cx="73" cy="40" r="1.6"/>
    <circle class="ir-led" cx="37" cy="56" r="1.6"/><circle class="ir-led" cx="73" cy="56" r="1.6"/>
    <!-- решётка динамика -->
    <g fill="#12161c"><circle cx="43" cy="84" r="1.4"/><circle cx="49" cy="84" r="1.4"/><circle cx="55" cy="84" r="1.4"/><circle cx="61" cy="84" r="1.4"/><circle cx="67" cy="84" r="1.4"/>
      <circle cx="46" cy="90" r="1.4"/><circle cx="52" cy="90" r="1.4"/><circle cx="58" cy="90" r="1.4"/><circle cx="64" cy="90" r="1.4"/></g>
    <!-- кнопка вызова и световое кольцо -->
    <circle class="rwave" cx="55" cy="128" r="20" style="transform-origin:55px 128px"/>
    <circle class="rwave w2" cx="55" cy="128" r="20" style="transform-origin:55px 128px"/>
    <circle cx="55" cy="128" r="17" fill="#181d24"/>
    <circle class="btn-ring" cx="55" cy="128" r="16.5" style="transform-origin:55px 128px"/>
    <circle class="bell-hit" cx="55" cy="128" r="21" fill="transparent"/>
    <path class="bell-ico" d="M55 119 c-3.2 0-5.5 2.4-5.5 5.6 v3.8 l-1.5 1.8 h14 l-1.5-1.8 v-3.8 c0-3.2-2.3-5.6-5.5-5.6 z M53.3 132 a1.8 1.8 0 0 0 3.4 0" fill="#dbe5f0"/>
    <!-- индикатор низкого заряда -->
    <g class="bat-warn" transform="translate(69 12)"><rect x="0" y="0" width="14" height="8" rx="1.5" fill="none" stroke="#db4437" stroke-width="1.4"/><rect x="14" y="2" width="2" height="4" fill="#db4437"/><rect x="2" y="2" width="3" height="4" fill="#db4437"/></g>
  </svg>`;

  /* Ring doorbells (model: ring…): one drawing for the two-part bodies (black camera part, coloured part with the button), one for the black glass
   * panels in a coloured frame. Everything that differs is in RINGS: proportions measured on Ring's own pictures, in the 110 x 180 box of the
   * drawing above, body from y = 8 to 168. The light ring is off at rest and its blue light runs clockwise while it rings. */
  // finish: [name given by Ring, colour, colour on the narrow frames of the Wired and Pro 2 if their picture differs, effect]
  // effect: b brushed, s speckled, p polished (bright line under the camera part and spun-metal button)
  const FINISHES = {
    satin_nickel: ['Satin Nickel', '#c3c4c9', '#d4d6d8'], venetian_bronze: ['Venetian Bronze', '#443733', '', 'b'], polished_brass: ['Polished Brass', '#d9b768'], antique_brass: ['Antique Brass', '#7b6c4f', '', 'b'],
    black: ['Black', '#333334'], white: ['White', '#e0e0df'], smooth_black: ['Smooth Black', '#282828'], galaxy_black: ['Galaxy Black', '#505051', '#5c5c5c'], pearl_white: ['Pearl White', '#d6d3cb', '#d6d2c6'],
    night_sky: ['Night Sky', '#3a5976', '#3e485a'], blue_metal: ['Blue Metal', '#5c6671', '#60666e'], blueprint: ['Blueprint', '#86bbbe', '#97aeb0'], bright_turquoise: ['Bright Turquoise', '#60c5ad', '#63c497'],
    firecracker_red: ['Firecracker Red', '#da695c', '#da5232'], ivy_leaf: ['Ivy Leaf', '#a7b6a1', '#9c9978'], gold_metal: ['Gold Metal', '#8a815d', '#a48d66'], brushed_gold: ['Brushed Gold', '#ac9a71', '', 'b'], mocha_brown: ['Mocha Brown', '#403835'],
    brushed_silver: ['Brushed Silver', '#969a9b', '', 'b'], brushed_bronze: ['Brushed Bronze', '#554840', '', 'b'], brushed_graphite: ['Brushed Graphite', '#3f4346', '', 'b'],
    white_bronze_light: ['White Bronze Light', '#c3c1bc', '', 'b'], white_bronze_medium: ['White Bronze Medium', '#7d7b7e', '', 'b'], silicon_bronze_light: ['Silicon Bronze Light', '#dfcbb2', '', 'b'], silicon_bronze_brushed: ['Silicon Bronze Brushed', '#c3ac91', '', 'b'],
    ice_blue: ['Ice Blue', '#9dc0c4'], silver_metal: ['Silver Metal', '#c9c9c9'], mustard: ['Mustard', '#c99f68'], light_burgundy: ['Light Burgundy', '#e0b5ab'], cotton_blush: ['Cotton Blush', '#e9dad7'], neon_purple: ['Neon Purple', '#7667cd'],
    speckled_grey: ['Speckled Grey', '#6d7072', '', 's'], speckled_white: ['Speckled White', '#e3e5e6', '', 's'], matte_mocha: ['Matte Mocha', '#57473a'],
    nickel_silver: ['Nickel Silver', '#c3c2c7'], deep_silver: ['Deep Silver', '#4f4f50', '', 'p'], polished_night_navy: ['Polished Night Navy', '#434d68', '', 'p'], polished_mocha: ['Polished Mocha', '#4d3a31', '', 'p'], polished_sandstone: ['Polished Sandstone', '#a39180', '', 'p'],
  };
  const SN = 'satin_nickel', PLATES = ['smooth_black', 'galaxy_black', 'pearl_white', 'night_sky', 'blue_metal', 'blueprint', 'bright_turquoise', 'firecracker_red', 'ivy_leaf', 'gold_metal'];
  const POLISHED = ['polished_night_navy', 'polished_mocha', 'polished_sandstone'], SPECKLED = ['speckled_grey', 'speckled_white', 'matte_mocha'];
  // n name, f finishes (the first one is the default), w width, b battery; the rest is explained at BELL
  // the coloured faceplates on their own shop pictures
  const PLATE = { night_sky: '#305574', blue_metal: '#5a6778', blueprint: '#86b9bf', bright_turquoise: '#5cc6ad', firecracker_red: '#e06353', ivy_leaf: '#a9bca1', gold_metal: '#807750', galaxy_black: '#48494a', smooth_black: '#242425', pearl_white: '#d4d2d4' };
  // second generation: narrow, slightly curved body, round camera housing, black base line
  const thin = { w: 58.4, b: 1, split: .363, round: 2.4, sag: -.007, seam: [.151], soft: 1, strip: [], lit: [[0, -.3], [.03, .05], [.075, .34], [.13, .16], [.22, .02], [.5, 0], [.76, -.03], [.87, .12], [.925, .4], [.965, .05], [1, -.3]], base: [.988, .9955], btn: [.632, .285, .241, .217], word: [.274, .9545] };
  const third = { w: 77.5, b: 1, split: .42, round: 2, seam: [.171, .346], side: [.17, .83], strip: [[.067, .133, .9], [.867, .936, .8]], lit: [[0, -.35], [.045, -.24], [.075, .3], [.095, .6], [.135, .6], [.158, .08], [.17, .02], [.5, 0], [.83, 0], [.845, -.05], [.872, .35], [.9, .85], [.935, .5], [.97, -.18], [1, -.35]], panel: [.164, .836], cam: { box: [.2556, .186, .742, .33], lens: [.259, .117], tint: ['#7fa6a3', '#1f3a3b'] }, btn: [.645, .25, .2, .15, .122], word: [.264, .945], own: { ...PLATE, satin_nickel: '#d5dada' } };
  // wired models with the two-part body, and the black glass panels in a moulded or cast faceplate
  const wired = { ...thin, w: 64.7, b: 0, split: .402, sag: -.006, seam: [.164], btn: [.653, .28, .2425, .217], word: [.269, .942], base: [.98, .988] };
  const FRAME_INKS = { black: '#8a8b8e', smooth_black: '#838383', galaxy_black: '#a0a0a0', mocha_brown: '#928a87', white: '#b0b0b0', pearl_white: '#bdbab2', night_sky: '#777a83', blue_metal: '#a1a6ac', blueprint: '#c2d0d3', bright_turquoise: '#7fbba1', firecracker_red: '#c87c6b', ivy_leaf: '#c7c2b0', gold_metal: '#c0ae92', brushed_gold: '#c1b295' };
  const RINGS = {
    ring: { n: 'Battery Doorbell Plus / Pro', f: [SN, ...PLATES, 'brushed_silver', 'brushed_bronze', 'brushed_graphite'], w: 77.5, b: 1, split: .421, round: 1.8, seam: [.168, .411], side: [.24, .762], strip: [[.045, .115, .7], [.885, .957, .55]], lit: [[0, -.14], [.025, .3], [.08, .6], [.1, .32], [.122, -.09], [.15, -.02], [.5, .06], [.82, .02], [.865, -.1], [.895, .15], [.93, .6], [.965, .2], [1, -.25]], cam: { square: .062, box: [.278, .185, .722, .394], lens: [.291, .132], tint: ['#8b9096', '#2a2d32'] }, eyes: [[.645, .36, .03]], btn: [.65, .249, .203, .155, .123], word: [.235, .946], own: { ...PLATE, satin_nickel: '#d0d1d2' } },
    ring_battery: { n: 'Battery Doorbell', f: [SN, 'venetian_bronze'], w: 78.3, b: 1, split: .3656, round: 1.6, seam: [.164], strip: [[.026, .11, .72], [.885, .967, .74]], lit: [[0, -.3], [.025, -.04], [.06, .42], [.1, .3], [.14, -.05], [.2, .1], [.5, .08], [.82, .03], [.86, -.08], [.89, .1], [.925, .5], [.96, .1], [1, -.32]], cam: { square: .05, box: [.312, .173, .686, .354], lens: [.265, .125], tint: ['#7a7680', '#26262a'] }, pins: [[.291, .181, .014]], btn: [.639, .235, .187, .154], word: [.2375, .941], matt: 1, base: [.99, .992], own: { satin_nickel: '#d3d3d4', venetian_bronze: '#4b3934' }, inks: { satin_nickel: '#b4b5b7', venetian_bronze: '#a98f83' } },
    ring_battery_2k: { ...thin, n: 'Battery Doorbell 2K', f: SPECKLED, cam: { rim: [.262, 0], lens: [.253, .18], tint: ['#8d8f94', '#2b2c2e'] }, pins: [[.254, .337, .012]] },
    ring_battery_2k_plus: { ...thin, n: 'Battery Doorbell 2K Plus', f: ['nickel_silver', ...POLISHED], cam: { rim: [.262, 1], lens: [.2525, .18], tint: ['#8d8f94', '#26272a'] }, pins: [[.5, .3365, .014], [.75, .337, .01]] },
    ring_battery_4k_pro: { ...thin, n: 'Battery Doorbell 4K Pro', f: ['deep_silver', ...POLISHED], cam: { rim: [.265, 2], lens: [.2555, .17], tint: ['#a3a5a9', '#2b2c2f'] }, pins: [[.5, .3375, .014], [.75, .337, .01]] },
    ring_wired_2k: { ...wired, n: 'Wired Doorbell 2K', f: ['speckled_grey'], cam: { rim: [.265, 0], lens: [.281, .18], tint: ['#8d8f94', '#2b2c2e'] }, pins: [[.255, .374, .01]] },
    ring_wired_2k_plus: { ...wired, n: 'Wired Doorbell 2K Plus', f: ['nickel_silver', ...POLISHED], cam: { rim: [.265, 1], lens: [.281, .18], tint: ['#8d8f94', '#26272a'] }, pins: [[.5, .374, .013], [.745, .374, .01]] },
    ring_wired_4k_pro: { ...wired, n: 'Wired Doorbell 4K Pro', f: ['deep_silver', ...POLISHED], w: 57.2, split: .38, seam: [.15], cam: { rim: [.287, 2], lens: [.263, .178], tint: ['#a3a5a9', '#2b2c2f'] }, pins: [[.5, .348, .013], [.765, .348, .01]], btn: [.637, .315, .258, .237], word: [.292, .943], base: [.983, .99] },
    ring_elite_4k: { n: 'Wired Doorbell 4K Elite', f: ['deep_silver', ...POLISHED], w: 85.1, round: 2.2, pan: [.165, .052, .835, .862], pane: ['#151516', '#313133', 1], band: [.862, .876], seam: [], strip: [], lit: [[0, -.2], [.02, 0], [.07, .14], [.12, .16], [.165, .08], [.3, 0], [.6, 0], [.835, .14], [.88, .3], [.93, .52], [.97, .3], [1, -.22]], cam: { rim: [.195, 2], lens: [.277, .122], tint: ['#a3a5a9', '#2b2c2f'] }, pins: [[.5, .3645, .009], [.685, .365, .008]], btn: [.662, .205, .1785, .165], word: [.202, .958] },
    ring_peephole_2k: { n: 'Peephole Cam 2K', f: SPECKLED, w: 63.5, b: 1, pan: [.074, .052, .926, .963], round: 3.4, sag: .004, seam: [.1975], soft: 1, strip: [], lit: thin.lit, cam: { rim: [.256, 0], lens: [.318, .177], tint: ['#8d8f94', '#2b2c2e'] }, pins: [[.255, .4065, .012]], btn: [.6757, .276, .23, .21], word: [.26, .93] },
    ring_3: { ...third, n: 'Video Doorbell 3 / 4', f: [SN, 'venetian_bronze', ...PLATES] },
    ring_3_plus: { ...third, n: 'Video Doorbell 3 Plus', f: [SN, 'venetian_bronze', ...PLATES], eyes: [[.042, .386, .03], [.957, .386, .03], [.5, .386, .026, .6]] },
    ring_2: { n: 'Video Doorbell 2', f: [SN, 'venetian_bronze', 'white', 'black'], w: 79.2, b: 1, split: .36, round: 2.2, bevel: 1, seam: [.168], strip: [[.072, .13, 1], [.87, .928, 1]], gloss: [.97, .58, .43], lit: [[0, -.38], [.04, -.12], [.075, .55], [.1, .85], [.135, .75], [.175, .2], [.19, .02], [.5, 0], [.81, 0], [.83, .15], [.88, .85], [.93, .75], [.965, -.05], [1, -.32]], panel: [.189, .814], tabs: 1, cam: { box: [.27, .195, .73, .333], lens: [.264, .108], tint: ['#5f93b4', '#1b2f3b'] }, btn: [.687, .297, .2, .158, .119], mound: [1.2, 4.6, .222], word: [.26, .945], own: { satin_nickel: '#d2d7d6', white: '#e9e9e8', black: '#2b2b2c' }, inks: { satin_nickel: '#6b6f71' } },
    ring_2nd_gen: { n: 'Video Doorbell (2nd Gen)', f: [SN, 'venetian_bronze'], w: 78, b: 1, split: .363, round: .9, seam: [.18, .352], side: [.196, .8], strip: [[.045, .112, .75], [.888, .956, .72]], lit: [[0, -.16], [.02, .6], [.055, .85], [.1, .45], [.15, .22], [.22, .06], [.5, 0], [.86, -.03], [.885, .12], [.905, .65], [.95, .75], [.98, .1], [1, -.22]], cam: { box: [.273, .201, .73, .339], lens: [.268, .112], tint: ['#7f8fa3', '#232a33'] }, btn: [.646, .248, .203, .153, .126], word: [.262, .95], own: { satin_nickel: '#d3d7d8', venetian_bronze: '#3d322b' } },
    ring_1st_gen: { n: 'Video Doorbell (1st Gen)', f: [SN, 'venetian_bronze', 'polished_brass', 'antique_brass'], w: 78, b: 1, split: .368, round: 1.2, seam: [.053, .185], side: [.29, .71], strip: [[.057, .114, 1]], gloss: [.114, .43, .24], lit: [[0, -.42], [.04, -.24], [.07, .6], [.095, .8], [.13, .4], [.2, .18], [.45, .04], [.7, -.04], [.86, -.1], [.89, -.36], [.94, -.5], [1, -.38]], cam: { dome: 1, lens: [.27, .155], tint: ['#8d7a86', '#4a4436'] }, btn: [.642, .262, .198, .155, .136], mound: [2.6, -2.2, .236], notch: 1, word: [.243, .944], own: { satin_nickel: '#c6c7c8', venetian_bronze: '#3f3533', polished_brass: '#dcbd6b' }, inks: { satin_nickel: '#7d8285', venetian_bronze: '#a87560' } },
    ring_wired: { n: 'Video Doorbell Wired', f: ['black', 'galaxy_black', 'mocha_brown', 'white', 'pearl_white', 'night_sky', 'blue_metal', 'blueprint', 'bright_turquoise', 'firecracker_red', 'ivy_leaf', 'gold_metal', 'brushed_gold'], alt: 1, own: { black: '#606163' }, inks: FRAME_INKS, w: 72.4, round: 1.6, pan: [.15, .0986, .85, .899], pane: ['#3b3b3c', '#171718'], panel: [.15, .85], seam: [], strip: [], lit: [[0, -.3], [.025, -.08], [.06, .24], [.1, .04], [.15, -.05], [.5, 0], [.85, 0], [.89, -.05], [.93, .14], [.965, .34], [1, -.28]], cam: { rim: [.14, 4], cone: ['#262627', '#3a3a3c', .112], lens: [.2007, .102], tint: ['#566675', '#1f262d'] }, btn: [.498, .268, .254, .213], word: [.267, .968] },
    ring_pro: { n: 'Video Doorbell Pro / Wired Doorbell Plus', f: [SN, 'black', 'venetian_bronze', 'galaxy_black', 'pearl_white', 'night_sky', 'blue_metal', 'blueprint', 'firecracker_red', 'ivy_leaf'], own: { satin_nickel: '#d3d8da', pearl_white: '#d4d2d2', night_sky: '#365b78', blue_metal: '#606a76', blueprint: '#88bec0', firecracker_red: '#dd6d61', ivy_leaf: '#a9b8a3' }, inks: { ...FRAME_INKS, pearl_white: '#aeabaa', night_sky: '#7c9ab2', blue_metal: '#989fa9', blueprint: '#63898c', firecracker_red: '#a64c3d', ivy_leaf: '#4c5649', satin_nickel: '#6f747a', venetian_bronze: '#85776f' }, w: 65.4, round: 2, pan: [.19, .139, .805, .857], pane: ['#0b0b0d', '#0d0c10'], panel: [.19, .805], sheen: [.62, .36], groove: .016, seam: [], strip: [], lit: [[0, -.35], [.03, -.1], [.07, .3], [.13, .1], [.19, 0], [.5, .06], [.8, 0], [.85, -.12], [.9, -.03], [.94, .4], [.97, .2], [1, -.3]], cam: { rim: [.199, 4], cone: ['#2e3033', '#69707a', .13], lens: [.284, .1], tint: ['#7b5f86', '#231c2b'] }, pins: [[.5, .17, .012], [.42, .381, .008]], btn: [.5, .277, .25, .208], word: [.31, .951] },
    ring_pro_2: { n: 'Video Doorbell Pro 2 / Wired Doorbell Pro', f: [SN, 'smooth_black', 'galaxy_black', 'mocha_brown', 'white', 'pearl_white', 'night_sky', 'blue_metal', 'blueprint', 'firecracker_red', 'ivy_leaf', 'gold_metal'], alt: 1, own: { satin_nickel: '#dcdcdc' }, inks: { ...FRAME_INKS, satin_nickel: '#adadae' }, w: 68, round: 2.4, pan: [.18, .102, .823, .894], pane: ['#383838', '#1e1e1e'], panel: [.18, .823], groove: .013, seam: [], strip: [], lit: [[0, -.42], [.04, -.28], [.08, -.13], [.115, .16], [.16, -.07], [.2, -.06], [.25, 0], [.9, 0], [.925, -.05], [.965, .5], [.985, .2], [1, -.25]], cam: { rim: [.204, 4], cone: ['#29292a', '#3b3b3c', .12, 7], lens: [.2345, .107], tint: ['#54667a', '#1d242c'] }, btn: [.4974, .2576, .235, .201], word: [.277, .968] },
    ring_elite: { n: 'Video Doorbell Elite', f: [SN, 'black', 'venetian_bronze', 'pearl_white', 'white_bronze_light', 'white_bronze_medium', 'silicon_bronze_light', 'silicon_bronze_brushed'], own: { satin_nickel: '#d2d4d7', black: '#33383e', venetian_bronze: '#40332e', pearl_white: '#e6dfcc', white_bronze_light: '#c1bfb9', white_bronze_medium: '#7b797c', silicon_bronze_light: '#dcc8ae', silicon_bronze_brushed: '#ceb99e' }, inks: { satin_nickel: '#a3a6aa', black: '#14171a', venetian_bronze: '#241b17', pearl_white: '#bfb79f', white_bronze_light: '#5f5d5b', white_bronze_medium: '#38363a', silicon_bronze_light: '#7d6242', silicon_bronze_brushed: '#4b3f30' }, w: 92.8, round: 1.4, pan: [.205, .188, .775, .812], pane: ['#09090b', '#0a0a0c'], panel: [.205, .775], sheen: [.62, .34], groove: .006, grille: [.757, .805], seam: [], strip: [], lit: [[0, -.35], [.025, -.12], [.065, .26], [.11, .1], [.16, 0], [.205, -.05], [.5, .02], [.775, 0], [.84, -.07], [.89, .16], [.94, .42], [.97, .1], [1, -.3]], cam: { rim: [.139, 4], cone: ['#201f22', '#5b5860', .095], lens: [.374, .078], tint: ['#6d6477', '#211d27'] }, pins: [[.5, .25, .014], [.5, .479, .009]], btn: [.616, .176, .17, .137], word: [.215, .93],
      // cast metal plates: larger, flat, held by two screws you can see
      cast: { vb: '5.5 2.2 99 179.2', w: 96.5, round: 1.2, pan: [.237, .213, .77, .79], panel: 0, screws: [[.5, .179], [.5, .82]], grille: [.739, .784], lit: [[0, -.45], [.012, -.25], [.022, .35], [.04, .1], [.06, 0], [.94, 0], [.965, .12], [.98, .3], [.99, -.3], [1, -.5]], cam: { rim: [.1214, 4], cone: ['#201f22', '#5b5860', .083], lens: [.385, .068], tint: ['#6d6477', '#211d27'] }, pins: [[.5, .27, .012], [.5, .482, .008]], btn: [.609, .1537, .1484, .1196], word: [.207, .942] } },
    ring_door_view: { n: 'Peephole Cam / Door View Cam', f: [SN, 'galaxy_black', 'pearl_white', 'silver_metal', 'night_sky', 'blue_metal', 'blueprint', 'ice_blue', 'bright_turquoise', 'ivy_leaf', 'gold_metal', 'brushed_gold', 'mustard', 'firecracker_red', 'light_burgundy', 'cotton_blush', 'neon_purple'], w: 77.3, b: 1, pan: [.187, .024, .811, .958], round: 2.6, seam: [], strip: [], lit: [[0, -.3], [.02, -.1], [.06, .3], [.11, .12], [.17, -.06], [.187, -.12], [.5, -.02], [.81, -.12], [.835, -.03], [.88, .3], [.94, .38], [.98, 0], [1, -.28]], metal: [[0, -.5], [.02, -.45], [.05, .1], [.08, .8], [.11, .55], [.15, -.2], [.187, -.34], [.5, -.16], [.81, -.26], [.83, .1], [.87, .75], [.92, .8], [.97, .25], [1, -.25]], cam: { rim: [.2525, 3], lens: [.171, .194], tint: ['#8a8798', '#3a3744'] }, pir: [.4, .21, .0835], btn: [.6734, .28, .2526, .21], word: [.261, .953, .934, .76], bat: [60, 146], own: { ...PLATE, satin_nickel: '#d3d5d5', galaxy_black: '#4e4e4f', night_sky: '#355773', blue_metal: '#56636f', firecracker_red: '#e4695a', bright_turquoise: '#62cdb0', gold_metal: '#a9994f', brushed_gold: '#b9b074', pearl_white: '#dcdcdc' }, inks: { satin_nickel: '#b3b7bb' } },
  };
  /* Ring chimes and intercoms (model: ring_chime…, ring_intercom…): no camera, so no picture beside them. The blue ring and the waves run while the doorbell rings (entity_ring),
   * a snoozed chime sleeps with its ring out, the night light shines, the door in the corner of an intercom opens when it was unlocked */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const sleep = '<g class="rk-zz"><path d="M187 54H200L187 70H200M202 32H212L202 45H212M214 15H221L214 24H221"/></g>';
  // light of a Chime Pro or Chime Plus: two LEDs in the bottom, thrown down the wall
  const night = (y, w) => `<g class="rk-night"><ellipse cx="120" cy="${y + 4}" rx="${w * .86}" ry="${Math.min(24, 196 - y)}" fill="url(#rknl)"/><path d="M${120 - w * .4} ${y}Q${120 - w * .2} ${y + 15} 120 ${y + 9}Q${120 + w * .2} ${y + 15} ${120 + w * .4} ${y}Z" fill="#fffbea" filter="url(#rkcb)"/></g><defs><radialGradient id="rknl"><stop offset="0" stop-color="#fff3c4"/><stop offset=".55" stop-color="#ffc95e" stop-opacity=".85"/><stop offset="1" stop-color="#ffb52e" stop-opacity="0"/></radialGradient></defs>`;
  /* Chimes, straight from the front, on one scale per pair (78 and 96 to 103 mm high). M.w x M.h = body, M.led = [x, y, r, width] of the light ring, M.wing = [left, right] edge of the
   * knitted strip between two white cheeks (2nd generation), without it the whole front is cloth; shares of the body */
  const chime = (M) => (F, S) => {
    const { w, h } = M, x = 120 - w / 2, y = M.y, X = x + w, Y = y + h, knit = !!M.wing, a = knit ? x + w * M.wing[0] : x, b = knit ? x + w * M.wing[1] : X, [lx, ly, r, lw] = [x + w * M.led[0], y + h * M.led[1], w * M.led[2], w * M.led[3]];
    const body = knit ? `M${a} ${y}H${b}Q${X - 4} ${y} ${X} ${y + 1.2}V${Y - 1.2}Q${X - 4} ${Y} ${b} ${Y}H${a}Q${x + 4} ${Y} ${x} ${Y - 1.2}V${y + 1.2}Q${x + 4} ${y} ${a} ${y}Z` : `M${x + 2.2} ${y}H${X - 2.2}Q${X} ${y} ${X} ${y + 2.2}V${Y - 2.2}Q${X} ${Y} ${X - 2.2} ${Y}H${x + 2.2}Q${x} ${Y} ${x} ${Y - 2.2}V${y + 2.2}Q${x} ${y} ${x + 2.2} ${y}Z`;
    const cloth = knit ? `<pattern id="rkcl" width="2.7" height="4.1" patternUnits="userSpaceOnUse"><rect width="2.7" height="4.1" fill="#cfcfd4"/><path d="M0 .2L1.35 1.5L2.7 .2M0 4.3L1.35 5.5M2.7 4.3L1.35 5.5M-1.35 2.3L0 3.6L1.35 2.3L2.7 3.6L4 2.3" fill="none" stroke="#e6e6ea" stroke-width=".7"/><path d="M1.35 .5V1.6M0 2.6V3.7M2.7 2.6V3.7" stroke="#6b6d74" stroke-width=".42"/></pattern>`
      : '<pattern id="rkcl" width="3.3" height="3.3" patternUnits="userSpaceOnUse"><rect width="3.3" height="3.3" fill="#d3d6db"/><path d="M.4 .82L1 .25H2.3L2.9 .82L2.3 1.4H1ZM-1.25 2.47L-.65 1.9H.65L1.25 2.47L.65 3.05H-.65ZM2.05 2.47L2.65 1.9H3.95L4.55 2.47L3.95 3.05H2.65Z" fill="#8c9097"/></pattern>';
    const fleck = '<pattern id="rkfl" width="75.9" height="62.7" patternUnits="userSpaceOnUse"><path d="M9.1 5.8H10.7M31 2.5H32.4M52.3 9H54M68 19H69.5M20.6 15.7H22M41 25.5H42.7M3 28.9H4.5M61.2 33.8H62.7M27.2 38.7H28.7M12.4 47H13.9M47.7 45.3H49.5M71 50.3H72.5M36.4 55.3H37.9M56 58.5H57.5" stroke="#4d5056" stroke-width="1.1" stroke-linecap="round" opacity=".22"/></pattern>';
    const shade = (id, ...st) => `<linearGradient id="${id}">${st.map(([o, k, q = 1]) => `<stop offset="${o}" stop-color="${k}" stop-opacity="${q}"/>`).join('')}</linearGradient>`;
    return `<defs>${cloth}${knit ? shade('rkwl', [0, '#dfe1e3'], [.3, '#eff0f1'], [1, '#fbfbfb']) + shade('rkwr', [0, '#e3e4e6'], [.4, '#f1f2f2'], [.85, '#fbfbfb'], [1, '#e9ebec']) + shade('rkcs', [0, '#2a2d33', .2], [.05, '#2a2d33', 0], [.95, '#2a2d33', 0], [1, '#2a2d33', .16]) : fleck + shade('rkcs', [0, '#1d2026', .3], [.035, '#1d2026', .16], [.12, '#1d2026', .06], [.35, '#fff', .1], [.7, '#fff', .07], [.9, '#1d2026', .03], [.97, '#1d2026', .14], [1, '#1d2026', .3])}<filter id="rkcb" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="3"/></filter></defs>${S.halo(120, y + h / 2, 112, 104)}${night(Y, w)}
      <path d="${body}" fill="#000" opacity=".42" transform="translate(-2 5)" filter="url(#rkcb)"/><path d="${body}" fill="${knit ? '#a9aeb3' : '#6f737a'}" transform="translate(0 1.1)"/><path d="${body}" fill="${knit ? '#f4f5f5' : 'url(#rkcl)'}" stroke="${knit ? '#c3c7cb' : '#7d8188'}" stroke-width=".5"/>
      ${knit ? `<path d="M${a} ${y}Q${x + 4} ${y} ${x} ${y + 1.2}V${Y - 1.2}Q${x + 4} ${Y} ${a} ${Y}Z" fill="url(#rkwl)"/><path d="M${b} ${y}Q${X - 4} ${y} ${X} ${y + 1.2}V${Y - 1.2}Q${X - 4} ${Y} ${b} ${Y}Z" fill="url(#rkwr)"/><rect x="${a}" y="${y}" width="${b - a}" height="${h}" fill="url(#rkcl)"/><rect x="${a}" y="${y}" width="${b - a}" height="${h}" fill="url(#rkcs)"/><path d="M${a} ${y}V${Y}M${b} ${y}V${Y}" stroke="#7b7e86" stroke-width=".55"/>${S.logo('#b4b8bc', `translate(${x + w * M.logo[0] - 7.3} ${y + h * M.logo[1]}) rotate(-90) scale(${w * .0089} .66)`, 1.5)}` : `<path d="${body}" fill="url(#rkfl)"/><path d="${body}" fill="url(#rkcs)"/>`}<path d="M${a + 2} ${y + .7}H${b - 2}" stroke="#fff" stroke-width=".7" opacity=".5"/>
      <circle class="rk-lamp" cx="${lx}" cy="${ly}" r="${r}" stroke-width="${lw * 2}" opacity=".28"/><circle class="rk-lamp" cx="${lx}" cy="${ly}" r="${r}" stroke-width="${lw}" opacity=".86"/><circle cx="${lx}" cy="${ly}" r="${r}" fill="none" stroke="#e4f6ff" stroke-width="${lw * .42}" stroke-dasharray="1.3 .9" opacity=".38"/>${S.waves(120, y + h / 2, 38)}${sleep}`;
  };
  const exit = '<g class="rk-door"><rect x="20" y="128" width="34" height="54" rx="2"/><path class="shut" d="M22 130H52V182H22Z"/><path class="open" d="M22 130L40 138V190L22 182Z"/><circle class="knob" cx="47" cy="157" r="2"/></g>';
  // Intercom Audio and Intercom Video, 109 x 109 mm: light ring in the centre, dark at rest, flat cable below. Video: woven front in a smooth rim, wide cable
  const INTERCOM = (F, S, video) => {
    const box = (o) => `<rect x="45" y="14" width="150" height="150" rx="15.5" ${o}/>`;
    return `<defs><linearGradient id="rkia" x1=".2" y1="0" x2=".7" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#f8f9fa"/><stop offset=".8" stop-color="#eef0f2"/><stop offset="1" stop-color="#e2e5e8"/></linearGradient><linearGradient id="rkic"><stop offset="0" stop-color="#c9ced2"/><stop offset=".3" stop-color="#fbfbfb"/><stop offset=".7" stop-color="#eceef0"/><stop offset="1" stop-color="#b4bbc1"/></linearGradient><filter id="rkis" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="4.6"/></filter><filter id="rkit" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.4"/></filter><clipPath id="rkio">${box('')}</clipPath></defs><g transform="translate(11.2 -.7) scale(.907)">${S.halo(120, 89, 116, 104)}
      ${video ? `<path d="M121 160V214" stroke="#000" stroke-width="25" opacity=".22" filter="url(#rkit)"/><rect x="108" y="160" width="24" height="56" rx=".8" fill="#eceef0" stroke="#b9c0c5" stroke-width=".4"/><path d="${Array.from({ length: 11 }, (_, i) => `M${110 + i * 2} 164V216`).join('')}" stroke="#c3c9ce" stroke-width=".55"/><path d="M108 164H132V171H108Z" fill="#000" opacity=".14"/>` : `<path d="M122.6 160V214" stroke="#000" stroke-width="6" opacity=".25" filter="url(#rkit)"/><rect x="120.6" y="160" width="6.2" height="56" rx=".6" fill="url(#rkic)" stroke="#b9c0c5" stroke-width=".4"/><path d="M122.7 165V216M124.7 165V216" stroke="#c5cacf" stroke-width=".4"/><path d="M120.6 164H126.8V170H120.6Z" fill="#000" opacity=".16"/>`}
      ${box('transform="translate(1.5 5)" fill="#000" opacity=".4" filter="url(#rkis)"')}${box('transform="translate(0 1.6)" fill="#a9b0b6"')}${box('fill="url(#rkia)"')}<g clip-path="url(#rkio)">${box('fill="none" stroke="#aeb5bb" stroke-width="5" opacity=".45" filter="url(#rkit)"')}<path d="M49 110V32Q49 18 63 18H160" fill="none" stroke="#fff" stroke-width="3.4" filter="url(#rkit)"/></g>${box('fill="none" stroke="#c5cbd0" stroke-width=".7"')}${video ? '<defs><pattern id="rkiw" width="2.2" height="2.6" patternUnits="userSpaceOnUse"><path d="M0 .7H2.2M-1.1 2H3.3" stroke="#b3bac0" stroke-width=".5" stroke-dasharray="1.5 .7"/><path d="M0 1.2H2.2M-1.1 2.5H3.3" stroke="#fff" stroke-width=".5" stroke-dasharray="1.5 .7"/></pattern></defs><rect x="47.7" y="16.7" width="144.6" height="144.6" rx="13" fill="#e9ebed" opacity=".6"/><rect x="47.7" y="16.7" width="144.6" height="144.6" rx="13" fill="url(#rkiw)" stroke="#bfc5ca" stroke-width=".7"/><rect x="47.7" y="17.5" width="144.6" height="144.6" rx="13" fill="none" stroke="#fff" stroke-width=".6"/>' : ''}
      <circle cx="120" cy="89.4" r="9.9" fill="none" stroke="#fff" stroke-width="3"/><circle class="rk-lamp rk-dim" cx="120" cy="88.6" r="9.9" stroke-width="2.7"/><circle class="rk-ig" cx="120" cy="88.6" r="9.9"/>${S.waves(120, 88.6, 20)}${S.logo('#a9afb5', 'translate(110.9 145.6) scale(.775)', 1.2)}</g><g transform="translate(40 57) scale(.74)">${exit}</g>`;
  };
  const PARTS = {
    ring_chime_3: { n: 'Chime (3rd Gen)', f: ['white'], cls: 'rkr', draw: chime({ w: 122, h: 154.7, y: 16, led: [.824, .144, .044, .025] }) }, ring_chime_plus: { n: 'Chime Plus', f: ['white'], cls: 'rkr', draw: chime({ w: 113.4, h: 172, y: 8, led: [.815, .12, .043, .024] }) },
    ring_chime_2: { n: 'Chime (2nd Gen)', f: ['white'], cls: 'rkr', draw: chime({ w: 123, h: 154.4, y: 16, wing: [.172, .823], led: [.718, .085, .041, .034], logo: [.955, .9] }) },
    ring_chime_pro: { n: 'Chime Pro (2nd Gen)', f: ['white'], cls: 'rkr', draw: chime({ w: 115.2, h: 172, y: 8, wing: [.173, .83], led: [.732, .064, .043, .016], logo: [.968, .91] }) },
    ring_intercom: { n: 'Intercom Audio', f: ['white'], cls: 'rkr', talk: 1, draw: (F, S) => INTERCOM(F, S) }, ring_intercom_video: { n: 'Intercom Video', f: ['white'], cls: 'rkr', talk: 1, draw: (F, S) => INTERCOM(F, S, 1) },
  };
  const PART_CSS = RK.css + `.stage.rkp{min-height:0}.rkp .viewport{display:none}.rkp .unit,.rkp .unit.alone{flex:1 1 auto;width:100%;margin:0}.rkp .unit svg.rkv{max-width:calc(240px * var(--illus-scale,1));width:100%}.rkp .unit svg .mark{width:24px;height:24px}
.rk-lamp{fill:none;stroke:#2f9be8;transition:stroke .3s}.ringing .rkv{--rk-c:#35b4ff}.ringing .rk-lamp{stroke:#35b4ff;animation:rkpulse .5s infinite}.ringing .rk-w{opacity:.75;animation:rkwave 1.3s ease-out infinite}.ringing .rk-halo{opacity:.9;animation:rkpulse .7s infinite}.unavailable .rk-lamp{stroke:#a4abb1}
.motion .rk-w{stroke:#ffb02e;opacity:.6;animation:rkwave 1.8s ease-out infinite}.rk-zz{fill:none;stroke:#8f7be0;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;opacity:0}.snoozed .rk-zz{opacity:1;animation:rkpulse 3s infinite}.rk-night{opacity:0;transition:opacity .5s}.nightlight .rk-night{opacity:1}
.rk-door{opacity:0}.haslock .rk-door{opacity:1}.rk-door rect{fill:#5b636b;stroke:#8b949c;stroke-width:2}.rk-door .shut{fill:#a87448}.rk-door .open{fill:#c68a58;stroke:#7d5532;opacity:0}.rk-door .knob{fill:#ffe0a0}.opened .rk-door rect{fill:#ffe9a8;stroke:#58d68d}.opened .rk-door .shut,.opened .rk-door .knob{opacity:0}.opened .rk-door .open{opacity:1}.opened .rk-lamp{stroke:#58d68d}
.rkv .rk-dim{stroke:#d3d8dc}.ringing .rkv .rk-dim{stroke:#1fb0f2}.opened .rkv .rk-dim{stroke:#35c978}.rk-ig{fill:none;stroke:#35b4ff;stroke-width:8;opacity:0}.ringing .rk-ig{opacity:.34}.opened .rk-ig{stroke:#58d68d;opacity:.34}`;
  // colour k towards white (k > 0) or black (k < 0); dark finishes take less white, like the real ones
  const tone = (hex, k) => { const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); if (k > 0) k *= Math.min(1, .3 + (c[0] + c[1] + c[2]) / 765); return '#' + c.map((v) => Math.round(k > 0 ? v + (255 - v) * k : v * (1 + k)).toString(16).padStart(2, '0')).join(''); };
  /* Doorbells, straight from the front. Places are measured on front photos, as shares of the width and of the height of the body:
   * split end of the black part · seam across, side upright joints of the camera part · strip [from, to, strength] reflections on its rounded edges · lit [x, tone] light
   * over the coloured part · cam housing [x0, y0, x1, y1] and lens [y, r] · btn [y, bevel, light ring outside, inside, groove of the cap] · word [width, baseline]
   * pan [x0, y0, x1, y1] glass panel, pane its colours, sheen a reflection, groove beside the button, grille of the speaker, band polished strip below the panel, panel joints of the
   * coloured part · cam.rim [radius, 0 matte, 1 chrome, 2 dark metal, 3 groove in the glass, 4 cone: colours, inner radius, ribs] */
  const INKS = { speckled_grey: '#a3a5a7', speckled_white: '#9d9da0', matte_mocha: '#9b9088', nickel_silver: '#97989d', deep_silver: '#b4b4b6', polished_night_navy: '#a3a8b5', polished_mocha: '#a3978f', polished_sandstone: '#827a72', satin_nickel: '#a6abad', venetian_bronze: '#ab9079', polished_brass: '#69552d', antique_brass: '#c0a876', white: '#77797a', pearl_white: '#a8a7ab', smooth_black: '#909192', black: '#c3c4c5', brushed_silver: '#d2d6d7', brushed_bronze: '#98928d', brushed_graphite: '#959a9c' };
  const BELL = (label, S, finish) => {
    const id = S.f.includes(finish) ? finish : S.f[0], [, solid, frame, ef] = FINISHES[id], cast = S.cast && /bronze_(light|medium|brushed)/.test(id);
    if (cast) S = { ...S, ...S.cast };
    const c = (S.own && S.own[id]) || (S.alt && frame) || solid, P = S.pan, glassy = S.pane && !S.band, fx = S.pir || glassy ? '' : ef, pale = c > '#8', W = S.w, shine = c < '#3' ? .45 : PLATE[id] && !/gold|pearl/.test(id) ? .55 : 1;
    const n = (v) => +v.toFixed(2), X = (f) => n(55 - W / 2 + f * W), Y = (f) => n(8 + f * 160), D = (f) => n(f * W), x0 = X(0), x1 = X(1), split = P ? 8 : Y(S.split), left = P ? X(P[0]) : x0, right = P ? X(P[2]) : x1, bc = P ? '#262728' : c, light = pale && !P, sc = P ? '#2a2a2b' : c;
    const grad = (gid, st, dir = '') => '<linearGradient id="' + gid + '" ' + dir + '>' + st.map(([o, k, op = 1]) => '<stop offset="' + o + '" stop-color="' + k + '" stop-opacity="' + op + '"/>').join('') + '</linearGradient>';
    const blur = (gid, d) => '<filter id="' + gid + '" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="' + d + '"/></filter>', down = 'x2="0" y2="1"', diag = 'x2="1" y2="1"';
    const box = (y, h, r, o) => '<rect x="' + x0 + '" y="' + n(y) + '" width="' + W + '" height="' + n(h) + '" rx="' + r + '" ' + o + '/>', dot = (x, y, r, o) => '<circle cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '" ' + o + '/>';
    const line = (d) => '<path d="' + d + '" fill="none" stroke="#000" stroke-width=".55"/><path d="' + d + '" fill="none" stroke="#fff" stroke-width=".35" opacity=".2" transform="translate(.45 .55)"/>';
    // camera
    const [ly, lr] = S.cam.lens, rim = S.cam.rim, cy = Y(ly), R = D(lr), [hx, hy, hX, hY] = S.cam.box || [], a = hx && X(hx), b = hx && X(hX), q = hx && (b - a) * .1, glass = S.cam.dome ? .84 : .7;
    const house = !hx ? '' : S.cam.square ? '<rect x="' + a + '" y="' + Y(hy) + '" width="' + n(b - a) + '" height="' + n(Y(hY) - Y(hy)) + '" rx="' + D(S.cam.square) + '" ' : '<path d="M' + n(a + q) + ' ' + Y(hy) + 'H' + n(b - q) + 'Q' + n(b + q) + ' ' + n((Y(hy) + Y(hY)) / 2) + ' ' + n(b - q) + ' ' + Y(hY) + 'H' + n(a + q) + 'Q' + n(a - q) + ' ' + n((Y(hy) + Y(hY)) / 2) + ' ' + n(a + q) + ' ' + Y(hy) + 'Z" stroke-linejoin="round" ';
    const eye = (x, y, r) => dot(x, y, r, 'fill="#070708" stroke="#3c3f43" stroke-width=".5"') + dot(x, y, r * .5, 'fill="#1d2426"') + dot(x - r * .2, y - r * .25, r * .17, 'fill="#cfd6d8"');
    /* round housing: rim [radius, 0 matte, 1 chrome, 2 dark metal, 3 groove in the glass], barrel, front glass, pupil */
    const round = () => {
      if (rim[1] === 4) { const H = D(rim[0]), [, , ci, ribs = 0] = S.cam.cone, I = D(ci), at = (r, o) => dot(55, cy, r, o); return at(H + .5, 'fill="#000" opacity=".5" filter="url(#dbb1)"') + at(H, 'fill="url(#dbbh)" stroke="' + (ribs ? '#1d1d1e' : '#050506') + '" stroke-width=".5"') + (ribs ? '' : at(H - .5, 'fill="none" stroke="#8a8d92" stroke-width=".3" opacity=".45"'))
        + Array.from({ length: ribs }, (_, i) => at(H - (H - I) * (i + .4) / ribs, 'fill="none" stroke="#161617" stroke-width=".4" opacity=".6"') + at(H - (H - I) * (i + .75) / ribs, 'fill="none" stroke="#6a6a6c" stroke-width=".25" opacity=".4"')).join('')
        + at(I, 'fill="#18181a" stroke="#6f7277" stroke-width=".4" stroke-opacity=".55"') + at(R, 'fill="url(#dbbg)" stroke="#000" stroke-width=".5"') + at(R, 'fill="url(#dbbj)"') + at(R * .68, 'fill="none" stroke="' + S.cam.tint[0] + '" stroke-width=".4" opacity=".55"') + at(R * .46, 'fill="#0a0a0c" stroke="#55585d" stroke-width=".35"') + at(R * .28, 'fill="none" stroke="#3a3c40" stroke-width=".3"') + at(R * .13, 'fill="#c9ccd1" opacity=".75"') + dot(55 + R * .55, cy - R * .36, R * .09, 'fill="#fff" opacity=".85"'); }
      const H = D(rim[0]), m = rim[1], at = (r, o) => dot(55, cy, r, o), glint = (x, y, r, o) => dot(55 + D(x), cy + D(y), r, o);
      if (m === 3) return at(H, 'fill="none" stroke="#050506" stroke-width=".45"') + at(H - .4, 'fill="none" stroke="#5a5a5c" stroke-width=".3" opacity=".5"') + at(H * .905, 'fill="#29292b" stroke="#030303" stroke-width="' + n(H * .065) + '"') + at(R, 'fill="url(#dbbg)" stroke="#060607" stroke-width=".5"') + at(R * .97, 'fill="url(#dbbj)"')
        + '<path d="M' + n(55 - R * .93) + ' ' + n(cy + R * .18) + 'L' + n(55 - R * .2) + ' ' + n(cy + R * .02) + 'A' + n(R * .3) + ' ' + n(R * .3) + ' 0 0 1 ' + n(55 + R * .24) + ' ' + n(cy + R * .02) + 'L' + n(55 + R * .62) + ' ' + n(cy + R * .74) + 'A' + n(R * .96) + ' ' + n(R * .96) + ' 0 0 1 ' + n(55 - R * .93) + ' ' + n(cy + R * .18) + 'Z" fill="#0c0b10" opacity=".62" filter="url(#dbb1)"/>' + '<ellipse cx="55" cy="' + n(cy - R * .06) + '" rx="' + n(R * .3) + '" ry="' + n(R * .2) + '" fill="#b9b6cc" opacity=".34" filter="url(#dbb1)"/>' + at(R * .6, 'fill="none" stroke="#a9a7b2" stroke-width=".6" opacity=".55"') + at(R * .97, 'fill="none" stroke="#77757f" stroke-width=".3" opacity=".6"');
      return at(H + .5, 'fill="#000" opacity=".5" filter="url(#dbb1)"') + at(H, 'fill="url(#dbbh)" stroke="url(#dbbr)" stroke-width="' + [.6, 1.25, 1.35][m] + '"') + (m ? at(H - .95, 'fill="none" stroke="#000" stroke-width=".5" opacity=".8"') : at(H + .35, 'fill="none" stroke="#000" stroke-width=".35" opacity=".7"'))
        + at(R, 'fill="#1b1b1c" stroke="#000" stroke-width=".8"') + at(R * .955, 'fill="none" stroke="#5b5b5e" stroke-width=".25" opacity=".6"') + at(R * .77, 'fill="url(#dbbz)" stroke="#040404" stroke-width=".5"') + at(R * .76, 'fill="url(#dbbj)"') + (m === 2 ? at(R * .82, 'fill="none" stroke="#8c8e92" stroke-width="1" opacity=".5"') : '')
        + at(R * .52, 'fill="#0c0c0d" stroke="#3b3b3e" stroke-width=".35"') + at(R * .345, 'fill="url(#dbbg)" stroke="#6b6b70" stroke-width=".3"') + at(R * .24, 'fill="none" stroke="#000" stroke-width=".3" opacity=".7"') + at(R * .13, 'fill="#050506"') + glint(-.012, .014, .32, 'fill="#fff" opacity=".6"') + glint(.012, -.016, .26, 'fill="#e6d3dc" opacity=".75"') + glint(.063, -.073, .5, 'fill="#fff"') + glint(.063, -.073, 1.1, 'fill="#fff" opacity=".35" filter="url(#dbb1)"');
    };
    const camera = rim ? round() : (house ? house + 'fill="url(#dbbh)" stroke="#000" stroke-width=".55"/>' + house + 'fill="none" stroke="#6a6e73" stroke-width=".35" opacity=".7" transform="translate(0 .5)"/>' : '')
      + dot(55, cy + 1, R * 1.03, 'fill="#000" opacity=".6" filter="url(#dbb1)"') + dot(55, cy, R, 'fill="url(#dbbz)" stroke="#000" stroke-width=".5"') + (S.cam.dome ? '<path d="M' + n(55 - R * .45) + ' ' + n(cy + R * .82) + 'A' + n(R * .94) + ' ' + n(R * .94) + ' 0 0 1 ' + n(55 + R * .1) + ' ' + n(cy - R * .93) + '" fill="none" stroke="#a9adb2" stroke-width="1" stroke-linecap="round" opacity=".75"/>' : '')
      + dot(55, cy, R * (glass + .1), 'fill="#050506"') + dot(55, cy, R * glass, 'fill="url(#dbbg)" stroke="#33373b" stroke-width=".4"') + dot(55, cy, R * glass * .68, 'fill="none" stroke="' + S.cam.tint[0] + '" stroke-width=".5" opacity=".5"') + dot(55, cy, R * glass * .44, 'fill="#060708" stroke="#454b50" stroke-width=".45"') + dot(55, cy, R * glass * .16, 'fill="' + S.cam.tint[0] + '" opacity=".9"')
      + '<ellipse cx="' + n(55 - R * .3) + '" cy="' + n(cy - R * .36) + '" rx="' + n(R * .2) + '" ry="' + n(R * .11) + '" fill="#fff" opacity=".5" transform="rotate(-38 ' + n(55 - R * .3) + ' ' + n(cy - R * .36) + ')"/>' + dot(55 + R * .26, cy + R * .32, R * .06, 'fill="#fff" opacity=".6"');
    const ir = rim ? (R + D(rim[0])) / 2 : R * 1.5;
    // button
    const [bf, dish, lo, li, cap] = S.btn, by = Y(bf), ro = D(lo), ri = D(li), rm = n((ro + ri) / 2), rw = n(ro - ri), dr = D(dish), rest = P ? '#575c61' : id === 'white' ? '#b6babc' : id === 'smooth_black' ? '#939596' : pale ? '#f4f6f6' : '#e4e6e7', dark = P ? '#0b0b0c' : tone(c, pale ? -.4 : -.55), spun = fx === 'p' && (!P || S.band);
    const arc = (s, e, o) => { const p = (d) => n(55 + rm * Math.cos(d)) + ' ' + n(by + rm * Math.sin(d)); return '<path d="M' + p(s) + 'A' + rm + ' ' + rm + ' 0 0 1 ' + p(e) + '" ' + o + '/>'; };
    const button = (S.mound ? dot(55 + S.mound[0], by + S.mound[1], dr * .97, 'fill="' + dark + '" opacity="' + (pale ? .6 : .95) + '" filter="url(#dbb3)"') + dot(55 - S.mound[0] * .5, by - S.mound[1] * .3, dr * .98, 'fill="' + tone(c, .9) + '" opacity="' + (pale ? .95 : .42) + '" filter="url(#dbb2)"') + dot(55 + S.mound[0] * .2, by + S.mound[1] * .2, dr * .84, 'fill="url(#dbbm)" filter="url(#dbb1)"')
      : S.base ? dot(55 + .3, by + 1.4, dr * .98, 'fill="' + dark + '" opacity="' + (pale ? .75 : .9) + '" filter="url(#dbb2)"') + dot(54.6, by - .5, dr * .97, 'fill="' + tone(c, pale ? .9 : .5) + '" opacity="' + (pale ? .9 : .6) + '" filter="url(#dbb1)"') + dot(55, by, dr * .92, 'fill="url(#dbbd)" filter="url(#dbb1)"')
      : S.pir || glassy ? '' : dot(55, by + 1.9, dr, 'fill="#000" opacity=".38" filter="url(#dbb1)"')) + (S.base ? '' : S.pir ? dot(55, by, dr, 'fill="#222223" stroke="#000" stroke-width=".5"') : glassy ? dot(55, by, dr, 'fill="#111112" stroke="#4a4c50" stroke-width=".35"') : dot(55, by, S.mound ? D(S.mound[2]) : dr, 'fill="url(#dbbd)" stroke="' + dark + '" stroke-width=".35" stroke-opacity=".6"'))
      + dot(55, by, ro + .55, 'fill="' + dark + '" opacity=".85"') + dot(55, by, rm, 'fill="none" stroke="' + rest + '" stroke-width="' + rw + '"') + dot(55, by, ro - .3, 'fill="none" stroke="#000" stroke-width=".6" opacity=".12"')
      + '<g class="rg-on" fill="none" stroke-width="' + rw + '">' + dot(55, by, rm, 'stroke="url(#dbbl)"') + '<g class="rg-spin" stroke="#c4efff" style="transform-origin:55px ' + by + 'px">' + Array.from({ length: 9 }, (_, i) => arc(i * .42 - 2.2, i * .42 - 1.78, 'opacity="' + n(.06 + i * .11) + '"')).join('') + '</g></g>'
      + dot(55, by, ri, 'fill="url(#dbbc)" stroke="' + dark + '" stroke-width=".5"') + ((fx === 'b' || fx === 's') && !P ? dot(55, by, ri, 'fill="url(#dbbt)"') : '') + (cap ? dot(55, by, D(cap), 'fill="none" stroke="url(#dbbe)" stroke-width=".6"') : '')
      // turned metal: light and dark sectors, fine rings
      + (spun ? '<g clip-path="url(#dbbq)"><g filter="url(#dbb1)">' + [.35, .62, .38, 0, -.75, -.7, -.15, .18, .38, .55, .3, -.1, -.75, -.7, -.2, .15].map((k, i) => { const a = (i - 4) * Math.PI / 8 - .02, p = (d) => n(55 + ri * 1.1 * Math.cos(d)) + ' ' + n(by + ri * 1.1 * Math.sin(d)); return '<path d="M55 ' + by + 'L' + p(a) + 'A' + ri + ' ' + ri + ' 0 0 1 ' + p(a + .41) + 'Z" fill="' + tone(sc, k > 0 ? k : k * (light ? .5 : .75)) + '"/>'; }).join('') + '</g>' + Array.from({ length: 22 }, (_, i) => dot(55, by, ri * (i + 1) / 22.6, 'fill="none" stroke="' + (i % 2 ? '#fff' : '#000') + '" stroke-width=".16" opacity=".15"')).join('') + '</g>' : '');
    // black part, then coloured part
    const strips = S.strip.map(([p, e, o], i) => '<rect x="' + X(p) + '" y="' + (S.bevel ? 9.9 : 8) + '" width="' + D(e - p) + '" height="' + n(split - 8) + '" fill="url(#dbbs' + (i && S.strip.length > 1 ? 2 : '') + ')" opacity="' + o + '"/>').join('');
    const joints = S.seam.map((y) => line('M' + left + ' ' + Y(y) + (S.sag ? 'Q' + n(left + 3) + ' ' + Y(y + S.sag) + ' ' + n(left + 12) + ' ' + Y(y + S.sag) + 'H' + n(right - 12) + 'Q' + n(right - 3) + ' ' + Y(y + S.sag) + ' ' + right + ' ' + Y(y) : 'H' + right))).join('') + (S.side || []).map((x) => line('M' + X(x) + ' ' + Y(S.seam[S.cam.dome ? 1 : 0]) + 'V' + (S.seam[1] && !S.cam.dome ? Y(S.seam[1]) : split))).join('');
    const word = S.word[0] * W / 25.4;
    return '<svg viewBox="' + (S.vb || '7.5 4 95 172') + '" role="img" aria-label="' + esc(label) + '"><defs>'
      + grad('dbbk', S.pane ? [[0, S.pane[0]], [1, S.pane[1]]] : S.soft ? [[0, '#232324'], [.05, '#3b3b3c'], [.1, '#343435'], [.2, '#1f1f20'], [.5, '#1b1b1c'], [.77, '#202021'], [.9, '#444446'], [.955, '#39393a'], [1, '#19191a']] : P ? [[0, '#2a2a2b'], [1, '#2d2d2e']] : S.matt ? [[0, '#19191a'], [.03, '#1e1e1f'], [.2, '#262627'], [.5, '#222223'], [.86, '#242425'], [1, '#2b2b2c']] : [[0, '#1b1d1f'], [.02, '#050506'], [.06, '#0d0e0f'], [.3, '#1a1b1d'], [.62, '#101113'], [.95, '#0c0d0e'], [1, '#26282b']], S.pane && !S.pane[2] ? down : '') + grad('dbbs', [[0, '#8e9195', .2], [.18, '#8e9195'], [.75, '#75787c'], [1, '#75787c', .1]]) + grad('dbbs2', [[0, '#75787c', .15], [.2, '#8e9195'], [.8, '#83868a'], [1, '#83868a', .2]])
      + grad('dbbn', (S.metal && /silver|gold/.test(id) ? S.metal : S.lit).map(([o, k]) => [o, tone(c, k > 0 ? k * (S.metal && /gold/.test(id) ? .62 : shine) : k)])) + grad('dbbv', [[0, '#fff', pale ? .16 : .05], [.4, '#fff', 0], [1, '#000', pale ? .07 : .24]], down)
      + grad('dbbh', S.cam.cone ? [[0, S.cam.cone[0]], [1, S.cam.cone[1]]] : rim || S.matt ? [[0, '#242425'], [.5, '#1b1b1c'], [1, '#272728']] : [[0, '#484b4e'], [.45, '#2c2e31'], [.55, '#28292c'], [1, '#3a3d40']], 'x2=".5" y2="1"') + grad('dbbz', [[0, '#5a5e63'], [.35, '#17191b'], [.7, '#0b0c0d'], [1, '#393c40']], diag)
      + (rim ? grad('dbbr', [[['#19191a', '#3d3d3f', '#4a4a4c', '#101011'], ['#3c3c3e', '#77787b', '#f4f4f5', '#8d8e91'], ['#232324', '#5b5c5e', '#a5a6a9', '#3c3c3e']][rim[1]] || ['#000', '#000', '#000', '#000']].flatMap((k) => [[0, k[3]], [.2, k[1]], [.5, k[0]], [.82, k[2]], [1, k[1]]]), 'y1=".85" x2="1" y2=".15"') + '<radialGradient id="dbbj" cx=".72" cy=".2" r=".62"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>' : '') + (spun ? '<clipPath id="dbbq"><circle cx="55" cy="' + by + '" r="' + n(ri - .2) + '"/></clipPath>' + grad('dbbf', [[0, '#8f9092'], [.06, '#f6f6f6'], [.16, '#b9babb'], [.4, '#56575a'], [.62, '#5f6063'], [.86, '#c9cacb'], [.95, '#fafafa'], [1, '#77787a']]) : '') + (S.mound ? grad('dbbm', [[0, tone(c, .75)], [.5, tone(c, .2)], [1, tone(c, -.12)]], S.mound[1] < 0 ? 'y1=".7" x2="1" y2=".2"' : down) : '') + grad('dbbd', P ? [[0, '#141415'], [.45, '#1c1c1d'], [.75, '#6a6a6c'], [1, '#2c2c2d']] : [[0, tone(c, .9)], [.3, tone(c, pale ? .55 : .3)], [.6, tone(c, 0)], [1, tone(c, pale ? -.22 : -.45)]], P ? 'y1=".75" x2="1" y2=".25"' : diag) + grad('dbbc', glassy ? [[0, '#505052'], [.5, '#202021'], [1, '#0c0c0d']] : [[0, tone(bc, light ? -.04 : -.2)], [1, tone(bc, light ? .2 : .1)]], diag) + grad('dbbe', [[0, tone(c, -.38)], [.5, tone(c, -.05)], [1, tone(c, .85)]], diag) + grad('dbbl', [[0, '#12c4ff'], [1, '#1493f2']], down)
      + '<radialGradient id="dbbg" cx=".42" cy=".36" r=".72"><stop offset="0" stop-color="' + S.cam.tint[0] + '"/><stop offset=".45" stop-color="' + S.cam.tint[1] + '"/><stop offset="1" stop-color="#050607"/></radialGradient>' + blur('dbb1', .9) + blur('dbb2', 1.7) + blur('dbb3', 2.6) + blur('dbb4', 3.2)
      + (fx === 'b' ? '<pattern id="dbbt" x="' + x0 + '" width="' + W + '" height="29" patternUnits="userSpaceOnUse"><g stroke-width=".3">' + Array.from({ length: 84 }, (_, i) => { const s = (i * 37.7) % (W - 14), e = Math.min(W, s + 12 + (i * 23.3) % 46); return '<path d="M' + n(i % 4 ? s : 0) + ' ' + n(.2 + i * .345) + 'H' + n(i % 3 ? e : W) + '" stroke="' + (i % 2 ? '#fff' : '#000') + '" opacity="' + n((.07 + ((i * 7) % 5) * .035) * (S.base ? .5 : 1)) + '"/>'; }).join('') + '</g></pattern>' : '')
      + (fx === 's' ? '<pattern id="dbbt" x="' + x0 + '" width="' + W + '" height="83" patternUnits="userSpaceOnUse"><g stroke-linecap="round" fill="none">' + (pale ? [[50, .22, '#8d8d90', .9], [60, .34, '#b4b2af', .8], [34, .3, '#4b4b4d', .9], [8, .55, '#6a6a6c', .8]] : [[280, .3, '#34383b', .7], [170, .48, '#383c3f', .7], [40, .72, '#3b3f42', .7], [50, .34, '#989c9e', .55]]).map(([q, w, k, o], j) => { const at = (i, s) => { const v = Math.sin((i + 1) * s + j * 77.7) * 43758.5453; return v - Math.floor(v); }; return '<path stroke="' + k + '" stroke-width="' + w + '" opacity="' + o + '" d="' + Array.from({ length: q }, (_, i) => 'M' + n(.4 + at(i, 12.9898) * (W - .8)) + ' ' + n(.4 + at(i, 78.233) * 82.2) + 'h.01').join('') + '"/>'; }).join('') + '</g></pattern>' : '')
      + '<clipPath id="dbbo">' + box(8, 160, S.round, '') + '</clipPath></defs>'
      + box(9, 160, S.round, 'fill="#000" opacity=".45" transform="translate(1.6 3)" filter="url(#dbb4)"') + box(split, 168.9 - split, S.round, 'fill="' + (S.base ? '#0c0c0d' : tone(c, -.55)) + '"')
      + '<g clip-path="url(#dbbo)">' + (P ? '' : box(8, split + 3 - 8, 0, 'fill="url(#dbbk)"')) + strips + (S.gloss ? '<path d="M' + X(S.gloss[0]) + ' 8H' + X(S.gloss[1]) + 'L' + X(S.gloss[2]) + ' ' + split + 'H' + X(S.gloss[0]) + 'Z" fill="#fff" opacity=".07"/>' : '') + (S.bevel ? '<path d="M' + x0 + ' 8H' + x1 + 'L' + X(.985) + ' 9.9H' + X(.015) + 'Z" fill="#55595d"/>' : '<path d="M' + x0 + ' 8.3H' + x1 + '" stroke="#5c6064" stroke-width=".6"/>') + (P ? '' : joints)
      + box(split, 170 - split, S.bevel ? 2.2 : 0, 'fill="url(#dbbn)"') + (fx === 'b' || fx === 's' ? box(split, 170 - split, 0, 'fill="url(#dbbt)"') : '') + box(split, 170 - split, S.bevel ? 2.2 : 0, 'fill="url(#dbbv)"') + '<path d="M' + X(.012) + ' ' + n(split + .5) + 'H' + X(.988) + '" stroke="#fff" stroke-width=".5" opacity="' + (pale ? .55 : .25) + '"/>' + (P ? '' : '<path d="M' + x0 + ' ' + n(split - .25) + 'H' + x1 + '" stroke="#000" stroke-width=".7"/>') + (spun && !P ? box(split, 2.1, 0, 'fill="url(#dbbf)"') + '<path d="M' + x0 + ' ' + n(split + 2.3) + 'H' + x1 + '" stroke="' + dark + '" stroke-width=".4"/>' : '') + (S.base ? '<path d="M' + x0 + ' ' + Y(S.base[0]) + 'Q55 ' + Y(2 * S.base[1] - S.base[0]) + ' ' + x1 + ' ' + Y(S.base[0]) + 'V170H' + x0 + 'Z" fill="#0c0c0d"/><path d="M' + n(x0 + 1) + ' ' + n(Y(S.base[0]) + .4) + 'Q55 ' + n(Y(2 * S.base[1] - S.base[0]) + .4) + ' ' + n(x1 - 1) + ' ' + n(Y(S.base[0]) + .4) + '" fill="none" stroke="#8a8b8d" stroke-width=".3" opacity=".6"/>' : '')
      // cast metal: soft clouds, fine grain (light flecks on the dark one), worn edges
      + (cast ? [['dbbu', '.024 .034', 3, '0 0 0 0 .2 0 0 0 0 .15 0 0 0 0 .1 1.7 0 0 0 -.62', .42], ['dbbi', /brushed/.test(id) ? '.5 .02' : pale ? '.55' : '.8', 2, pale ? '0 0 0 0 .2 0 0 0 0 .16 0 0 0 0 .12 3 0 0 0 -1.7' : '0 0 0 0 .86 0 0 0 0 .8 0 0 0 0 .7 7 0 0 0 -4.7', pale ? .22 : .45]].map(([k, f, o, m, q]) => '<filter id="' + k + '" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="' + f + '" numOctaves="' + o + '" seed="7"/><feColorMatrix values="' + m + '"/></filter>' + box(8, 160, 0, 'filter="url(#' + k + ')" opacity="' + q + '"')).join('') + '<path d="M' + n(x0 + 1.9) + ' 9.8H' + n(x1 - 1.9) + 'M' + n(x0 + 1.9) + ' 166.3H' + n(x1 - 1.9) + '" stroke="' + tone(c, .5) + '" stroke-width=".5" opacity=".6"/><path d="M' + x0 + ' 8.4H' + x1 + 'M' + x0 + ' 167.5H' + x1 + '" stroke="' + tone(c, -.5) + '" stroke-width=".9"/>' : '')
      + (S.screws || []).map(([x, y]) => dot(X(x), Y(y), D(.048), 'fill="' + tone(c, -.42) + '" stroke="' + tone(c, .5) + '" stroke-width=".5"') + dot(X(x), Y(y), D(.036), 'fill="url(#dbbd)" stroke="' + tone(c, -.7) + '" stroke-width=".5"') + dot(X(x), Y(y), D(.013), 'fill="' + tone(c, -.75) + '"')).join('')
      + (S.band ? box(Y(S.band[0]), n(160 * (S.band[1] - S.band[0])), 0, 'fill="url(#dbbf)"') + '<path d="M' + x0 + ' ' + Y(S.band[1]) + 'H' + x1 + '" stroke="#0b0b0c" stroke-width=".55"/>' : '')
      + (S.panel ? '<path d="M' + S.panel.map((x) => X(x) + ' ' + n((P ? Y(P[3]) : split) + .6) + 'V168').join('M') + '" stroke="' + tone(c, pale ? -.24 : -.5) + '" stroke-width=".45"/><path d="M' + S.panel.map((x) => n(X(x) + .5) + ' ' + n((P ? Y(P[3]) : split) + .6) + 'V168').join('M') + '" stroke="#fff" stroke-width=".35" opacity="' + (!pale ? .16 : P ? .4 : .7) + '"/>' : '')
      + (S.tabs ? '<path d="M' + x0 + ' ' + Y(.627) + 'h2.1v' + n(160 * .114) + 'h-2.1M' + x1 + ' ' + Y(.627) + 'h-2.1v' + n(160 * .114) + 'h2.1" fill="none" stroke="' + tone(c, -.45) + '" stroke-width=".45"/>' : '')
      + (S.notch ? '<path d="M' + X(.247) + ' 168V166.2H' + X(.76) + 'V168Z" fill="#0b0c0d"/>' : '') + '</g>' + box(S.base ? 8.1 : split, S.base ? 159.7 : 167.85 - split, S.round, 'fill="none" stroke="' + tone(c, -.45) + '" stroke-width=".3" opacity=".6"')
      + (P ? '<path id="dbbw" d="M' + n(left + .7) + ' ' + Y(P[1]) + 'H' + n(right - .7) + 'Q' + right + ' ' + Y(P[1]) + ' ' + right + ' ' + n(Y(P[1]) + .7) + 'V' + n(Y(P[3]) - .8) + (S.sag ? 'Q55 ' + n(Y(P[3]) + 1.9) + ' ' : 'H') + left + (S.sag ? ' ' + n(Y(P[3]) - .8) : '') + 'V' + n(Y(P[1]) + .7) + 'Q' + left + ' ' + Y(P[1]) + ' ' + n(left + .7) + ' ' + Y(P[1]) + 'Z" fill="url(#dbbk)" stroke="' + (pale ? '#2a2a2b' : '#0a0a0b') + '" stroke-width=".7"/>' + joints
        + (S.sheen ? '<path d="M' + left + ' ' + Y(P[1]) + 'H' + X(S.sheen[0]) + 'L' + X(S.sheen[1]) + ' ' + Y(P[3]) + 'H' + left + 'Z" fill="#fff" opacity=".055"/>' : '')
        + (S.groove ? '<path d="M' + left + ' ' + by + 'H' + right + '" stroke="#050506" stroke-width="' + n(160 * S.groove + .5) + '"/><path d="M' + left + ' ' + by + 'H' + right + '" stroke="#37393c" stroke-width="' + n(160 * S.groove - .3) + '"/>' : '')
        + (S.grille ? '<path d="' + [0, 1, 2, 3, 4].map((i) => 'M' + n(left + 1.6) + ' ' + n(Y(S.grille[0]) + 1 + i * (160 * (S.grille[1] - S.grille[0]) - 1.4) / 4) + 'H' + n(right - 1.2)).join('') + '" stroke="#6a6e76" stroke-width=".75" stroke-dasharray=".75 1.05" opacity=".8"/>' : '')
        + (S.soft || S.pane ? '' : '<clipPath id="dbbx"><use href="#dbbw"/></clipPath><g clip-path="url(#dbbx)"><path d="M' + n(left - 8) + ' 58L' + n(left + 12) + ' 84L' + n(right - 6) + ' 176H' + n(left - 8) + 'Z" fill="#000" filter="url(#dbb4)"/></g>') : '')
      // motion sensor behind the glass of the first Peephole Cam, slot beside its button
      + (S.pir ? '<clipPath id="dbby"><rect x="' + left + '" y="' + n(Y(S.pir[0]) - 160 * S.pir[2]) + '" width="' + n(right - left) + '" height="' + n(320 * S.pir[2]) + '"/></clipPath><g clip-path="url(#dbby)">' + dot(55, Y(S.pir[0]), D(S.pir[1]), 'fill="#343139"') + dot(55, Y(S.pir[0]), D(.155), 'fill="#2f2d33" stroke="#28262c" stroke-width=".5"') + dot(55, Y(S.pir[0]), D(.082), 'fill="#38343b" stroke="#2b292f" stroke-width=".4"') + dot(55, Y(S.pir[0]), D(.02), 'fill="#7a5f69" opacity=".6" filter="url(#dbb1)"') + '</g><rect x="' + X(.77) + '" y="' + Y(.665) + '" width="' + D(.041) + '" height="2.6" fill="#1d1d1e" stroke="#000" stroke-width=".4"/>' : '')
      + (S.pins || []).map(([x, y, r]) => dot(X(x), Y(y), D(r) + .3, 'fill="#4a4a4c" opacity=".55"') + dot(X(x), Y(y), D(r), 'fill="#040405"')).join('') + camera + (S.pins && rim ? S.pins.filter(([x]) => x === .5).map(([x, y, r]) => dot(55, Y(y), D(r), 'fill="#050506" stroke="#4a4a4c" stroke-width=".25"')).join('') : '') + (S.eyes || []).map(([x, y, r, o = 1]) => '<g opacity="' + o + '">' + eye(X(x), Y(y), D(r)) + '</g>').join('')
      + '<circle class="rg-tint" cx="55" cy="' + cy + '" r="' + n(R * .8) + '"/><circle class="rg-lv" cx="55" cy="' + cy + '" r="' + n(R + 1) + '"/><circle class="rg-wv" cx="55" cy="' + cy + '" r="' + n(R + 2.2) + '" style="transform-origin:55px ' + cy + 'px"/>'
      + '<circle class="ir-led" cx="' + n(55 - ir) + '" cy="' + cy + '" r="1.4"/><circle class="ir-led" cx="' + n(55 + ir) + '" cy="' + cy + '" r="1.4"/>'
      + '<circle class="rwave" cx="55" cy="' + by + '" r="19" style="transform-origin:55px ' + by + 'px"/><circle class="rwave w2" cx="55" cy="' + by + '" r="19" style="transform-origin:55px ' + by + 'px"/>' + button
      + (RK.logo ? RK.logo(P && !S.word[2] && !S.pane ? '#7d7f82' : (S.inks && S.inks[id]) || (S.word[2] ? tone(c, pale ? -.2 : .45) : INKS[id] || (pale ? '#8f9194' : '#cfd3d6')), S.word[2] ? 'translate(' + n(X(S.word[2]) - 10 * word * S.word[3]) + ' ' + Y(S.word[1]) + ') rotate(-90) scale(' + n(word) + ' ' + n(word * S.word[3]) + ')' : 'translate(' + n(55 - 12.7 * word) + ' ' + n(Y(S.word[1]) - 10 * word) + ') scale(' + n(word) + ')', 1.15) : '')
      + '<circle class="bell-hit" cx="55" cy="' + by + '" r="21" fill="transparent"/>'
      + (!S.b ? '' : '<g class="bat-warn" transform="translate(' + (S.bat || [n(P ? right - 19 : x1 - 25), P ? 20 : 13]).join(' ') + ')"><rect x="0" y="0" width="14" height="8" rx="1.5" fill="none" stroke="#ff5a4d" stroke-width="1.4"/><rect x="14" y="2" width="2" height="4" fill="#ff5a4d"/><rect x="2" y="2" width="3" height="4" fill="#ff5a4d"/></g>') + '</svg>';
  };

  const SCENE_SVG = `<svg class="scene" viewBox="0 0 220 136" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect class="scene-sky" width="220" height="136" fill="#1f3147"/>
    <circle class="scene-moon" cx="186" cy="24" r="10" fill="#dce6ff"/>
    <path d="M0 96 L220 96 L220 136 L0 136 Z" fill="#2c333d"/>
    <path d="M26 96 L48 136 L172 136 L194 96 Z" fill="#3a4350"/>
    <rect x="64" y="18" width="92" height="78" fill="#1d242e" stroke="#455160" stroke-width="1.5"/>
    <circle class="rad-wave" cx="110" cy="70" r="24" fill="none" stroke="#ffa000" stroke-width="2" style="transform-origin:110px 70px"/>
    <g class="visitor">
      <circle cx="110" cy="52" r="12" fill="#e0e7ef"/>
      <path d="M88 96 C88 74 132 74 132 96 Z" fill="#b0bec5"/>
    </g>
    <g class="parcel" transform="translate(132 94)">
      <rect x="0" y="0" width="28" height="22" rx="2" fill="#c79563" stroke="#8c6239" stroke-width="1.2"/>
      <path d="M11 0 v22 M0 8 h28" stroke="#8c6239" stroke-width="1.2"/>
      <rect x="18" y="11" width="7" height="5" fill="#fff" opacity=".8"/>
    </g>
  </svg>`;

  const mains = (m) => !!RINGS[m] && !RINGS[m].b; // wired Ring model: no battery
  const TILES = [
    ['last_ring', 'mdi:bell-ring-outline', 'entity_last_ring', 'show_last_ring'],
    ['motion', 'mdi:motion-sensor', 'entity_motion', 'show_motion'],
    ['person', 'mdi:account-outline', 'entity_person', 'show_person'],
    ['package', 'mdi:package-variant-closed', 'entity_package', 'show_package'],
    ['battery', 'mdi:battery', 'entity_battery', 'show_battery'],
    ['signal', 'mdi:wifi', 'entity_signal', 'show_signal'],
    ['chime', 'mdi:bell-outline', 'entity_chime', 'show_chime'],
    ['lock', 'mdi:lock', 'entity_lock', 'show_lock'],
    ['volume', 'mdi:volume-high', 'entity_volume', 'show_volume'],
    ['motion_detection', 'mdi:motion-sensor', 'entity_motion_detection', 'show_motion_detection'],
    ['motion_warning', 'mdi:message-alert-outline', 'entity_motion_warning', 'show_motion_warning'],
    ['last_activity', 'mdi:history', 'entity_last_activity', 'show_last_activity'],
    ['last_recording', 'mdi:filmstrip', 'entity_last_recording', 'show_last_recording'],
  ];

  const ON_RE = /^(on|true|yes|1|detected|active|ringing|pressed|motion|person|open|home|night|nuit)$/i;
  const Base = window.ApplianceStandaloneBase || HTMLElement;

  class ApplianceVideoDoorbellCard extends Base {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'battery signal', entity_camera: 'camera:live_view;camera!recording|package', entity_ring: 'event:ding|doorbell|ring|chime;event@doorbell;binary_sensor:ding|doorbell|ring|visitor',
        entity_last_ring: 'sensor:last_ring|last_ding|last_doorbell_ring', entity_motion: 'binary_sensor@motion;binary_sensor:motion', entity_person: 'binary_sensor:person|person_detected!crossline|intrusion|linger|detections|tracking',
        entity_package: 'binary_sensor:package|package_detected!crossline|intrusion|linger|detections|tracking', entity_charging: 'binary_sensor@battery_charging', entity_chime: 'switch:in_home_chime|chime+set', entity_light: 'light+one',
      };
    }
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const find = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity_camera: find(/(doorbell|sonnette|intercom|ring|front_door)/i, 'camera') || ids.find((i) => i.startsWith('camera.')) || '',
        entity_ring: find(/(doorbell|ding|ring|button|sonnette|звонок)/i, 'binary_sensor') || find(/(doorbell|ding|ring)/i, 'event'),
        entity_motion: find(/(doorbell|front|porch).*motion/i, 'binary_sensor'),
      };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = {
        ring_duration: 30, battery_low: 20, confirm_unlock: true,
        show_status: true, show_snapshot: true, show_controls: true, ...Object.fromEntries(TILES.map(([, , , o]) => [o, true])), ...c,
      };
      // Home Assistant gives a wired Ring doorbell a battery sensor too, always unknown
      if (mains(c.model)) { delete this._c.entity_battery; delete this._c.entity_charging; }
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c, 15000); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return (T[this._lang(T)] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d || '').trim(); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(this._loc(), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // event entity (Ring, Reolink, Nest…): its state is the time of the last event, not on / off. « On » for ring_duration seconds after it,
    // so an old event restored when Home Assistant restarts does nothing
    _eventAge(id) { const s = this._st(id); return /^event\./.test(id || '') && this._ok(s) ? (Date.now() - Date.parse(String(s.state))) / 1000 : NaN; }
    _on(id) { if (/^event\./.test(id || '')) { const a = this._eventAge(id); return a > -60 && a < Number(this._c.ring_duration ?? 30); } const s = this._st(id); return this._ok(s) && ON_RE.test(String(s.state).trim()); }

    _ringTimestamp() {
      const c = this._c, lr = this._st(c.entity_last_ring), rg = this._st(c.entity_ring);
      if (this._ok(lr)) {
        const ts = Date.parse(String(lr.state));
        if (isFinite(ts)) return ts;
        if (lr.last_changed && isFinite(Date.parse(lr.last_changed))) return Date.parse(lr.last_changed);
      }
      if (this._ok(rg)) {
        const ts = Date.parse(String(rg.state));
        if (isFinite(ts)) return ts;
        if (this._on(c.entity_ring) && rg.last_changed) return Date.parse(rg.last_changed);
        if (/^event\./.test(c.entity_ring || '') && rg.last_changed) return Date.parse(rg.last_changed);
      }
      return NaN;
    }

    _fmtTs(id) { const t = Date.parse(String((this._st(id) || {}).state)); return isFinite(t) ? this._fmtAgo(t) : '--'; }
    _fmtAgo(ts) {
      if (!isFinite(ts)) {
        const lr = this._st(this._c.entity_last_ring);
        return this._ok(lr) ? String(lr.state) : '--';
      }
      const sec = Math.max(0, Math.round((Date.now() - ts) / 1000));
      if (sec < 60) return window.applianceClock(this._hass, new Date(ts), this._loc(true));
      const min = Math.floor(sec / 60);
      if (min < 60) return `${min} min`;
      const h = Math.floor(min / 60);
      if (h < 24) return `${h} h`;
      return new Date(ts).toLocaleDateString(this._loc(true), { day: 'numeric', month: 'short' });
    }

    _snapUrl() {
      const c = this._c;
      if (c.image && String(c.image).trim()) return String(c.image).trim();
      for (const id of [c.entity_image, c.entity_camera]) {
        const s = this._st(id);
        const pic = s && s.attributes && (s.attributes.entity_picture || s.attributes.entity_picture_local);
        if (pic && /^(https?:\/\/|\/|data:)/i.test(pic)) {
          return /^https?:|^data:/i.test(pic) ? pic : (this._hass && typeof this._hass.hassUrl === 'function' ? this._hass.hassUrl(pic) : pic);
        }
      }
      return '';
    }

    _build() {
      const root = this._ensureRoot();
      const label = esc(this._c.name || this._t('name'));
      const ring = RINGS[this._c.model], part = PARTS[this._c.model];
      root.innerHTML = `<style>${CSS}${part ? PART_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="dbtitle"></div><div class="badge" id="dbbadge"></div></div>
        <div class="stage${ring ? ' rs' : part ? ' rkp' : ''}" id="dbstage">
          <div class="unit" id="dbunit">${part ? RK.svg(this._c.name || this._t('name'), part, this._c.finish) : ring ? BELL(label, ring, this._c.finish) : UNIT_SVG(label)}</div>${ring ? '<div class="marks"></div>' : ''}
          <div class="viewport" id="dbvp">
            <img id="dbimg" alt="${label}" style="display:none">
            <div id="dbscene">${SCENE_SVG}</div>
            <div class="vf"></div>
            <div class="live"><i></i><span id="dblive">LIVE</span></div>
            <div class="det"><ha-icon id="dbdi" icon="mdi:bell-ring"></ha-icon><span id="dbdt"></span></div>
            <div class="lastov" id="dblastov"></div>
          </div>
        </div>
        <div class="ctrls" id="dbctrls"></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.getElementById('dbstage'), () => this._more(this._c.entity_camera || this._c.entity_ring || this._c.entity_person || this._c.entity_motion || this._c.entity_image));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const k = el.dataset.k, def = TILES.find((t) => t[0] === k);
        const id = (k === 'last_ring' ? (this._c.entity_last_ring || this._c.entity_ring) : def && this._c[def[2]]);
        this._more(id);
      }));
      // bouton rond de la sonnette (#1034) : action à lui (button_action), sans déclencher celle de l'illustration
      const hit = root.querySelector('.bell-hit');
      if (hit) {
        const own = () => { const a = this._c.button_action; return a && (typeof a === 'string' ? a : a.action) && (a.action || a) !== 'none'; };
        hit.addEventListener('pointerdown', (e) => { if (own()) e.stopPropagation(); });
        hit.addEventListener('click', (e) => { if (!own()) return; e.stopPropagation(); this._bell(); });
      }
      root.getElementById('dbctrls').addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b) return;
        e.stopPropagation();
        this._cmd(b.dataset.k);
      });
      this._card = root.querySelector('ha-card'); this._built = true;
    }

    // action du bouton rond : confirmation comme pour la serrure (confirm_unlock), sauf ouverture d'une fiche ou d'une page
    _bell() {
      const c = this._c, b = typeof c.button_action === 'string' ? { action: c.button_action } : c.button_action;
      // « toggle » / « more-info » sans entité : la serrure / gâche / portail (entity_lock), sinon la sonnette
      const a0 = ['toggle', 'more-info'].includes(b.action) && !b.entity ? { ...b, entity: c.entity_lock || c.entity_ring || c.entity_camera } : b;
      const ask = !a0.confirmation && c.confirm_unlock !== false && !['more-info', 'navigate', 'url', 'none'].includes(a0.action);
      window.applianceRunAction(this, ask ? { ...a0, confirmation: { text: this._t('confirm_open') } } : a0);
    }

    _cmd(k) {
      const c = this._c, h = this._hass; if (!h) return;
      if (k === 'lock' && c.entity_lock) {
        const id = c.entity_lock, d = id.split('.')[0], st = this._st(id);
        const isLocked = d === 'lock' && st && String(st.state).toLowerCase() === 'locked';
        const run = () => {
          if (d === 'lock') h.callService('lock', isLocked ? 'unlock' : 'lock', { entity_id: id });
          else if (d === 'button' || d === 'input_button') h.callService(d, 'press', { entity_id: id });
          else if (d === 'script') h.callService('script', 'turn_on', { entity_id: id });
          else h.callService(['switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: id });
        };
        if (c.confirm_unlock !== false && (d !== 'lock' || isLocked) && window.applianceConfirm) {
          window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t(d === 'lock' ? 'confirm_unlock' : 'confirm_open') } }, run);
        } else run();
      } else if (k === 'chime' && c.entity_chime) {
        const d = c.entity_chime.split('.')[0];
        h.callService(['switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity_chime });
      } else if (k === 'light' && c.entity_light) {
        const d = c.entity_light.split('.')[0];
        h.callService(['light', 'switch', 'input_boolean'].includes(d) ? d : 'homeassistant', 'toggle', { entity_id: c.entity_light });
      }
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const ids = ['entity_camera', 'entity_image', 'entity_ring', 'entity_last_ring', 'entity_motion', 'entity_person', 'entity_package', 'entity_battery', 'entity_chime', 'entity_lock', ...(PARTS[c.model] ? ['entity_volume', 'entity_snooze', 'entity_unlock_event'] : [])].map((k) => c[k]).filter(Boolean);
      const online = !ids.length || ids.some((i) => this._ok(this._st(i)) || (/^(event|siren|button)\./.test(i) && (this._st(i) || {}).state === 'unknown')); // event unknown: nothing happened yet
      const ringTs = this._ringTimestamp();
      // entity_ring is an event: it alone rings; entity_last_ring may be a « last activity » sensor that also moves on motion
      const ringEv = /^event\./.test(c.entity_ring || '');
      const recentRing = !ringEv && isFinite(ringTs) && (Date.now() - ringTs) < Number(c.ring_duration ?? 30) * 1000;
      const ringing = online && (this._on(c.entity_ring) || recentRing);
      // ring-mqtt: the motion sensor tells in an attribute that it was a person
      const person = online && (this._on(c.entity_person) || (this._on(c.entity_motion) && (this._st(c.entity_motion).attributes || {}).personDetected === true));
      const pkg = online && this._on(c.entity_package);
      const motion = online && this._on(c.entity_motion);
      const nightS = this._st(c.entity_night), night = this._ok(nightS) && /^(on|night|nuit|true|ir|dark)$/i.test(String(nightS.state).trim());
      // events and timestamps end by themselves, without a new state: draw again when the first one runs out
      const dur = Number(c.ring_duration ?? 30), left = [c.entity_ring, c.entity_motion, c.entity_person, c.entity_package].map((i) => dur - this._eventAge(i)).concat(recentRing ? dur - (Date.now() - ringTs) / 1000 : []).filter((n) => n > 0 && n <= dur + 60);
      clearTimeout(this._evT); this._evT = left.length ? setTimeout(() => { if (this.isConnected && this._hass) this._render(); }, Math.min(...left) * 1000 + 200) : 0;
      const st = !online ? 'unavailable' : ringing ? 'ringing' : person ? 'person' : pkg ? 'package' : motion ? 'motion' : 'idle';

      // Ring models: live view (the camera entity, or the live stream switch of ring-mqtt), gauges
      const camS = this._st(c.entity_camera), liveS = this._st(c.entity_live), stt = String((liveS && liveS.attributes && liveS.attributes.status) || '');
      const watch = !RINGS[c.model] || !online ? '' : stt === 'activating' ? ' starting' : stt === 'failed' ? ' failed' : this._on(c.entity_live) || (camS && camS.state === 'streaming') ? ' watch' : camS && camS.state === 'recording' ? ' watch recording' : '';
      const mk = RINGS[c.model] ? window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', online && this._ok(camS) ? '' : c.entity_camera || ids[0]], ['bell', c.entity_ring], ['motion', c.entity_motion], ['live', c.entity_live], ['battery', c.entity_battery, { low: Number(c.battery_low) }], ['wifi', c.entity_signal], ['volume', c.entity_volume], ['chime', c.entity_chime], ['detect', c.entity_motion_detection], ['voice', c.entity_motion_warning], ['clock', c.entity_last_activity], ['film', c.entity_last_recording], ['play', c.entity_event_stream]]) : {};
      const bS = this._st(c.entity_battery), bBin = !!bS && /^binary_sensor\./.test(c.entity_battery), bat = !bBin ? this._num(c.entity_battery) : NaN;
      const lowBat = bBin ? this._on(c.entity_battery) : isFinite(bat) && bat < Number(c.battery_low);
      // Ring models: motion or a person stays visible on the camera while the button rings
      const seen = RINGS[c.model] && ringing && (person || pkg || motion) ? ' seen' + (person ? ' who' : '') : '';
      card.toggleAttribute('data-force-motion', c.animations === true);
      card.className = `${st}${seen}${c.button_action && (c.button_action.action || c.button_action) !== 'none' ? ' bell-act' : ''}${night ? ' night' : ''}${lowBat ? ' lowbat' : ''}${watch}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;
      if (PARTS[c.model]) {
        const pt = PARTS[c.model], lk = this._st(c.entity_lock), cs = this._st(c.entity_chime), siren = /^siren\./.test(c.entity_chime || ''), snz = this._num(c.entity_snooze_minutes);
        const cls = { snoozed: this._on(c.entity_snooze), nightlight: this._on(c.entity_nightlight), haslock: !!(c.entity_lock || c.entity_unlock_event), opened: (lk && String(lk.state).toLowerCase() === 'unlocked') || this._on(c.entity_unlock_event) };
        Object.keys(cls).forEach((k) => card.classList.toggle(k, !!cls[k]));
        window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', siren && cs && cs.state === 'unknown' ? '' : (siren && c.entity_chime) || (pt.talk ? '' : c.entity_info)], ['bell', c.entity_ring], ['motion', c.entity_motion], ['volume', c.entity_volume], ['snooze', c.entity_snooze], ['timer', isFinite(snz) || c.entity_snooze_minutes ? c.entity_snooze_minutes : '', { max: 1440 }], ['dings', c.entity_ding_sound], ['moves', c.entity_motion_sound], ['night', c.entity_nightlight],
          ['mic', c.entity_mic_volume], ['talk', c.entity_voice_volume], ...(/^lock\./.test(c.entity_lock || '') ? [['lock', c.entity_lock]] : []), ['unlock', c.entity_unlock_event], ['battery', c.entity_battery, { low: Number(c.battery_low) }], ['wifi', c.entity_signal], ['clock', c.entity_last_activity]]);
      }

      r.getElementById('dbtitle').textContent = c.name || (PARTS[c.model] ? 'Ring ' + PARTS[c.model].n : this._t('name'));
      const badge = r.getElementById('dbbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';

      const showVp = c.show_snapshot !== false;
      r.getElementById('dbvp').classList.toggle('hide', !showVp);
      r.getElementById('dbunit').classList.toggle('alone', !showVp);
      const url = showVp ? this._snapUrl() : '';
      const img = r.getElementById('dbimg'), sc = r.getElementById('dbscene');
      if (url) { if (img.getAttribute('src') !== url) img.setAttribute('src', url); img.style.display = ''; sc.style.display = 'none'; }
      else { img.style.display = 'none'; sc.style.display = ''; }

      r.getElementById('dblive').textContent = ringing ? 'RING' : 'LIVE';
      const detIco = { ringing: 'mdi:bell-ring', person: 'mdi:walk', package: 'mdi:package-variant-closed', motion: 'mdi:motion-sensor' }[st];
      if (detIco) { r.getElementById('dbdi').setAttribute('icon', detIco); r.getElementById('dbdt').textContent = this._t(st); }
      const ago = this._fmtAgo(ringTs);
      const evAge = this._eventAge(c.entity_ring), ovAgo = !ringEv ? ago : isFinite(evAge) ? this._fmtAgo(Date.now() - evAge * 1000) : '--';
      r.getElementById('dblastov').textContent = ovAgo !== '--' ? `${this._t('last_ring')}: ${ovAgo}` : '';

      const lockS = this._st(c.entity_lock), chimeS = this._st(c.entity_chime), lightS = this._st(c.entity_light);
      const locked = lockS && String(lockS.state).toLowerCase() === 'locked';
      // relais à impulsion (button, script) : pas d'état verrouillé / déverrouillé, bouton « Ouvrir » (libellé et icône réglables)
      const pulse = /^(button|input_button|script)\./.test(c.entity_lock || '');
      const lockLbl = String(c.lock_label || '').trim() || this._t(pulse ? 'btn_open' : locked ? 'btn_unlock' : 'btn_lock');
      const lockIc = String(c.lock_icon || '').trim() || (pulse ? 'mdi:gate-open' : locked ? 'mdi:lock-open-outline' : 'mdi:lock');
      const chimeOn = this._on(c.entity_chime), lightOn = this._on(c.entity_light);
      const ctr = r.getElementById('dbctrls');
      const btns = [
        c.entity_lock ? ['lock', lockIc, lockLbl, !pulse && !locked] : null,
        c.entity_chime && /^(switch|input_boolean)\./.test(c.entity_chime) ? ['chime', chimeOn ? 'mdi:bell-ring-outline' : 'mdi:bell-off-outline', this._l('chime'), chimeOn] : null,
        c.entity_light ? ['light', lightOn ? 'mdi:flashlight' : 'mdi:flashlight-off', this._t('btn_light'), lightOn] : null,
      ].filter(Boolean);
      ctr.classList.toggle('hide', !btns.length || c.show_controls === false);
      const sig = btns.map((b) => b.join('|')).join(';');
      if (ctr._sig !== sig) {
        ctr._sig = sig;
        ctr.innerHTML = btns.map(([k, ic, lbl, on]) => `<button class="${on ? 'on' : ''}" data-k="${k}" title="${esc(lbl)}" aria-label="${esc(lbl)}"><ha-icon icon="${ic}"></ha-icon><span>${esc(lbl)}</span></button>`).join('');
      }

      const sigN = this._num(c.entity_signal), sigU = this._unit(c.entity_signal, isFinite(sigN) && sigN < 0 ? 'dBm' : '%');
      const dv = (k, id) => [id, this._ok(this._st(id)) ? this._t(this._on(id) ? 'detected' : 'clear') : '--', '', this._on(id) ? 'on' : ''];
      const onOff = (id) => [id, this._ok(this._st(id)) ? this._t(this._on(id) ? 'on' : 'off') : '--', '', this._on(id) ? 'on' : ''];
      const V = {
        last_ring: [c.entity_last_ring || c.entity_ring, ago, '', ringing ? 'on' : ''],
        motion: dv('motion', c.entity_motion),
        person: dv('person', c.entity_person),
        package: dv('package', c.entity_package),
        battery: [c.entity_battery, isFinite(bat) ? this._fmt(bat, 0) : this._ok(bS) ? this._t(lowBat ? 'low' : 'ok') : '--', isFinite(bat) ? '%' : '', lowBat ? 'bad' : ''],
        signal: [c.entity_signal, mk.wifi && mk.wifi.level ? '▂▄▆█'.slice(0, mk.wifi.level) : this._fmt(sigN, 0), isFinite(sigN) ? sigU : '', mk.wifi && mk.wifi.low ? 'warn' : ''],
        chime: [c.entity_chime, this._ok(chimeS) ? (/^(switch|input_boolean)$/.test(c.entity_chime.split('.')[0]) ? this._t(chimeOn ? 'on' : 'off') : String(chimeS.state)) : '--', '', chimeOn ? 'on' : ''],
        volume: [c.entity_volume, this._fmt(this._num(c.entity_volume)), this._unit(c.entity_volume, ''), ''],
        motion_detection: onOff(c.entity_motion_detection), motion_warning: onOff(c.entity_motion_warning),
        last_activity: [c.entity_last_activity, this._fmtTs(c.entity_last_activity), '', ''], last_recording: [c.entity_last_recording, this._fmtTs(c.entity_last_recording), '', ''],
        lock: [pulse ? '' : c.entity_lock, this._ok(lockS) ? this._t(locked ? 'locked' : 'unlocked') : '--', '', locked ? '' : 'warn'],
      };
      TILES.forEach(([k, defIc, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit, cls] = V[k];
        el.className = `tile${!show || c[opt] === false ? ' hide' : ''}${cls ? ' ' + cls : ''}`;
        const baseIc = k === 'battery' ? (this._on(c.entity_charging) ? 'mdi:battery-charging' : lowBat ? 'mdi:battery-alert' : 'mdi:battery')
          : k === 'lock' ? (locked ? 'mdi:lock' : 'mdi:lock-open-outline')
          : k === 'chime' ? (chimeOn ? 'mdi:bell-outline' : 'mdi:bell-off-outline') : defIc;
        const ic = window.applianceIcon ? window.applianceIcon(c, k, baseIc) : baseIc;
        const ico = el.querySelector('.l ha-icon'); if (ico && ico.getAttribute('icon') !== ic) ico.setAttribute('icon', ic);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      if (window.applianceExtraTiles) window.applianceExtraTiles(this, r.querySelector('.tiles'), c.extra_tiles, this._hass, c);
    }
  }

  /* ---- éditeur visuel ---- */
  class ApplianceVideoDoorbellCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = { ...e.detail.value };
          if (this._c.finish && !(RINGS[this._c.model] || PARTS[this._c.model])?.f.includes(this._c.finish)) delete this._c.finish; // not made for the model just chosen
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const ring = RINGS[this._c.model]; // finishes of the chosen Ring model only
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: (T[window.applianceLang(T, this._c, this._hass)] || T.en).name || T.en.name }, ...Object.entries(RINGS).map(([value, m]) => ({ value, label: 'Ring ' + m.n })), ...RK.models(PARTS)] } } },
        ...(ring && ring.f.length > 1 ? [{ name: 'finish', default: ring.f[0], selector: { select: { mode: 'dropdown', options: ring.f.map((value) => ({ value, label: FINISHES[value][0] })) } } }] : []),
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'labels', selector: { object: {} } },
        { name: 'icons', selector: { object: {} } },
        ent('entity_camera', ['camera']),
        ent('entity_image', ['image']),
        { name: 'image', selector: { text: {} } },
        ent('entity_ring', ['binary_sensor', 'event', 'sensor', 'input_boolean']),
        ent('entity_last_ring', ['sensor', 'event', 'input_datetime']),
        ent('entity_motion', ['binary_sensor', 'event', 'sensor', 'input_boolean']),
        ent('entity_person', ['binary_sensor', 'sensor', 'input_boolean']),
        ent('entity_package', ['binary_sensor', 'sensor', 'input_boolean']),
        ...(mains(this._c.model) ? [] : [ent('entity_battery', ['sensor', 'binary_sensor']), ent('entity_charging', ['binary_sensor', 'sensor'])]),
        ent('entity_signal', ['sensor']),
        ent('entity_chime', ['switch', 'input_boolean', 'select', 'sensor', ...(PARTS[this._c.model] ? ['siren'] : [])]),
        ent('entity_lock', ['lock', 'switch', 'button', 'input_button', 'script']),
        ent('entity_light', ['light', 'switch', 'input_boolean']),
        ent('entity_night', ['binary_sensor', 'switch', 'sensor']),
        ent('entity_live', ['switch', 'binary_sensor']), ent('entity_event_stream', ['switch', 'binary_sensor']), ent('entity_volume', ['number', 'sensor']), ent('entity_motion_detection', ['switch', 'binary_sensor']), ent('entity_motion_warning', ['switch', 'binary_sensor']), ent('entity_last_activity', ['sensor']), ent('entity_last_recording', ['sensor']),
        ...(PARTS[this._c.model] ? [...(PARTS[this._c.model].talk ? [ent('entity_unlock_event', ['event']), ent('entity_mic_volume', ['number']), ent('entity_voice_volume', ['number'])] : [ent('entity_snooze', ['switch']), ent('entity_snooze_minutes', ['number']), ent('entity_ding_sound', ['switch']), ent('entity_motion_sound', ['switch']), ent('entity_nightlight', ['switch']), ent('entity_info', ['sensor'])])] : []),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('ring_duration', 5, 300, 5, 30, 's'), ...(mains(this._c.model) ? [] : [num('battery_low', 1, 50, 1, 20, '%')])] },
        { name: 'confirm_unlock', selector: { boolean: {} }, default: true },
        // grand bouton (serrure, gâche, portail) et bouton rond de la sonnette (#1034)
        { type: 'grid', name: '', schema: [{ name: 'lock_label', selector: { text: {} } }, { name: 'lock_icon', selector: { icon: {} } }] },
        { name: 'button_action', selector: { ui_action: { actions: ['toggle', 'perform-action', 'more-info', 'navigate', 'url', 'none'] } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_snapshot'), bool('show_controls'), ...TILES.filter(([k]) => k !== 'battery' || !mains(this._c.model)).map(([, , , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => {
        const l = window.applianceLang(T, this._c, this._hass);
        return T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
      };
    }
  }
  if (!customElements.get(TAG + '-editor')) customElements.define(TAG + '-editor', ApplianceVideoDoorbellCardEditor);

  window.applianceDefine(TAG, ApplianceVideoDoorbellCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Видеодомофон / умный дверной звонок: звонок, посетитель, посылка, движение, батарея, снимок с камеры и замок.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/video-doorbell.md',
  });
})();
