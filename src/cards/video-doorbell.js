(()=>{
 const {collect, register} = window.applianceModelFamilies();
 let hiddenCards=[];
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
  if (!customElements.get(TAG + '-editor')) collect(TAG + '-editor', ApplianceVideoDoorbellCardEditor);

  collect(TAG, ApplianceVideoDoorbellCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Видеодомофон / умный дверной звонок: звонок, посетитель, посылка, движение, батарея, снимок с камеры и замок.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/video-doorbell.md',
  });
})();

/* Carte « Sonnette vidéo » — custom:appliance-video-doorbell-card
 * Умный видеодомофон / дверной звонок: последнее нажатие, движение/посетитель/посылка, заряд батареи,
 * Wi-Fi сигнал, управление звонком/замком/подсветкой и живой снимок с камеры (или анимированная сцена крыльца).
 * UniFi models (unifi_…): own drawings where every state Home Assistant reports has its own mark (detections, indicators, entity_message, entity_privacy).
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
/* UniFi models: doorbell, marks, camera picture side by side; nothing changes size or place with a state */
.uv{--uh:168}.uv.compact{--uh:150}.uv:has(.unit.alone){--uh:212}.uv.compact:has(.unit.alone){--uh:168}
.unit.uvp,.unit.uvp.alone{position:relative;margin:0;align-self:center;flex:0 0 auto;width:calc(var(--uh) * var(--vw) / 175 * 1px * var(--illus-scale,1))}.stage:has(.uvp.alone){justify-content:center}.uv .stage{gap:6px}
.uv .viewport{align-self:center;height:calc((var(--uh) - 12) * 1px * var(--illus-scale,1));min-height:0}.uv .viewport img,.uv .viewport svg.scene{max-height:none}
.uvp .sc{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}.unavailable .uvp .uvb{filter:grayscale(1) opacity(.5)}
.uv .head{flex-wrap:nowrap}.uv .title{display:block;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.uv .badge{max-width:64%;box-sizing:border-box;overflow:hidden;text-overflow:ellipsis;flex:none}.uv .det{max-width:calc(100% - 16px);box-sizing:border-box}.uv .det span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.uv .det ha-icon{flex:none}.uv.hit .lastov,.uv.privacy .lastov{visibility:hidden}
ha-card.uv.hit,ha-card.uv.ringing,ha-card.uv.person,ha-card.uv.package,ha-card.uv.motion{--db-c:var(--dc);box-shadow:0 0 0 1px color-mix(in srgb,var(--dc) 60%,transparent),0 0 16px color-mix(in srgb,var(--dc) 24%,transparent)}
.uv.hit .det,.uv.privacy .det{display:flex}.uv.hit .vf{--c:var(--db-c)}.uv.privacy{--db-c:#7d8995}.uv.privacy .live,.uv.nocam .live{display:none}.uv.nocam:not(.hit,.privacy) .badge{--db-c:#7d8995}.uv.camq:not(.hit,.privacy) .badge{--db-c:#c98500}.uv.privacy .viewport img{filter:brightness(.15)}
.uv-tint,.uv-see,.uv-ir,.uv-shut,.uv-press,.uv-fp,.uv-under{opacity:0;transition:opacity .4s}.uv-tint{fill:var(--dc)}.uv-see{fill:none;stroke:var(--dc);stroke-width:2.4}.uv.hit:not(.ringing,.nfc,.fp_ok,.fp_bad) .uv-tint{opacity:.5}.uv.hit:not(.ringing,.nfc,.fp_ok,.fp_bad) .uv-see{opacity:1}
.uv-ring{fill:none;stroke:var(--rl);filter:drop-shadow(0 0 1.4px var(--rl))}.uv-bar{fill:#e8ebee}.night .uv-bar{fill:#fff;filter:drop-shadow(0 0 2px #fff)}.unavailable .uv-ring,.sled-off .uv-ring{stroke:#4b4e52;filter:none}.unavailable .uv-bar{fill:#77797c}.sled-on .uv-under{opacity:.8}
.sled-unavailable .uv-ring,.sled-unknown .uv-ring{stroke:#8b9299;filter:none}
.uv-press{fill:none;stroke:var(--dc);stroke-width:3.2;filter:drop-shadow(0 0 3px var(--dc))}.uv.ringing .uv-press,.uv.nfc .uv-press,.uv.fp_ok .uv-press,.uv.fp_bad .uv-press{opacity:1}
.uv-nfc{fill:none;stroke:#8d8f92;stroke-width:.9;stroke-linecap:round;stroke-linejoin:round;opacity:.5}.uv-nfc.hid{opacity:0}.uv.nfc .uv-nfc{stroke:#3df5dc;stroke-width:1.5;opacity:1;filter:drop-shadow(0 0 2px #00e5c8)}.uv-fp{fill:var(--dc);stroke:var(--dc);filter:drop-shadow(0 0 2px var(--dc))}.uv.fp_ok .uv-fp,.uv.fp_bad .uv-fp{opacity:1}
.night .uv-ir,.ir-m-on .uv-ir{opacity:1}.ir-m-off .uv-ir,.ir-m-auto_filter_only .uv-ir,.ir-m-custom_filter_only .uv-ir,.privacy .uv-ir,.unavailable .uv-ir{opacity:0}.privacy .uv-shut{opacity:1}.unavailable .uv-glint{opacity:.3}
.uvb .rwave{stroke-width:1.4}.nov circle{fill:#15181c;fill-opacity:.88;stroke:#8d959c;stroke-width:.7}.unavailable .uv-scr{opacity:.35;filter:grayscale(1)}
.marks{display:grid;flex:none;grid-auto-flow:column;grid-template-rows:repeat(auto-fill,calc(17px * var(--illus-scale,1)));gap:4px;align-content:center;height:calc((var(--uh) - 12) * 1px * var(--illus-scale,1));align-self:center;margin:0 -1px}.marks:empty{display:none}
.um{display:block;width:calc(17px * var(--illus-scale,1));height:calc(17px * var(--illus-scale,1));cursor:pointer;color:#fff}.marks.many{grid-template-rows:repeat(auto-fill,calc(14px * var(--illus-scale,1)));gap:3px}.many .um{width:calc(14px * var(--illus-scale,1));height:calc(14px * var(--illus-scale,1))}
.unavailable .um{filter:none}.um .bx{fill:#5c636b}.um .ic{fill:currentColor;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;opacity:.88}.um .ic [fill="none"]{fill:none}.um .ic>path:not([fill]),.um .ic [stroke-width="2.2"]{stroke-width:1.9}
.um[class*=" f-"] .bx,.um.now .bx{fill:var(--mc);stroke:#fff;stroke-width:1.4}.um.now .ic{opacity:1}.um.now{filter:drop-shadow(0 0 2.5px var(--mc))}
.um.off .bx{fill:#3f444a}.um.off .ic{color:#8c949b;opacity:.75}.um .cut{fill:none;stroke:#ff6b60;stroke-width:2.2;stroke-linecap:round}
.um.unavailable .bx{fill:#2c2326;stroke:#ff5a4d;stroke-width:1.5}.um.unknown .bx{fill:#2f2a1c;stroke:#ffc107;stroke-width:1.5}.um.unavailable .ic,.um.unknown .ic{opacity:.28}.um .na,.nov .na{fill:none;stroke:#ff5a4d;stroke-width:2.6;stroke-linecap:round}.um .unk,.nov .unk{fill:none;stroke:#ffc107;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.um .sw.on{fill:#69f08a;stroke:#23282d;stroke-width:1}.um .sw.unavailable{fill:#2c2326;stroke:#ff5a4d;stroke-width:1.2}.um .sw.unknown{fill:#2f2a1c;stroke:#ffc107;stroke-width:1.2}.um .sg{fill:none;stroke:#ff8a80;stroke-width:3;stroke-linecap:round}.um .sw.unknown+.sg{stroke:#ffd54f;stroke-width:2.2}
.um .red{fill:none;stroke:#ff6b60}.um .violet{fill:none;stroke:#c9a5ff}.um .cyan{fill:none;stroke:#7fe9f5}.um .amber{fill:#ffc947;stroke:#ffc947}.um .hand{fill:none;stroke:#33393f}.um .gold{fill:#ffd54f;stroke:#ffd54f}.um .hole{fill:#5c636b;stroke:none}.m-rec .ic{color:#aeb6bd}.m-rec .dot{fill:none;stroke-width:1.2}.m-rec.v-on .bx{fill:#4a2526}.m-rec.v-on .ic{color:#ff5247;opacity:1}.m-rec.v-on .dot{fill:#ff5247;stroke:none;animation:dbblink 1.8s ease-in-out infinite}.m-recording_mode .dot{fill:#ff5247;stroke:none}.m-recording_mode.off .dot{fill:#8c949b}
.m-night.v-on .bx{fill:#27325c}.m-night.v-on .ic{color:#cfd8ff;opacity:1}.m-privacy.v-on .bx{fill:#3a4a5a}.m-status_light.v-on .ic{color:#8fd0ff;opacity:1}.m-color_night_vision circle{stroke:none;opacity:.9}.m-color_night_vision.v-on .r{fill:#ff5a5a}.m-color_night_vision.v-on .g{fill:#4bd06a}.m-color_night_vision.v-on .b{fill:#4a90ff}.m-speaker.v-playing .bx{fill:#1f5f46}.m-speaker.v-playing .ic{opacity:1}
/* intercoms */
.uv-bar.ic{fill:#cdcfd1}.night .uv-bar.ic{fill:#fff}.unavailable .uv-bar.ic{fill:#77797c}.uv-bell.lit,.uv-key,.uv-nfc.lit{filter:drop-shadow(0 0 .5px #fff)}.uv-nfc.lit{stroke:#eceff1;stroke-width:.26;opacity:.95}.uv-nfc.lit text{fill:#eceff1;stroke:none}.unavailable .uv-bell.lit,.unavailable .uv-key,.unavailable .uv-nfc.lit{opacity:.35}
.uv-by{fill:none;stroke:var(--dc);stroke-width:1.5;opacity:0;transition:opacity .4s;filter:drop-shadow(0 0 2px var(--dc))}.by-nfc .uv-by.nf,.by-pin .uv-by.pn,.by-face .uv-by.fc{opacity:1}.uv-press.ic{stroke-width:1.7}.uv.hit.onscr.onscr .uv-tint,.uv.hit.onscr.onscr .uv-see{opacity:0}.shut .uv-shut{opacity:1}.shut .uv-ir{opacity:0}
.ic-halo{animation:dbblink 1.8s ease-in-out infinite}.um .green{fill:none;stroke:#7dff8a;stroke-width:2.2}.um .amber2{fill:none;stroke:#ffc947}
.mv{animation:dbmv 1s steps(2) infinite}@keyframes dbmv{50%{opacity:.4}}
@media (prefers-reduced-motion:reduce){.uvp *,.um *{animation:none!important}}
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

  /* UniFi Protect doorbells (model: unifi_…): own drawings, straight from the front, proportions from Ubiquiti's tech specs and places of the parts from
   * its product photos. Doorbell, marks and camera picture stand side by side; every state Home Assistant reports has its own mark or part. */
  // every detection and event, first = most urgent: [colour, icon, 'a' = heard, 'A' = alarm that was heard]
  const DETS = {
    ringing: ['#29b6f6', 'mdi:bell-ring'], smoke: ['#ff7043', 'mdi:fire', 'A'], co: ['#d81b60', 'mdi:molecule-co', 'A'], glass_break: ['#4dd0e1', 'mdi:glass-fragile', 'A'], siren: ['#ff1744', 'mdi:alarm-light', 'A'], car_alarm: ['#ff6d00', 'mdi:car-emergency', 'A'],
    fp_bad: ['#ff5252', 'mdi:fingerprint-off'], fp_ok: ['#43a047', 'mdi:fingerprint'], nfc: ['#00bfa5', 'mdi:nfc-variant'],
    // intercoms (UniFi Access): door access, calls, emergencies
    access_denied: ['#ff3d3d', 'mdi:lock-alert'], access_incomplete: ['#ef8a00', 'mdi:lock-question'], access_entry: ['#2ea043', 'mdi:login'], access_exit: ['#1e88c9', 'mdi:logout'], access_granted: ['#43a047', 'mdi:lock-open-check'],
    call_unlocked: ['#43a047', 'mdi:lock-open-variant'], accepted: ['#2e9e57', 'mdi:phone-check'], answered_elsewhere: ['#00897b', 'mdi:phone-forward'], rejected: ['#e53935', 'mdi:phone-remove'], missed: ['#f4511e', 'mdi:phone-missed'], canceled: ['#8d6e63', 'mdi:phone-cancel'],
    timeout: ['#c98500', 'mdi:phone-clock'], expired: ['#a1662f', 'mdi:timer-sand-complete'], ended: ['#607d8b', 'mdi:phone-hangup'], call_unknown: ['#78909c', 'mdi:phone-alert'], call_active: ['#29a35a', 'mdi:phone-in-talk'], call: ['#607d8b', 'mdi:phone'], access: ['#607d8b', 'mdi:card-account-details'],
    lockdown: ['#d50000', 'mdi:shield-lock'], evacuation: ['#f57c00', 'mdi:exit-run'],
    person: ['#ff5252', 'mdi:walk'], face: ['#ff80ab', 'mdi:face-recognition'], package: ['#b9793a', 'mdi:package-variant-closed'], animal: ['#b36bff', 'mdi:paw'], pet: ['#7e57c2', 'mdi:dog-side'], vehicle: ['#42a5f5', 'mdi:car'], car: ['#0288d1', 'mdi:car-side'],
    license_plate: ['#5c6bc0', 'mdi:card-text-outline'],
    baby_cry: ['#ec7fa9', 'mdi:cradle', 'a'], bark: ['#a1887f', 'mdi:dog', 'a'], speaking: ['#66bb6a', 'mdi:account-voice', 'a'], car_horn: ['#c0a000', 'mdi:bugle', 'a'],
    object: ['#90a4ae', 'mdi:eye'], sound: ['#26a69a', 'mdi:volume-high', 'a'], motion: ['#ffa000', 'mdi:motion-sensor'],
    lk_jammed: ['#ff3d3d', 'mdi:lock-alert'], lk_open: ['#1e88c9', 'mdi:door-open'], lk_opening: ['#3d9bd6', 'mdi:door-open'], lk_unlocked: ['#43a047', 'mdi:lock-open-variant'], lk_unlocking: ['#7cb342', 'mdi:lock-clock'], lk_locking: ['#8a9a5b', 'mdi:lock-clock'],
  };
  const DET_KEYS = { smoke_alarm: 'smoke', co_alarm: 'co', barking: 'bark', audio_object: 'sound', speak: 'speaking', carbon_monoxide: 'co', smart_detection: 'object', sound_detection: 'sound', motion_detection: 'motion', scanned: 'nfc', identified: 'fp_ok', not_identified: 'fp_bad', fingerprint: 'fp_ok', ring: 'ringing', doorbell: 'ringing' };
  // intercoms: names of the events in unifi_access (core and HACS), Insights, Advanced UniFi Access Directory and Family Router
  const IC_KEYS = { doorbell_event: 'ringing', doorbell_status: 'ringing', access_doorbell: 'ringing', unifi_access_doorbell_start: 'ringing', unifi_access_doorbell_stop: 'ended', access_event: 'access', access_result: 'access', popup_event: 'access',
    unifi_access_entry: 'access_entry', unifi_access_exit: 'access_exit', unifi_access_access: 'access_granted', granted: 'access_granted', denied: 'access_denied', unlocked: 'call_unlocked', unknown: 'call_unknown', call_result: 'call' };
  const isCall = (t) => t === 'ringing' || /^(call|access)_|^(accepted|answered_elsewhere|rejected|missed|canceled|timeout|expired|ended)$/.test(t), onScreen = (t) => isCall(t) || /^(lockdown|evacuation)$|^lk_/.test(t);
  const list = (v) => (Array.isArray(v) ? v : v ? [v] : []).filter((i) => typeof i === 'string');
  const dark = 'fill="none" stroke="#10141a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"', line = 'fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"';
  const noise = `<g class="mv" ${line}><path d="M12 -9 Q17 -4 12 1"/><path d="M16 -13 Q24 -4 16 5"/></g>`;
  const FIGS = {
    motion: `<circle cx="9" cy="0" r="7"/><path d="M-3 -6 H-13 M-1 0 H-18 M-3 6 H-11" ${line}/>`,
    person: '<circle cx="0" cy="-13" r="5.5"/><path d="M-5 -6 H4 Q7 -6 8 -3 L11 5 L8 7 L4 0 V6 L9 18 H4 L0 9 L-5 18 H-10 L-5 6 V0 L-8 7 L-11 5 L-8 -3 Q-7 -6 -5 -6Z"/>',
    face: `<path d="M-9 -10 Q0 -19 9 -10 V3 Q8 13 0 15 Q-8 13 -9 3Z"/><path d="M-4 -3 v2 M4 -3 v2 M-4 6 Q0 9 4 6" ${dark}/><path d="M-18 -11 V-18 H-11 M11 -18 H18 V-11 M18 11 V18 H11 M-11 18 H-18 V11" ${line}/>`,
    animal: '<path d="M-9 -16 L-4 -10 H4 L9 -16 L11 -4 Q11 3 5 7 L0 14 L-5 7 Q-11 3 -11 -4Z"/><circle cx="-4.5" cy="-3" r="1.6" fill="#10141a"/><circle cx="4.5" cy="-3" r="1.6" fill="#10141a"/><path d="M-2.5 9 H2.5 L0 13Z" fill="#10141a"/>',
    pet: '<path d="M-17 -4 L-12 -14 L-8 -10 L-3 -8 V-3 L8 -2 Q12 -2 13 -8 L16 -7 Q16 0 13 3 V17 H9 V8 L-2 7 V17 H-6 V3 L-9 -2Z"/>',
    vehicle: '<path d="M-19 -10 H5 V-4 H12 L18 3 V10 H-19Z"/><path d="M8 -1 H11 L15 3 H8Z" fill="#10141a"/><circle cx="-10" cy="11" r="4.6" stroke="#10141a" stroke-width="1.6"/><circle cx="10" cy="11" r="4.6" stroke="#10141a" stroke-width="1.6"/>',
    car: '<path d="M-19 8 V1 L-12 -1 L-7 -9 H6 L12 -1 L19 1 V8Z"/><path d="M-9 -1 L-5.5 -6.5 H-1 V-1Z M1.5 -1 V-6.5 H5 L9 -1Z" fill="#10141a"/><circle cx="-10" cy="9" r="4.6" stroke="#10141a" stroke-width="1.6"/><circle cx="10" cy="9" r="4.6" stroke="#10141a" stroke-width="1.6"/>',
    license_plate: `<rect x="-19" y="-9" width="38" height="18" rx="3"/><path d="M-13 -4 V4 M-9 -4 V4 H-5 M-1 -4 H4 V0 H-1 V4 M8 -4 V4 M12 -4 V4" ${dark}/>`,
    package: `<path d="M-16 -8 L0 -16 L16 -8 V9 L0 17 L-16 9Z"/><path d="M-16 -8 L0 0 L16 -8 M0 0 V17 M-8 -12 L8 -4 V2" ${dark}/>`,
    object: `<path d="M-14 -7 L0 -15 L14 -7 V8 L0 16 L-14 8Z M-14 -7 L0 1 L14 -7 M0 1 V16" ${line} stroke-dasharray="4 3.4"/>`,
    smoke: `<path d="M0 17 C-13 17 -13 4 -6 -3 C-5 1 -3 2 -1 1 C-4 -7 1 -12 5 -14 C4 -7 13 -2 11 8 C10 14 6 17 0 17Z"/><path d="M0 15 C-5 13 -4 8 0 4 C4 8 5 13 0 15Z" fill="#ffe08a"/><path class="mv" d="M-13 -4 Q-17 -9 -13 -13 T-13 -20" ${line}/>`,
    co: `<circle cx="-7" cy="0" r="9"/><circle cx="9" cy="2" r="7" fill="none" stroke="currentColor" stroke-width="3.4"/><g class="mv" ${line}><path d="M-10 -14 Q-6 -18 -2 -14 T6 -14"/><path d="M-10 15 Q-6 11 -2 15 T6 15"/></g>`,
    glass_break: `<rect x="-15" y="-17" width="30" height="34" rx="1.5" fill-opacity=".45" stroke="currentColor" stroke-width="2"/><path class="mv" d="M-1 -1 L-13 -9 M-1 -1 L3 -15 M-1 -1 L13 -4 M-1 -1 L8 14 M-1 -1 L-8 15 M-7 -5 L1 -8 L6 -3 L4 6 L-4 7Z" fill="none" stroke="#fff" stroke-width="1.6"/>`,
    siren: `<path d="M-8 9 V-1 A8 8 0 0 1 8 -1 V9Z"/><rect x="-13" y="10" width="26" height="6" rx="1.5"/><path class="mv" d="M0 -13 V-18 M-10 -9 L-14 -13 M10 -9 L14 -13 M-13 1 H-18 M13 1 H18" ${line}/>`,
    car_alarm: `<g transform="translate(0 5) scale(.84)"><path d="M-19 8 V1 L-12 -1 L-7 -9 H6 L12 -1 L19 1 V8Z"/><circle cx="-10" cy="9" r="4.6" stroke="#10141a" stroke-width="1.6"/><circle cx="10" cy="9" r="4.6" stroke="#10141a" stroke-width="1.6"/></g><path class="mv" d="M0 -8 V-17 M-9 -7 L-14 -14 M9 -7 L14 -14" ${line}/>`,
    baby_cry: `<circle cx="0" cy="0" r="14"/><path d="M-8 -4 L-3 -2 M8 -4 L3 -2 M0 -14 Q5 -17 3 -12" ${dark}/><ellipse cx="0" cy="6" rx="4.5" ry="4" fill="#10141a"/><path class="mv" d="M-7 1 v6 M7 1 v6" fill="none" stroke="#9fdcff" stroke-width="3" stroke-linecap="round"/>`,
    bark: `<path d="M-15 14 V-3 L-18 -10 L-10 -14 L-3 -11 L7 -7 L6 -2 L-1 0 L6 4 L4 8 L-3 7 V14Z"/><circle cx="-6" cy="-7" r="1.6" fill="#10141a"/>${noise}`,
    speaking: '<circle cx="-9" cy="-5" r="6"/><path d="M-19 15 Q-19 3 -9 3 Q1 3 1 15Z"/><g class="mv"><path d="M0 -17 H18 V-4 H8 L3 1 V-4 H0Z"/><path d="M4 -10.5 h2 M8.5 -10.5 h2 M13 -10.5 h2" fill="none" stroke="#10141a" stroke-width="2.4"/></g>',
    car_horn: `<path d="M-18 -3 H-8 L6 -11 V11 L-8 3 H-18Z"/><circle cx="-14" cy="8" r="5" fill="none" stroke="currentColor" stroke-width="2.4"/>${noise}`,
    sound: `<g class="mv" ${line} stroke-width="3.4"><path d="M-15 -3 V3 M-9 -9 V9 M-3 -15 V15 M3 -7 V7 M9 -12 V12 M15 -4 V4"/></g>`,
  };
  Object.assign(FIGS, {
    fp: `<path d="M-11 8 Q-13.5 1 -12 -4 Q-9.6 -14 0 -14 Q9.6 -14 12 -4 Q13 1 12 6 M-6.4 12 Q-8.6 4 -6.8 -2 Q-5 -8.4 0 -8.4 Q5.6 -8.4 6.8 -1 Q7.4 5 6 11 M-.6 15 Q-2.4 5 0 -2.6" ${line} stroke-width="2.8"/>`,
    ringing: `<path d="M-10 9 Q-7 5 -7 -2 Q-7 -11 0 -11 Q7 -11 7 -2 Q7 5 10 9Z"/><path d="M-3.4 12 Q0 16 3.4 12Z"/><g class="mv" ${line}><path d="M-13 -9 Q-17 -3 -13 3"/><path d="M13 -9 Q17 -3 13 3"/></g>`,
    nfc: `<rect x="-18" y="-7" width="22" height="16" rx="2.4"/><path d="M-14 -2 H0 M-14 4.5 H-7" ${dark}/>${noise}`,
    fp_ok: `<path d="M-9 8 Q-11 2 -10 -3 Q-8 -12 0 -12 Q8 -12 10 -3 M-5 11 Q-7 4 -5.6 -2 Q-4 -7 0 -7 Q4.6 -7 5.6 -1 M-.6 12 Q-2 4 0 -2" ${line}/><path d="M2 9 L6 13.5 L15 3" fill="none" stroke="#7dff8a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    fp_bad: `<path d="M-9 8 Q-11 2 -10 -3 Q-8 -12 0 -12 Q8 -12 10 -3 M-5 11 Q-7 4 -5.6 -2 Q-4 -7 0 -7 Q4.6 -7 5.6 -1 M-.6 12 Q-2 4 0 -2" ${line}/><path class="mv" d="M4 4 L14 14 M14 4 L4 14" fill="none" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/>`,
  });
  const HS = '<path d="M-14 -12Q-11 -16 -8 -13L-4 -8Q-3 -6 -5 -4L-7 -2Q-3 5 4 8L6 6Q8 4 10 5L14 9Q17 12 13 15Q7 19 -4 10Q-17 -1 -14 -12Z"/>', HU = '<path d="M-17 7Q-17 -3 0 -3Q17 -3 17 7V10Q17 12 15 12L9 11Q7 10.5 7 8.5V5Q0 3 -7 5V8.5Q-7 10.5 -9 11L-15 12Q-17 12 -17 10Z"/>';
  const LC = '<rect x="-11" y="-2" width="22" height="17" rx="2.6"/><path d="M-6.4 -2V-8A6.4 6.4 0 0 1 6.4 -8V-2" fill="none" stroke="currentColor" stroke-width="3.2"/>', LO = '<rect x="-11" y="-2" width="22" height="17" rx="2.6"/><path d="M-6.4 -2V-10A6.4 6.4 0 0 1 5.6 -12.4" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>';
  const top = (d, w = 3) => `<path d="${d}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`, GATE = (x) => `<path d="M-17 15V-13M17 15V-13" ${line}/><path d="${x}" ${line}/>`;
  Object.assign(FIGS, { // intercoms
    call: HS, call_active: HS + `<g class="mv">${top('M2 -8Q7.4 -7.6 7.8 -2M3 -15Q14.4 -14 15 -2')}</g>`, accepted: HS + top('M2 -8L6.4 -3.6L15.4 -14', 3.6), answered_elsewhere: HS + top('M1 -8L8.4 -15.4L15.8 -8M3.6 -9V-1.6H13.2V-9', 2.4),
    call_unlocked: HS + `<rect x="2.6" y="-8.4" width="12" height="8.6" rx="1.4"/>${top('M5.2 -9V-12.6A3.4 3.4 0 0 1 11.6 -14', 2.2)}`, rejected: HU + top('M-5 -17L5 -8M5 -17L-5 -8', 3.6), missed: HU + top('M-13 -15L0 -6.6L13 -16M5.6 -16.6H13.6V-9', 3), canceled: HS + top('M4 -14L14 -4M14 -14L4 -4', 3.4),
    timeout: HS + `<circle cx="9" cy="-8.4" r="6.8" fill="none" stroke="currentColor" stroke-width="2.4"/>${top('M9 -12V-8.2H12', 2)}`, expired: HS + top('M4 -16H14M4 -1H14M5 -16Q5 -11 9 -8.5Q13 -6 13 -1M13 -16Q13 -11 9 -8.5Q5 -6 5 -1', 2.2), ended: HU,
    call_unknown: HS + `<path transform="translate(9 -9) scale(1.6)" d="M-2.4 -2.4Q-2.4 -5 0 -5Q2.6 -5 2.6 -2.6Q2.6 -.8 0 .4V1.6M0 4.2v.3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>`,
    access: `<rect x="-17" y="-11.4" width="34" height="23" rx="3"/><circle cx="-8.4" cy="-3.4" r="3.4" fill="#10141a"/><path d="M-14 6.6Q-14 1 -8.4 1T-2.8 6.6Z" fill="#10141a"/><path d="M2 -4H12M2 1H12M2 6H8" ${dark}/>`,
    access_granted: LO + `<path d="M-5.6 6.4L-1.6 10.4L6 2.4" fill="none" stroke="#10141a" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`, access_denied: LC + '<path d="M-4.6 2L4.6 11M4.6 2L-4.6 11" fill="none" stroke="#10141a" stroke-width="3" stroke-linecap="round"/>',
    access_incomplete: LC + '<path d="M-5.6 6.6h.1M0 6.6h.1M5.6 6.6h.1" fill="none" stroke="#10141a" stroke-width="3.6" stroke-linecap="round"/>', access_entry: top('M-1 -16H14V16H-1', 3) + top('M-17 0H4M-3.6 -7.4L4.6 0L-3.6 7.4', 3.4), access_exit: top('M1 -16H-14V16H1', 3) + top('M-5 0H16M8.6 -7.4L16.8 0L8.6 7.4', 3.4),
    lockdown: '<path d="M0 -17L15 -11.4V-1Q15 11 0 17Q-15 11 -15 -1V-11.4Z"/><rect x="-6.4" y="-2" width="12.8" height="10" rx="1.6" fill="#10141a"/><path d="M-3.8 -2V-5A3.8 3.8 0 0 1 3.8 -5V-2" fill="none" stroke="#10141a" stroke-width="2.2"/>',
    evacuation: '<circle cx="1" cy="-13.4" r="3.6"/>' + top('M-2 -7L-8 -4L-11 2M-2 -7Q2 -7 3 -4L6 -1H11M-1 -6L-4 4L3 8L2 16M-4 5L-7 11L-14 12', 3.4) + top('M11 -14H17V14', 2.2),
    lk_locked: LC, lk_unlocked: LO, lk_jammed: LC + '<path d="M0 1.4V7M0 11v.1" fill="none" stroke="#10141a" stroke-width="3.2" stroke-linecap="round"/>', lk_unlocking: `<g transform="translate(-4 1.4) scale(.84)">${LO}</g><g class="mv">${top('M10 -8Q16 -2 10 4M7 -8.6L10 -8L10.6 -11', 2.2)}</g>`, lk_locking: `<g transform="translate(-4 1.4) scale(.84)">${LC}</g><g class="mv">${top('M10 -8Q16 -2 10 4M13 4.8L10 4L9.4 7', 2.2)}</g>`,
    lk_open: top('M-12 16V-16H12V16M-16 16H16', 2.4) + '<path d="M-12 -16L3 -11V19L-12 16Z"/><circle cx="-.4" cy="3" r="1.5" fill="#10141a"/>', lk_opening: top('M-12 16V-16H12V16M-16 16H16', 2.4) + `<path d="M-12 -16L-3 -12.4V18L-12 16Z"/><g class="mv">${top('M0 0H8M5 -3.4L8.4 0L5 3.4', 2.2)}</g>`,
    door_off: `<rect x="-11" y="-16" width="22" height="32" rx="1.4"/><circle cx="6" cy="1" r="2" fill="#10141a"/><path d="M-7 -12H7V-4H-7Z" ${dark}/>`, door_on: top('M-12 16V-16H12V16M-16 16H16', 2.4) + '<path d="M-12 -16L3 -11V19L-12 16Z"/><circle cx="-.4" cy="3" r="1.5" fill="#10141a"/>',
    cv_closed: GATE('M-12 13V-10M-6 13V-10M0 13V-10M6 13V-10M12 13V-10M-14 -6H14M-14 9H14'), cv_open: GATE('M-12 13V-10M-14 9H-10M-14 -6H-10'), cv_opening: GATE('M-12 13V-10M-7 13V-10M-14 -6H-5M-14 9H-5') + `<g class="mv">${top('M13 2H0M5 -3L0 2L5 7', 2.6)}</g>`, cv_closing: GATE('M-12 13V-10M-7 13V-10M-2 13V-10M-14 -6H0M-14 9H0') + `<g class="mv">${top('M4 1.5H13M9.4 -3L14 1.5L9.4 6', 2.8)}</g>`,
  });
  const qmark = 'M-2.4 -2.4 Q-2.4 -5 0 -5 Q2.6 -5 2.6 -2.6 Q2.6 -.8 0 .4 V1.6 M0 4.2 v.3';
  const at = (x, y, s, k = 1) => `<g transform="translate(${x} ${y})${k === 1 ? '' : ` scale(${k})`}">${s}</g>`;
  const miss = (s) => (s === 'unavailable' ? '<path d="M-4 -4L4 4M4 -4L-4 4" fill="none" stroke="#ff5a4d" stroke-width="2.2" stroke-linecap="round"/>' : `<path d="${qmark}" fill="none" stroke="#ffc107" stroke-width="1.7" stroke-linecap="round"/>`);
  const lost = (s) => s === 'unavailable' || s === 'unknown';
  const off = (s) => /^(off|none|never)$/.test(s);
  // covers and colours: [name, body colour, material]. The colours are the ones of the maker's product photos
  const UV_FIN = {
    white: ['White', '#e4e5e7'], black: ['Black', '#2b2b2d'], dark_grey: ['Dark grey', '#434345'], cover_white: ['White cover', '#e6e6e8'], cover_black: ['Black cover', '#4b4d50'], cover_silver: ['Silver cover', '#8e9093'],
    cover_brick: ['Brick cover', '#bd5a40', 'brick'], cover_concrete: ['Concrete cover', '#a7a9ab', 'concrete'], cover_fabric: ['Fabric cover', '#5a5c60', 'fabric'], cover_wood: ['Wood cover', '#5d4535', 'wood'],
  };
  const PRO_COVERS = ['cover_white', 'cover_silver', 'cover_brick', 'cover_concrete', 'cover_wood'];
  // Every doorbell is drawn straight from the front, 160 high. w = width (from width and height in the tech specs), cw = with a cover.
  // Places of the parts, measured on the product photos: across as a share of the width, down as a share of the height.
  // lens [down, radius], btn [down, radius] of the light ring, light = its colour, scr screen [left, right, top, bottom]
  const UV_BELLS = {
    unifi_doorbell_lite: { n: 'UniFi Doorbell Lite', f: ['white', 'black'], k: 'lite', w: 46.7, lens: [.104, .1165], btn: [.496, .36] },
    unifi_g4_doorbell_pro: { n: 'UniFi G4 Doorbell Pro (also PoE Kit)', f: ['white', 'black', ...PRO_COVERS], k: 'pro', w: 51.5, cw: 53.7, lens: [.1636, .291], btn: [.449, .2415], lw: .039, light: '#1a9dff', scr: [.274, .726, .607, .752] },
    unifi_g4_doorbell: { n: 'UniFi G4 Doorbell', f: ['white', 'cover_black', 'cover_silver', 'cover_brick', 'cover_concrete', 'cover_fabric', 'cover_wood'], k: 'g4', w: 63.3, cw: 64.8, lens: [.182, .2655], btn: [.466, .263], lw: .024, light: '#f4f8fb', scr: [.193, .774, .681, .792] },
    unifi_g6_entry: { n: 'UniFi G6 Entry', f: ['dark_grey'], k: 'g6', w: 40.9, lens: [.174, .312], btn: [.709, .294], lw: .036, light: '#7488f4' },
    unifi_g6_pro_entry: { n: 'UniFi G6 Pro Entry', f: ['dark_grey'], k: 'g6p', w: 35.9, lens: [.1736, .402], btn: [.768, .2645], lw: .03, light: '#5f97ff', scr: [.132, .87, .311, .612] },
    unifi_g3_intercom: { n: 'UniFi G3 Intercom', f: ['dark_grey'], c: '#35383b', k: 'ic', g3: true, w: 55.5, lens: [.0669, .0542], btn: [.9569, .1334], scr: [.117, .883, .149, .6314] },
    unifi_intercom: { n: 'UniFi Intercom', f: ['dark_grey'], c: '#35383b', k: 'ic', w: 55.5, lens: [.0669, .0542], btn: [.9569, .1334], scr: [.117, .883, .149, .6314] },
  };
  const n1 = (v) => +v.toFixed(1), n2 = (v) => +v.toFixed(2);
  const mix = (a, b, k) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
  const lit = (c, k) => mix(c, '#ffffff', k), dim = (c, k) => mix(c, '#000000', k);
  // small spots at places that look random but are the same every time
  const specks = (n, w, h, draw) => { let s = 7, o = ''; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; for (let i = 0; i < n; i++) o += draw(n2(r() * w), n2(r() * h), r(), r()); return o; };
  const UV_STUFF = { // material: [width, height, drawing] of a repeating piece
    brick: [31, 37, () => specks(70, 31, 37, (x, y, a, b) => `<circle cx="${x}" cy="${y}" r="${n2(.14 + a * a * .5)}" fill="${b < .7 ? '#7c3324' : '#e08a6c'}" fill-opacity="${n2(.3 + b * .4)}"/>`)],
    concrete: [47, 59, () => specks(26, 47, 59, (x, y, a, b) => [0, -47, 47].flatMap((i) => [0, -59, 59].map((j) => [+x + i, +y + j, 4 + a * 8, 3 + b * 6])).filter(([p, r, v, w]) => p + v > 0 && p - v < 47 && r + w > 0 && r - w < 59).map(([p, r, v, w]) => `<ellipse cx="${n2(p)}" cy="${n2(r)}" rx="${n2(v)}" ry="${n2(w)}" fill="url(#ID-q${a < .5 ? 1 : 2})"/>`).join('')) + specks(60, 47, 59, (x, y, a, b) => `<circle cx="${x}" cy="${y}" r="${n2(.12 + a * a * .42)}" fill="${b < .6 ? '#5e6164' : '#dcdedf'}" fill-opacity=".5"/>`)],
    fabric: [6.4, 3.6, () => '<path d="M0 .9H6.4M0 2.7H6.4" stroke="#2f3135" stroke-width=".5" stroke-opacity=".8"/><path d="M.3 .3H2.6M3.5 .3H5.9M-1 2.1H1M1.9 2.1H4.2M5.1 2.1H7.4" stroke="#92959a" stroke-width=".7" stroke-linecap="round" stroke-opacity=".75"/><path d="M4.4 .3H5.2M1.9 2.1H2.6" stroke="#c4c6c9" stroke-width=".5" stroke-linecap="round" stroke-opacity=".7"/>'],
    wood: [70, 160, () => specks(46, 70, 1, (x, y, a, b) => `<path d="M${x} 0C${n2(x + (a - .5) * 3)} 50 ${n2(x + (b - .5) * 4)} 110 ${n2(x + (a - b) * 2)} 160" fill="none" stroke="${b < .62 ? '#2e2017' : '#8d6b52'}" stroke-width="${n2(.2 + a * .7)}" stroke-opacity="${n2(.18 + b * .35)}"/>`) + specks(26, 70, 160, (x, y, a) => `<path d="M${x} ${y}v${n2(2 + a * 7)}" stroke="#20160f" stroke-width=".35" stroke-opacity=".6"/>`)],
  };
  let uvSeq = 0; // every drawing gets its own ids (ID- prefix)
  const UV_SVG = (label, S, finish) => {
    const id = S.f.includes(finish) ? finish : S.f[0], [, c, stuff] = S.c ? ['', S.c] : UV_FIN[id], cover = id.startsWith('cover_'), white = id === 'white', W = id === 'cover_fabric' ? 68.6 : (cover && S.cw) || S.w, k = S.k, O = 6, Y = (f) => n2(5 + 160 * f);
    // the doorbell under a cover keeps its real size: its parts are placed a little closer to the middle
    const [sx, s0, s1] = !cover ? [1, 0, 1] : k === 'pro' ? [.938, .0152, .9706] : id === 'cover_fabric' ? [.867, .0317, .939] : [.955, .016, .9777], X = (x) => n2(O + W * (.5 + (x - .5) * sx)), Xo = (x) => n2(O + W * x), y = (f) => Y(s0 + s1 * f), q = (r) => n2(r * W * sx), cx = n2(O + W / 2), [lf, lr] = S.lens, [bf, br] = S.btn;
    const C = (x, yy, r, a) => `<circle cx="${n2(x)}" cy="${n2(yy)}" r="${n2(r)}" ${a}/>`, R = (x0, x1, y0, y1, r, a) => `<rect x="${n2(x0)}" y="${n2(y0)}" width="${n2(x1 - x0)}" height="${n2(y1 - y0)}" rx="${n2(Math.min(r, (x1 - x0) / 2, (y1 - y0) / 2))}" ${a}/>`, u = (g) => `fill="url(#ID-${g})"`;
    // rectangle with its own corner radius at the top and at the bottom
    const RR = (x0, x1, y0, y1, a, b) => `M${n2(x0)} ${n2(y0 + a)}Q${n2(x0)} ${n2(y0)} ${n2(x0 + a)} ${n2(y0)}H${n2(x1 - a)}Q${n2(x1)} ${n2(y0)} ${n2(x1)} ${n2(y0 + a)}V${n2(y1 - b)}Q${n2(x1)} ${n2(y1)} ${n2(x1 - b)} ${n2(y1)}H${n2(x0 + b)}Q${n2(x0)} ${n2(y1)} ${n2(x0)} ${n2(y1 - b)}Z`;
    const G = (g, stops, way = '') => `<linearGradient id="ID-${g}" ${way || 'x2="0" y2="1"'}>${stops.map(([o, s, a]) => `<stop offset="${o}" stop-color="${s}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`, RG = (g, stops, at = '') => G(g, stops, ' ').replaceAll('linearGradient', 'radialGradient').replace(' >', `${at}>`);
    const holes = (cols, rows, x0, x1, f0, f1, r, odd) => { let s = ''; for (let j = 0; j < rows; j++) for (let i = 0; i < cols - (odd && j % 2 ? 1 : 0); i++) { const x = X(x0 + (x1 - x0) * (i + (odd && j % 2 ? .5 : 0)) / (cols - 1)), v = y(rows > 1 ? f0 + (f1 - f0) * j / (rows - 1) : f0); s += C(x, v, r, ''); } return s; };
    const BR = { lite: .18, pro: .21, g4: id === 'cover_fabric' ? .2 : .165, g6: .138, g6p: .138, ic: .012 }[k] * W, x0 = O, x1 = O + W, outline = RR(x0, x1, 5, 165, BR, BR);
    // front face above the bevelled lower edge: the sides run in from « down », the edge is flat between a and b at « flat »
    const front = (down, flat, a) => `M${n2(x0)} ${n2(5 + BR)}Q${n2(x0)} 5 ${n2(x0 + BR)} 5H${n2(x1 - BR)}Q${n2(x1)} 5 ${n2(x1)} ${n2(5 + BR)}V${Y(down)}C${n2(x1)} ${Y(down + (flat - down) * .62)} ${Xo(1 - a * .62)} ${Y(flat)} ${Xo(1 - a)} ${Y(flat)}H${Xo(a)}C${Xo(a * .62)} ${Y(flat)} ${n2(x0)} ${Y(down + (flat - down) * .62)} ${n2(x0)} ${Y(down)}Z`;
    const metal = k[1] === '6';
    let defs = G('b', k === 'ic' ? [[0, dim(c, .22)], [.012, lit(c, .16)], [.035, lit(c, .02)], [.5, c], [.965, dim(c, .04)], [.988, lit(c, .1)], [1, dim(c, .3)]] : white ? [[0, '#c3c5c7'], [.03, '#f4f5f5'], [.14, '#ebecec'], [.5, '#e8e9ea'], [.86, '#e2e3e5'], [.97, '#dadbdd'], [1, '#aeb0b3']] : [[0, dim(c, .3)], [.035, lit(c, .2)], [.12, lit(c, .06)], [.5, c], [.88, dim(c, .05)], [.965, dim(c, .02)], [1, dim(c, .34)]], ' ') + G('v', [[0, '#fff', k === 'ic' ? .07 : .22], [.12, '#fff', k === 'ic' ? .02 : .04], [.7, '#000', 0], [1, '#000', white ? .08 : .16]]) + G('m', [[0, lit(c, .2)], [1, dim(c, .12)]])
      + `<filter id="ID-s" x="-40%" y="-10%" width="180%" height="125%"><feGaussianBlur stdDeviation="2.1"/></filter><filter id="ID-f" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation=".7"/></filter><filter id="ID-gl" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation=".28"/></filter>`
      + (stuff === 'concrete' ? RG('q1', [[0, '#fff', .2], [1, '#fff', 0]]) + RG('q2', [[0, '#4d5053', .22], [1, '#4d5053', 0]]) : '') + (stuff ? `<pattern id="ID-p" width="${UV_STUFF[stuff][0]}" height="${UV_STUFF[stuff][1]}" patternUnits="userSpaceOnUse">${UV_STUFF[stuff][2]()}</pattern>` : '');
    const skin = (d) => `<path d="${d}" ${u('b')}/>${stuff ? `<path d="${d}" ${u('p')}/>` : ''}<path d="${d}" ${u('v')}/>`;
    // glass eye: nearly black, coloured sheen of the coating in the upper half, soft window light, a faint warm spot of the sensor
    const eye = (x, v, r, hue, spot) => { defs += RG('e', [[0, hue, .95], [.45, hue, .5], [1, hue, 0]], ' cx=".5" cy=".3" r=".62"') + RG('er', [[0, '#0c0d13'], [.7, '#07080c'], [.9, '#13151b'], [1, '#050608']]);
      return C(x, v, r, u('er')) + C(x, v, r, u('e')) + C(x, v, r * .5, `fill="#05060a" fill-opacity=".45" stroke="${lit(hue, .25)}" stroke-opacity=".35" stroke-width="${n2(r * .05)}"`) + C(x, v + r * .1, r * .13, `fill="${spot}" fill-opacity=".7"`)
        + `<ellipse class="uv-glint" cx="${n2(x)}" cy="${n2(v - r * .46)}" rx="${n2(r * .42)}" ry="${n2(r * .17)}" fill="#fff" fill-opacity=".62" filter="url(#ID-gl)"/>` + C(x - r * .2, v - r * .12, r * .06, 'class="uv-glint" fill="#fff" fill-opacity=".85"') + C(x + r * .3, v + r * .5, r * .05, 'class="uv-glint" fill="#fff" fill-opacity=".5"'); };
    const cap = (r, a, b) => { defs += G('k', [[0, lit(a, .16)], [.5, a], [1, b]], 'x2=".6" y2="1"'); return C(cx, y(bf), r, u('k')) + C(cx, y(bf), r - .35, `fill="none" stroke="${lit(a, .4)}" stroke-opacity=".5" stroke-width=".5"`); };
    const bell = (s, col) => `<g transform="translate(${cx} ${y(bf)}) scale(${s})" class="uv-bell"><path d="M-5.4 3.4C-3.9 2-3.9.6-3.9-1.2C-3.9-3.9-2.2-5.4 0-5.4S3.9-3.9 3.9-1.2C3.9.6 3.9 2 5.4 3.4Z" fill="none" stroke="${col}" stroke-width="1.2" stroke-linejoin="round"/><path d="M-1.7 5.3Q0 6.7 1.7 5.3" fill="none" stroke="${col}" stroke-width="1.2" stroke-linecap="round"/></g>`;
    let face = '', knob = '', ir = '', ring = '', tag = '', finger = '';
    const led = (x, f, r = 1.15) => C(x, y(f), r * 2.1, 'fill="#ff2a1f" fill-opacity=".35"') + C(x, y(f), r, 'fill="#ff5a48"');
    if (k === 'lite') { // dark strip at the top behind the camera, tall button with a pyramid pattern
      const rim = white ? '#4a4c4f' : '#17181a', cc = white ? '#e3e4e6' : '#3b3c3f';
      defs += `<clipPath id="ID-c"><path d="${outline}"/></clipPath>` + G('t', white ? [[0, '#6a6c6f'], [.3, '#535558'], [1, '#47494c']] : [[0, '#3f4043'], [1, '#2d2e30']]) + G('w', white ? [[0, '#f2f3f3'], [.45, '#e6e7e8'], [.8, '#b4b6b9'], [1, '#8b8d90']] : [[0, '#5b5d61'], [.4, '#3a3b3e'], [1, '#1b1c1e']], 'x2=".45" y2="1"') + RG('lr', [[0, '#121317'], [.8, '#24262b'], [1, '#090a0c']])
        + `<pattern id="ID-d" width="${n2(W * .0635)}" height="${n2(W * .111)}" patternUnits="userSpaceOnUse">${[[.5, .25], [0, .75], [1, .75]].map(([a, b]) => { const w = W * .0635, h = W * .111, px = a * w, py = b * h, hex = (k, dx, dy) => `M${n2(px + dx)} ${n2(py - h * .24 * k + dy)}l${n2(w * .46 * k)} ${n2(h * .12 * k)}v${n2(h * .24 * k)}l${n2(-w * .46 * k)} ${n2(h * .12 * k)}l${n2(-w * .46 * k)} ${n2(-h * .12 * k)}v${n2(-h * .24 * k)}z`; return `<path d="${hex(1, 0, 0)}" fill="${white ? '#d2d4d6' : '#28292b'}"/><path d="${hex(.8, -.1, -.14)}" fill="${white ? '#f6f7f7' : '#4b4c50'}"/><path d="${hex(.42, .06, .08)}" fill="${white ? '#e6e7e8' : '#38393c'}"/>`; }).join('')}</pattern>`;
      face = skin(outline) + `<g clip-path="url(#ID-c)"><path d="M${n2(x0)} 5H${n2(x1)}V${Y(.076)}H${n2(x0)}Z" ${u('t')}/><path d="M${n2(x0)} ${Y(.077)}H${n2(x1)}" stroke="${white ? '#fff' : '#4d4f52'}" stroke-width=".5" stroke-opacity=".8"/></g><path d="${RR(x0 + .75, x1 - .75, 5.75, 164.25, BR - .75, BR - .75)}" fill="none" stroke="${dim(c, .22)}" stroke-width=".35" stroke-opacity=".45"/>`
        + C(X(.175), Y(.1055), q(.017), 'fill="#0a0b0c"') + C(X(.821), Y(.1055), q(.017), 'fill="#0a0b0c"') + R(X(.1815), X(.817), Y(.236), Y(.768), q(.11), 'fill="#000" fill-opacity=".34" filter="url(#ID-f)"');
      const r1 = [X(.1815), X(.817), Y(.234), Y(.758)];
      knob = R(...r1, q(.106), `fill="${rim}"`) + R(r1[0] + .55, r1[1] - .55, r1[2] + .55, r1[3] - .55, q(.095), u('w')) + R(X(.227), X(.773), Y(.246), Y(.746), q(.06), `fill="${cc}"`) + R(X(.227), X(.773), Y(.246), Y(.746), q(.06), u('d')) + R(X(.227), X(.773), Y(.246), Y(.746), q(.06), u('v'));
      face += C(cx, Y(lf), q(.148), `fill="${white ? '#f4f5f5' : '#1b1c1e'}" stroke="${white ? '#a4a6a9' : '#515357'}" stroke-width=".45"`) + C(cx, Y(lf), q(.1165), u('lr')) + eye(cx, Y(lf), q(.096), '#3a55d6', '#c0504a');
      ir = led(X(.19), .045) + led(X(.82), .045); ring = R(r1[0] - .4, r1[1] + .4, r1[2] - .4, r1[3] + .4, q(.115), 'class="uv-press"');
      tag = `<ellipse class="uv-under" cx="${cx}" cy="166.5" rx="${n2(W * .3)}" ry="2.4" fill="#e9f4ff" filter="url(#ID-f)"/>`;
    } else if (k === 'pro') { // glass panel with camera, button, display and speaker slot; fingerprint sensor below
      const dark = !white, P = cover ? [.069, .935, .025, .82] : [.0495, .9505, .017, .822], pw = [Xo(P[0]), Xo(P[1]), Y(P[2]), Y(P[3])], pl = RR(...pw, W * .165, W * .22), fr = front(.884, .955, .22);
      defs += G('g', dark ? [[0, '#26272a'], [.35, '#17181a'], [1, '#101113']] : [[0, '#fbfbfb'], [.6, '#f1f2f2'], [1, '#e9eaeb']], 'x2=".35" y2="1"') + G('x', [[0, '#fff', dark ? .17 : .7], [1, '#fff', dark ? .03 : .1]]) + `<clipPath id="ID-c"><path d="${pl}"/></clipPath>` + RG('lr', [[0, '#1c1e22'], [.7, '#101215'], [1, '#07080a']]) + G('lw', white ? [[0, '#4d5a5e'], [.66, '#3c474a'], [.67, '#1d2123'], [1, '#17191a']] : [[0, '#25272a'], [1, '#121315']], 'x2=".8" y2="1"');
      const scr = S.scr;
      face = `<path d="${outline}" fill="${cover ? dim(c, stuff ? .2 : .14) : white ? '#c6c7c9' : '#4f4f50'}"/><path d="${outline}" ${u('v')}/>${skin(fr)}`
        + `<path d="${pl}" fill="#000" fill-opacity=".25" transform="translate(0 .7)" filter="url(#ID-f)"/><path d="${pl}" ${u('g')}/><g clip-path="url(#ID-c)"><path d="M${pw[0]} ${pw[2]}H${X(.82)}L${X(.53)} ${y(.33)}L${X(.25)} ${y(.55)}L${pw[0]} ${y(.7)}Z" ${u('x')}/></g><path d="${pl}" fill="none" stroke="${dark ? '#5b5d61' : '#a9abad'}" stroke-width=".55"/>`
        + C(cx, y(lf), q(.291), u('lw') + ` stroke="${white ? '#8d9698' : '#3b3d41'}" stroke-width=".5"`) + C(cx, y(lf), q(.245), 'fill="none" stroke="#000" stroke-opacity=".3" stroke-width=".4"') + C(cx, y(lf), q(.1305), (white ? 'fill="#3f4d55"' : u('lr')) + ' stroke="#20262a" stroke-width=".5"') + eye(cx, y(lf), q(.1), '#5d8fb0', '#8fb4c8')
        + C(cx, y(.235), .55, 'fill="#000" stroke="#555" stroke-width=".2"') + [.202, .797].map((x) => C(X(x), y(.255), .75, `fill="${dark ? '#000' : '#55595c'}"`)).join('')
        + [.332, .665].map((x) => C(X(x), y(.2853), q(.0687), dark ? 'fill="#0b0c0d" stroke="#33353a" stroke-width=".35"' : 'fill="#23272a" stroke="#777" stroke-width=".3"') + (dark ? R(X(x) - q(.029), X(x) + q(.029), y(.2853) - q(.029), y(.2853) + q(.029), .3, 'fill="#1d1f22"') : '')).join('') + R(X(.431), X(.562), y(.2853) - q(.039), y(.2853) + q(.041), .5, dark ? 'fill="#0b0c0d" stroke="#33353a" stroke-width=".35"' : 'fill="#23272a"')
        + R(X(scr[0]), X(scr[1]), y(scr[2]), y(scr[3]), q(.069), 'fill="#050608"') + R(X(.324), X(.676), y(.783), y(.795), q(.017), `fill="${dark ? '#020202' : '#3c3f42'}"`) + `<path d="M${X(.33)} ${y(.7965)}H${X(.67)}" stroke="#fff" stroke-opacity="${dark ? .16 : .9}" stroke-width=".35"/>`
        + (cover ? R(Xo(.29), Xo(.71), Y(.848), Y(.925), W * .043, `fill="#161719" stroke="${dim(c, .35)}" stroke-width=".5"`) : '');
      const F = cover ? [Xo(.342), Xo(.658), Y(.859), Y(.914)] : [Xo(.332), Xo(.668), Y(.863), Y(.921)], fc = dark ? '#66696e' : '#a7a9ac', mx = (F[0] + F[1]) / 2, my = (F[2] + F[3]) / 2;
      finger = R(...F, W * .047, `fill="${cover ? '#1b1c1f' : dark ? '#242528' : '#eceded'}" stroke="${fc}" stroke-width=".5"`) + R(...F, W * .047, 'class="uv-fp"');
      face += R(Xo(cover ? .25 : .233), Xo(cover ? .75 : .766), Y(cover ? .962 : .961), Y(cover ? .981 : .986), 1.2, `fill="${cover ? '#0d0e0f' : dark ? '#141517' : '#b9bbbe'}" stroke="${cover ? dim(c, .4) : dark ? '#6a6b6d' : '#8f9193'}" stroke-width=".35"`) + (cover ? '' : R(cx - W * .0095, cx + W * .0095, Y(.961), Y(.986), 0, `fill="${dark ? '#4f4f50' : '#c6c7c9'}"`));
      face += finger; knob = C(cx, y(bf), q(.262), `fill="${dark ? '#0c0d0e' : '#d3e9f7'}"`) + cap(q(.2157), dark ? '#4d5055' : '#f4f5f5', dark ? '#2b2d30' : '#dcdedf');
      ir = led(X(.332), .2853, 1.5) + led(X(.665), .2853, 1.5);
    } else if (k === 'g4') { // pillow-shaped body, one sheet of black glass, three rows of speaker holes
      const gl = cover ? (id === 'cover_fabric' ? [Xo(.215), Xo(.785), Y(.08), Y(.80)] : [Xo(.165), Xo(.835), Y(.056), Y(.838)]) : [Xo(.1345), Xo(.864), Y(.041), Y(.855)], gr = W * .05, scr = S.scr;
      defs += G('g', [[0, '#101113'], [.4, '#060607'], [1, '#040405']]) + G('x', [[0, '#fff', .16], [1, '#fff', .13]]) + `<clipPath id="ID-c">${R(...gl, gr, '')}</clipPath>` + RG('lr', [[0, '#0b0c10'], [.75, '#1a1b20'], [1, '#050607']]);
      face = skin(outline) + (cover ? '' : `<path d="${RR(x0 + 2.4, x1 - 2.4, 7.4, 162.6, BR - 2.4, BR - 2.4)}" fill="#fff" fill-opacity=".35" filter="url(#ID-f)"/>`)
        + (cover ? id === 'cover_fabric' ? R(gl[0] - 1, gl[1] + 1, gl[2] - 1, gl[3] + 1, gr + 1, 'fill="#1b1c1e"') : R(gl[0] - W * .034, gl[1] + W * .034, gl[2] - W * .034, gl[3] + W * .034, gr + W * .03, `fill="${dim(c, .42)}"`) + R(gl[0] - W * .022, gl[1] + W * .034, gl[2] - W * .022, gl[3] + W * .034, gr + W * .024, `fill="${dim(c, .3)}"`) + `<path d="M${n2(gl[0])} ${n2(gl[3] + W * .034)}H${n2(gl[1])}" stroke="${lit(c, .35)}" stroke-width=".7" stroke-opacity=".8"/>` : R(gl[0] - .5, gl[1] + .5, gl[2] - .5, gl[3] + .5, gr + .5, 'fill="#8f9193"'))
        + R(...gl, gr, u('g')) + `<g clip-path="url(#ID-c)"><path d="M${X(.155)} ${gl[2]}H${gl[1]}V${gl[3]}H${X(.775)}Z" ${u('x')}/></g>${R(gl[0] + .3, gl[1] - .3, gl[2] + .3, gl[3] - .3, gr, 'fill="none" stroke="#fff" stroke-opacity=".14" stroke-width=".4"')}`
        + C(cx, y(lf), q(lr), 'fill="#1a1b1d" stroke="#2b2d31" stroke-width=".4"') + C(cx, y(lf), q(.148), u('lr') + ' stroke="#3e4147" stroke-width=".5"') + C(cx, y(lf), q(.103), 'fill="#08090c" stroke="#25272d" stroke-width=".5"') + eye(cx, y(lf), q(.078), '#8f6fd0', '#d9c6f2')
        + [.281, .7155].map((x) => C(X(x), y(.286), .75, 'fill="#000" stroke="#4a4d52" stroke-width=".25"')).join('') + C(cx, y(.28), .6, 'fill="#2c2e33"') + R(X(scr[0]), X(scr[1]), y(scr[2]), y(scr[3]), 1, 'fill="#101113"')
        + (id === 'cover_fabric' ? '' : `<g fill="${white ? '#54575b' : '#0d0e0f'}">${holes(16, 3, .25, .75, .886, .903, q(.0085), true)}</g>`)
        + (cover ? R(Xo(.22), Xo(.78), Y(.957), 165, 1.4, 'fill="#dcdddf"') + R(Xo(.27), Xo(.73), Y(.968), Y(.99), 1.2, 'fill="#4c5054"') + `<path d="M${Xo(.22)} ${Y(.957)}H${Xo(.78)}" stroke="#000" stroke-opacity=".45" stroke-width=".7"/>` : R(Xo(.262), Xo(.736), Y(.966), Y(.995), 1.7, 'fill="#c3c5c8"') + R(Xo(.279), Xo(.719), Y(.9685), Y(.9925), 1.4, 'fill="#232528"') + `<path d="M${Xo(.3)} ${Y(.973)}H${Xo(.6)}" stroke="#fff" stroke-opacity=".35" stroke-width=".5"/>`);
      knob = cap(q(.252), '#2c2d30', '#3a3c40'); ir = led(X(.5), .3, 1.3);
    } else if (k === 'ic') { // intercom: floodlight, speakers and camera at the top, touchscreen and NFC sign behind one glass, lit keys, doorbell button
      const gl = [X(.0175), X(.9825), Y(.0945), Y(.7225)], sc = [X(S.scr[0]), X(S.scr[1]), Y(S.scr[2]), Y(S.scr[3])], sw = sc[1] - sc[0], sh = sc[3] - sc[2], P = (a, b) => `${n2(sc[0] + sw * a)} ${n2(sc[2] + sh * b)}`, kx = [.2362, .5, .7638], ky = [.7483, .7985, .8488, .899];
      defs += G('g', [[0, '#272b2d'], [.5, '#222627'], [1, '#1e2122']]) + G('x', [[0, '#fff', .085], [1, '#fff', .03]], 'x2=".4" y2="1"') + `<clipPath id="ID-c">${R(...sc, 0, '')}</clipPath><clipPath id="ID-h">${R(...gl, .5, '')}</clipPath>` + G('t', [[0, '#262f7c', .9], [.26, '#141f5e', .85], [.6, '#0b1542', .8], [1, '#060a22', .35]], 'x1=".75" y1="0" x2=".3" y2="1"') + G('t2', [[0, '#5a58b8', .0], [.5, '#5f5cc0', .4], [1, '#2b2f86', 0]], 'x1="1" y1="0" x2="0" y2="1"')
        + RG('lr', [[0, '#1c1e20'], [.6, '#2a2d2f'], [.9, '#33373a'], [1, '#222527']]) + G('k', [[0, '#4d5154'], [.5, '#3c4043'], [1, '#303336']]) + G('fl', [[0, '#000', .22], [.16, '#000', .02], [.8, '#fff', .1], [1, '#000', .12]]) + `<filter id="ID-w" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1.3"/></filter>`;
      const slots = (x) => [0, 1, 2].flatMap((j) => Array.from({ length: j === 1 ? 6 : 5 }, (_, i) => R(X(x + (i - (j === 1 ? 2.5 : 2)) * .0353) - .58, X(x + (i - (j === 1 ? 2.5 : 2)) * .0353) + .58, Y([.0605, .0669, .0731][j]) - .24, Y([.0605, .0669, .0731][j]) + .24, .24, ''))).join('');
      face = skin(outline) + `<path d="M${n2(x0 + .5)} 5.35H${n2(x1 - .5)}" stroke="#7b7f82" stroke-opacity=".55" stroke-width=".3"/>` + R(X(.0145), X(.9855), Y(.0036), Y(.0415), .7, 'fill="#1c1e20"') + R(X(.0175), X(.9825), Y(.0059), Y(.0392), .35, 'class="uv-bar ic"') + R(X(.0175), X(.9825), Y(.0059), Y(.0392), .35, u('fl'))
        + `<g fill="#0c0d0e">${slots(.215)}${slots(.786)}</g>` + C(X(.6115), Y(.0669), .42, 'fill="#17191a" stroke="#0c0d0e" stroke-width=".18"')
        + C(cx, Y(lf), q(lr), u('lr') + ' stroke="#131415" stroke-width=".28"') + C(cx, Y(lf), q(.0275), 'fill="#141618" stroke="#4b4f52" stroke-width=".25"') + eye(cx, Y(lf), q(.0235), '#6f8794', '#8d9aa2')
        + R(...gl, .5, u('g')) + R(sc[0], sc[1], sc[2], sc[3], 0, 'fill="#030409"')
        + `<g clip-path="url(#ID-c)"><g filter="url(#ID-w)"><path d="M${P(.2, .9)}C${P(.32, .74)} ${P(.16, .6)} ${P(.21, .43)}C${P(.27, .25)} ${P(.44, .16)} ${P(.6, .155)}C${P(.8, .165)} ${P(.89, .33)} ${P(.84, .44)}C${P(.79, .56)} ${P(.62, .58)} ${P(.58, .71)}C${P(.54, .84)} ${P(.5, .96)} ${P(.4, .97)}C${P(.3, .98)} ${P(.18, .96)} ${P(.2, .9)}Z" ${u('t')}/><path d="M${P(.72, .2)}C${P(.88, .32)} ${P(.86, .46)} ${P(.66, .56)}C${P(.8, .42)} ${P(.8, .3)} ${P(.6, .16)}Z" fill="#2f44b4" fill-opacity=".42"/><path d="M${P(.56, .4)}C${P(.42, .46)} ${P(.34, .54)} ${P(.36, .62)}C${P(.42, .52)} ${P(.5, .47)} ${P(.56, .4)}Z" ${u('t2')}/></g></g>`
        + `<g clip-path="url(#ID-h)"><path d="M${gl[0]} ${gl[2]}H${X(.837)}L${X(.0175)} ${Y(.711)}Z" ${u('x')}/></g>` + R(...gl, .5, 'fill="none" stroke="#0f1112" stroke-width=".4"') + `<path d="M${n2(gl[0] + .4)} ${n2(gl[3] + .28)}H${n2(gl[1] - .4)}" stroke="#5a5e61" stroke-opacity=".5" stroke-width=".22"/>`
        + R(X(.185), X(.24), Y(.1095), Y(.1225), .3, 'fill="#fff" fill-opacity=".035"') + [.149, .854].map((x) => R(X(x) - .5, X(x) + .5, Y(.6545) - .12, Y(.6545) + .12, .1, 'fill="#0a0b0c"')).join('');
      knob = ky.map((f, j) => kx.map((x, i) => { const n = j * 3 + i, X1 = X(x), Y1 = Y(f), r = q(.0586), t = n === 9 ? '<path d="M-1.75 0L-.65 -1.1H1.6V1.1H-.65ZM-.2 -.5L.9 .5M.9 -.5L-.2 .5" fill="none" stroke="#f3f5f6" stroke-width=".38" stroke-linejoin="round" stroke-linecap="round"/>' : n === 11 ? '<path d="M1.5 -1V.45H-1.35M-.5 -.45L-1.45 .45L-.5 1.35" fill="none" stroke="#f3f5f6" stroke-width=".42" stroke-linecap="round" stroke-linejoin="round"/>' : `<text y="1.55" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="4.35" fill="#f3f5f6">${n === 10 ? 0 : n + 1}</text>`;
        return C(X1, Y1 + .22, r + .22, 'fill="#101213" fill-opacity=".75"') + C(X1, Y1, r, u('k')) + C(X1, Y1, r - .12, 'fill="none" stroke="#7a7f83" stroke-opacity=".35" stroke-width=".2"') + `<g class="uv-key" transform="translate(${X1} ${Y1})">${t}</g>`; }).join('')).join('');
      const pill = [X(.3666), X(.6334), Y(.9298), Y(.984)];
      knob += R(pill[0] - .22, pill[1] + .22, pill[2], pill[3] + .44, 4.6, 'fill="#101213" fill-opacity=".75"') + R(...pill, 4.35, u('k')) + R(pill[0] + .12, pill[1] - .12, pill[2] + .12, pill[3] - .12, 4.2, 'fill="none" stroke="#7a7f83" stroke-opacity=".35" stroke-width=".2"') + bell(.37, '#f3f5f6').replace('class="uv-bell"', 'class="uv-bell lit"');
      ring = R(pill[0] - .5, pill[1] + .5, pill[2] - .5, pill[3] + .5, 4.8, 'class="uv-press ic"'); ir = led(X(.463), lf, .5) + led(X(.537), lf, .5);
      tag = `<g class="uv-nfc lit" transform="translate(${cx} ${Y(.677)}) "><text y=".56" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="1.56">NFC</text><path d="M-1.95 -.62Q-2.35 0-1.95 .62M-2.42 -.92Q-3 0-2.42 .92M1.95 -.62Q2.35 0 1.95 .62M2.42 -.92Q3 0 2.42 .92"/></g>` + R(X(.36), X(.64), Y(.65), Y(.704), 4, 'class="uv-by nf"') + R(X(.155), X(.845), Y(.724), Y(.9225), 4.6, 'class="uv-by pn"') + C(cx, Y(lf), q(lr) + 1, 'class="uv-by fc"');
    } else { // G6: aluminium body, light slot at the top, bulging lens, speaker, bevelled lower edge
      const pro = k === 'g6p', T = pro ? [.32, .68, .014, .047, .352, .65, .0225, .0385] : [.302, .698, .018, .06, .335, .662, .03, .0554], P = pro ? [.023, .977, .0625, .657] : [.028, .974, .078, .82], pw = [X(P[0]), X(P[1]), Y(P[2]), Y(P[3])], pr = W * .086, scr = S.scr, fr = pro ? front(.952, .978, .2) : front(.939, .973, .2);
      defs += G('g', pro ? [[0, '#38393b'], [.5, '#27282a'], [1, '#1b1c1e']] : [[0, '#454547'], [.6, '#3e3e40'], [1, '#39393b']], 'x2=".5" y2="1"') + G('x', [[0, '#fff', pro ? .2 : .07], [1, '#fff', .02]]) + `<clipPath id="ID-c">${R(...pw, pr, '')}</clipPath>` + RG('lr', [[0, '#17181b'], [.45, '#0c0d0f'], [.8, '#25272a'], [.93, '#0e0f11'], [1, '#3a3c40']]) + RG('ld', [[0, '#0d0e11'], [.7, '#15161a'], [1, '#2c2e33']]) + G('w', [[0, '#fff', .8], [1, '#fff', .05]]);
      face = `<path d="${outline}" fill="#4c4c4e"/><path d="${outline}" ${u('v')}/>${skin(fr)}` + R(X(T[0]), X(T[1]), Y(T[2]), Y(T[3]), W, 'fill="#141415" stroke="#5a5b5d" stroke-width=".35"') + R(X(T[4]), X(T[5]), Y(T[6]), Y(T[7]), W, 'class="uv-bar"')
        + (pro ? [.134, .866] : [.145, .853]).map((x) => C(X(x), Y(pro ? .031 : .0405), .65, 'fill="#0b0b0c"')).join('')
        + R(...pw, pr, u('g')) + `<g clip-path="url(#ID-c)"><path d="M${pw[0]} ${pw[2]}H${pro ? X(.8) : pw[1]}L${pw[0]} ${Y(pro ? .56 : .6)}Z" ${u('x')}/></g>` + R(...pw, pr, 'fill="none" stroke="#1d1e1f" stroke-width=".6"') + R(pw[0] - .5, pw[1] + .5, pw[2] - .5, pw[3] + .5, pr + .5, 'fill="none" stroke="#7a7b7d" stroke-opacity=".45" stroke-width=".35"')
        + C(cx, Y(lf) + .7, q(lr) + .3, 'fill="#000" fill-opacity=".45" filter="url(#ID-f)"') + C(cx, Y(lf), q(lr), u('lr') + ' stroke="#606266" stroke-width=".4"') + C(cx, Y(lf), q(pro ? .2145 : .19), u('ld') + ' stroke="#000" stroke-width=".4"') + eye(cx, Y(lf), q(pro ? .153 : .108), '#6d7688', '#7c2a2c')
        // reflection of the sky on the bulging glass
        + `<path class="uv-glint" filter="url(#ID-gl)" d="M${n2(cx - q(lr) * .7)} ${n2(Y(lf) - q(lr) * .3)}A${n2(q(lr) * .76)} ${n2(q(lr) * .76)} 0 0 1 ${n2(cx + q(lr) * .7)} ${n2(Y(lf) - q(lr) * .3)}Q${cx} ${n2(Y(lf) - q(lr) * .62)} ${n2(cx - q(lr) * .7)} ${n2(Y(lf) - q(lr) * .3)}Z" ${u('w')}/>` + (pro ? C(X(.77), Y(lf), .55, 'fill="#8b2a2a"') : C(cx, Y(.219), .5, 'fill="#3b1518"'))
        + `<g fill="#0c0c0d">${pro ? holes(11, 5, .119, .879, .883, .953, q(.027)) : holes(9, 5, .167, .833, .853, .94, q(.029))}</g>` + R(Xo(.269), Xo(.731), Y(pro ? .985 : .981), Y(pro ? .992 : .99), .6, 'fill="#1a1b1c"') + R(cx - .5, cx + .5, Y(.98), Y(.993), 0, 'fill="#5c5d5e"')
        + (pro ? R(X(scr[0]), X(scr[1]), Y(scr[2]), Y(scr[3]), 1, 'fill="#05060d"') : R(X(.29), X(.709), Y(.548), Y(.6), W, 'fill="#2c2d2e" stroke="#67686a" stroke-width=".35"') + R(X(.3), X(.47), Y(.5515), Y(.5965), W, 'fill="#7d7f82" fill-opacity=".55"'));
      tag = `<g class="uv-nfc${pro ? ' hid' : ''}" transform="translate(${cx} ${Y(pro ? .637 : .449)}) scale(.72)"><path d="M-3.6 2.4V-2.4L-1.2 2.4V-2.4M.2 2.4V-2.4H2.3M.2 0H2M5.3 -2.1Q3.2 -2.4 3.2 0T5.3 2.1M-5.6 -2.6Q-7.4 0-5.6 2.6M-7.5 -3.8Q-10.2 0-7.5 3.8M7.3 -2.6Q9.1 0 7.3 2.6M9.2 -3.8Q11.9 0 9.2 3.8"/></g>`;
      knob = C(cx, y(bf), q(br) + 1.5, 'fill="#2b2c2e"') + cap(q(br) - 1, '#454648', '#38393b') + bell(pro ? .5 : .6, '#7e8084'); ir = pro ? led(X(.195), .272, 1.1) + led(X(.805), .272, 1.1) : led(X(.4), .574, 1.3) + led(X(.6), .574, 1.3);
    }
    if (!ring) ring = C(cx, y(bf), q(br), `class="uv-ring" style="--rl:${S.light};stroke-width:${n2(W * S.lw)}"`) + C(cx, y(bf), q(br), 'class="uv-press"');
    const L = C(cx, y(lf), q(lr) * (k === 'lite' ? .9 : k === 'ic' ? 1 : .62), 'class="uv-tint"') + C(cx, y(lf), q(lr) + (k === 'lite' ? 2.4 : k === 'ic' ? 1.5 : .4), 'class="uv-see"')
      + `<g class="uv-shut">${C(cx, y(lf), q(lr) + (k === 'lite' || k === 'ic' ? 1.6 : .2), 'fill="#191b1e" stroke="#7d848b" stroke-width=".7"')}<path d="M${n2(cx - q(lr) * .6)} ${n2(y(lf) - q(lr) * .6)}L${n2(cx + q(lr) * .6)} ${n2(y(lf) + q(lr) * .6)}" stroke="#d5dadf" stroke-width="1.7" stroke-linecap="round"/></g>`;
    const wr = k === 'lite' ? 14 : q(br), html = `<svg class="uvb" viewBox="0 0 ${n1(W + 12)} 175" role="img" text-rendering="geometricPrecision" aria-label="${esc(label)}"><defs>${defs}</defs><path d="${outline}" transform="translate(0 2.6)" fill="#000" fill-opacity=".42" filter="url(#ID-s)"/>
<g class="uv-body">${face}${knob}</g><path d="${outline}" fill="none" stroke="${white ? '#9a9c9f' : id === 'black' || metal ? '#6f7072' : dim(c, .3)}" stroke-opacity=".7" stroke-width=".4"/>${tag}<g class="uv-ir">${ir}</g>${L}${ring}<circle class="bell-hit" cx="${cx}" cy="${y(bf)}" r="${n2(Math.max(wr, 14))}" fill="transparent"/>
<g class="uv-wv">${[0, 1].map((i) => C(cx, y(bf), wr, `class="rwave${i ? ' w2' : ''}" style="transform-origin:${cx}px ${y(bf)}px"`)).join('')}</g></svg>`;
    return { svg: html.replaceAll('ID-', `uv${++uvSeq}-`), lens: [cx, y(lf), q(lr)], w: W + 12, scr: S.scr && [X(S.scr[0]), X(S.scr[1]), y(S.scr[2]), y(S.scr[3])] };
  };
  // what the screen shows. The integration gives the text; « Default Message (…) », the two built-in messages and pictures have their own drawing
  const msgKind = (m) => (/^default( message)?\b|^welcome$/i.test(m) ? 'default' : /leave.{0,3}package/i.test(m) ? 'parcel' : /do.{0,3}not.{0,3}disturb/i.test(m) ? 'quiet' : /^image\b|\.(gif|png|jpe?g|webp)$/i.test(m) ? 'image' : 'text');
  const SCREENS = {
    default: '<path d="M-6 1 L0 -5 L6 1 V6.5 H-6Z" fill="none" stroke="#8fc1ff" stroke-width="1.5" stroke-linejoin="round"/><path d="M-1.6 6.5 V2.4 H1.6 V6.5" fill="none" stroke="#8fc1ff" stroke-width="1.3"/>',
    parcel: '<path d="M-6 -1 H6 V6.5 H-6Z M-6 -1 L-3.6 -4 H3.6 L6 -1 M0 -4 V2" fill="#c98d4e" stroke="#5d3c1c" stroke-width=".9" stroke-linejoin="round"/>',
    quiet: '<circle r="6.4" fill="#e5453b"/><rect x="-4" y="-1.3" width="8" height="2.6" rx=".6" fill="#fff"/>',
    image: '<rect x="-7" y="-5.4" width="14" height="11" rx="1.4" fill="#2b6f8f"/><circle cx="3" cy="-2" r="1.6" fill="#ffd54f"/><path d="M-7 5.6 L-2.6 -1 L.6 3 L2.6 .8 L7 5.6Z" fill="#6fce7c"/>',
    text: '<path d="M-7 -5 H7 V3.4 H-1 L-4 6.6 V3.4 H-7Z" fill="#fff" fill-opacity=".92"/><path d="M-4.6 -2.4 H4.6 M-4.6 .6 H2" stroke="#24407a" stroke-width="1.2"/>',
  };
  // width of a line of bold text in units of its size, a little too wide rather than too narrow
  const ems = (v) => Math.max(2.2, [...String(v)].reduce((n, c) => n + (/[mwMW@%…]/.test(c) ? 1.1 : /[iljtfrI.,:;'!|() ]/.test(c) ? .45 : /[a-z]/.test(c) ? .7 : .86), 0));
  // an intercom's screen: home page, or what is going on now. No clock, place or weather: Home Assistant does not say what the real one shows
  const IC_SCREEN = (D, S, o) => {
    const [x0, x1, y0, y1] = D.scr, w = x1 - x0, h = y1 - y0, px = (a) => n2(x0 + w * a), py = (b) => n2(y0 + h * b), T = (a, b, z, t, at = '') => `<text x="${px(a)}" y="${py(b)}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="${z}" fill="#f2f4f8" ${at}>${esc(t)}</text>`;
    if (o.on) {
      const [col] = DETS[o.on], rows = [''], room = w - 4; for (const p of String(o.say).split(/\s+/)) { const c = rows[rows.length - 1]; if (c && (c + ' ' + p).length > 13) rows.push(p); else rows[rows.length - 1] = c ? c + ' ' + p : p; }
      const l = rows.slice(0, 3), z = Math.min(5.4, ...l.map((c) => room / ems(c))), who = o.who ? T(.5, .93, Math.min(4, room / ems(o.who)).toFixed(2), o.who, 'fill-opacity=".85"') : '';
      return `<g class="uv-scr"><rect x="${x0}" y="${y0}" width="${n2(w)}" height="${n2(h)}" fill="${col}" fill-opacity=".2"/><circle class="ic-halo" cx="${px(.5)}" cy="${py(.36)}" r="15.4" fill="${col}" fill-opacity=".3"/><circle cx="${px(.5)}" cy="${py(.36)}" r="12.4" fill="${col}"/><g transform="translate(${px(.5)} ${py(.36)}) scale(.46)" fill="#fff" color="#fff">${FIGS[o.on]}</g>${l.map((c, i) => `<text x="${px(.5)}" y="${n2(y0 + h * .73 + (i - (l.length - 1) / 2) * z * 1.14)}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${z.toFixed(2)}" fill="#fff">${esc(c)}</text>`).join('')}${who}</g>`;
    }
    const box = (a, b, c, d, r) => `<rect x="${px(a)}" y="${py(c)}" width="${n2(w * (b - a))}" height="${n2(h * (d - c))}" rx="${r}" fill="#fff" fill-opacity=".055" stroke="#cfd6e4" stroke-opacity=".3" stroke-width=".18"/>`, ic = (a, b, k, d) => `<g transform="translate(${px(a)} ${py(b)}) scale(${k})">${d}</g>`;
    const qr = '<path d="M-4.6 -4.6H-.8V-.8H-4.6ZM.8 -4.6H4.6V-.8H.8ZM-4.6 .8H-.8V4.6H-4.6Z" fill="none" stroke="currentColor" stroke-width="1"/><path d="M-3.2 -3.2h1v1h-1zM2.2 -3.2h1v1h-1zM-3.2 2.2h1v1h-1zM.8 .8h1.4v1.4H.8zM3.4 .8h1.2v1.2H3.4zM2.2 2.4h1.4v1.2H2.2zM.8 3.6h1v1h-1zM3.8 3.8h.9v.9h-.9z" fill="currentColor"/>', pins = [-3.4, 0, 3.4].flatMap((a) => [-3.4, 0, 3.4].map((b) => `<circle cx="${a}" cy="${b}" r="1.35"/>`)).join('');
    return '<g class="uv-scr">' + (S.g3
      ? T(.5, .252, 3.15, 'Welcome', 'font-weight="600"') + ic(.94, .035, .2, '<path d="M0 -5.6V5.6M-5.6 0H5.6M-4 -4L4 4M4 -4L-4 4" stroke="#eef1f5" stroke-width="2.4"/><circle r="4" fill="#eef1f5"/><circle r="1.7" fill="#0b0c10"/>')
        + [[.029, .328, 'Directory', '<path d="M-3.6 -4.6H4.4V4.6H-3.6Z" fill="#d5d8dc"/><path d="M-4.6 -2.8H-2.8M-4.6 0H-2.8M-4.6 2.8H-2.8" stroke="#d5d8dc" stroke-width="1"/><circle cx=".5" cy="-1.3" r="1.5" fill="#17191d"/><path d="M-2.2 3Q-2.2 .8 .5 .8T3.2 3Z" fill="#17191d"/>'], [.35, .65, 'QR Code Scan', `<g color="#d5d8dc">${qr}</g>`], [.669, .971, 'Door PIN', `<g fill="#d5d8dc">${pins}</g>`]].map(([a, b, t, d]) => box(a, b, .84, .98, 2) + ic((a + b) / 2, .893, .32, d) + T((a + b) / 2, .957, 1.5, t)).join('')
      : T(.5, .248, 3.6, 'Welcome', 'font-weight="600" fill-opacity=".85"') + ic(.935, .038, .3, '<g fill="#4c4f56"><circle cx="-1" cy="-2.6" r="2"/><path d="M-4.6 3.6Q-4.6 .2 -1 .2T2.6 3.6Z"/><circle cx="3" cy="2.6" r="2.1"/></g>')
        + box(.032, .487, .615, .806, 1.7) + box(.509, .965, .615, .806, 1.7) + ic(.26, .686, .5, '<circle r="5.6" fill="#2f6fe0"/><circle cx="-1.5" cy="-1.8" r="1.5" fill="#fff"/><path d="M-4 2.8Q-4 .4 -1.5 .4T1 2.8Z" fill="#fff"/><path d="M1.6 -2H4M1.6 .2H4M2 2.4H4" stroke="#fff" stroke-width=".9"/>') + ic(.737, .686, .5, `<rect x="-5" y="-5" width="10" height="10" rx="2" fill="#2f6fe0"/><g color="#fff" transform="scale(.66)">${qr}</g>`)
        + T(.26, .769, 1.75, 'Directory', 'font-weight="600"') + T(.737, .769, 1.75, 'Scan QR Code', 'font-weight="600"') + T(.5, .869, 2, 'Enter PIN to Unlock', 'font-weight="600"')
        + `<g fill="none" stroke="#7c8087" stroke-width=".9">${ic(.27, .937, .27, pins)}${ic(.42, .937, .27, '<path d="M-4.6 -4H4.6V4H-4.6ZM-3 -2H3"/>')}${ic(.574, .937, .27, '<path d="M-2.8 -4.6H2.8V4.6H-2.8ZM-1 -4V-3H1V-4"/>')}${ic(.725, .937, .27, '<path d="M-1.6 -4.6H4V4.6H-1.6ZM-2 -3.6H-4.6V3.6H-2"/>')}</g>`) + '</g>';
  };
  // on the doorbell itself: its display, and the lens when the camera says nothing
  const UV_SCENE = (D, S, o) => {
    let s = '';
    if (S.k === 'ic') s = IC_SCREEN(D, S, o); else if (D.scr) {
      const [x0, x1, y0, y1] = D.scr, w = x1 - x0, h = y1 - y0, x = (x0 + x1) / 2, tall = S.k === 'g6p', own = o.msg !== undefined, kind = own ? msgKind(o.msg) : 'default', t = !own ? 'WELCOME' : kind === 'default' ? (/\((.+)\)$/.exec(o.msg) || [0, 'WELCOME'])[1] : o.msg;
      const words = (v, y, size, room, col = '#eaf2ff') => { const c = String(v).length > 13 ? String(v).slice(0, 12) + '…' : String(v); return `<text x="${n1(x)}" y="${n1(y)}" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="600" font-size="${Math.min(size, room / ems(c)).toFixed(1)}" fill="${col}">${esc(c)}</text>`; };
      // a message in lines of about ten letters, the last one cut short
      const rows = (v, y, size, room, max) => { const l = ['']; for (const p of String(v).split(/\s+/)) { const c = l[l.length - 1]; if (c && (c + ' ' + p).length > 11) l.push(p); else l[l.length - 1] = c ? c + ' ' + p : p; } if (l.length > max) l.splice(max - 1, l.length, l[max - 1] + '…'); const k = Math.min(size, ...l.map((c) => room / ems(c.length > 13 ? c.slice(0, 12) + '…' : c))); return l.map((c, i) => words(c, y + (i - (l.length - 1) / 2) * k * 1.12, k, room)).join(''); };
      s += '<g class="uv-scr">';
      if (tall) s += `<rect x="${x0}" y="${y0}" width="${n1(w)}" height="${n1(h)}" rx="1" fill="#05060e"/><path d="M${n1(x0 + w * .34)} ${n1(y0 + h * .44)}C${n1(x0 + w * .44)} ${n1(y0 + h * .2)} ${x1} ${n1(y0 + h * .2)} ${n1(x1 - .4)} ${n1(y0 + h * .4)}C${n1(x1 - 1)} ${n1(y0 + h * .56)} ${n1(x0 + w * .7)} ${n1(y0 + h * .56)} ${n1(x0 + w * .62)} ${n1(y1 - h * .24)}H${n1(x0 + w * .1)}C${n1(x0 + w * .3)} ${n1(y0 + h * .68)} ${n1(x0 + w * .26)} ${n1(y0 + h * .6)} ${n1(x0 + w * .34)} ${n1(y0 + h * .44)}Z" fill="#26246e" fill-opacity=".5"/>`
        + [[x0 + 1.2, 'M-2 -2h1.6v1.6h-1.6zM.4 -2h1.6v1.6h-1.6zM-2 .4h1.6v1.6h-1.6zM.6 .6h.6M1.6 1.6h.4'], [x + .5, 'M-1.6 -1.6h.1M0 -1.6h.1M1.6 -1.6h.1M-1.6 0h.1M0 0h.1M1.6 0h.1M0 1.6h.1']].map(([a, d]) => `<rect x="${n1(a)}" y="${n1(y1 - h * .24)}" width="${n1(w / 2 - 1.7)}" height="${n1(h * .21)}" rx="1.2" fill="#8f93ff" fill-opacity=".16"/><path transform="translate(${n1(a + w / 4 - .85)} ${n1(y1 - h * .135)})" d="${d}" fill="none" stroke="#dfe8ff" stroke-width=".7" stroke-linecap="round" stroke-opacity=".9"/>`).join('');
      const room = w - 2, low = tall ? y0 + h * .56 : y1 - h * .22, mid = tall ? y0 + h * .24 : y0 + h * .28, z = tall ? .95 : .72;
      if (own && (lost(o.msg) || !o.msg)) s += at(n1(x), n1(tall ? y0 + h * .38 : y0 + h / 2), miss(o.msg || 'unknown'), .95);
      else if (kind === 'default') s += tall ? words(t[0] + t.slice(1).toLowerCase(), y0 + h * .27, 4.1, room) : S.k === 'pro' ? `<g fill="#1d5cff">${[[2.6, 4.4, .9], [5, 3, .6], [6.2, 5.2, 1.1, 1], [9, 3.6, .7], [15.6, 3, .9], [18.4, 5.6, 1.3], [20.2, 4.4, .7, 1], [2.4, 18.4, 1.2], [5.6, 20.4, 1.2, 1], [8.6, 19.4, 1.2, 1], [7, 17.4, .6], [12.6, 18, .8], [15, 20.2, .7], [17.6, 18.6, 1.3], [20.4, 17.6, .6, 1], [1.8, 8.4, .5], [21.2, 9, .5]].map(([a, b, r, c]) => `<circle cx="${n1(x0 + a * w / 23.3)}" cy="${n1(y0 + b * h / 23.2)}" r="${r}"${c ? ' fill="#36c6ff"' : ''}/>`).join('')}</g>${words(t, y0 + h / 2 + 1.3, 3.5, room - 1)}`: words(t, y0 + h / 2 + 1.5, 4.1, room);
      else s += `<g class="sc-${kind}">${tall || w < 30 ? at(n1(x), n1(mid), SCREENS[kind], n1(z)) + rows(t, low, tall ? 4.6 : 3.5, room, 3) : at(n1(x0 + 7), n1(y0 + h / 2 - .6), SCREENS[kind], .8) + `<g transform="translate(6.5 0)">${rows(t, y0 + h / 2 + 1.6, 4.8, w - 14, 3)}</g>`}</g>`;
      s += '</g>';
    }
    if (lost(o.ent.camera)) s += `<g class="nov"><circle cx="${D.lens[0]}" cy="${D.lens[1]}" r="${n1(Math.max(6.5, D.lens[2] * .8))}"/>${at(D.lens[0], D.lens[1], o.ent.camera === 'unavailable' ? '<path class="na" d="M-4 -4L4 4M4 -4L-4 4"/>' : `<path class="unk" d="${qmark}"/>`, n1(Math.max(1, D.lens[2] / 11)))}</g>`;
    return s;
  };
  // the marks beside the doorbell: one box for each thing Home Assistant reports, always at the same place
  // [setting: drawing]. A setting that is off is grey and struck out
  const MARKS = {
    rec: '<circle r="7.6" fill="none"/><circle class="dot" r="4.2"/>', night: '<path class="moon" d="M2.6 -7.2A7.4 7.4 0 1 0 7.4 2.8A6.2 6.2 0 0 1 2.6 -7.2Z"/>', sun: '<circle r="3.4" fill="none"/><path d="M0 -6V-7.8M0 6V7.8M-6 0H-7.8M6 0H7.8M-4.3 -4.3L-5.6 -5.6M4.3 -4.3L5.6 -5.6M-4.3 4.3L-5.6 5.6M4.3 4.3L5.6 5.6"/>',
    privacy: '<path d="M-8.2 0Q0 -8.6 8.2 0Q0 8.6 -8.2 0Z" fill="none"/><circle r="2.8"/>', speaker: '<rect x="-7" y="-7.6" width="8.4" height="15.2" rx="1.8" fill="none"/><circle cx="-2.8" cy="2.4" r="2.4" fill="none"/><circle cx="-2.8" cy="-4" r=".9"/>',
    chime_type: '<path d="M-6.6 4.2Q-4.9 2.4 -4.9 -1.4Q-4.9 -7 0 -7Q4.9 -7 4.9 -1.4Q4.9 2.4 6.6 4.2Z" fill="none"/>',
    overlay_show_name: '<rect x="-8.4" y="-5" width="16.8" height="10" rx="2" fill="none"/><path d="M-5.4 2.4V-2.4L-2 2.4V-2.4M.8 0H5.6M.8 2.4H4"/>', overlay_show_date: '<rect x="-7.4" y="-6.4" width="14.8" height="13.6" rx="2" fill="none"/><path d="M-7.4 -2.4H7.4M-3.6 -8V-5.4M3.6 -8V-5.4M-3.6 1H-3.5M0 1H.1M3.6 1H3.7M-3.6 4H-3.5M0 4H.1"/>',
    overlay_show_logo: '<rect x="-7.4" y="-7.4" width="14.8" height="14.8" rx="3.4" fill="none"/><path d="M-3.8 3.6L0 -3.8L3.8 3.6Z"/>', overlay_show_nerd_mode: '<path d="M-7.6 7.4H7.6M-5.4 4.4V0M-1.8 4.4V-6.6M1.8 4.4V-2.6M5.4 4.4V-7"/>',
    tracking_person: '<path d="M-7.6 -4V-7.6H-4M4 -7.6H7.6V-4M7.6 4V7.6H4M-4 7.6H-7.6V4"/><circle cx="0" cy="-2.4" r="2"/><path d="M-3.4 5Q-3.4 .8 0 .8T3.4 5Z"/>', ssh_enabled: '<rect x="-8" y="-6.8" width="16" height="13.6" rx="2" fill="none"/><path d="M-4.8 -3L-1.6 0L-4.8 3M.8 3.2H5"/>',
    hdr_mode: '<path d="M0 -6.6A6.6 6.6 0 0 0 0 6.6Z"/><circle r="6.6" fill="none"/>', high_fps: '<path d="M-7.4 5.4A8 8 0 1 1 7.4 5.4M0 3L4 -3" fill="none"/><circle cx="0" cy="3" r="1.4"/>', status_light: '<circle cx="0" cy="1" r="3.6"/><path d="M0 -5V-7.6M5 -2.6L7 -4.2M-5 -2.6L-7 -4.2M5.8 3L8 3.8M-5.8 3L-8 3.8"/>',
    color_night_vision: '<circle class="r" cy="-3.2" r="4.4"/><circle class="g" cx="-3.4" cy="2.8" r="4.4"/><circle class="b" cx="3.4" cy="2.8" r="4.4"/>', system_sounds: '<path d="M-7.4 -2.6H-4.6L0 -6.4V6.4L-4.6 2.6H-7.4Z"/><path d="M3 -3.4Q5.2 0 3 3.4M5.6 -5.8Q9.4 0 5.6 5.8" fill="none"/>',
    recording_mode: '', infrared_mode: '<path d="M-7.6 1V-2.6A4 4 0 0 1 .4 -2.6V1ZM-5.4 1V5M-1.8 1V7"/>', other: '<circle r="3" fill="none"/><path d="M0 -4.6V-7.4M0 4.6V7.4M-4.6 0H-7.4M4.6 0H7.4M-3.3 -3.3L-5.2 -5.2M3.3 -3.3L5.2 -5.2M-3.3 3.3L-5.2 5.2M3.3 3.3L5.2 5.2"/>',
  };
  const P0 = '<rect x="-8.6" y="-1" width="9.4" height="7.8" rx="1.5"/><path d="M-6.6 -1V-3.6A2.7 2.7 0 0 1 -1.2 -3.6V-1" fill="none"/>', P1 = '<rect x="-8.6" y="-1" width="9.4" height="7.8" rx="1.5"/><path d="M-6.6 -1V-4.8A2.7 2.7 0 0 1 -1.5 -5.9" fill="none"/>', PIN = '<path d="M2.8 -7.4H8.4M5.6 -7.4V-1.4M3 -1.4H8.2M5.6 -1.4V4.4" class="amber2"/>', TICK = '<circle cx="5.4" cy="-3" r="3.7" fill="none"/><path d="M5.4 -5V-2.8H7"/>', FACE = '<path d="M-9 -4.8Q-5 -8.6 -1 -4.8V.8Q-1.6 5.4 -5 6.6Q-8.4 5.4 -9 .8Z" fill="none"/><path d="M-6.7 -1.8v.4M-3.3 -1.8v.4M-6.5 2.4Q-5 3.6 -3.5 2.4"/>', CARD = '<rect x="-8.4" y="-3" width="11" height="8.4" rx="1.5" fill="none"/>', NUM = 'M-8 7V-7H-1V7M-6 -4H-5.9M-3.2 -4H-3.1M-6 -.6H-5.9M-3.2 -.6H-3.1M-5.4 7V3.4H-3.6V7';
  Object.assign(MARKS, { // intercoms: door rule, ways to open, who is rung
    door_lock_rule: '', door_lock_rule_ended_time: P0, nfc_enrollment: CARD, face_anti_spoofing: FACE, pin_keypad_layout: '', rooms: `<path d="${NUM}"/>`, receivers: '<path d="M-8 1.6Q-6.8 .4 -6.8 -2.4Q-6.8 -6.4 -3.8 -6.4T-.8 -2.4Q-.8 .4 .4 1.6ZM-4.8 4.2Q-3.8 5.2 -2.8 4.2" fill="none"/>', routing: '',
    nfc: CARD + '<path d="M4.4 -4.4Q6.4 -2 4.4 .6M6.8 -6.4Q9.8 -2 6.8 2.4" fill="none"/>', bt_button: '<path d="M-7.4 -4L-.6 3L-4 6.6V-6.6L-.6 -3L-7.4 4"/><circle cx="5.4" cy="0" r="3.2" fill="none"/><circle cx="5.4" cy="0" r=".7"/>', bt_tap: '<path d="M-7.4 -4L-.6 3L-4 6.6V-6.6L-.6 -3L-7.4 4"/><path d="M3 -3.4Q5 0 3 3.4M5.8 -5.4Q9 0 5.8 5.4" fill="none"/>',
    pin_code: `<g stroke="none">${[-5, 0, 5].flatMap((a) => [-6, -2, 2].map((b) => `<circle cx="${a}" cy="${b}" r="1.6"/>`)).join('')}<circle cx="0" cy="6" r="1.6"/></g>`, wave: '<path d="M-4.6 1V-4.4M-1.8 0V-6.8M1 0V-6.6M3.8 1V-4.6M-4.6 1L-7 -.6M3.8 0V3Q3.8 7.4 -.4 7.4Q-3.4 7.4 -5 4.6L-7 -.6" fill="none"/><path d="M6.4 -7Q8.4 -5.4 8.2 -2.8M-6.6 -7Q-8.6 -5.4 -8.4 -3.2" fill="none"/>',
    qr_code: '<path d="M-7 -7H-1.4V-1.4H-7ZM1.4 -7H7V-1.4H1.4ZM-7 1.4H-1.4V7H-7Z" fill="none"/><path d="M2 2h1.2M6 2h.8M4 4.4h1M2 7h.8M6.6 6.6h.3"/>', touch_pass: '<rect x="-7.4" y="-7.6" width="8.6" height="15.2" rx="1.8" fill="none"/><path d="M-4 5H-2.2M4 -3Q5.8 0 4 3M6.6 -5Q9.4 0 6.6 5" fill="none"/>', face_unlock: '<path d="M-7.6 -4.4V-7.6H-4.4M4.4 -7.6H7.6V-4.4M7.6 4.4V7.6H4.4M-4.4 7.6H-7.6V4.4M-3 -2.4v1.2M3 -2.4v1.2M0 -2V.8H-.8M-3 3.2Q0 5.2 3 3.2"/>',
    viewer: '<rect x="-7.8" y="-5.6" width="15.6" height="11.2" rx="1.6" fill="none"/><circle cx="0" cy="-1.8" r="1.6"/><path d="M-3.2 3.6Q-3.2 .8 0 .8T3.2 3.6Z"/>', admin: '<circle cx="-2.6" cy="-4" r="2.8"/><path d="M-8 6.4Q-8 .2 -2.6 .2T2.8 6.4Z"/><rect x="4.4" y="-3" width="4" height="7.6" rx=".9" fill="none"/>', chime: '<rect x="-7" y="-7" width="14" height="14" rx="3" fill="none"/><path d="M-3.4 2.6Q-2.6 1.6 -2.6 -.4Q-2.6 -3.6 0 -3.6T2.6 -.4Q2.6 1.6 3.4 2.6Z"/>', phone_number: '<path transform="scale(.46)" d="M-14 -12Q-11 -16 -8 -13L-4 -8Q-3 -6 -5 -4L-7 -2Q-3 5 4 8L6 6Q8 4 10 5L14 9Q17 12 13 15Q7 19 -4 10Q-17 -1 -14 -12Z"/>',
  });
  const AUTO = 'M2.2 7.4L5 .4L7.8 7.4M3.2 5.2H6.8', RAYS = 'M3.2 -6.4L6.4 -8M3.8 -2.6H7.6M3.2 1L6.4 2.8';
  const VARIANT = { // the choices of a setting: what comes on top of its drawing
    recording_mode: { always: '<circle r="6.6" class="dot"/>', schedule: '<circle r="7.2"/><path d="M0 -4.4V.6H3.6" class="hand"/><circle cx="6.4" cy="6.4" r="3.2" class="dot"/>', detections: '<path d="M-8.4 1.6H-5L-2.4 -6.6L1.2 7L3.8 -1.6L5.2 1.6H8.4" class="red" stroke-width="2.4"/>', adaptive: '<path d="M-7 7L-1.6 -7L3.8 7M-5 2.6H1.8" class="cyan" stroke-width="2.6"/><circle cx="6" cy="-4.6" r="3.2" class="dot"/>', never: '<circle r="6.6" fill="none"/>', unavailable: '<circle r="6.6"/>', unknown: '<circle r="6.6"/>' },
    infrared_mode: { on: `<path d="${RAYS}" class="red"/>`, auto: `<path d="${AUTO}"/><path d="M3.2 -6.4L6.4 -8M3.8 -2.6H7.6" class="red"/>`, auto_filter_only: `<path d="${AUTO}"/><path d="M4.4 -7.6V-1.4M7 -7.6V-1.4" class="violet"/>`, custom: '<path d="M1.2 5.4H8.8" class="amber"/><circle cx="6" cy="5.4" r="2.3" class="amber"/><path d="M3.2 -6.4L6.4 -8M3.8 -2.6H7.6" class="red"/>', custom_filter_only: '<path d="M1.2 5.4H8.8" class="amber"/><circle cx="6" cy="5.4" r="2.3" class="amber"/><path d="M4.4 -7.6V-1.4M7 -7.6V-1.4" class="violet"/>', manual: '<path d="M5.4 7.4V1.4M3 3.6L5.4 1.2L7.8 3.6" class="red"/>' },
    hdr_mode: { auto: '<rect x="1.4" y="-.4" width="7.4" height="8.6" rx="1.4" class="hole"/><path d="' + AUTO + '"/>', always: '<path d="M0 -6.6A6.6 6.6 0 0 1 0 6.6Z" class="gold"/>' },
    chime_type: { mechanical: '<path d="M-6.6 4.2Q-4.9 2.4 -4.9 -1.4Q-4.9 -7 0 -7Q4.9 -7 4.9 -1.4Q4.9 2.4 6.6 4.2Z"/><circle cy="7" r="1.5"/>', digital: '<path d="M-8.4 8.2H-4.6V1H-.6V8.2H3.4V1H7.4" class="cyan" stroke-width="2.4"/>' },
    door_lock_rule_ended_time: { unknown: '<circle cx="5.4" cy="-3" r="3.7" fill="none" stroke-opacity=".45"/><path d="M3.9 -3H6.9" stroke-opacity=".6"/>', unavailable: TICK },
    door_lock_rule: { keep_lock: P0 + PIN, keep_unlock: P1 + PIN, custom: P1 + TICK, lock_early: P0 + TICK, lock_now: P0 + '<path d="M5.8 -7L3.4 -2.2H7.6L5 2.8" class="red"/>', reset: '<path d="M-5.6 -3.6A6.6 6.6 0 1 1 -6.4 2M-6.6 -7V-3H-2.6" fill="none"/>', schedule: '<rect x="-7.4" y="-6" width="14.8" height="13.2" rx="2" fill="none"/><path d="M-7.4 -2H7.4M-3.6 -7.8V-5M3.6 -7.8V-5M-3.6 4.4L-1 1.6L1 3.6L4 .8"/>', unknown: '<circle r="6.4" fill="none"/><path d="M-3 0H3"/>', unavailable: P0 },
    nfc_enrollment: { idle: '', waiting: '<path class="mv" d="M4.6 -4.4Q6.6 -2 4.6 .6M7 -6.4Q10 -2 7 2.4" fill="none"/>', assigned: '<path d="M1.6 -3.6L4 -1.2L8.4 -6.4" class="green"/>', conflict: '<path d="M4.8 -8.4L9.6 .6H0Z" class="amber" stroke-width="1.2"/><path d="M4.8 -4.6V-2.6M4.8 -.9v.1" class="hand" stroke-width="1.4"/>', timeout: TICK, failed: '<path d="M2 -8L8.6 -1.4M8.6 -8L2 -1.4" class="red" stroke-width="2.6"/>', cancelled: '<path d="M-7 7.6L7.6 -7" class="red"/>' },
    face_anti_spoofing: Object.fromEntries(['no_far', 'no_medium', 'medium_near', 'high_near'].map((k, n) => [k, [0, 1, 2, 3].map((i) => `<path d="M${2.4 + i * 2.3} 7V${4.4 - i * 3.6}" stroke-width="1.9"${i > n ? ' stroke-opacity=".16"' : ' class="cyan"'}/>`).join('')])),
    pin_keypad_layout: { standard: `<g stroke="none">${[-5, 0, 5].flatMap((a) => [-5, 0, 5].map((b) => `<circle cx="${a}" cy="${b}" r="1.7"/>`)).join('')}</g>`, shuffle: '<path d="M-7.6 -4.4H-4.4L3.2 4.4H7M-7.6 4.4H-4.4L3.2 -4.4H7M4.8 -6.8L7.4 -4.4L4.8 -2M4.8 2L7.4 4.4L4.8 6.8" fill="none"/>', unknown: '<circle r="4"/>', unavailable: '<circle r="4"/>' },
    routing: { on: '<path d="M0 -7.4L8 6.4H-8Z" class="amber2"/><path d="M0 -2.6V1.8M0 4.2v.1" class="amber2"/>', off: '<path d="M-6.4 5V-6.4M-6.4 -4.6H1.6L4.4 -2.4L1.6 -.2H-6.4M-9 5H-3.8" fill="none"/><path d="M1.6 4.6L4 7L8.4 1.8" class="green"/>', unknown: '<circle r="4"/>', unavailable: '<circle r="4"/>' },
    speaker: { playing: '<path class="mv" d="M4 -3Q6 0 4 3M6.4 -5.6Q9.8 0 6.4 5.6" fill="none"/>' },
  };
  const boxOf = (id, title, cls, inner) => `<svg class="um ${cls}"${id ? ` data-eid="${esc(id)}"` : ''} viewBox="-12 -12 24 24" text-rendering="geometricPrecision"><title>${esc(title)}</title><rect class="bx" x="-11.2" y="-11.2" width="22.4" height="22.4" rx="6"/>${inner}</svg>`;
  const signOf = (v) => (v === 'unavailable' ? '<path class="na" d="M-6.6 -6.6L6.6 6.6M6.6 -6.6L-6.6 6.6"/>' : `<path class="unk" transform="scale(1.7)" d="${qmark}"/>`);
  // one mark: v is the state, sw the state of the switch of that detection (a sign in its corner)
  const markOf = (m) => {
    const fig = m.fig ? at(0, 0, FIGS[m.fig], .47) : '', v = m.v, sw = m.sw, gone = lost(v);
    if (m.fig) return boxOf(m.id, m.title, gone ? v : m.now ? `now f-${m.fig}` : sw === 'off' ? 'off' : 'fg', `<g class="ic"${m.now ? ' style="color:#fff"' : ''}>${fig}</g>${gone ? signOf(v) : ''}${!gone && sw === 'off' ? '<path class="cut" d="M-8 8L8 -8"/>' : ''}${sw === 'on' ? '<circle class="sw on" cx="8" cy="8" r="2.6"/>' : lost(sw) ? `<circle class="sw ${sw}" cx="6.6" cy="6.6" r="5"/><path class="sg" transform="translate(6.6 6.6) scale(.62)" d="${sw === 'unknown' ? qmark : 'M-3 -3L3 3M3 -3L-3 3'}"/>` : ''}`).replace('class="um', m.now ? `style="--mc:${DETS[m.fig][0]}" class="um` : 'class="um');
    const k = Object.hasOwn(MARKS, m.k) ? m.k : 'other', dead = off(v) && m.k !== 'rec' && m.k !== 'night' && m.k !== 'privacy' && m.k !== 'routing', more = /^(rooms|receivers)$/.test(k) && !gone ? `<g transform="translate(-3.6 -3.4) scale(.66)">${MARKS[k]}</g><text x="3.6" y="8.4" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" stroke="none" font-size="${v.length > 1 ? 9.4 : 14}">${esc(v.slice(0, 3))}</text>` : k === 'other' && !gone && !/^(on|off)$/.test(v) ? `<text y="4" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="10">${esc(v.slice(0, 3))}</text>` : '';
    return boxOf(m.id, m.title, `${v === 'unknown' && /^door_lock_rule/.test(k) ? 'fg' : gone ? v : dead ? 'off' : 'fg'} m-${k} v-${v.replace(/[^\w-]/g, '')}`, `<g class="ic">${more || MARKS[m.k === 'night' && v !== 'on' && !gone ? 'sun' : k]}${(VARIANT[k] || {})[v] || (k === 'door_lock_rule_ended_time' ? TICK : '')}</g>${gone && !(v === 'unknown' && /^door_lock_rule/.test(k)) ? signOf(v) : dead || (m.k === 'privacy' && v === 'on') ? '<path class="cut" d="M-8 8L8 -8"/>' : ''}`);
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

  const TILES = [
    ['last_ring', 'mdi:bell-ring-outline', 'entity_last_ring', 'show_last_ring'],
    ['motion', 'mdi:motion-sensor', 'entity_motion', 'show_motion'],
    ['person', 'mdi:account-outline', 'entity_person', 'show_person'],
    ['package', 'mdi:package-variant-closed', 'entity_package', 'show_package'],
    ['battery', 'mdi:battery', 'entity_battery', 'show_battery'],
    ['signal', 'mdi:wifi', 'entity_signal', 'show_signal'],
    ['chime', 'mdi:bell-outline', 'entity_chime', 'show_chime'],
    ['lock', 'mdi:lock', 'entity_lock', 'show_lock'],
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
      const uv = UV_BELLS[this._c.model];
      if (uv) { this._uv = UV_SVG(label, uv, this._c.finish); this._sc = this._mk = null; }
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="dbtitle"></div><div class="badge" id="dbbadge"></div></div>
        <div class="stage" id="dbstage">
          <div class="unit${uv ? ' uvp' : ''}" id="dbunit"${uv ? ` style="--vw:${n1(this._uv.w)}"` : ''}>${uv ? `${this._uv.svg}<svg class="sc" viewBox="0 0 ${n1(this._uv.w)} 175" aria-hidden="true" text-rendering="geometricPrecision"></svg>` : UNIT_SVG(label)}</div>${uv ? '<div class="marks"></div>' : ''}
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
      const marks = root.querySelector('.marks'); // a mark opens its entity; the picture around it keeps its own action
      if (marks) { marks.addEventListener('pointerdown', (e) => e.stopPropagation()); marks.addEventListener('click', (e) => { const m = e.target.closest('[data-eid]'); e.stopPropagation(); if (m) this._more(m.dataset.eid); }); }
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
      if ((UV_BELLS[c.model] || {}).k === 'ic' && !['more-info', 'navigate', 'url'].includes(b.action)) return; // an intercom card only shows: its button never opens a door
      // « toggle » / « more-info » sans entité : la serrure / gâche / portail (entity_lock), sinon la sonnette
      const a0 = ['toggle', 'more-info'].includes(b.action) && !b.entity ? { ...b, entity: c.entity_lock || c.entity_ring || c.entity_camera } : b;
      const ask = !a0.confirmation && c.confirm_unlock !== false && !['more-info', 'navigate', 'url', 'none'].includes(a0.action);
      window.applianceRunAction(this, ask ? { ...a0, confirmation: { text: this._t('confirm_open') } } : a0);
    }

    _cmd(k) {
      const c = this._c, h = this._hass; if (!h) return;
      if (k === 'lock' && c.entity_lock && (UV_BELLS[c.model] || {}).k !== 'ic') {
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

    // UniFi models. What an entity of the list detects: type of the event, else translation key, else device class
    // the switch « Motion detection » of UniFi Protect has the short key « motion »
    _key(id) { const k = String((((this._hass.entities || {})[id]) || {}).translation_key || ''); return k === 'motion' && /^switch\./.test(id) ? 'detections_motion' : k; }
    _detType(id, rest) {
      const a = (this._st(id) || {}).attributes || {};
      if ((UV_BELLS[this._c.model] || {}).k === 'ic') return this._icType(id, a, rest);
      return [rest ? '' : a.event_type, this._key(id).replace(/_detected$/, ''), a.device_class].map((k) => DET_KEYS[k] || k).find((k) => Object.hasOwn(DETS, k || '')) || 'object';
    }
    _icType(id, a, rest) {
      const known = (k) => IC_KEYS[k] || DET_KEYS[k] || k, has = (k) => Object.hasOwn(DETS, k || '');
      let t = [rest ? '' : a.event_type, this._key(id).replace(/_detected$/, ''), a.device_class].map((k) => k && known(k)).find(has);
      // MQTT entities have no key: the kinds of event they can send say what they are
      if (!t && /^event\./.test(id)) t = [a.event_types].flat().some((k) => ['answered_elsewhere', 'accepted', 'missed'].includes(k)) ? 'call' : 'object';
      if (!t && /call/i.test(`${id} ${a.icon === 'mdi:phone-ring' ? 'call' : ''}`)) t = 'call_active';
      if (rest || !/^access_/.test(t || '')) return t || 'object';
      const res = String(a.result || ''), way = String(a.direction || '');
      return /^incomplete/i.test(res) ? 'access_incomplete' : t === 'access_denied' || (res && !/^access|^grant|^success/i.test(res)) ? 'access_denied' : /^(entry|in)$/i.test(way) ? 'access_entry' : /^(exit|out)$/i.test(way) ? 'access_exit' : t;
    }
    // intercom: which entity a setting comes from
    _icKey(id) {
      const a = (this._st(id) || {}).attributes || {}, k = this._key(id).replace(/^access_emergency_/, '');
      return k === 'access_door_dps' ? 'door' : k === 'door_lock_rules' ? 'door_lock_rule' : k === 'third_party_sip' ? 'phone_number' : k === 'third_party_viewer' ? 'viewer' : /^lock\./.test(id) ? 'lock' : /^cover\./.test(id) ? 'cover'
        : /^binary_sensor\./.test(id) && ['door', 'garage_door', 'opening'].includes(a.device_class) ? 'door' : a.device_class === 'problem' ? 'routing' : k;
    }
    // intercom: ring, call and access are one story, so the newest event counts; then emergencies and the lock. Everything only shows, nothing here opens a door
    _intercom(all, ids, shut) {
      const c = this._c, on = ids.filter((i) => this._on(i)), evs = on.filter((i) => /^event\./.test(i)).map((i) => [this._eventAge(i), this._detType(i)]).filter(([, t]) => isCall(t)), last = Math.min(...evs.map(([a]) => a)), keep = new Set(evs.filter(([a]) => a <= last + 3).map(([, t]) => t));
      if (all.includes('ringing') && !evs.some(([, t]) => t === 'ringing')) keep.add('ringing'); // a sensor that is on, or the time of the last ring
      if (all.includes('call_active')) keep.add('call_active');
      const more = list(c.indicators).filter((i) => this._on(i)).map((i) => this._icKey(i)).filter((k) => /^(lockdown|evacuation)$/.test(k)), lk = [c.entity_lock, ...list(c.indicators)].filter((i) => /^lock\./.test(i || '')).map((i) => `lk_${(this._st(i) || {}).state}`).filter((k) => Object.hasOwn(DETS, k));
      const act = new Set([...all.filter((k) => (isCall(k) ? keep.has(k) : !shut)), ...more, ...lk]);
      return Object.keys(DETS).filter((k) => act.has(k));
    }
    _found(ringing, person, pkg, motion, dets) {
      const act = new Set([ringing && 'ringing', person && 'person', pkg && 'package', motion && 'motion', ...dets.filter((i) => this._on(i)).map((i) => this._detType(i))]), all = Object.keys(DETS).filter((k) => act.has(k));
      const heard = (k) => /a/i.test(DETS[k][2] || ''); // « object » and « sound » only when nothing says which
      return all.filter((k) => !(k === 'object' && all.some((o) => !['object', 'motion', 'ringing'].includes(o) && !heard(o))) && !(k === 'sound' && all.some((o) => o !== k && heard(o))));
    }
    // the person of an NFC card or a fingerprint, only with show_person_name; Protect gives no name for an unknown one
    _who(st, dets) {
      if (this._c.show_person_name !== true || !/^(nfc|fp_ok|fp_bad)$|^access_/.test(st)) return '';
      return dets.filter((i) => this._on(i) && this._detType(i) === st).map((i) => String((this._st(i).attributes || {}).full_name || (this._st(i).attributes || {}).actor || '').trim()).find(Boolean) || '';
    }
    // intercom: marks drawn with the large figures: lock, door, gate, emergencies, last call and last access
    _icMark(marks, id, k, v, title) {
      const gone = lost(v), put = (fig, x) => marks.push({ fig, id, title, v: gone ? v : '', ...x });
      if (k === 'lockdown' || k === 'evacuation') put(k, gone ? {} : v === 'on' ? { now: true } : { sw: 'off' });
      else if (k === 'lock') { const f = `lk_${v}`; if (gone || !Object.hasOwn(FIGS, f)) put('lk_locked'); else put(f, Object.hasOwn(DETS, f) ? { now: true } : {}); }
      else if (k === 'door') put(!gone && this._on(id) ? 'door_on' : 'door_off');
      else if (k === 'cover') put(Object.hasOwn(FIGS, `cv_${v}`) ? `cv_${v}` : 'cv_closed');
      else if (k === 'last_call' || k === 'last_access') { const a = (this._st(id) || {}).attributes || {}, call = k === 'last_call', t = call ? (a.status === 'incoming' ? 'ringing' : DET_KEYS[a.status] || a.status) : a.result ? this._icType(id, { ...a, event_type: 'granted' }) : ''; put(!gone && Object.hasOwn(FIGS, t || '') ? t : call ? 'call' : 'access'); }
      else return false;
      return true;
    }
    // how somebody asked to get in: the NFC reader, the keypad or the camera lights up
    _by(t, dets) {
      const id = /^access_/.test(t) && dets.find((i) => this._on(i) && this._detType(i) === t), a = id ? (this._st(id) || {}).attributes || {} : {}, w = `${a.authentication || ''} ${a.method || ''}`;
      return /nfc|card/i.test(w) ? 'by-nfc' : /pin/i.test(w) ? 'by-pin' : /face/i.test(w) ? 'by-face' : '';
    }
    // every state has its own part in the picture; the doorbell itself never moves or changes size
    _scene(st, all, online, night) {
      const c = this._c, h = this._hass, card = this._card, S = UV_BELLS[c.model], raw = (id) => { const s = this._st(id); return s ? String(s.state) : ''; }, o = { ent: { camera: online ? raw(c.entity_camera) : '' } }, set = {}, marks = [], slots = new Map();
      const say = (id) => { const s = this._st(id); let t = s.state; try { t = (h.formatEntityState && h.formatEntityState(s)) || t; } catch (e) { /* raw state */ } return `${(s.attributes || {}).friendly_name || id}: ${t}`; };
      const add = (k, id, v) => { if (this._st(id)) marks.push({ k, id, v: v ?? raw(id), title: say(id) }); };
      const yes = (id) => { const v = raw(id); return lost(v) ? v : this._on(id) ? 'on' : 'off'; };
      if (c.entity_message) o.msg = raw(c.entity_message);
      const rid = c.entity_recording || c.entity_camera, rv = raw(rid);
      add('rec', rid, lost(rv) ? rv : st !== 'privacy' && (this._on(rid) || rv === 'recording') ? 'on' : 'off');
      add('night', c.entity_night, lost(raw(c.entity_night)) ? undefined : night ? 'on' : 'off'); add('privacy', c.entity_privacy, yes(c.entity_privacy));
      // one mark for each kind of detection, whatever number of entities reports it; the switch of that detection is the sign in its corner
      const slot = (k, id) => { const s = this._st(id); if (!s) return; const m = slots.get(k) || slots.set(k, { fig: k, id, ids: [], title: say(id) }).get(k), v = raw(id); m.ids.push(id); if (v === 'unavailable' || (v === 'unknown' && !/^event\./.test(id) && !m.v)) m.v = v; };
      const ic = S.k === 'ic', own = (t) => (/^fp_/.test(t) ? 'fp' : ic && t !== 'ringing' && isCall(t) ? (/^access_/.test(t) ? 'access' : 'call') : t), dets = list(c.detections), rests = this._rests || (this._rests = {}), rest = (id) => { const t = own(this._detType(id, true)); if (t !== 'object') rests[id] = t; return rests[id] || t; }; // kept: an entity without its attributes stays at its place
      slot('ringing', c.entity_ring || c.entity_last_ring); for (const k of ['motion', 'person', 'package']) slot(k, c[`entity_${k}`]);
      if (ic && c.entity_ring && !dets.includes(c.entity_ring) && rest(c.entity_ring) === 'call') dets.push(c.entity_ring); // one event for the ring and the rest of the call
      for (const id of dets) slot(rest(id), id);
      for (const id of list(c.indicators)) {
        const v = raw(id), k = (ic && this._icKey(id)) || this._key(id) || (/^media_player\./.test(id) ? 'speaker' : ''), d = k.slice(11), t = DET_KEYS[d] || d;
        if (!v) continue;
        if (ic && this._icMark(marks, id, k, v, say(id))) continue;
        if (k.startsWith('detections_') && Object.hasOwn(DETS, t)) { const m = slots.get(t); if (m && m.ids.length) { m.sw = v; m.title += ` · ${say(id)}`; } else slots.set(t, { fig: t, id, ids: [], v: lost(v) ? v : '', sw: lost(v) ? '' : v, title: say(id) }); }
        else if (k === 'doorbell_text') o.msg = v; else { const q = k === 'infrared' ? 'infrared_mode' : k; set[q] = v; add(q, id); }
      }
      if (ic && c.entity_lock && !list(c.indicators).includes(c.entity_lock) && this._st(c.entity_lock)) this._icMark(marks, c.entity_lock, 'lock', raw(c.entity_lock), say(c.entity_lock));
      for (const t of [...all].reverse()) { // the most urgent one last: it wins a shared mark
        const by = dets.find((i) => this._on(i) && this._detType(i) === t), m = slots.get(own(t)) || (by && slots.get(rest(by)));
        if (m) { m.fig = t; m.now = true; m.v = ''; if (by) m.id = by; }
      }
      marks.splice(Math.min(3, marks.filter((m) => /^(rec|night|privacy)$/.test(m.k)).length), 0, ...slots.values());
      const L = set.status_light, ir = set.infrared_mode;
      if (ic) { const t = all.find(onScreen); Object.assign(o, { on: t, say: t && this._t(t.replace(/^lk_/, '')), who: t ? this._who(t, dets) : '' }); if (t && t === all[0]) card.classList.add('onscr'); const by = t && this._by(t, dets); if (by) card.classList.add(by); if (this._on(c.entity_privacy)) card.classList.add('shut'); }
      card.classList.add(...['uv', all.length > 0 && 'hit', lost(raw(c.entity_camera)) && 'nocam', raw(c.entity_camera) === 'unknown' && 'camq', L && `sled-${L}`, ir && `ir-m-${ir.replace(/[^a-z_]/g, '')}`].filter(Boolean));
      card.style.setProperty('--dc', (DETS[all[0]] || DETS.motion)[0]);
      const put = (el, key, s) => { if (el && this[key] !== s) { this[key] = s; el.innerHTML = s; } }, box = this._root.querySelector('.marks');
      put(this._root.querySelector('.sc'), '_sc', UV_SCENE(this._uv, S, o)); box.classList.toggle('many', marks.length > 16); put(box, '_mk', marks.map(markOf).join(''));
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const ids = ['entity_camera', 'entity_image', 'entity_ring', 'entity_last_ring', 'entity_motion', 'entity_person', 'entity_package', 'entity_battery', 'entity_chime', 'entity_lock'].map((k) => c[k]).filter(Boolean);
      const uv = UV_BELLS[c.model], dets = uv ? list(c.detections) : [];
      const online = !(ids.length + dets.length) || ids.some((i) => this._ok(this._st(i)) || (!!uv && /^event\./.test(i) && (this._st(i) || {}).state === 'unknown')) || dets.some((i) => this._st(i) && this._st(i).state !== 'unavailable'); // an event that never fired is « unknown »
      const ringTs = this._ringTimestamp();
      // entity_ring is an event: it alone rings; entity_last_ring may be a « last activity » sensor that also moves on motion
      const ringEv = /^event\./.test(c.entity_ring || '');
      const ic = !!uv && uv.k === 'ic', icIds = ic ? [...new Set([c.entity_ring, ...dets].filter(Boolean))] : dets;
      const recentRing = !ringEv && isFinite(ringTs) && (Date.now() - ringTs) < Number(c.ring_duration ?? 30) * 1000;
      let ringing = online && ((this._on(c.entity_ring) && !(ic && ringEv && this._detType(c.entity_ring) !== 'ringing')) || recentRing);
      const person = online && this._on(c.entity_person);
      const pkg = online && this._on(c.entity_package);
      const motion = online && this._on(c.entity_motion);
      const nightS = this._st(c.entity_night), night = this._ok(nightS) && /^(on|night|nuit|true|ir|dark)$/i.test(String(nightS.state).trim());
      // events and timestamps end by themselves, without a new state: draw again when the first one runs out
      const dur = Number(c.ring_duration ?? 30), left = [c.entity_ring, c.entity_motion, c.entity_person, c.entity_package, ...dets].map((i) => dur - this._eventAge(i)).concat(recentRing ? dur - (Date.now() - ringTs) / 1000 : []).filter((n) => n > 0 && n <= dur + 60);
      clearTimeout(this._evT); this._evT = left.length ? setTimeout(() => { if (this.isConnected && this._hass) this._render(); }, Math.min(...left) * 1000 + 200) : 0;
      let all = uv && online ? this._found(ringing, person, pkg, motion, ic && ringEv ? icIds : dets) : [];
      const priv = !!uv && online && this._on(c.entity_privacy);
      if (ic && online) { all = this._intercom(all, icIds, priv); ringing = all.includes('ringing'); }
      const st = !online ? 'unavailable' : ic && onScreen(all[0] || '') ? all[0] : priv ? 'privacy' : uv ? all[0] || 'idle' : ringing ? 'ringing' : person ? 'person' : pkg ? 'package' : motion ? 'motion' : 'idle';

      const bS = this._st(c.entity_battery), bBin = !!bS && /^binary_sensor\./.test(c.entity_battery), bat = !bBin ? this._num(c.entity_battery) : NaN;
      const lowBat = bBin ? this._on(c.entity_battery) : isFinite(bat) && bat < Number(c.battery_low);
      card.className = `${st}${c.button_action && (c.button_action.action || c.button_action) !== 'none' ? ' bell-act' : ''}${night ? ' night' : ''}${lowBat ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}${c.compact === true ? ' compact' : ''}`;

      if (uv) this._scene(st, priv && !ic ? [] : all, online, night);

      r.getElementById('dbtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('dbbadge'); const who = uv ? this._who(st, icIds) : '', cam = uv && st === 'idle' ? String((this._st(c.entity_camera) || {}).state) : '', says = who ? `${who} · ${this._t(st)}` : this._t(lost(cam) ? cam : st.replace(/^lk_/, '')); // no « ready » while the camera itself does not answer
      badge.textContent = says; if (uv) badge.title = says; badge.style.display = c.show_status === false ? 'none' : '';

      const showVp = c.show_snapshot !== false;
      r.getElementById('dbvp').classList.toggle('hide', !showVp);
      r.getElementById('dbunit').classList.toggle('alone', !showVp);
      const url = showVp ? this._snapUrl() : '';
      const img = r.getElementById('dbimg'), sc = r.getElementById('dbscene');
      if (url) { if (img.getAttribute('src') !== url) img.setAttribute('src', url); img.style.display = ''; sc.style.display = 'none'; }
      else { img.style.display = 'none'; sc.style.display = ''; }

      r.getElementById('dblive').textContent = ringing ? 'RING' : 'LIVE';
      const detIco = { ringing: 'mdi:bell-ring', person: 'mdi:walk', package: 'mdi:package-variant-closed', motion: 'mdi:motion-sensor', ...(uv ? { privacy: 'mdi:eye-off', ...Object.fromEntries(Object.entries(DETS).map(([k, v]) => [k, v[1]])) } : {}) }[st];
      if (detIco) { r.getElementById('dbdi').setAttribute('icon', detIco); r.getElementById('dbdt').textContent = says; }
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
        c.entity_lock && !ic ? ['lock', lockIc, lockLbl, !pulse && !locked] : null,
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
      const V = {
        last_ring: [c.entity_last_ring || c.entity_ring, ago, '', ringing ? 'on' : ''],
        motion: dv('motion', c.entity_motion),
        person: dv('person', c.entity_person),
        package: dv('package', c.entity_package),
        battery: [c.entity_battery, isFinite(bat) ? this._fmt(bat, 0) : this._ok(bS) ? this._t(lowBat ? 'low' : 'ok') : '--', isFinite(bat) ? '%' : '', lowBat ? 'bad' : ''],
        signal: [c.entity_signal, this._fmt(sigN, 0), isFinite(sigN) ? sigU : '', ''],
        chime: [c.entity_chime, this._ok(chimeS) ? (/^(switch|input_boolean)$/.test(c.entity_chime.split('.')[0]) ? this._t(chimeOn ? 'on' : 'off') : String(chimeS.state)) : '--', '', chimeOn ? 'on' : ''],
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
          if (this._c.finish && !UV_BELLS[this._c.model]?.f.includes(this._c.finish)) delete this._c.finish; // not made for the model just chosen
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const uv = UV_BELLS[this._c.model]; // finishes of the chosen model only
      this._form.hass = this._hass; this._form.data = { ...this._c };
      this._form.schema = [
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: (T[window.applianceLang(T, this._c, this._hass)] || T.en).name || T.en.name }, ...Object.entries(UV_BELLS).map(([value, m]) => ({ value, label: m.n }))] } } },
        ...(uv && uv.f.length > 1 ? [{ name: 'finish', default: uv.f[0], selector: { select: { mode: 'dropdown', options: uv.f.map((value) => ({ value, label: UV_FIN[value][0] })) } } }] : []),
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
        ent('entity_battery', ['sensor', 'binary_sensor']),
        ent('entity_charging', ['binary_sensor', 'sensor']),
        ent('entity_signal', ['sensor']),
        ent('entity_chime', ['switch', 'input_boolean', 'select', 'sensor']),
        ent('entity_lock', ['lock', 'switch', 'button', 'input_button', 'script']),
        ent('entity_light', ['light', 'switch', 'input_boolean']),
        ent('entity_night', ['binary_sensor', 'switch', 'sensor']),
        ...(uv ? [ent('entity_recording', ['binary_sensor', 'camera', 'switch', 'input_boolean']), ent('entity_privacy', ['switch', 'binary_sensor', 'input_boolean']), ent('entity_message', ['text', 'select', 'sensor', 'input_text', 'input_select']),
          { name: 'detections', selector: { entity: { multiple: true, domain: ['binary_sensor', 'event'] } } }, { name: 'indicators', selector: { entity: { multiple: true, domain: ['switch', 'select', 'binary_sensor', 'sensor', 'media_player', ...(UV_BELLS[this._c.model].k === 'ic' ? ['lock', 'cover'] : [])] } } }] : []),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('ring_duration', 5, 300, 5, 30, 's'), num('battery_low', 1, 50, 1, 20, '%')] },
        { name: 'confirm_unlock', selector: { boolean: {} }, default: true },
        // grand bouton (serrure, gâche, portail) et bouton rond de la sonnette (#1034)
        { type: 'grid', name: '', schema: [{ name: 'lock_label', selector: { text: {} } }, { name: 'lock_icon', selector: { icon: {} } }] },
        { name: 'button_action', selector: { ui_action: { actions: ['toggle', 'perform-action', 'more-info', 'navigate', 'url', 'none'] } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('compact', false), bool('show_status'), bool('show_snapshot'), bool('show_controls'), ...(uv ? [bool('show_person_name', false)] : []), ...TILES.map(([, , , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => {
        const l = window.applianceLang(T, this._c, this._hass);
        return T[l]?.[`f_${s.name}`] ?? T.en[`f_${s.name}`] ?? window.applianceEditorLabel(s.name, this._hass);
      };
    }
  }
  if (!customElements.get(TAG + '-editor')) register(TAG + '-editor', ApplianceVideoDoorbellCardEditor);

  register(TAG, ApplianceVideoDoorbellCard, {
    name: `Appliance – ${T.en.name} / ${T.fr.name}`,
    names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Видеодомофон / умный дверной звонок: звонок, посетитель, посылка, движение, батарея, снимок с камеры и замок.',
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/video-doorbell.md',
  });
})();

})();
