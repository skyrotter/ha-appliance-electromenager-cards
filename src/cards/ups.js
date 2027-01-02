/* Carte « Onduleur » — custom:appliance-ups-card
 * Prise murale → onduleur tour → box et NAS protégés. Le courant circule dans les câbles ;
 * sur batterie, le secteur s'éteint (éclair barré), l'écran passe à l'orange, l'onduleur bipe
 * et le courant part de la batterie. La batterie visible sur le flanc suit la charge (--bat),
 * la barre de LED suit la charge connectée (--load).
 * États : online, charging, on_battery, low_battery, offline, unavailable. Lit le statut de
 * l'intégration NUT (codes « OL », « OB », « LB », « CHRG », « RB », « OVER » ou texte « Online »,
 * « On Battery »…), un binary_sensor (on = secteur présent) ou, à défaut, la tension d'entrée.
 */
(() => {
  const TAG = 'appliance-ups-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n ups*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  const UF = window.applianceUnifi; // states of the UniFi devices (card-helpers.js)
  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--up-ok:var(--appliance-ok-color,#43a047);--up-warn:#ffa31a;
  --up-alert:var(--appliance-alert-color,#db4437);--up-cold:var(--appliance-cold-color,#2b9af9);--bat:1;--load:0}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.online .badge{background:color-mix(in srgb,var(--up-ok) 22%,transparent);color:var(--up-ok)}
.charging .badge{background:color-mix(in srgb,var(--up-cold) 22%,transparent);color:var(--up-cold)}
.on_battery .badge{background:color-mix(in srgb,var(--up-warn) 22%,transparent);color:var(--up-warn)}
.low_battery .badge,.offline .badge{background:color-mix(in srgb,var(--up-alert) 22%,transparent);color:var(--up-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--up-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(270px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--up-alert)}

/* ---- illustration ---- */
/* courant dans les câbles : depuis le secteur en temps normal, depuis la batterie en coupure */
.cable{fill:none;stroke:#3a4148;stroke-width:4;stroke-linecap:round}
.amp{fill:none;stroke:#ffd43b;stroke-width:2;stroke-linecap:round;stroke-dasharray:4 8;opacity:0;transition:opacity .4s}
.online .amp,.charging .amp{opacity:1;animation:upflow .7s linear infinite}
.on_battery .amp.out,.low_battery .amp.out{opacity:1;stroke:#ff9f1a;animation:upflow 1s linear infinite}
@keyframes upflow{to{stroke-dashoffset:-24}}
.mains{transition:opacity .4s}
.on_battery .mains,.low_battery .mains,.offline .mains{opacity:.35}
.cut{opacity:0;transition:opacity .3s}
.on_battery .cut,.low_battery .cut,.offline .cut{opacity:1}
/* batterie visible sur le flanc */
.batf{transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(var(--bat));transition:transform 1.2s,fill .5s;fill:#43a047}
.lowbat .batf{fill:#e53935}.midbat .batf{fill:#fb8c00}
.charging .batf{animation:upchg 1.6s ease-in-out infinite}
@keyframes upchg{50%{opacity:.55}}
/* écran : vert sur secteur, orange sur batterie, rouge batterie faible */
.lcdbg{fill:#14301c;transition:fill .4s}
.on_battery .lcdbg{fill:#3d2a08}.low_battery .lcdbg{fill:#3d0f0c}.offline .lcdbg{fill:#111}
.lcd{fill:#7dff9a;font:700 11px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle}
.lcds{fill:#7dff9a;font:600 6.5px/1 var(--paper-font-body1_-_font-family,Roboto,sans-serif);text-anchor:middle;opacity:.85}
.on_battery .lcd,.on_battery .lcds{fill:#ffb84d}.low_battery .lcd,.low_battery .lcds{fill:#ff6b5e}.offline .lcd,.offline .lcds{fill:#4a4f56}
.low_battery .lcd{animation:upblink .6s steps(2) infinite}
/* barre de charge connectée : 5 LED allumées selon --load */
.ld{fill:#2b3036}
.ld.on{fill:#43a047}.ld.on.hi{fill:#fb8c00}.ld.on.max{fill:#e53935}
.pwr{fill:#3a4148}
.online .pwr,.charging .pwr{fill:#3ddc5a;filter:drop-shadow(0 0 3px #3ddc5a)}
.on_battery .pwr{fill:#ffb31a;filter:drop-shadow(0 0 3px #ffb31a);animation:upblink 1s steps(2) infinite}
.low_battery .pwr{fill:#ff3b30;animation:upblink .5s steps(2) infinite}
/* bips de l'alarme sur batterie */
.beep{fill:none;stroke:#ffb31a;stroke-width:1.6;stroke-linecap:round;opacity:0}
.on_battery .beep,.low_battery .beep{animation:upbeep 1.2s ease-out infinite}
.low_battery .beep{stroke:#ff3b30;animation-duration:.6s}
.beep:nth-of-type(2){animation-delay:.2s!important}
@keyframes upbeep{0%{opacity:0;transform:translateX(0)}20%{opacity:1}100%{opacity:0;transform:translateX(5px)}}
.dev{transition:opacity .4s}
.offline .dev{opacity:.4}
.devled{fill:#3ddc5a;animation:upblink 1.4s steps(2) infinite}
.devled:nth-of-type(2n){animation-delay:-.5s}
.offline .devled{fill:#4a4f56;animation:none}
@keyframes upblink{50%{opacity:.3}}
.noanim *{animation:none!important}
.ups-range-model.unavailable .devled,.ups-range-model.offline .devled{fill:#4a4f56;animation:none}
.ups-range-model .devled{animation:none}
.ups-range-model .beep{display:none}
svg:has(.br1500) .devled{display:none}
svg:has(.br1500) .dev{opacity:.32}
.ups-range-model .devled,.ups-range-model .amp{display:none}
.ups-range-model .dev{opacity:.28}
.range-charge,.range-load{transform-box:fill-box;transform-origin:left center;transition:transform .45s ease}
.sc-cue{stroke:none}
.charging .sc-cue{stroke:var(--up-ok);animation:sc-charge 1.8s linear infinite}
.on_battery .sc-cue,.low_battery .sc-cue{stroke:var(--up-warn);animation:sc-charge 1.8s linear infinite reverse}
.low_battery .sc-cue{stroke:var(--up-alert)}
@keyframes sc-charge{to{stroke-dashoffset:-12}}
@media(prefers-reduced-motion:reduce){.sc-cue{animation:none!important}}
.range-charge{fill:var(--up-ok);transform:scaleX(var(--bat))}
.on_battery .range-charge{fill:var(--up-warn)}
.low_battery .range-charge{fill:var(--up-alert)}
.range-load{fill:var(--up-cold);transform:scaleX(var(--load))}
.no-load .range-load,.no-charge .range-charge,.unavailable .range-charge,.offline .range-charge,.unavailable .range-load,.offline .range-load{display:none}
.noanim .range-readings *{transition:none}
@media(prefers-reduced-motion:reduce){.range-readings *{transition:none}}
.br1500 .br-level{transition:transform .52s ease}
@media(prefers-reduced-motion:reduce){.br1500 .br-level{transition:none}}
.noanim .br1500 .br-level{transition:none}
.br1500 .lcdbg{fill:#101114}
.br1500 .lcd,.br1500 .lcds{fill:#e6e8ed}
.br-meter{color:#e6e8ed}
.br-level{transform-origin:0 50%;transform-box:fill-box;transform:scaleX(var(--bat))}
.no-charge .br-meter,.unavailable .br-meter,.offline .br-meter{display:none}
.on_battery .br-meter{color:#ffbc63}.low_battery .br-meter{color:#ef6169}
.ups-range-model.unavailable .mains,.ups-range-model.unavailable .dev{opacity:.4}
.ups-range-model.unavailable .cut{opacity:0}
.ups-range-model.unavailable .lcdbg{fill:#17191a}
.ups-range-model.unavailable .lcd,.ups-range-model.unavailable .lcds{fill:#7b7e80}
.ups-range-model.unavailable .ups-state-marker{fill:#777;animation:none}
@media(prefers-reduced-motion:reduce){.ups-range-model *{animation:none!important}}
${UF.css}/* UniFi: blue status light, flashing on battery, red when the battery is low; the charge on five lights or in the battery drawn beside it */
.uf .led{fill:var(--ledc,#2f9bff);filter:drop-shadow(0 0 2px var(--ledc,#2f9bff))}.uf .ledglow{fill:var(--ledc,#2f9bff);opacity:.75;filter:blur(1.6px)}
.uf.on_battery :is(.led,.ledglow){animation:upblink 1s steps(2) infinite}.uf.low_battery :is(.led,.ledglow){--ledc:#ff3b30;animation:upblink .5s steps(2) infinite}
.uf .ld{fill:#c3c9d0}.uf .ld.on{fill:#2f9bff;filter:drop-shadow(0 0 1.5px #2f9bff)}.uf.lowbat .ld.on{fill:#ff3b30}
.uf .batb{fill:none;stroke:var(--secondary-text-color,#8d97a3);stroke-width:2}.uf .batt{fill:var(--secondary-text-color,#8d97a3)}.uf.nobat .batf{opacity:0}
.uf.online .lcdbg,.uf.charging .lcdbg{fill:#0d2f73}.uf.online .lcd,.uf.online .lcds,.uf.charging .lcd,.uf.charging .lcds{fill:#fff}.ufs .lcdbg{fill:#080b13!important}.ufs .lcd,.ufs .lcds{display:none}
.body{transition:filter .4s}.lost .body{filter:saturate(.6) brightness(.85)}.lit.lit .body{filter:none}.uf-gone .body{filter:grayscale(1) brightness(.62)}.lost .sock.sock.sock{opacity:.35}.lost .mains{opacity:.35}.lost .dev{opacity:.4}.lost .devled{fill:#4a4f56;animation:none}.lost .batf{opacity:.35}
.tw .cable{stroke:#3b4046;stroke-width:2.2}.tw .amp{stroke-width:1.1}.upsh{fill:#000;opacity:.55;filter:blur(1.6px)}.upsh.soft{opacity:.2;filter:blur(5px)}.tw .ld{fill:#c9cfd3}.tw .ledglow{filter:blur(2.6px);opacity:.38}
/* off the network: case dark, lights and screen out, red cross */
.dead.dead :is(.body,.btn){filter:saturate(.5) brightness(.36)}.dead.dead.dead.dead :is(.led,.ledglow,.ld,.mini,.pct){opacity:0!important;animation:none!important}.dead .batf,.dead .dev,.dead .sock.sock.sock.sock{opacity:.16}
/* UPS 2U and 2U Pro; the screen of the Pro stands larger above it */
.rk .cable{stroke:#3b4046;stroke-width:2.6}.rk .amp{stroke-width:1.3}.rk .ledglow{filter:blur(1.8px)}.sock.sock .hit{fill:transparent;stroke:none!important}
.pct{fill:none}.uprs{--fg:#fff;--bar:#2f7dff}.on_battery .uprs{--fg:#ffb84d;--bar:#ff9f1a}.low_battery .uprs{--fg:#ff6b5e;--bar:#ff3b30}.uprs text{fill:var(--fg)!important;text-anchor:end;font-family:system-ui,-apple-system,sans-serif}.uprs .lcd{font-size:15.5px}.uprs .lcds{font-size:8.4px;opacity:1}.uprs .lcds.st{text-anchor:start}
.uf .uprs .lcdbg{fill:url(#upscr)}.uf.on_battery .uprs .lcdbg{fill:#2b1c05}.uf.low_battery .uprs .lcdbg{fill:#37100c}.ufs .uprs .lcdbg{fill:#080b13!important}.uprs .batb{stroke:var(--fg);stroke-width:1.3}.uprs .batt{fill:var(--fg)}.uprs .batf{transform-origin:0 50%;transform:scaleX(var(--bat))}
.uprs .trk{fill:#35355f}.uprs .lbar{fill:var(--bar);transform-origin:7px 0;transform:scaleX(var(--load,0));transition:transform .8s}.nold .uprs .ldl{opacity:0}.nobat .uprs .ubat{opacity:.35}
.tl .t{fill:none;stroke:#4d4d80;stroke-width:.8}.sock.tl.on .t{fill:#1a6dff;stroke:none}.sock.tl.off .t{fill:#33335c;stroke:none}.sock.tl.gone .t{stroke-dasharray:none}.sock.tl.tl path{stroke:none;fill:#fff}.sock.tl.tl:is(.off,.gone) path{fill:#a9abc8}.uprs .tl text{fill:#fff!important;opacity:.75;font-size:5.6px;text-anchor:start}
.ufs .uprs :is(.tls,.rd,.ldl){opacity:.2}.dead .uprs :is(.tls,.rd,.ldl),.uf-gone .uprs :is(.tls,.rd,.ldl){opacity:0}
/* USP PDU Pro: the outlets above and on the case */
.pd .led{fill:none;stroke:var(--ledc,#3d6be0);stroke-width:.6}.pscr{transition:opacity .4s}.dead .pscr,.uf-gone .pscr{opacity:0}
.pd .uprs .lcd{text-anchor:start}.pd .uprs .lbar{transform-box:fill-box;transform-origin:0 50%}.over .pd .uprs{--bar:#ff3b30}.over .pd .uprs .lcd{fill:#ff8a80!important}
.pd .uprs .tl text{font-size:7.6px;font-weight:600;opacity:.95}.pd .uprs .tl .pw{font-size:6.6px;text-anchor:middle;opacity:1}.pd .sock.tl.off .t{fill:#34364f}.pd .sock.tl.pow .t{fill:#c97800}.pd .sock.tl.gone .t{stroke-dasharray:2 1.6}.pd .sock.tl.off text{opacity:.6!important}
.free{opacity:.3}.free .hit{fill:none}.free .t{fill:none;stroke:#4d4d80;stroke-width:.8}.free path{fill:#a9abc8}.free text{font:600 7.6px/1 system-ui,-apple-system,sans-serif;text-anchor:start!important}
.sock.cs .rim{fill:none;stroke-width:1.5}.sock.cs.on .rim{fill:none;stroke:#2f8dff}.sock.cs.on.pow .rim{stroke:#ffa31a}.sock.cs.off .rim{stroke:none;fill:#8c8c8c;fill-opacity:.42}.sock.cs.gone .rim{stroke:#d5d5d5;stroke-width:1.1;stroke-dasharray:3 2.4}.sock.cs .no{stroke:#ff4b3e;stroke-width:2.4}
.dead.dead .pd .sock.cs.cs.cs,.uf-gone .pd .sock.cs.cs.cs{opacity:0}
/* the line of the warnings is kept when there is nothing to say: the card never changes height */
.alert.line{display:block;height:17px;line-height:17px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.sock{cursor:pointer}.sock rect{fill:none;stroke:#8d97a3;stroke-width:1.3}.sock path{fill:none;stroke:#8d97a3;stroke-width:1.4;stroke-linecap:round}
.sock.on rect{fill:color-mix(in srgb,#2fbf5b 28%,transparent);stroke:#2fbf5b}.sock.on path{stroke:#2fbf5b}.sock .use{fill:none;stroke:none}.sock.on.pow .use{fill:#ffb31a}
.sock .no{display:none}.sock.off .no{display:inline;stroke:var(--up-alert)}.sock.gone{opacity:.5}.sock.gone rect{stroke-dasharray:2 1.6}
`;

  /* UniFi UPS (Ubiquiti), all from the front: the tower, see TOWER, and the 2U models (442.4 × 87.4 mm), see RACK. The USP PDU Pro has no battery: see PDU.
     Without a screen or lights for it on the case, the charge is shown by the battery beside the UPS */
  const hidden = '<g style="display:none"><text id="uplcd">--</text><text id="uplcds">UPS</text></g>';
  const UNIFI = {
    unifi_ups_tower: { label: 'UniFi UPS Tower', tower: true },
    unifi_ups_2u: { label: 'UniFi UPS 2U', rack: true }, unifi_ups_2u_pro: { label: 'UniFi UPS 2U Pro', rack: true, pro: true },
    unifi_usp_pdu_pro: { label: 'UniFi USP PDU Pro', rack: true, pdu: true, also: ['usppdup', 'pdupro', 'powerdistributionpro'] },
  };
  const ufKey = (m) => { const n = String(m || '').toLowerCase().replace(/[^a-z0-9]/g, '').replace(/^unifi/, ''); return Object.keys(UNIFI).find((k) => k.replace(/^unifi|_/g, '') === n || (UNIFI[k].also || []).includes(n)); };
  const sockets = (n, x, y, cols, k = 1) => Array.from({ length: n }, (_, i) => `<g class="sock" data-i="${i}" transform="translate(${x + (i % cols) * 13.6 * k} ${y + Math.floor(i / cols) * 14 * k})${k === 1 ? '' : ` scale(${k})`}"><title></title><rect class="hit" x="-1" y="-1.2" width="13.6" height="14"/><rect width="11.6" height="11.6" rx="2.6"/><path d="M4 3.4V6M7.6 3.4V6M5.8 8.4V8.5"/><circle class="use" cx="10.4" cy="1.2" r="2.3"/><path class="no" d="M1.5 10.1L10.1 1.5"/></g>`).join('');
  /* UniFi UPS Tower, from the front: 99 × 288 mm, corners of 16 mm. Its two front edges are cut and hollowed, with three air slots in each hollow; a seam below the panel with
     the button. Ring around the button: state of the device; five points below it: the charge. In mm */
  const TOWER = () => {
    const H = 288, slots = [[25, 95], [104, 183], [192, 262]], shape = (x0, x1, r, q) => `M${x0} ${q}C${x0} ${q * .38} ${x0 + r * .38} 0 ${x0 + r} 0H${x1 - r}C${x1 - r * .38} 0 ${x1} ${q * .38} ${x1} ${q}V${H - q}C${x1} ${H - q * .38} ${x1 - r * .38} ${H} ${x1 - r} ${H}H${x0 + r}C${x0 + r * .38} ${H} ${x0} ${H - q * .38} ${x0} ${H - q}Z`;
    const side = `<path d="M1.6 271V19.6A3 3 0 0 1 7.4 19.6V271A2.9 2.9 0 0 1 1.6 271Z" fill="url(#uphol)"/><path d="M1.6 271V19.6A3 3 0 0 1 4.5 16.8" fill="none" stroke="#a3a8aa" stroke-width=".5"/><path d="M7.4 20V271" stroke="#fff" stroke-width=".5"/>${slots.map(([a, b]) => `<rect x="3.1" y="${a - .3}" width="3.1" height="${b - a + .6}" rx="1.5" fill="#cfd3d4"/><rect x="3.4" y="${a}" width="2.5" height="${b - a}" rx="1.25" fill="#8d9294"/><rect x="3.4" y="${a}" width="2.5" height="${b - a}" rx="1.25" fill="url(#uphex)"/>`).join('')}`;
    return `<g class="body"><defs><pattern id="uphex" width="1.7" height="1.9" patternUnits="userSpaceOnUse" x="3.8"><path d="M.5 .1L.95 .35V.95L.5 1.2L.05 .95V.35ZM1.35 1.05L1.8 1.3V1.9H.9V1.3ZM1.35 -.85L1.8 -.6V0L1.35 .25L.9 0V-.6Z" fill="#1d2022"/></pattern>
   <linearGradient id="upbd" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#c3c7c8"/><stop offset=".02" stop-color="#e0e3e4"/><stop offset=".5" stop-color="#dfe2e3"/><stop offset=".97" stop-color="#cfd3d3"/><stop offset="1" stop-color="#adb2b2"/></linearGradient><linearGradient id="uppl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8f9"/><stop offset=".33" stop-color="#f2f4f6"/><stop offset=".36" stop-color="#eff1f3"/><stop offset=".9" stop-color="#f1f3f4"/><stop offset="1" stop-color="#f7f8f9"/></linearGradient>
   <linearGradient id="uphol" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b9bebf"/><stop offset=".03" stop-color="#dadddd"/><stop offset=".9" stop-color="#dfe2e2"/><stop offset="1" stop-color="#fff"/></linearGradient><radialGradient id="updish" cx=".42" cy=".36" r=".7"><stop offset="0" stop-color="#e6eaec"/><stop offset=".7" stop-color="#f8f9f9"/><stop offset="1" stop-color="#fff"/></radialGradient></defs>
   <path d="${shape(0, 99, 17, 17)}" fill="url(#upbd)"/><path d="${shape(3.3, 95.7, 15.5, 18)}" fill="url(#uppl)"/>${side}<g transform="translate(99 0) scale(-1 1)">${side}</g><path d="${shape(.2, 98.8, 17, 17)}" fill="none" stroke="#a9aeb0" stroke-width=".4" opacity=".8"/>
   <path d="M7.6 99.6H91.4V101.8H7.6Z" fill="#fdfdfd"/><path d="M7.6 102.1H91.4" stroke="#b4b9bb" stroke-width=".6"/><path d="M0 99.8L7.6 99.3H91.4L99 99.8" fill="none" stroke="#7f8588" stroke-width=".45"/>
   <g fill="none" stroke="#a3a9ad" transform="translate(49.5 268) scale(.68) translate(-53 -268)"><path d="M45.8 265.6H44.8A1.2 1.2 0 0 0 43.6 266.8V269.2A1.2 1.2 0 0 0 44.8 270.4H45.6M49.6 265.6H50.6A1.2 1.2 0 0 1 51.8 266.8V269.2A1.2 1.2 0 0 1 50.6 270.4H49.4M52.9 267V269" stroke-width=".7" transform="translate(-1.6 0)"/><path d="M46.6 265.2L44.6 268.2H47.4L45.6 270.8" stroke-width=".6"/><text x="52.6" y="270.2" fill="#a3a9ad" stroke="none" style="font:500 5.4px/1 system-ui,-apple-system,sans-serif">UPS</text></g></g>
  <g class="btn" transform="translate(49.5 48.7)"><path class="ledglow" fill-rule="evenodd" d="M-12.4 0a12.4 12.4 0 1 0 24.8 0a12.4 12.4 0 1 0 -24.8 0ZM-7.5 0a7.5 7.5 0 1 1 15 0a7.5 7.5 0 1 1 -15 0Z"/><circle r="9.4" fill="#d5dadc"/><circle class="led" r="8.6" style="fill:none;stroke:var(--ledc,#2f9bff);stroke-width:1.35"/><circle r="7.9" fill="url(#updish)"/><path d="M0 -3V.2M-1.9 -1.8A2.7 2.7 0 1 0 1.9 -1.8" fill="none" stroke="#a9aeb2" stroke-width=".7" stroke-linecap="round"/></g>
  <g id="upleds">${[-2, -1, 0, 1, 2].map((i) => `<circle class="ld" cx="${49.5 + i * 4.2}" cy="78.4" r="1"/>`).join('')}</g>${hidden}`;
  };
  // the tower and, small beside it: the socket, the battery, the outlets and the devices it protects
  const tower = (label, n) => {
    const S = .715, X = 57, Y = 8;
    return `
<svg viewBox="0 0 270 226" role="img" aria-label="${esc(label)}" class="tw" text-rendering="geometricPrecision">
 <ellipse class="upsh soft" cx="${X + 49.5 * S}" cy="214" rx="40" ry="4.4"/><ellipse class="upsh" cx="${X + 49.5 * S}" cy="213.8" rx="27" ry="1.5"/>
 ${wire('M246 52V66Q246 74 238 74H120')}${wire('M120 184H170Q178 184 178 188V188Q178 192 184 192H199', true)}${wire('M120 178H176Q184 178 184 184V199Q184 206 191 206H240Q246 206 246 200V196', true)}
 <g class="mains"><rect x="233" y="20" width="26" height="32" rx="4.5" fill="#eef1f4" stroke="#b9c1c8"/><circle cx="246" cy="36" r="8.6" fill="#dfe4e8" stroke="#b9c1c8" stroke-width=".8"/><circle cx="242.8" cy="36" r="1.5" fill="#5b636b"/><circle cx="249.2" cy="36" r="1.5" fill="#5b636b"/></g><g class="cut"><path d="M235 50L257 22" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></g>
 <g class="ubat"><rect class="batt" x="205" y="20" width="7" height="3.4" rx="1"/><rect class="batb" x="200" y="23" width="17" height="29" rx="3"/><rect class="batf" x="202.4" y="25.4" width="12.2" height="24.2" rx="1.4"/></g>
 <g transform="translate(204 86)">${sockets(n, 0, 0, 4)}</g>
 <g class="dev"><path d="M202 184V175M224 184V175" stroke="#9aa3ab" stroke-width="1.5" stroke-linecap="round"/><rect x="197" y="184" width="32" height="12" rx="2.6" fill="#e6e9ec" stroke="#aeb6bd" stroke-width=".8"/>${[202, 206, 210].map((x) => `<circle class="devled" cx="${x}" cy="190" r="1.1"/>`).join('')}</g>
 <g class="dev"><rect x="236" y="164" width="22" height="32" rx="2.6" fill="#2f343a" stroke="#6a727a" stroke-width=".8"/>${[168, 175.5, 183].map((y) => `<rect x="239" y="${y}" width="16" height="5.4" rx="1" fill="#444b53"/><circle class="devled" cx="252.4" cy="${y + 2.7}" r=".9"/>`).join('')}</g>
 <g transform="translate(${X} ${Y}) scale(${S})">${TOWER()}</g><g transform="translate(-20 -6)"><path class="beep" d="M150 48 q5 6 0 12"/><path class="beep" d="M155 44 q7 10 0 20"/></g>${UF.chip(X + 88 * S, 17, X + 11 * S, 17, .85)}
</svg>`;
  };
  /* UniFi UPS 2U and 2U Pro, from the front, in mm: cut upper edge, a light strip with five air openings, grey strip with five more at the foot; button in a ring of light.
     The Pro has a touch screen of 91 × 22 mm in the middle */
  const RACK = (pro) => {
    const slot = [20.9, 102, 183.1, 264.2, 345.3], c = pro ? ['#d6d6d6', '#cbcbcb', '#8f8f8f', '#7f7f7f', '#fbfbfb', '#a2a2a2', '#1fa4ff'] : ['#bfbfbf', '#b0b0b0', '#787878', '#6b6b6b', '#dedede', '#8a8a8a', '#5080ff'];
    return `<g class="body"><defs><linearGradient id="upk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[1]}"/><stop offset=".2" stop-color="${c[0]}"/><stop offset=".95" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient><linearGradient id="upkt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[2]}"/><stop offset="1" stop-color="${c[3]}"/></linearGradient><linearGradient id="upks" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c[5]}"/><stop offset=".45" stop-color="#8a8a8a"/><stop offset="1" stop-color="#5a5a5a"/></linearGradient><linearGradient id="upkd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3a3a" stop-opacity="0"/><stop offset=".45" stop-color="#2a2a2a"/><stop offset="1" stop-color="#0c0c0c"/></linearGradient><linearGradient id="upkf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a4a4a"/><stop offset=".45" stop-color="#8d8d8d"/><stop offset="1" stop-color="#cdcdcd"/></linearGradient><linearGradient id="upkb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a4a4a4"/><stop offset="1" stop-color="#dddddd"/></linearGradient><linearGradient id="upke" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a4a4a" stop-opacity=".75"/><stop offset=".004" stop-color="#4a4a4a" stop-opacity="0"/><stop offset=".996" stop-color="#4a4a4a" stop-opacity="0"/><stop offset="1" stop-color="#4a4a4a" stop-opacity=".75"/></linearGradient></defs>
   <path d="M2.6 0H439.8Q440.8 0 441 .9L442.4 4.6V85.4Q442.4 87.4 440.4 87.4H2Q0 87.4 0 85.4V4.6L1.4 .9Q1.6 0 2.6 0Z" fill="url(#upk)"/>
   <path d="M2.6 0H439.8Q440.8 0 441 .9L442.2 4H430.8C427.6 3 424.6 2.2 421.4 2.2H21C17.8 2.2 14.8 3 11.6 4H.2L1.4 .9Q1.6 0 2.6 0Z" fill="url(#upkt)"/><path d="M.4 4.5H11.8M430.6 4.5H442" stroke="#fff" stroke-width=".9" opacity=".85"/>
   <path d="M11.6 4.2C14.8 3 17.8 2.2 21 2.2H421.4C424.6 2.2 427.6 3 430.8 4.2C427.6 9.6 424.2 11.7 420.4 11.7H22C18.2 11.7 14.8 9.6 11.6 4.2Z" fill="${c[4]}"/><path d="M22 11.8H420.4" stroke="#8d8d8d" stroke-width=".3" opacity=".6"/>
   ${slot.map((x) => `<rect x="${x}" y="4.2" width="76.7" height="5.6" rx="2.8" fill="url(#upks)"/><path d="M${x + 4.8} 9.8V7.2H${x + 72}V9.8Z" fill="url(#upkd)"/>${[27.4, 50.3].map((d) => `<path d="M${x + d - .5} 9.8L${x + d - .15} 7.4H${x + d + .15}L${x + d + .5} 9.8Z" fill="#b5b5b5"/>`).join('')}<path d="M${x + 2.6} 4.3H${x + 74}" stroke="#5a5a5a" stroke-width=".25"/>`).join('')}
   <path d="M11.6 81.6C14.8 77 18.2 75 22 75H420.4C424.2 75 427.6 77 430.8 81.6V84.2H11.6Z" fill="${pro ? '#969696' : '#8b8b8b'}"/><path d="M22 75H420.4" stroke="#6f6f6f" stroke-width=".35"/>${slot.map((x) => `<rect x="${x}" y="76.9" width="76.7" height="5.6" rx="2.8" fill="url(#upkf)"/><path d="M${x + 3} 82.4H${x + 73.7}" stroke="#e2e2e2" stroke-width=".35"/>`).join('')}
   <path d="M0 81.7H11.6C14.8 83.4 17.8 84.2 21 84.2H421.4C424.6 84.2 427.6 83.4 430.8 81.7H442.4V85.4Q442.4 87.4 440.4 87.4H2Q0 87.4 0 85.4Z" fill="url(#upkt)"/><path d="M.3 81.6H11.6" stroke="#fff" stroke-width=".35" opacity=".5"/><path d="M0 4.6H442.4V86H0Z" fill="url(#upke)"/>
   <circle cx="20.8" cy="43.1" r="8.7" fill="#777"/><circle cx="20.8" cy="43.1" r="8.5" fill="#d3d3d3"/><circle cx="20.8" cy="43.1" r="6.9" fill="url(#upkb)"/><path d="M14.2 45A6.9 6.9 0 0 0 27.4 45" fill="none" stroke="#fff" stroke-width=".4"/><path d="M20.8 40.2V43.2M18.9 41.3A2.8 2.8 0 1 0 22.7 41.3" fill="none" stroke="#6d6d6d" stroke-width=".75" stroke-linecap="round"/>
   <g fill="none" stroke="#7f7f7f" stroke-width=".45"><path d="M34.7 41.3H33.6A.9 .9 0 0 0 32.7 42.2V44A.9 .9 0 0 0 33.6 44.9H34.2M37 41.3H37.9A.9 .9 0 0 1 38.8 42.2V44A.9 .9 0 0 1 37.9 44.9H36.5M39.5 42.4V43.8"/><path d="M36.2 40.9L34.4 43.3H36.6L35 45.5" stroke-width=".4"/></g><text x="40.9" y="44.3" fill="#7f7f7f" style="font:600 3.4px/1 system-ui,-apple-system,sans-serif">UPS${pro ? '<tspan font-weight="400"> Pro</tspan>' : ''}</text>
   ${pro ? '<rect x="174.7" y="31.6" width="91.7" height="23" rx="2.8" fill="#f1f1f1"/><rect x="175" y="31.9" width="91.1" height="22.4" rx="2.5" fill="#131318"/>' : ''}</g>
  ${pro ? '<g class="mini uprs" transform="translate(175 31.9) scale(.39956 .4)"></g>' : ''}<path class="ledglow" fill-rule="evenodd" d="M10.6 43.1a10.2 10.2 0 1 0 20.4 0a10.2 10.2 0 1 0 -20.4 0ZM14 43.1a6.8 6.8 0 1 1 13.6 0a6.8 6.8 0 1 1 -13.6 0Z"/><circle class="led" cx="20.8" cy="43.1" r="7.7" style="fill:none;stroke:var(--ledc,${c[6]});stroke-width:1.6"/>`;
  };
  /* USP PDU Pro, from the front, in mm: 2U with its ears, 482.6 × 87.4. Outlets 1 to 4 are USB-C, 5 to 16 the row lying on its side, 17 to 20 stand below it; three network ports, reset.
     at: number of each outlet in the list of the card; the frame around an outlet on the case shows its state, see also PDUSVG */
  const PDU = (at) => {
    const row = Array.from({ length: 12 }, (_, i) => 71.8 + i * 27.52), low = [85.2, 177, 268.3, 360.1], usb = [[29.8, 8.4], [29.8, 25], [43.8, 8.4], [43.8, 25]], jack = 'M2.1 9.9V4H4.9V2.2L6 .9H9.4L10.6 2.2V4H14V9.9Z';
    const hole = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#010101"/><path d="M${x + .3} ${y + h + .3}H${x + w + .4}V${y + .5}" fill="none" stroke="#7d7d7d" stroke-width=".8"/>`, slot = (x, y) => `M${x + 3.55} ${y}H${x + 8.45}A3.55 3.55 0 0 1 ${x + 8.45} ${y + 7.1}H${x + 3.55}A3.55 3.55 0 0 1 ${x + 3.55} ${y}Z`;
    const print = (x, y, n) => `<text x="${x - .6}" y="${y}" text-anchor="end">${n}</text><circle cx="${x + 1.9}" cy="${y - 1.15}" r="1.35" fill="none" stroke="#4a4a4a" stroke-width=".4"/><path d="M${x + 1.9} ${y - 2.9}V${y - 1.1}" stroke="#3c3c3c" stroke-width=".5"/>`;
    const face = (x, y, i, body) => `<rect x="${x}" y="${y}" width="27.3" height="27.4" rx=".9" fill="#030303"/><path d="M${x + .4} ${y + 26.6}V${y + .5}H${x + 26.6}" fill="none" stroke="#6c6c6c" stroke-width=".7"/><rect x="${x + .8}" y="${y + .9}" width="25.4" height="25.6" fill="url(#uppo)"/><g transform="translate(${x} ${y})">${body}</g>`;
    const lying = `${hole(3.4, 5, 9.3, 4.6)}${hole(2.6, 17.8, 10.7, 4.5)}<path d="M23.4 9.8H20A3.85 3.85 0 0 0 20 17.5H23.4Z" fill="#010101"/><path d="M19.6 17.8H23.7V10.2" fill="none" stroke="#8c8c8c" stroke-width=".8"/>`, upright = `${hole(5.6, 2.9, 3.4, 10)}${hole(18.2, 3.7, 3.5, 8.4)}<path d="M10.3 23.2V19.8A3.45 3.45 0 0 1 17.2 19.8V23.2Z" fill="#010101"/><path d="M10.6 23.5H17.5V18.8" fill="none" stroke="#8c8c8c" stroke-width=".8"/>`;
    const rj = (x, y, flip) => `<g transform="translate(${x} ${y})${flip ? ' translate(0 11) scale(1 -1)' : ''}"><path d="${jack}" fill="#020202"/><path d="M10.9 1V3.7H14.5V9.8" fill="none" stroke="#c9c9c9" stroke-width=".45"/><rect x="11.8" y=".7" width="3.2" height="1.3" rx=".3" fill="#dedede"/></g>`;
    const mark = (n, x, y, w, h, X, Y, W, H, r) => { const i = at.indexOf(n); return i < 0 ? '' : `<g class="sock cs" data-c="cs " data-i="${i}"><title></title><rect class="hit" x="${X}" y="${Y}" width="${W}" height="${H}"/><rect class="rim" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>${n > 4 ? `<circle class="use" cx="${x + w - 3.6}" cy="${y + 3.6}" r="2.6"/>` : ''}<path class="no" d="M${x + w * .14} ${y + h * .86}L${x + w * .86} ${y + h * .14}"/></g>`; };
    return `<g class="body"><defs><linearGradient id="uppb" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="482.6" y2="0"><stop offset="0" stop-color="#b4b4b4"/><stop offset=".29" stop-color="#b1b1b1"/><stop offset=".51" stop-color="#a7a7a7"/><stop offset=".71" stop-color="#8d8d8d"/><stop offset=".84" stop-color="#777"/><stop offset="1" stop-color="#5d5d5d"/></linearGradient><linearGradient id="uppo" gradientUnits="userSpaceOnUse" x1="70" y1="0" x2="402" y2="0"><stop offset="0" stop-color="#363636"/><stop offset=".5" stop-color="#2a2a2a"/><stop offset="1" stop-color="#171717"/></linearGradient><radialGradient id="upps" cx=".5" cy=".5" r=".72"><stop offset="0" stop-color="#0d0a6e"/><stop offset=".55" stop-color="#05023a"/><stop offset="1" stop-color="#060114"/></radialGradient></defs>
   <path fill-rule="evenodd" d="M2.5 0H17.6V87.4H2.5A2.5 2.5 0 0 1 0 84.9V2.5A2.5 2.5 0 0 1 2.5 0Z${slot(2.5, 1.8)}${slot(2.5, 78.5)}M465 0H480.1A2.5 2.5 0 0 1 482.6 2.5V84.9A2.5 2.5 0 0 1 480.1 87.4H465Z${slot(468, 1.8)}${slot(468, 78.5)}" fill="url(#uppb)"/><path d="M.4 84V3.2M3 .3H17.4M465.4 .3H479.6" stroke="#fff" stroke-width=".4" opacity=".35"/>
   <rect x="17.4" y=".3" width="2.2" height="86.9" fill="#444"/><rect x="19.4" y=".4" width="443" height="87" fill="url(#uppb)"/><path d="M19.8 .8H462" stroke="#5f5f5f" stroke-width=".7" opacity=".7"/><path d="M19.7 87V1.4" stroke="#d2d2d2" stroke-width=".5"/><path d="M19.4 87.1H462.4" stroke="#4d4d4d" stroke-width=".8"/><rect x="462" y=".4" width="1.7" height="87" fill="#232323"/><rect x="463.7" y=".3" width="1.6" height="86.9" fill="#8f8f8f"/>
   ${usb.map(([x, y]) => `<rect x="${x}" y="${y}" width="3.9" height="9.5" rx="1.95" fill="#4c4c4c"/><path d="M${x + 3.9} ${y + 2.4}V${y + 7.5}A1.95 1.95 0 0 1 ${x + 1.2} ${y + 9.4}" fill="none" stroke="#e0e0e0" stroke-width=".4"/><rect x="${x + 1.25}" y="${y + 1.3}" width="2.3" height="7.1" rx="1.1" fill="#a2a2a2"/><rect x="${x + 2.05}" y="${y + 2.1}" width=".85" height="5.5" rx=".4" fill="#585858"/>`).join('')}
   ${row.map((x) => face(x, 8.1, 0, lying)).join('')}${low.map((x) => face(x, 52.1, 0, upright)).join('')}
   <g fill="#4a4a4a" style="font:500 3.2px/1 system-ui,-apple-system,sans-serif">${usb.map(([x, y], i) => `<text x="${x - 1.5}" y="${y + 5.9}" text-anchor="end">${i + 1}</text>`).join('')}${row.map((x, i) => print(x + 13.6, 40, i + 5)).join('')}${low.map((x, i) => print(x + 13.6, 84, i + 17)).join('')}<text x="36.2" y="82.6" text-anchor="middle" style="font-size:3px"><tspan font-weight="700">USP</tspan><tspan fill="#666"> PDU Pro</tspan></text><g fill="#333">${[[51.6, 22], [84, 23]].map(([y, n]) => `<text x="430.8" y="${y}" text-anchor="end">${n}</text><circle cx="433.3" cy="${y - 1.15}" r="1.6"/>`).join('')}<text x="409.6" y="84" text-anchor="middle">21</text><circle cx="447.6" cy="82.8" r=".95" fill="#111"/><text x="450" y="83.9" style="font-size:2.9px">RESET</text></g></g>
   <circle cx="432.9" cy="21.9" r="2.1" fill="#0a0a0a"/><path d="M431.7 27.9V26.6A1.2 1.2 0 0 1 434.1 26.6V27.9" fill="none" stroke="#3c3c3c" stroke-width=".7"/>
   <rect x="401.2" y="65.4" width="16.7" height="13.6" fill="#a0a0a0" stroke="#4e4e4e" stroke-width=".5"/>${rj(401.7, 66.1)}<rect x="424.3" y="53.5" width="17.2" height="25.9" fill="#8f8f8f"/><path d="M424.5 79.4V53.6H441.4" fill="none" stroke="#111" stroke-width=".7"/><path d="M424.6 79.4H441.5V54" fill="none" stroke="#505050" stroke-width=".5"/>${rj(424.9, 53.9)}${rj(424.9, 68.2, true)}
   <rect x="24.6" y="54.2" width="23.2" height="23.3" rx="1.8" fill="#04010f"/></g><g class="pscr"><rect class="scr" x="24.6" y="54.2" width="23.2" height="23.3" rx="1.8" fill="url(#upps)"/><path class="led" d="M36.2 54.4V60.1M36.2 71.5V77.3M24.8 65.8H30.5M41.9 65.8H47.6M30.5 65.8A5.7 5.7 0 1 1 41.9 65.8A5.7 5.7 0 1 1 30.5 65.8"/><g class="ic" fill="#fff"><circle cx="36.2" cy="65.8" r="2.8"/><rect x="27.4" y="56.8" width="4" height="3.7" rx=".9"/><path d="M41.4 58.2L43 56.9H44.4L45 58H45V60.6H41.4Z"/><circle cx="29.4" cy="72.8" r="2"/><circle cx="43.2" cy="72.8" r="2"/></g><g fill="#1a2bb0"><path d="M28.4 58.8A1.05 1.05 0 0 1 30.4 58.8V59.3H28.4Z"/><circle cx="29.4" cy="72.8" r="1.15"/><circle cx="43.2" cy="72.8" r="1.15" fill="#39a9c9"/></g></g>
   ${row.map((x, i) => mark(i + 5, x + .7, 8.8, 25.9, 26, x, .4, 27.52, 43.6, 1.2)).join('')}${low.map((x, i) => mark(i + 17, x + .7, 52.8, 25.9, 26, x - 8, 44.4, 43.3, 42.6, 1.2)).join('')}${usb.map(([x, y], i) => mark(i + 1, x - .7, y - .7, 5.3, 10.9, x - 5.1, i % 2 ? 21.5 : 4.8, 14, 16.7, 2.6)).join('')}`;
  };
  const wire = (d, out) => `<path class="cable" d="${d}"/><path class="amp${out ? ' out' : ''}" d="${d}"/>`;
  /* USP PDU Pro: above the case all its outlets again by number, large enough to read and to press (25 px on a phone); its power against the limit beside them.
     Without outlets in the list only the power is there */
  const PDUSVG = (label, at) => {
    const tile = (n) => { const i = at.indexOf(n), x = 1.7 + (n < 5 ? n - 1 : n < 15 ? n - 5 : n - 15) * 25.1, y = n < 5 ? 2.5 : n < 15 ? 29.5 : 56.5; return `<g class="${i < 0 ? 'free' : 'sock tl'}"${i < 0 ? '' : ` data-i="${i}"`} transform="translate(${x} ${y})"><title></title><rect class="hit" x="-.7" y="-1.2" width="25.1" height="27"/><rect class="t" x=".2" y=".2" width="23.4" height="24.2" rx="2.4"/>${n < 5 ? '<path fill-rule="evenodd" d="M7.3 14.2A2.7 2.7 0 0 1 10 11.5H15A2.7 2.7 0 0 1 15 17.9H10A2.7 2.7 0 0 1 7.3 15.2ZM10 13.6A1.1 1.1 0 0 0 10 15.8H15A1.1 1.1 0 0 0 15 13.6Z" transform="translate(.4 1.6)"/>' : '<path d="M14.4 3H15.9V7H14.4ZM19 3H20.5V6.6H19ZM16.3 8.6H18.6V11.6H16.3Z"/>'}<text x="2.2" y="10">${n}</text>${n < 5 ? '' : '<text class="pw" x="11.9" y="21.4"></text>'}</g>`; };
    return `
<svg viewBox="0 0 270 170" role="img" aria-label="${esc(label)}" class="rk pd" text-rendering="geometricPrecision">
 <ellipse class="upsh soft" cx="135" cy="160" rx="126" ry="4"/><ellipse class="upsh" cx="135" cy="158.4" rx="129" ry="1.3"/>
 <g class="uprs" transform="translate(8 9)"><defs><linearGradient id="upscr" x1="0" y1="0" x2="1" y2=".35"><stop offset="0" stop-color="#14163a"/><stop offset=".55" stop-color="#03034c"/><stop offset="1" stop-color="#020225"/></linearGradient></defs><rect x="-1.4" y="-1.4" width="256.8" height="87.3" rx="7" fill="#7d8289" opacity=".6"/><rect class="lcdbg" width="254" height="84.5" rx="6"/>
  <g class="tls">${at.length ? Array.from({ length: 20 }, (_, i) => tile(i + 1)).join('') : ''}</g><g${at.length ? '' : ' transform="translate(-51 13)"'}><g class="rd"><text class="lcd" id="uplcd" x="107" y="20"></text><text class="lcds" id="uplcds" x="249" y="20"></text></g>
  <g class="ldl"${at.length ? '' : ' transform="translate(0 -24)"'}><rect class="trk" x="${at.length ? 158 : 107}" y="67" width="${at.length ? 64 : 115}" height="4.4" rx="2.2"/><rect class="lbar" x="${at.length ? 158 : 107}" y="67" width="${at.length ? 64 : 115}" height="4.4" rx="2.2"/><text class="lcds" id="uplw" x="249" y="72.3"></text></g></g><g class="big"><g class="ufchip" transform="translate(127 42.2) scale(1.9)"><circle r="11"/><path/></g></g></g>
 <g transform="translate(4 108.6) scale(.5429)">${PDU(at)}</g>${UF.chip(0, 0, 14, 108, .85).replace(/^<g class="ufchip"[^]*?<\/g>/, '')}
</svg>`;
  };
  // Outlets keep the number at the end of their entity (switch.pdu_outlet_12, switch.pdu_usb_outlet_2); the others, renamed, get the free numbers in the order of the list
  const outletNo = (ids) => { const at = ids.map((e) => +(/outlet_(\d+)$/.exec(String(e)) || [])[1]).map((v, i, all) => (v >= 1 && v <= 20 && all.indexOf(v) === i ? v : 0)), free = Array.from({ length: 20 }, (_, i) => i + 1).filter((v) => !at.includes(v)); return at.map((v) => v || free.shift()); };
  // Its USB outlets have no power sensor: each sensor is found by the name of its switch (switch.pdu_outlet_5, sensor.pdu_outlet_5_outlet_power), else by the order of the list
  const outletPower = (ids, pw) => { const own = ids.map((e) => pw.find((p) => String(p).split('.')[1]?.startsWith(`${String(e).split('.')[1]}_`))); return own.some(Boolean) ? own : pw; };
  const UFSVG = (label, m, n, outs) => {
    if (m.tower) return tower(label, n);
    if (m.pdu) return PDUSVG(label, outletNo(outs));
    const plug = `<g class="mains"><rect width="26" height="32" rx="4.5" fill="#eef1f4" stroke="#b9c1c8"/><circle cx="13" cy="16" r="8.6" fill="#dfe4e8" stroke="#b9c1c8" stroke-width=".8"/><circle cx="9.8" cy="16" r="1.5" fill="#5b636b"/><circle cx="16.2" cy="16" r="1.5" fill="#5b636b"/></g><g class="cut"><path d="M2 30L24 2" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></g>`;
    // outlets on the screen, numbered as on the device; eight in two rows of four, or up to fourteen in two rows of seven
    const cols = n > 8 ? 7 : 4, tiles = Array.from({ length: n }, (_, i) => `<g class="sock tl" data-i="${i}" transform="translate(${7 + (i % cols) * 21} ${3.4 + Math.floor(i / cols) * 21})"><title></title><rect class="hit" x="-1" y="-1.5" width="21" height="21"/><rect class="t" x=".4" y=".4" width="18.2" height="17.2" rx="2"/><path d="M7.3 5.4H8.7V9H7.3ZM11.7 5.4H13.1V9H11.7ZM9.2 10.6H11.2V13H9.2Z"/><text x="1.6" y="15.8">${i + 1}</text><circle class="use" cx="15.6" cy="3.4" r="1.7"/></g>`).join('');
    const screen = `<g class="uprs" transform="translate(38 30)"><defs><linearGradient id="upscr" x1="0" y1="0" x2="1" y2=".25"><stop offset="0" stop-color="#14163a"/><stop offset=".55" stop-color="#03034c"/><stop offset="1" stop-color="#020225"/></linearGradient></defs><rect x="-1.4" y="-1.4" width="230.8" height="58.8" rx="7" fill="#7d8289" opacity=".6"/>
  <g id="upscn"><rect class="lcdbg" width="228" height="56" rx="6"/><g class="tls">${tiles}</g>
   <g class="rd"${n ? '' : ' transform="translate(-45 0)"'}><g class="ubat"><rect class="batb" x="155.2" y="7" width="19" height="12.5" rx="2.6"/><rect class="batt" x="175.4" y="10.8" width="2" height="5" rx=".8"/><rect class="batf" x="157.2" y="9" width="15" height="8.5" rx="1.2"/></g><text class="lcd" id="uplcd" x="222" y="19">--</text><text class="lcds" id="uplcds" x="222" y="33">UPS</text></g>
   <g class="ldl"><rect class="trk" x="7" y="47.6" width="60" height="3" rx="1.5"/><rect class="lbar" x="7" y="47.6" width="60" height="3" rx="1.5"/><text class="lcds st" id="uplw" x="72" y="52"></text></g><g class="big"><g class="ufchip" transform="translate(114 28) scale(1.7)"><circle r="11"/><path/></g></g></g><path d="M6 0H140L84 56H6A6 6 0 0 1 0 50V6A6 6 0 0 1 6 0Z" fill="#fff" opacity=".06" pointer-events="none"/></g>`;
    const devs = `<g class="dev"><path d="M218 74V65M238 74V65" stroke="#9aa3ab" stroke-width="1.5" stroke-linecap="round"/><rect x="213" y="74" width="30" height="12" rx="2.6" fill="#e6e9ec" stroke="#aeb6bd" stroke-width=".8"/>${[218, 222, 226].map((x) => `<circle class="devled" cx="${x}" cy="80" r="1.1"/>`).join('')}</g><g class="dev"><rect x="246" y="54" width="20" height="32" rx="2.6" fill="#2f343a" stroke="#6a727a" stroke-width=".8"/>${[58, 65.5, 73].map((y) => `<rect x="249" y="${y}" width="14" height="5.4" rx="1" fill="#444b53"/><circle class="devled" cx="260.4" cy="${y + 2.7}" r=".9"/>`).join('')}</g>`;
    return `
<svg viewBox="0 0 270 170" role="img" aria-label="${esc(label)}" class="rk" text-rendering="geometricPrecision">
 <ellipse class="upsh soft" cx="135" cy="162.4" rx="126" ry="4"/><ellipse class="upsh" cx="135" cy="161" rx="129" ry="1.3"/>
 ${wire(`M17 ${m.pro ? 74 : 82}V110`)}${m.pro ? screen : `${wire('M228 110V86', true)}${wire('M256 110V86', true)}<g class="ubat"><rect class="batt" x="44" y="50" width="7" height="3.4" rx="1"/><rect class="batb" x="39" y="53" width="17" height="29" rx="3"/><rect class="batf" x="41.4" y="55.4" width="12.2" height="24.2" rx="1.4"/></g>${sockets(n, 63 + (147 - (n > 7 ? Math.ceil(n / 2) : n) * 21.08) / 2, n > 7 ? 40 : 56, n > 7 ? Math.ceil(n / 2) : 7, 1.55)}${devs}`}<g transform="translate(4 ${m.pro ? 42 : 50})">${plug}</g>
 <g transform="translate(4 109) scale(.5922)">${RACK(m.pro)}</g>${m.pro ? '' : hidden}<g transform="translate(${m.pro ? -119 : -108} ${m.pro ? 82 : 82})"><path class="beep" d="M150 48 q5 6 0 12"/><path class="beep" d="M155 44 q7 10 0 20"/></g>${UF.chip(254, 110, 16, 110, .85).replace(m.pro ? /^<g class="ufchip"[^]*?<\/g>/ : '', '')}
</svg>`;
  };

  // Photo détourée du CyberPower VP1000ELCD (172 × 300, fond transparent) : modèle « cyberpower_vp1000 »
  const IMG_VP1000 = 'data:image/webp;base64,UklGRlAgAABXRUJQVlA4WAoAAAAQAAAAqwAAKwEAQUxQSIgFAAABCUZu2ziCPG2L5/8P3ubTYI8R/Z8APh+3tj/0ev1GihQpqjJaAhZM0l9k2AM2Qc9phuK2bRx7/7XT290zIhIU4N8hw/txBU9T27YN4///Lkm2TIqYgKS1bdsx17mf90O++YYxJytWbdvult3t/pv+FW3bWnZWbIxnPr3PRpxMnrqNiAlQOSIGAIrFCXBGehScukb9VBthz5u/zGnsMpicCoCoXEPdJoC3GASYTY0EwByecAB3vNfcBZyUNhv2wc9VsFvvyuUAKJya1QDn1/0IIHBdAaAcA3Zvp0LshnFzS1evDZBj4bCz7wEoT61qILr86/RUJfAYdZMIbspC+oZ2xK4btmC0ZAwAUIoAgHdH+8S7AwgAaw1A51cmf9uYPb9WCJjrAJluV8bovTXD6dFWRQlHoc6yV/LmL176ZWNz0Wd1tOx408jgLX1GY08MZBOhTofBxlxx8rdStUMdGSKraezWoRu6m1wFIgAMUD1iEKB1eTMqP3dDZ0bpI6DseLb3xvsnMjETx6d+8JmXn24OD53hdI51NjUs1xhgOi4YRGZjpri5nj9EylLN7T39sUpZYyvhWCVS5tL5Q6Pi2ROJllZvUzOOa6N4zmhQh8LovGMgziu+Zhxf0PmO8dRhoLZ7ssUI29LxRdw6mgj54NTgmAdm2nKsm3Zx3qcDi3VEAEGAOl9odg+KWk7kIESOZ+MHhUTalwIMkwA6EKspCMUABgA+iMRQgeUAsGaA9s9MhZAlgcH7BmJxwLJo3+TJ5onBBjHB7B2NyYlMm+QEhqRAxIICmMByAjGTnMAAs6TIbbJJRiCozpubwTICKNGdgJyJCBEbJCMwgkVjLC0kULB0/YejLCQwbn4hvVBiGYEcN//bvBYSgGCzzCQmZmZiKW0V1svtJCc8P6zkRK1JktNfr1lrQXmz6yyn8smpSEqMMF/BH9NmOk5SIlitKTExgtU8S4mgHBtyjt/cr+RktSRITsFqEXL2l3OaxBTlysxikrVKuSAxkSJiOUHSDLCctBcQyalQYRaTch2CkBnBeoGlBIAIUiZYTUmSEqBrPsvJGWhXcmrINpOcSCnIWfuhoKoXFrSUGJULc2ICtB9CygSrKUFSAuI39Ss52Z1pklOwUmQ5lX67pqXE4CCElAlWS4qkxPBX8iwlICpUBaViFqRMcMezSkpAbKRDUMoy8b//ycGhmqCGzEBQWQNMYjIIfwFkVoJa1q2WnC4GQ46cipxQcpK1ghZUm6oIatRiQSUJTGIC4T9ep8qSai+C5LSQY8j5h1OeoGanAkGFIQvqf//jP/5/jZkF5a8W5MS1ksdiQtSZITnBtSFn1iwof7UoJ64VaywmRF0ZkhNcG4Jm/A93ZhZUZXaThcRh7uRCCwmIo6i6uPDz560E8YbV3NWltZ+vziwTpBsVrvxy5eRcdb2qmYjBYSQXXv3s45OrlYCxY21ySYtFn/roqwpjWwZKpfLZqUgsPPf9MmNHDq/+yKWiXBD5Grske4o73/pg0AKYJLIzg8BkE8zB11/pMW0DUmWAiKPywuJ6GjCHnhxpHOtKOUomBPglL3fhWqHbBmCm3PTE0E3D7c2WIlkwQFGYmzy/Hlkpg7C9shPZ3huv7xvIsCigvcr83MK667oGdiYAZDW2jzzwSCAEJiDMF8rnL5aqrQ2EPZJhIZbtyD5dFAK0X7ry/Zn8tVlXYe/uxHhD+tas3QIRar+4dOHqjyeXwjAi7N254/17HDMTI9B+EAOgOsdbCNARvNUCL02WziyEhP2lplc/HFU49sNasDjl12Zy7KZjCvvv3PbuPc4W2pttR4ZHdpSIqToW5koAwvlzm1fParfJMgwAtH9wx8ftLXtXzZmqu2JlvOGeelY6ORkCvHCpXC3jQAFWUDggohoAAJBvAJ0BKqwALAE+PRyLRKIhpCEks81QgAeJaW23Rm8Ab40jdwK6zEA3QDgAP1m6zb9pvR2zFzuY/xP5MefP4x9Y/i/yf/uH7QdP+J98s+8H5j8y/zC+X/BH4mfy35lf3n9gPsR/HP5d/jv7D+5P5e/Vj8R/xe/g1L/Q+gX60fQP9R/hP3a/zPp1/0v9t9U/rL/uPcB/l/9J/xn5u/3j2qv+B49v2v/Yf8z3AP5T/W/9d/ev3F/130xf1X/n/zf5ge4/84/yP/b/1fwD/zP+q/8P/C/5//2/6L///Wz7J/Rt/aoK4rOFk6Ptwf1PKPscBDZpOiJSt9bnNqKTRNjd31jmmYB/ROr/6+HiFNWxLCLaJ9+KmOb7fvztbCamtuvYEGyF70uWkKJMSb1c8NQfeC7lopSeS/6h+6HvtXsxzUYl4tl9z7jGo+jQcG6B6sAuJO+QuegkHHMNQpEm5d/BHHGhrLe11T6JlhpwCfGllfQVMJOdQyNxn/SEufZPEaw4H6NPbn690JA4H12QMG4/f6OmexDPD80IHh6SFwbMo6bFczDeaHYGikoFpE2EaTW/aFnurYuRUTMtfrpPNXmh0q1CtIAulAW8fNwAVwqQvUGSR1lGr2qYvbV5Aw7O7nnQSBvOTvT4zScivuCpCG0NJKvJ09ecFQvZuts5weGZHecaoj/AE031Cyk27esf9jlYcOCfBNYexPaU23aZLGc0r4S76R9ieveOQuh2AlzbXBwaOx8KZyGdKoA6weLIeled9gdmBtcRwtwLgaMCaLry6oqiplzY3WmfbUTF8ZNPqvpfrzVbhB3IZgIcWbntn4CR/pkBwwgIsD8W4mePhrsAV5PqxFDp84CVSY/f69NmQD25zUbZvfqt4zoZF9KPikUNEbQuF7oWhcUUwUuopHh0vxXXglDxbU6YLDjh4FQHFVOSlm5a0yxZDb2Hm6HOmeTud+5zgFDTeynwvYnMkbNHmVH4C5TwaW0uYkbzdklLUnlBkAmNSLatkuJ57Vy4DfPIv6cAYEBkUV4EiiZ1e7rQV0FUYtxz9C5fQbPus0y+FhiICLV2TfS+e0RUfyol8pA/8qDDPT7qhEt3jjafXSHvzBYdtlfu+2x91lfEcz5K6kquC+lS/b04tag2KREaw05mM7mVyq4ntDIfO0bJYJlEJ3qnF24/Osv8RC62Seboo2rOaWb6QAAA/v0oe9wGr+7vl7jbNztKe0lnI3me4ML0f7rbmna6u80rh72ol7EDQO6ryUnHKdLsKNprJ5BhT89+f4gj0Swe1UQvz/pz1i4Nu4fOywSx+9Dy4YgAATkjGZqP4+waVdHXHqzjf21uebofLTdA4cYA2uPirdeE2IEZ24nU1LEebTZaXkbvt0LDgI2Do9q+oes9WlZFkFi9UVz5jeVqITt3OheCgc+3aRRoZ0ZulTGMp/fHnuXpkKz0FRe2wuBmvQo8wZYe+cBJsnn7OCwvnT1eubdhZSTOod485F7jmXywQ4mOhz8SJPaTham6evrZsS39aCI/Yu+m//2Mv3A7lSZhYyYCQp51rqlzCdgBIGavaGl8toydIQCABfo4X0DbQ179m/RKKSH/9fesqcH/c/PHgZSeI60MVLaphsP1P11JoTSMpI9fr9GXkwRjoJV/i/AWF/LfVG53/43Tkv677Z5cPcqAmav28s5z+V2F7HQepdy9aZddlCZTwLjDgTwCycRHaHn3AgUrq+8rwW8jCqKUbzA/moH1sNgzTlalcE7Fq33t3gF//p23o8aDKvupf1tK5nvANRMduGgYUWmTlh97DG3W4HKeYdfp8FwB5DU14zCZfzcxDq8aT43zZDjVIrSo/8uj8w06imewDzzzWDgFP/9vG4dM4Qw6fVvP2a2IAfF+1nxAh3A7ghYvzYxsjknIT7XwEBuRSeaVaKHt912rMpuKGjuU1HlpXHuZ5FLM8IKDJz+1dQVTemRmpFA3NSLtw4WeGXXfsqcn1bb12KG9ShwFpdyg4WskhxBmxMeueTWAj9w2AIyLptvi99UI+QrfnjzYnjDbPuTKcE3WSyTvNDWAnX5VkTDIL6jSNyn85SnlUaG8KTY/AJ4CggEBmSuP7fnuvbYyQVOmRNal4ZiiTKAGZFRxNWg1k6f93jRbBxreNvC/xOA9aBGGBzRBbjEONVlWRPyFxui1aWDcJ6hCc9AzxeO+QUSlP4dGIvDocm1LthEEnKvMwqzQH8XL2IxM3gl58fltSLBCK8jPL/W+//+AK/GPSL87bn755/oQLw2uMY0tBeWYhAKLBgTBqsDH25z9osGhL5/TTsShBDtnfVcM7mcOmm2f+dOAxibLjlLS4uyTxP350+FFLgC8QAQwwZo+ZVDuWblyCE3AEYUHNLpaPmcmNvoLibbzEmMquRNWavZzute/4Njg+Eh6uPiOduvCAlAw4p+8srcFV8bXq8TOZsFT5vZUb8YjKr8AoOEcRajKVQgnxL8LEUMxFxAj4PGLI0mY4PvlWwsgzKOngBrQbXnV/2D1dMwylcV0wriJO4oa1lIVXnI62NXSIBlfth2uzVtDFhpYIj9FauAxhMkvtmyBDBqTUG2mm2Zp7xDPgTVUsb0Ti5YtAIAPtxfYRC4uu72Dhb5frcIHWLAUSy6DEsv6IR26gKcaLcEp39v9CPxhMIMy2E7W1S84J5+uYXSVluEohqUo1ZxolOJLM2QOideH59bm46G5CfZJl1kzgeWcSLQltkI/5ymWkgzqsyLvC4Vv4ShjPDSAcDhHhsuzjQ04PJoJCYl8d3O2m6iJ5+UdCMm13hixCNswht6sC1cMfBrxVsJuP/fFrHKiPmM4Nb7E/LdQtNU14eZCCRE0PxnTll2cpil3GpkC5IBtUGqR1nBXHiFHDin8K/Box69IMSV2KLCKAufjO6UQ1bD7N3o93pWdqcyPzFlOo4LeEK2QhjMJSOM5ssugpozpJmBW0lr8R/jHWMureFFK3KpYIeJn255ZdwJwI53qII8D03lDfkVVWrCWvCOcY0LI7r7/ljtdgofFRXFt6CzXMK/9SmfyZ97ic5bjURPnD19OJs7tx1Opqqz5Xq8Flc+0I+QJ8Wg22XFaLCJ+Fo9gbxd9UgMQgExvLnYutLPusrlaW3GVCdkB9ctLdAmpntlUqpzBXM9HZDptA0/XxpjTFVV6dZKDoFIx68r4WUDpHRpffEWwMt//oDzHTkxOzH3yTSJ7a/COm6KzAJxuFoxDM/1A49rCFENg333mfCH88HwC51RWzF1xyXVP22itaCxcHCFuJOKQ20kRy3yVdceX6X5c33e6ax36fU9jW71vyYxMCfoDSV22M7gTd0Ktg3P8GmYiq+TfsAGfA/CgzWqfTcuKUMYBM3mx3hSUEVkjgDZAysuAJ2BZ8yTNtrQtzWeOUljHoh33H1fnTC/UznI6RG99hmR+mn5iFLS8Iba8lNFWj5usTb+bXvKz+o8JvS/ZwIDIc8h8TOFpC383M1+pAxleP2Xd5009ik4yyDS6LD9/AT3yhKzgO69UWePmKAFYCfrknF96A193CzMkAnS0E2AQgZrHa+WaIJEqbjWXTmifCtgHSeGOr/w2qhRtmqTcYDaR7i4utjVHX+jQ/2FREkI6wdJCeOIpe5HKel0vdPRijuLQK4X8MnriIWhfChDto+LvLMz/5DO2yMAbNwl0HQZVgYA0pPUm+TkUa2z2NCMZMoRqkt3olz4A6S+16N8T74u5Lyzfie+DLV4ZqILDYEl80L1SJWZz6R1ZCbDCn+V2zK0C9eq4y7q5mJpYk1geMVW0u4+/BJ1HrXzWVHyNmzWRpCJViOudJQOuPH2f/2BYrhkVXYmqq5dObF0mccygOO4WYCyLPcK5P1KrFYRO5KH5uQQhDxrjpAFaZA1mR9fic5pSIYmu3cNXBGkrehZjfVP/e9WDKadmTn5FhN0pTUF75EQToEZPbE7ML9ZvOCcqAnP6yk2l51fKWJ1G/tDuQpPgK11biVnNUxwpSURHwtts1/jxrc/d98QbxednWDXmrMsF+oNCba0Sw+RXQsuavDoiN5fzjQ2tas43z865biNftlmnkYTdg5oiw370LbSIpkzn0QbREdbwDs+xSDszzvulFwg1YB/l3wgrq4R/K5uASJuH7NKP8pTw4s+kP5zuN/ZhNoI9gRbIHi6mJH4g1zrpINYvfJEYrzia/Gz5UmX4nJOWmZ2wPCEr9A6fBZfQvaXA//GD9eL4wDXgtgXcKz6RTlsxUXG8R+bWunlvWyPvHJwCqykyjxHPQX8YfFCPmBjQRAJM+8/LC/UHMEA3icZyUVfFnvdjZOunPzLKNSOPUBu165jKlpbW83L9obEfk/ydOLgvGKb7eWKY+1g44DgnLXL9TATiQndx/Jnxrwrn2GMb/TW0eHnpUUGrw7vm7XY4wD8bnQLAjsivLpcUAYC2IyeemaAD/dSN1IdrgsMLHgABrk7UsNfp/Yh9uXnWg5xOYNwMKx+aPoO24vsNnjePh6aTluJokLmDQrO0mpRVxAFUM5aIbWSRpZFkx8VK6NjDJOgbl9xrUCzgUxIcb2cbfgs1n5ilHxn1zns/xZhTeicLyUww1+5PcPfvxKWM80i4koDI0mcQAxDGP0yP6y3mqp55u3FYVD2VJ1erL8HgbJnSdXsIXZadZRTRc7FezMY1Plhxoiv3Z4H7KfLYslipqUZ6IprIvMbZfgAkVcLNc8cswVrB9NjuK0jzjSX4JvKqW2TBd1/I8317KpP4Dc46toVWuYJdqE5M/gWGqBq0fP848gUNFlT3qXOAYrlciA6Xt54A9ISQ88wtbXLIA1G21vXd2SlVZuZgR6rSKHbIwkDFEptn333SD9A8XPCphJO0sM+BsbEBqzDUGaP9uxAWzMkk9839P5wZebeKzQv1W3uNRyhPmtRGm7zEhtPOi5Ltr1EvoGpgwVh52aOstSUcDdqmlUFIyCFA9HCaAbMDnwUA0Zz0Xpro7ozXnuQBHEVS1NfHGVvvzGzPReQwuwYWVv4pDOcE3snGyIBBwd9yubuIISwytkxZRGp0mXymPgbjE98+NRm/DeMxDGsJ1CcS+BXjkwdxDqn7W6YwnO/b+dTiwhSMwwuMXjcI4Ic6X+umBUu0olU4/Il2EtEpGM2AZzsbeyTXGiZxtDRrSyOaYkDa94a71L/mNx6lnUR2PEWzKAcA9Sq9GfD43mMzFSRi3It6Vf5oMlj9yHYxMxd+GLO95R8IZP1Zbei/9sNlIZxR6ZbICYwmF7WpIH5//lZqnDZ8vAJLoxV2U48oqfe6S46Z6WEF1v/GUnbR4je8RKF5YEpRb3Y9zmooMZ0DvdPGHswiW/mtUN3keTrTBHcukr1OoZtluI3gLuTYCnj9Uh/Eo7qX9KfxYZFdSfXple2yPCYgqPMxfTMiyzaaxSjYzB9DzGGfMICzBv04C/8b5nJBMxOxmGf2ZS7d43f2OP9fwTRCZMSbn2kCxHGBLP9f2AVhogl+r8MJjZnG/MUQGmYCj+qmSnlVwEwIbaPDQ2GNOS8fC82IUyvrFUkN2EmVDke6qwF2+FzO93JqjmdLHZgB6sko60vb5vJsFx/ApST9BTDPl9fBEjxVVRKeaVYoIosYfUNhMGvXl58CfdbQcewIDXRODP0GxBXjBi6OaIztLWzm/6/cByKLO78e3O/bsPg5MJOJltyOACl67iMMZ1Bn0niVFBu3bkIb1A5hJYGAt+4NVigz/Mup0hOgBE9O37V3FjxeJk8e1suJJkggm4msZ6TgpH3o9Y2MbQpE4tpRk7ryalHhhsMmgp8Ip5hvPF2CRgFPORlaZUI/nSWO4q5SkTWrVX/kt4Hcl0o9bJEA/4WDNGT5pZzZ5gep9uuHwrKW/rh0gqbhm9zNA6dqIJ4VBLtNnO6VTxvW4qq/ZLspVwdXpdL7TQyn8VYUG2TPLkWjotXE29J658Iykk94ea9Mpnx0KJ/8CevSx35imBIoXzvlBxMq2xEVJcZAR1AenWG7n280HCveIxWV2FfZFBsiusYJhu62YcZWE30UttRRLmbKYSmruTA6v4SzIj6F8M7puPCL3zuthtunYVF8z4Smrz97g63RT5pkjZa0BUtYUYpAZvhFuw3Wr+k6Lx/eqkS3mUbZCfc8D3j0z810flN/5uAihXJX1za8hImQSY5zg5gU5FH0gWqNUXK+VjIqjiI3sQwQAok9fEe8/sr8Y/wi8OgX4JqpvUSaqEDmWRrdIKD6Bs7Ye+c19HK/x0TOpbTnqJVI6hJMYvcpBUCa+2AEFpby9Vt7jL5o3bn9F5dmFIVedKjuQXBQQ0k9Cv4UJf9Aqt9gTXiAIQ8vj6n153nVorIIHNKo1pEtxKHBQPj6J6JaNPizmBKW9UZbpm2qHmORqIEof++BJgKOZmtRANPxeCYqnFngzHZMaGdOBIKAoy3BK/rRTl3V/FKVv6uPd1EnEIGeDW6cRzgD0Ibp4vBFMOtsymwZBT1FcUiB1kwyX6bNn+f94meSCD9E1lBobz5LfgdfFPHGxeSsNFaJU2K42t3sFZFkCGoSQS7nD28qDMe8iPSMNHsRwHu46qmsMPUpN7m8mhtj72B25WVE+a36w9o3aR0d1HDgNIgqOrfO9Qkokmsx8NxD3XG7EqIieeprrIrrTLSV/lwiQ0x1I3F5u/yZXhdFY+b+pqaybKfqMypQ5DywyZZx+IfkV/MdeF5GQfIyD34LezwIUqqsQMDOJewV0lqqF9UvoFvB+DeS+p0Fx0EmcNPkZOoQwD3nYwvfXVAszSbQqzfWwMGqKInuXw3ibBhcxr6PoSqD9AhSLb6V3WPGJVu9RfU114eZwJv9UAI449wqP1eWPegyO4B2ta8YFJMNMyXSSYZueQ7xia8G4tCRQLaoA1mLi6pF0lYdattaHcNfGRE8BK9rElM6niunxfr3qvn3i32b6AhG8bgrEi76nDaT48me5FkqL1oXnhCNFqM2+ptFecLAJ0IvJmqWDWRFbbCV/sr8chpkJuyb8vq/MloXRrWSUzsof94RxjCIZbfzaGC4pXkiFz+D09REwlAYj6MVZItN0h7QgFjrknbNGXiBkhMNUP6r1N6xg5m9zmUWHUVgy8wgAvin+LGLxAD36Bejf+RaY61H20QchQl3of3SKuJW9z/9ruKKuqcQOm31cScHpOVYsH3DZvn/3SlbwND/CB1oK3WfNsDx++g4k7J/VUrCWCy7FXdeWbCidkPBMRwTu5VOtsTjCObh9QlP2VVXBKavs7c+ZTKZaSI/Pfs1OoAmGU8UvZXY7hb9sGfH0ae7JDXxATS34IvdiqvF/U03dMtxNW+dD2epnOmS6NZgeEuqp9EqrEUM9KEKGvF75D4+laatO2/F9n6ErboI1vuRziH9r1pNn7rZzAAVJd3b08wENqp0TueHeH/az1ucYz6EUufW7s69QbPtMNZbg7p2qVG7Tthy/AuTYRMthohxBX90zL4prALqB/rKggnmD6hEIS384ITVf+p3q1HWLTbz1xYkrhZgKellCJz6wYGyKWQ1I6wrJKNCC2Gb1OD54THT/w/aA7urbIRe4lAQGvNTVWC9jNR82zb2ENCkaRDr5+ZD//29pDnz4kBFM0WzlLxTiTymfXiQkzDft5PRij5xMAzUz+UpW2jTQB+i1GKDbNP48BabV1o8gcb9V/ryqIX/aZCtDiJxseW65s/JKz2uu8OoyaX7PKiGJ92SzqJ9SC8omMuwptCO5toiIAjCVQyLKHdCK7xWsCyCKy23/XloAtuOTd+Z3JDwQecncD0jKoOMx4HYLyDBLicUOVHTa0BI0lCYMNUQYPdUwyDL1O1FHBVPlIwJYVbWfqw4T+O+1qqV+jGL97XmAbxrFIcZ2Csjn68h340g3zTqxUwxCb8zK4YTpG97K0oIXjVot3p8Z2H/Bk4cmYZ3D5VkRVArXIbGsgDI+s+DEo9HpSCFWcsos080Fh8GPYjUwiI4OrJwLjLMu+rFpExadXmd1FjF0vkEq7emL/j10EuVwk5qDDvdzyWpKv7ynne504NMCIAbSVFgxcr1QBL5jLlwRXXWwD+nLDrGzkVO5kGXvId6LBrmgNZgDf88aNW1E7tBl/Aj+H0vt77AfEFWWVgV6nJHCNW+VZrcPt60CDifdWlcoKyHIM3N71fWU5X5vm0sSDoagUVxPidVNyiFGO156DhBBmgjQTUHa9IMbJHCY0o6zyI4HFiDwI8QjgMkFMRFkwx+WNCGNhAXuhB13UENt1iInPL8AOh5lqpaiEpIdsxjWgZ/CGl4NaJ8nx+AYQ4kg62Me8gDZyp7FKyoNUkzHHWBve8bGCIi49FYhh6vLSAuNTksX9TT5jY4Ndz4sS/IZ/i82fDNHjr3nfKvb9iJXguJLzN0sGv/1SoU7vW+aGh1pvAb+PnjVUVaHdCrtLaXVotGJbXf/PNKsTg/UZwR6LTq8NWfcup78PRwQUlaUlxUmuMvhk7VieikxTpLSZqUmp+mD2QXfnAzZobua9tP3VYwk18SRH+xULg2c+Tfg9+OlZhM+FahtGHr2OAMbVbKgIpWVo1fLz0qsH1mOTcCEqU4ZlwgzjArVDYoD69CSRFKZ+5opBC88g61dbjhOpepZfrL83YiiWRu/YnpwCxf/yKpXW1jfover6kbYHqU/k2zQigmYgwgJxJfIrWap1lXUI849GaU3vV032vwXCaW6c6Tbj4IMIZ4oAovnU41zuQ2nRt+8uTB1Jb1YlmnvKCqEu23SOZAQHdMp5K1u9ODs9uh9ZwE1Re0fm3jDLMudFvjfybkLRpSSP89SP/HUOyV6/ZD9fsqc5dZvNaCiAr42LutK4BIw8A/pbWzkoaPBxQAK0u4FOhX3lZCsGiPAdv+vzvInnkmrUqKdEHKJ3zUoK0nvUn1OYJ0c8IRrUAIEgRfUOafbEFxGkYFJjW9qLzB7pJIwssd1G5BZ1dNBMts4WGkXequpwrg28vOkg7OI+27zYVkJvUQPjZMIdlz7pMCHCprDBspoRM9v/1r8UBIVoyxHAkaPERI79zctxlq/UcM0T5grg8XYGLj9U4H+ujnXnGrCjWmP/u6SZVslYT5PKemWXO8dO2U+sRTq0T/87lCLgAA';

  // Photo détourée de l'APC Back-UPS 950 (230 × 300, fond transparent) : modèle « apc_bx950 »
  const IMG_APC950 = 'data:image/webp;base64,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';

  // Photos détourées des Eaton 5SC (tour à écran) et 3S (multiprise), fond transparent : modèles « eaton_5sc » et « eaton_3s »
  const IMG_5SC = 'data:image/webp;base64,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';
  const IMG_3S = 'data:image/webp;base64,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';

  // Original SVG front elevations; fixed OEM finishes, not simulated hardware LEDs.
  // Model geometry and protocol references: docs/cards/ups.md.
  // Eaton's tower manual gives D × W × H. All four fronts are 150 × 210 mm.
  const SC_RACK = {eaton_5sc1000ir:405, eaton_5sc1500ir:405, eaton_5sc2200irt:522, eaton_5sc3000irt:647};
  const isSCRack = model => Object.hasOwn(SC_RACK, model);
  const SC_DEPTH = {eaton_5sc500i:240, eaton_5sc750i:340, eaton_5sc1000i:340, eaton_5sc1500i:410, ...SC_RACK};
  const isSC = model => Object.hasOwn(SC_DEPTH, model);
  const scFields = new Set(['type','model','view','name','language','labels','illustration_size','transparent','animations',
    'entity','entity_charge','entity_load','show_status','show_charge','show_load','show_tiles','grid_options']);
  const scReport = (hass,c) => {
    const read = (id,key) => {
      const s=hass.states[id], reg=hass.entities?.[id], device=hass.entities?.[c.entity]?.device_id;
      if (!id || !s || !id.startsWith('sensor.') || s.attributes?.assumed_state || s.attributes?.restored ||
          (reg?.platform && reg.platform!=='nut') || (reg?.translation_key && reg.translation_key!==key) ||
          (device && reg?.device_id && reg.device_id!==device)) return null;
      return s;
    };
    const pct = (id,key) => {
      const s=read(id,key), v=String(s?.state??'').trim();
      if (id===c.entity || c.entity_charge===c.entity_load || s?.attributes?.unit_of_measurement!=='%' ||
          !/^\d+(?:\.\d+)?$/.test(v) || !Number.isFinite(Number(v))) return NaN;
      return key==='battery_charge' && Number(v)>100 ? NaN : Number(v);
    };
    const codes=String(read(c.entity,'ups_status')?.state??'').trim().toUpperCase().split(/\s+/);
    const has=code=>codes.includes(code), alerts=[];
    let st='unavailable';
    // Require explicit NUT flags. Charge and load thresholds never generate faults.
    if (codes.every(code=>['OL','OB','OFF','CHRG','DISCHRG','LB','RB','OVER','TRIM','BOOST'].includes(code)) &&
        ['OL','OB','OFF'].filter(has).length===1 && !(has('CHRG') && has('DISCHRG'))) {
      st=has('OFF')?'offline':has('OL')?(has('CHRG')?'charging':'online'):(has('LB')?'low_battery':'on_battery');
      if (has('LB')) alerts.push('low_battery');
      if (has('RB')) alerts.push('replace_battery');
      if (has('OVER')) alerts.push('overload');
    }
    return {st,alerts,charge:pct(c.entity_charge,'battery_charge'),load:pct(c.entity_load,'ups_load'),vin:NaN};
  };
  const UPS_RANGE = {
    __proto__: null,
    apc_bx500mi: ['APC BX500MI', 'bx-compact', '#26282b'],
    apc_bx750mi: ['APC BX750MI', 'bx-small', '#26282b'],
    apc_bx950mi: ['APC BX950MI', 'bx-small', '#26282b'],
    apc_bx1200mi: ['APC BX1200MI', 'bx', '#26282b'],
    apc_bx1600mi: ['APC BX1600MI', 'bx', '#26282b'],
    apc_bx2200mi: ['APC BX2200MI', 'bx', '#26282b'],
    apc_bx750mi_fr: ['APC BX750MI-FR', 'bx-small', '#26282b'],
    apc_bx750mi_gr: ['APC BX750MI-GR', 'bx-small', '#26282b'],
    apc_bx750mi_az: ['APC BX750MI-AZ', 'bx-small', '#26282b'],
    apc_bx750mi_ms: ['APC BX750MI-MS', 'bx-small', '#26282b'],
    apc_bx950mi_fr: ['APC BX950MI-FR', 'bx-small', '#26282b'],
    apc_bx950mi_gr: ['APC BX950MI-GR', 'bx-small', '#26282b'],
    apc_bx950mi_az: ['APC BX950MI-AZ', 'bx-small', '#26282b'],
    apc_bx950mi_ms: ['APC BX950MI-MS', 'bx-small', '#26282b'],
    apc_bx1200mi_fr: ['APC BX1200MI-FR', 'bx', '#26282b'],
    apc_bx1200mi_gr: ['APC BX1200MI-GR', 'bx', '#26282b'],
    apc_bx1200mi_az: ['APC BX1200MI-AZ', 'bx', '#26282b'],
    apc_bx1200mi_ms: ['APC BX1200MI-MS', 'bx', '#26282b'],
    apc_bx1200mi_ar: ['APC BX1200MI-AR', 'bx', '#26282b'],
    apc_bx1600mi_fr: ['APC BX1600MI-FR', 'bx', '#26282b'],
    apc_bx1600mi_gr: ['APC BX1600MI-GR', 'bx', '#26282b'],
    apc_bx1600mi_az: ['APC BX1600MI-AZ', 'bx', '#26282b'],
    apc_bx1600mi_ms: ['APC BX1600MI-MS', 'bx', '#26282b'],
    apc_bx1600mi_ar: ['APC BX1600MI-AR', 'bx', '#26282b'],
    apc_bx2200mi_fr: ['APC BX2200MI-FR', 'bx', '#26282b'],
    apc_bx2200mi_gr: ['APC BX2200MI-GR', 'bx', '#26282b'],
    apc_bx2200mi_az: ['APC BX2200MI-AZ', 'bx', '#26282b'],
    apc_bx2200mi_ms: ['APC BX2200MI-MS', 'bx', '#26282b'],
    apc_bx2200mi_ar: ['APC BX2200MI-AR', 'bx', '#26282b'],
    apc_br1500gi: ['APC BR1500GI', 'br', '#202225'],
    apc_br650mi: ['APC BR650MI', 'br-mi-small', '#202225'],
    apc_br900mi: ['APC BR900MI', 'br-mi-small', '#202225'],
    apc_br1300mi: ['APC BR1300MI', 'br-mi-large', '#202225'],
    apc_br1600mi: ['APC BR1600MI', 'br-mi-large', '#202225'],
    apc_br1200si: ['APC BR1200SI', 'br-si', '#202225'],
    apc_br1600si: ['APC BR1600SI', 'br-si', '#202225'],
    apc_be500g2_uk: ['APC BE500G2-UK', 'strip', '#242628'],
    apc_be500g2_fr: ['APC BE500G2-FR', 'strip', '#242628'],
    apc_be500g2_gr: ['APC BE500G2-GR', 'strip', '#242628'],
    apc_be500g2_it: ['APC BE500G2-IT', 'strip', '#242628'],
    apc_be650g2_uk: ['APC BE650G2-UK', 'strip', '#242628'],
    apc_be650g2_fr: ['APC BE650G2-FR', 'strip', '#242628'],
    apc_be650g2_gr: ['APC BE650G2-GR', 'strip', '#242628'],
    apc_be650g2_it: ['APC BE650G2-IT', 'strip', '#242628'],
    apc_be850g2_uk: ['APC BE850G2-UK', 'strip', '#242628'],
    apc_be850g2_fr: ['APC BE850G2-FR', 'strip', '#242628'],
    apc_be850g2_gr: ['APC BE850G2-GR', 'strip', '#242628'],
    apc_be850g2_it: ['APC BE850G2-IT', 'strip', '#242628'],
    apc_be1050g2_uk: ['APC BE1050G2-UK', 'strip', '#242628'],
    apc_be1050g2_fr: ['APC BE1050G2-FR', 'strip', '#242628'],
    apc_be1050g2_gr: ['APC BE1050G2-GR', 'strip', '#242628'],
    apc_be1050g2_it: ['APC BE1050G2-IT', 'strip', '#242628'],
    apc_smt750i: ['APC SMT750I', 'smt-small', '#25282d'],
    apc_smt750ic: ['APC SMT750IC', 'smt-small', '#25282d'],
    apc_smt1000i: ['APC SMT1000I', 'smt', '#25282d'],
    apc_smt1000ic: ['APC SMT1000IC', 'smt', '#25282d'],
    apc_smt1500i: ['APC SMT1500I', 'smt', '#25282d'],
    apc_smt1500ic: ['APC SMT1500IC', 'smt', '#25282d'],
    apc_smt2200i: ['APC SMT2200I', 'smt-large', '#25282d'],
    apc_smt2200ic: ['APC SMT2200IC', 'smt-large', '#25282d'],
    apc_smt3000i: ['APC SMT3000I', 'smt-large', '#25282d'],
    apc_smt3000ic: ['APC SMT3000IC', 'smt-large', '#25282d'],
    apc_smt750rmi2u: ['APC SMT750RMI2U', 'rack-apc-short', '#212427'],
    apc_smt750rmi2uc: ['APC SMT750RMI2UC', 'rack-apc-short', '#212427'],
    apc_smt750rmi2unc: ['APC SMT750RMI2UNC', 'rack-apc-short', '#212427'],
    apc_smt1000rmi2u: ['APC SMT1000RMI2U', 'rack-apc', '#212427'],
    apc_smt1000rmi2uc: ['APC SMT1000RMI2UC', 'rack-apc', '#212427'],
    apc_smt1500rmi2u: ['APC SMT1500RMI2U', 'rack-apc', '#212427'],
    apc_smt1500rmi2uc: ['APC SMT1500RMI2UC', 'rack-apc', '#212427'],
    apc_smt1500rmi2unc: ['APC SMT1500RMI2UNC', 'rack-apc', '#212427'],
    apc_smt2200rmi2u: ['APC SMT2200RMI2U', 'rack-apc-deep', '#212427'],
    apc_smt2200rmi2uc: ['APC SMT2200RMI2UC', 'rack-apc-deep', '#212427'],
    apc_smt2200rmi2unc: ['APC SMT2200RMI2UNC', 'rack-apc-deep', '#212427'],
    apc_smt3000rmi2u: ['APC SMT3000RMI2U', 'rack-apc-deep', '#212427'],
    apc_smt3000rmi2uc: ['APC SMT3000RMI2UC', 'rack-apc-deep', '#212427'],
    apc_smt3000rmi2unc: ['APC SMT3000RMI2UNC', 'rack-apc-deep', '#212427'],
    apc_smt1500rmi1u: ['APC SMT1500RMI1U', 'rack-apc-1u', '#212427'],
    apc_smx750i: ['APC SMX750I', 'smx-tower', '#212427'],
    apc_smx750inc: ['APC SMX750INC', 'smx-tower', '#212427'],
    apc_smx1000i: ['APC SMX1000I', 'smx-tower', '#212427'],
    apc_smx1500rmi2u: ['APC SMX1500RMI2U', 'rack-apc-x', '#212427'],
    apc_smx1500rmi2unc: ['APC SMX1500RMI2UNC', 'rack-apc-x', '#212427'],
    apc_srt1000xli: ['APC SRT1000XLI', 'srt-short', '#222225'],
    apc_srt1000rmxli: ['APC SRT1000RMXLI', 'rack-srt-short', '#222225'],
    apc_srt1500xli: ['APC SRT1500XLI', 'srt-short', '#222225'],
    apc_srt1500rmxli: ['APC SRT1500RMXLI', 'rack-srt-short', '#222225'],
    apc_srt2200xli: ['APC SRT2200XLI', 'srt', '#222225'],
    apc_srt2200rmxli: ['APC SRT2200RMXLI', 'rack-srt', '#222225'],
    apc_srt3000xli: ['APC SRT3000XLI', 'srt-long', '#222225'],
    apc_srt3000rmxli: ['APC SRT3000RMXLI', 'rack-srt-long', '#222225'],
    apc_srt1000rmxli_nc: ['APC SRT1000RMXLI-NC', 'rack-srt-short', '#222225'],
    apc_srt1500rmxli_nc: ['APC SRT1500RMXLI-NC', 'rack-srt-short', '#222225'],
    apc_srt2200rmxli_nc: ['APC SRT2200RMXLI-NC', 'rack-srt', '#222225'],
    apc_srt3000rmxli_nc: ['APC SRT3000RMXLI-NC', 'rack-srt-long', '#222225'],
    apc_srt5kxli: ['APC SRT5KXLI', 'srt-hv3', '#222225'],
    apc_srt5krmxli: ['APC SRT5KRMXLI', 'rack-srt-hv3', '#222225'],
    apc_srt6kxli: ['APC SRT6KXLI', 'srt-hv4', '#222225'],
    apc_srt6krmxli: ['APC SRT6KRMXLI', 'rack-srt-hv4', '#222225'],
    apc_srt8kxli: ['APC SRT8KXLI', 'srt-hv6', '#222225'],
    apc_srt8krmxli: ['APC SRT8KRMXLI', 'rack-srt-hv6', '#222225'],
    apc_srt10kxli: ['APC SRT10KXLI', 'srt-hv6', '#222225'],
    apc_srt10krmxli: ['APC SRT10KRMXLI', 'rack-srt-hv6', '#222225'],
    apc_smx2200hv: ['APC SMX2200HV', 'smx-hv4', '#212427'],
    apc_smx2200hvnc: ['APC SMX2200HVNC', 'smx-hv4', '#212427'],
    apc_smx3000hv: ['APC SMX3000HV', 'smx-hv4', '#212427'],
    apc_smx3000hvnc: ['APC SMX3000HVNC', 'smx-hv4', '#212427'],
    cyberpower_cp850pfclcd: ['CyberPower CP850PFCLCD', 'pfc-small', '#28292b'],
    cyberpower_cp1000pfclcd: ['CyberPower CP1000PFCLCD', 'pfc-small', '#28292b'],
    cyberpower_cp1350pfclcd: ['CyberPower CP1350PFCLCD', 'pfc', '#28292b'],
    cyberpower_cp1500pfclcd: ['CyberPower CP1500PFCLCD', 'pfc', '#28292b'],
    cyberpower_cp900epfclcd: ['CyberPower CP900EPFCLCD', 'cp-pfc-eu-small', '#24262a'],
    cyberpower_cp900epfclcd_uk: ['CyberPower CP900EPFCLCD-UK', 'cp-pfc-eu-small', '#24262a'],
    cyberpower_cp1300epfclcd: ['CyberPower CP1300EPFCLCD', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1300epfclcd_uk: ['CyberPower CP1300EPFCLCD-UK', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1500epfclcd: ['CyberPower CP1500EPFCLCD', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1500epfclcd_uk: ['CyberPower CP1500EPFCLCD-UK', 'cp-pfc-eu-large', '#24262a'],
    cyberpower_cp1350epfclcd: ['CyberPower CP1350EPFCLCD', 'pfc-eu-gen2', '#28292b'],
    cyberpower_cp1350epfclcd_uk: ['CyberPower CP1350EPFCLCD-UK', 'pfc-eu-gen2', '#28292b'],
    cyberpower_cp1600epfclcd: ['CyberPower CP1600EPFCLCD', 'pfc-eu-gen2', '#28292b'],
    cyberpower_cp1600epfclcd_uk: ['CyberPower CP1600EPFCLCD-UK', 'pfc-eu-gen2', '#28292b'],
    cyberpower_vp1200elcd: ['CyberPower VP1200ELCD', 'value', '#222427'],
    cyberpower_vp700elcd: ['CyberPower VP700ELCD', 'value-small', '#222427'],
    cyberpower_vp700elcd_fr: ['CyberPower VP700ELCD-FR', 'value-small', '#222427'],
    cyberpower_vp700eilcd: ['CyberPower VP700EILCD', 'value-small', '#222427'],
    cyberpower_vp1000elcd: ['CyberPower VP1000ELCD', 'value-small', '#222427'],
    cyberpower_vp1000elcd_fr: ['CyberPower VP1000ELCD-FR', 'value-small', '#222427'],
    cyberpower_vp1000eilcd: ['CyberPower VP1000EILCD', 'value-small', '#222427'],
    cyberpower_vp1200elcd_fr: ['CyberPower VP1200ELCD-FR', 'value', '#222427'],
    cyberpower_vp1200eilcd: ['CyberPower VP1200EILCD', 'value', '#222427'],
    cyberpower_vp1600elcd: ['CyberPower VP1600ELCD', 'value', '#222427'],
    cyberpower_vp1600elcd_fr: ['CyberPower VP1600ELCD-FR', 'value', '#222427'],
    cyberpower_vp1600eilcd: ['CyberPower VP1600EILCD', 'value', '#222427'],
    cyberpower_pr750elcd: ['CyberPower PR750ELCD', 'cp-pr-tower-small', '#25282c'],
    cyberpower_pr1000elcd: ['CyberPower PR1000ELCD', 'cp-pr-tower', '#25282c'],
    cyberpower_pr1500elcd: ['CyberPower PR1500ELCD', 'cp-pr-tower', '#25282c'],
    cyberpower_pr2200elcdsl: ['CyberPower PR2200ELCDSL', 'cp-pr-tower-sl', '#25282c'],
    cyberpower_pr3000elcdsl: ['CyberPower PR3000ELCDSL', 'cp-pr-tower-sl', '#25282c'],
    cyberpower_pr1500rt2u: ['CyberPower PR1500RT2U', 'rack-cp', '#25282c'],
    cyberpower_pr1000ert2u: ['CyberPower PR1000ERT2U', 'cp-pr-rack-old-short', '#25282c'],
    cyberpower_pr1500ert2u: ['CyberPower PR1500ERT2U', 'cp-pr-rack-old-short', '#25282c'],
    cyberpower_pr2200ert2u: ['CyberPower PR2200ERT2U', 'cp-pr-rack-old-short', '#25282c'],
    cyberpower_pr1500ertxl2u: ['CyberPower PR1500ERTXL2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr2200ertxl2u: ['CyberPower PR2200ERTXL2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr3000ert2u: ['CyberPower PR3000ERT2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr3000ertxl2u: ['CyberPower PR3000ERTXL2U', 'cp-pr-rack-old-long', '#25282c'],
    cyberpower_pr1000ert2uc: ['CyberPower PR1000ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr1500ert2uc: ['CyberPower PR1500ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr2200ert2uc: ['CyberPower PR2200ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr2200ertxl2uc: ['CyberPower PR2200ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_pr3000ert2uc: ['CyberPower PR3000ERT2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_pr3000ertxl2uc: ['CyberPower PR3000ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_prl1500ert2uc: ['CyberPower PRL1500ERT2UC', 'cp-pr-rack-lithium-long', '#d0d1d4'],
    cyberpower_prl3000ert2uc: ['CyberPower PRL3000ERT2UC', 'cp-pr-rack-lithium-long', '#d0d1d4'],
    cyberpower_pr750ert2uc: ['CyberPower PR750ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr1000ertxl2uc: ['CyberPower PR1000ERTXL2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr1500ertxl2uc: ['CyberPower PR1500ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    cyberpower_pr2000ert2uc: ['CyberPower PR2000ERT2UC', 'cp-pr-rack-c-short', '#25282c'],
    cyberpower_pr2000ertxl2uc: ['CyberPower PR2000ERTXL2UC', 'cp-pr-rack-c-long', '#25282c'],
    eaton_3s550b: ['Eaton 3S550B', 'eaton-3s-b-small', '#f0efee'],
    eaton_3s550d: ['Eaton 3S550D', 'eaton-3s-d-small', '#f0efee'],
    eaton_3s550f: ['Eaton 3S550F', 'eaton-3s-f-small', '#f0efee'],
    eaton_3s550i: ['Eaton 3S550I', 'eaton-3s-i-small', '#f0efee'],
    eaton_3s700b: ['Eaton 3S700B', 'eaton-3s-b-large', '#f0efee'],
    eaton_3s700d: ['Eaton 3S700D', 'eaton-3s-d-large', '#f0efee'],
    eaton_3s700f: ['Eaton 3S700F', 'eaton-3s-f-large', '#f0efee'],
    eaton_3s700i: ['Eaton 3S700I', 'eaton-3s-i-large', '#f0efee'],
    eaton_3s850b: ['Eaton 3S850B', 'eaton-3s-b-large', '#f0efee'],
    eaton_3s850d: ['Eaton 3S850D', 'eaton-3s-d-large', '#f0efee'],
    eaton_3s850f: ['Eaton 3S850F', 'eaton-3s-f-large', '#f0efee'],
    eaton_5e650iusbdin: ['Eaton 5E650iUSBDIN', '5e', '#24272b'],
    eaton_5e850iusb: ['Eaton 5E850iUSB', '5e', '#24272b'],
    eaton_5e850iusbdin: ['Eaton 5E850iUSBDIN', '5e', '#24272b'],
    eaton_5e1100iusb: ['Eaton 5E1100iUSB', 'eaton-5e-old-large', '#24272b'],
    eaton_5e1500iusb: ['Eaton 5E1500iUSB', 'eaton-5e-old-large', '#24272b'],
    eaton_5e2000iusb: ['Eaton 5E2000iUSB', 'eaton-5e-old-large', '#24272b'],
    eaton_5e700ui: ['Eaton 5E700UI', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e700ub: ['Eaton 5E700UB', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e700ud: ['Eaton 5E700UD', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e700uf: ['Eaton 5E700UF', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900ui: ['Eaton 5E900UI', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900ub: ['Eaton 5E900UB', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900ud: ['Eaton 5E900UD', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e900uf: ['Eaton 5E900UF', 'eaton-5e-g2-small', '#24272b'],
    eaton_5e1200ui: ['Eaton 5E1200UI', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1200ub: ['Eaton 5E1200UB', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1200ud: ['Eaton 5E1200UD', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1200uf: ['Eaton 5E1200UF', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600ui: ['Eaton 5E1600UI', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600ub: ['Eaton 5E1600UB', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600ud: ['Eaton 5E1600UD', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e1600uf: ['Eaton 5E1600UF', 'eaton-5e-g2-large', '#24272b'],
    eaton_5e2200ui: ['Eaton 5E2200UI', 'eaton-5e-g2-large', '#24272b'],
    eaton_5px2200irt: ['Eaton 5PX2200IRT', 'rack-eaton-5', '#272a2c'],
    eaton_5px3000irt2u: ['Eaton 5PX3000IRT2U', 'rack-eaton-5-long', '#272a2c'],
    eaton_5px3000irt3u: ['Eaton 5PX3000IRT3U', 'rack-eaton-5-3u', '#272a2c'],
    eaton_5px1000irt2ug2: ['Eaton 5PX1000IRT2UG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px1500irt2ug2: ['Eaton 5PX1500IRT2UG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px2200irt2ug2: ['Eaton 5PX2200IRT2UG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_5px3000irt2ug2: ['Eaton 5PX3000IRT2UG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_5px2200irt3ug2: ['Eaton 5PX2200IRT3UG2', 'rack-eaton-5-g2-3u', '#272a2c'],
    eaton_5px3000irt3ug2: ['Eaton 5PX3000IRT3UG2', 'rack-eaton-5-g2-3u', '#272a2c'],
    eaton_5px1000irtng2: ['Eaton 5PX1000IRTNG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px1500irtng2: ['Eaton 5PX1500IRTNG2', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px1000irtng2bs: ['Eaton 5PX1000IRTNG2BS', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_9px1000irt2u: ['Eaton 9PX1000IRT2U', 'rack-eaton-9', '#272a2c'],
    eaton_9px2200irt2u: ['Eaton 9PX2200IRT2U', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px3000irt2u: ['Eaton 9PX3000IRT2U', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px2200irt3u: ['Eaton 9PX2200IRT3U', 'rack-eaton-9-3u', '#272a2c'],
    eaton_9px3000irt3u: ['Eaton 9PX3000IRT3U', 'rack-eaton-9-3u', '#272a2c'],
    eaton_9px1000irt2u_l: ['Eaton 9PX1000IRT2U-L', 'rack-eaton-9', '#272a2c'],
    eaton_9px1500irt2u_l: ['Eaton 9PX1500IRT2U-L', 'rack-eaton-9', '#272a2c'],
    eaton_9px2200irt2u_l: ['Eaton 9PX2200IRT2U-L', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px3000irt2u_l: ['Eaton 9PX3000IRT2U-L', 'rack-eaton-9-long', '#272a2c'],
    eaton_5px1500irtng2bs: ['Eaton 5PX1500IRTNG2BS', 'rack-eaton-5-g2-short', '#272a2c'],
    eaton_5px2200irtng2: ['Eaton 5PX2200IRTNG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_5px3000irtng2: ['Eaton 5PX3000IRTNG2', 'rack-eaton-5-g2-long', '#272a2c'],
    eaton_9px1000irtn: ['Eaton 9PX1000IRTN', 'rack-eaton-9', '#272a2c'],
    eaton_9px1500irtn: ['Eaton 9PX1500IRTN', 'rack-eaton-9', '#272a2c'],
    eaton_9px2200irtn: ['Eaton 9PX2200IRTN', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px3000irtn: ['Eaton 9PX3000IRTN', 'rack-eaton-9-long', '#272a2c'],
    eaton_9px1500irtm: ['Eaton 9PX1500IRTM', 'rack-eaton-9', '#272a2c'],
    eaton_9px3000irtm: ['Eaton 9PX3000IRTM', 'rack-eaton-9-3u', '#272a2c'],
    eaton_9px5kirtng2: ['Eaton 9PX5KIRTNG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px5kirtnbpg2: ['Eaton 9PX5KIRTNBPG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px6kirtng2: ['Eaton 9PX6KIRTNG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px6kirtnbpg2: ['Eaton 9PX6KIRTNBPG2', 'rack-eaton-9-g2-3u', '#272a2c'],
    eaton_9px8kirtng2: ['Eaton 9PX8KIRTNG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_9px8kirtnbpg2: ['Eaton 9PX8KIRTNBPG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_9px11kirtng2: ['Eaton 9PX11KIRTNG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_9px11kirtnbpg2: ['Eaton 9PX11KIRTNBPG2', 'rack-eaton-9-g2-4u', '#272a2c'],
    eaton_5e650iusb: ['Eaton 5E650iUSB', '5e', '#24272b'],
    eaton_5px1500irt: ['Eaton 5PX1500IRT', 'rack-eaton-5', '#272a2c'],
    eaton_9px1500irt2u: ['Eaton 9PX1500IRT2U', 'rack-eaton-9', '#272a2c'],
    ...Object.fromEntries(Object.entries(SC_DEPTH).map(([key,depth])=>
      [key,['Eaton '+key.slice(6).toUpperCase(),(isSCRack(key)?'rack-5sc-':'5sc-')+depth,'#343437']])),
  };
  const rangeKey = m => {
    if (typeof m !== 'string') return m;
    if (UPS_RANGE[m]) return m;
    const key = m.toLowerCase().replace(/[^a-z0-9]/g,'');
    return Object.keys(UPS_RANGE).find(k => k.replace(/_/g,'') === key ||
      UPS_RANGE[k][0].toLowerCase().replace(/[^a-z0-9]/g,'') === key ||
      UPS_RANGE[k][0].split(' ').slice(1).join('').toLowerCase().replace(/[^a-z0-9]/g,'') === key) || m;
  };
  // BR1500GI upright tower, 112 × 301 mm front. Indicators follow NUT, never a mock runtime.
  const br1500 = (headOn=false) => `<g class="ups-range br1500" data-ups-sku="BR1500GI" data-ups-view="${headOn?'front':'side'}">
    <defs>
      <linearGradient id="br-side" x2="1" y2=".4"><stop stop-color="#27272a"/><stop offset=".52" stop-color="#535359"/><stop offset="1" stop-color="#28292c"/></linearGradient>
      <linearGradient id="br-rail"><stop stop-color="#1b1b1e"/><stop offset=".06" stop-color="#48484c"/><stop offset=".2" stop-color="#242427"/><stop offset=".8" stop-color="#252629"/><stop offset=".96" stop-color="#515157"/><stop offset="1" stop-color="#121316"/></linearGradient>
      <linearGradient id="br-glass" x2=".18" y2="1"><stop stop-color="#74757b"/><stop offset=".08" stop-color="#141417"/><stop offset=".38" stop-color="#08090b"/><stop offset=".83" stop-color="#18191c"/><stop offset="1" stop-color="#0c0c0d"/></linearGradient>
      <radialGradient id="br-key" cx=".33" cy=".28" r=".7"><stop stop-color="#65666b"/><stop offset="1" stop-color="#17181a"/></radialGradient>
    </defs>
    <defs>
      <linearGradient id="br-cap" x2=".4" y2="1"><stop stop-color="#1b1b1c"/><stop offset=".35" stop-color="#636368"/><stop offset="1" stop-color="#111113"/></linearGradient>
      <linearGradient id="br-flank" x2=".9" y2=".6"><stop stop-color="#141419"/><stop offset=".48" stop-color="#49494e"/><stop offset=".87" stop-color="#67676c"/><stop offset="1" stop-color="#2b2b30"/></linearGradient>
    </defs>
        ${headOn?'':`    <path d="M65 25L101 10Q104 9 108 9H153L121 25Z" fill="url(#br-cap)" stroke="#18191b"/>
    <path d="M77 23L109 10H144L111 23" fill="#18181b"/>
    <path d="M79 22L109 10H141L110 22Z" fill="#101012"/>
    <path d="M111 23L144 10H151L120 24" fill="#929295" opacity=".55"/>
    <path d="M120 24L153 9V116L120 153Z" fill="url(#br-flank)" stroke="#131417"/>
    <path d="M123 25L152 11V115L123 147Z" stroke="#131415" stroke-width=".58" fill="none"/>
    <path d="M126 125L151 99V115L126 143Z" fill="#19191b"/>
    ${Array.from({length:15},(_,i)=>`<path d="M${127+i*1.62} ${126-i*1.7}v14" stroke="#49494d" stroke-width=".83"/>`).join('')}
    <text transform="translate(130 86) skewY(-34) scale(.56 1)" fill="#25252a" opacity=".56" font-size="10" font-weight="bold">APC</text>
`}    <path d="M65 27Q65 24 68 24L119 24Q122 24 122 27V150L120 153H67L65 150Z" fill="url(#br-rail)" stroke="#151518"/>
    <rect x="76" y="23" width="35" height="130" rx="3" fill="url(#br-glass)" stroke="#09090b"/>
    <path d="M66 26Q67 23 76 24L75 27H67Z M111 24H120L121 27H111Z" fill="url(#br-cap)"/>
    <path d="M77 34H110M68 149H75M111 149H120" stroke="#65656a" stroke-width=".45"/>
    <path d="M77 28V148M110 28V148" stroke="#76777d" stroke-width=".4"/>
    ${[84,93.5,103].map(x=>`<circle cx="${x}" cy="28" r="3.35" fill="url(#br-key)" stroke="#0d0d10" stroke-width=".44"/>`).join('')}
    <path d="M82.6 28h.8l1-1v2l-1-1m2-1q1 1 0 2M102 27h2.1v2H102Z" stroke="#d7d9dc" stroke-width=".4" fill="none"/>
    <circle cx="93.5" cy="28.1" r="1.45" fill="none" stroke="#ddd" stroke-width=".41"/>
    <path d="M93.5 26.2V28" stroke="white" stroke-width=".42"/>
    <rect x="80" y="37" width="27" height="25" rx="1" class="lcdbg"/>
    <g class="br-meter" fill="none" stroke="currentColor" stroke-width=".4"><rect x="85" y="39" width="16" height="3.4" rx=".35"/><path d="M101.6 40v1.6" stroke-width=".85"/><rect x="85.6" y="39.6" width="14.8" height="2.2" class="br-level" fill="currentColor" stroke="none"/></g>
    <text id="uplcd" x="93.5" y="52" class="lcd" style="font-size:7px">—</text>
    <text id="uplcds" x="93.5" y="59" class="lcds" style="font-size:3.4px"></text>
    <text x="93.5" y="92" font-size="8.5" font-weight="800" fill="#bbbcc1" text-anchor="middle">APC</text>
    <text x="93.5" y="134" font-size="3.5" fill="#d4d4d7" text-anchor="middle">Back-UPS<tspan x="93.5" dy="4.4">Pro 1500</tspan></text>
  </g>`;

  // Original UPS front panels. The activity mark and meters belong to the card.
  const upsPortrait = (label, model, headOn=false) => {
    const [name, shape] = UPS_RANGE[model];
    const x = shape === 'rack-apc-x', sku = name.split(' ')[1];
    const repeat = (n, f) => Array.from({length:n}, (_, i) => f(i)).join('');
    const gradient = (id, values) => `<linearGradient id="a-${id}">${values.map((v,i)=>`<stop offset="${i/(values.length-1)}" stop-color="#${v}"/>`).join('')}</linearGradient>`;
    const word = (x,y,size) => `<text x="${x}" y="${y}" font-family="Arial,sans-serif" font-size="${size}" font-weight="900" fill="#f0f0f0" text-anchor="middle">APC</text>`;
    const panel = `<rect width="38" height="41" rx="1.5" fill="#101114" stroke="#444548"/>
      <path d="M3 3H35M4 4H34" stroke="#737577" stroke-width=".5"/>
      ${repeat(4,i=>`<circle cx="${7+8*i}" cy="8" r="1.2" fill="#67696b"/>`)}
      <rect x="3" y="11" width="32" height="14" rx="1" fill="#252c35"/>
      ${repeat(4,i=>`<rect x="${3+17*(i%2)}" y="${28+6*Math.floor(i/2)}" width="15" height="4.2" rx=".8" fill="url(#a-key)" stroke="#59595b" stroke-width=".65"/>`)}
      <path d="M8 30h5M24 31l3-2 3 2M24 35l3 2 3-2M8 36h5" fill="none" stroke="#ccc" stroke-width=".6"/>`;
    const ear = `<rect width="10" height="46" rx="1" fill="url(#a-edge)"/>${[5,22,40].map(y=>`<rect x="2" y="${y}" width="6" height="3" rx="1.5" fill="#959596" stroke="#080808"/>`).join('')}`;
    let body;
    const brand = (cx,cy,size,ink='#ddd') => `<text x="${cx}" y="${cy}" text-anchor="middle" fill="${ink}" font-size="${size}" font-family="Arial,sans-serif" font-weight="bold">${name.split(' ')[0]}</text>`;
    const vents = (rows,cols,dx,dy) => repeat(rows,j=>repeat(cols,i=>`<rect x="${i*dx}" y="${j*dy}" width="${dx*.72}" height="${dy*.61}" rx=".45" fill="#090a0c"/>`));
    const powerKey = `<circle r="4" fill="#111218" stroke="#65656a" stroke-width=".44"/><path d="M0 -2.7v2.8M-1.65 -1.6a2.35 2.35 0 1 0 3.3 0" stroke="#d7d7da" stroke-width=".6" fill="none"/>`;
    const lcd = `<rect width="38" height="40" rx=".9" fill="url(#a-glass)" stroke="#090a0e"/><rect x="3" y="4" width="32" height="30" fill="#12151c"/><path d="M4 5H34V10L4 28Z" fill="#fff" opacity=".035"/>`;
    const rack = (front,steel=false) => { const depth=shape==='rack-srt-short'?16:shape==='rack-srt-long'||shape==='rack-eaton-5-long'||shape==='rack-eaton-9-long'?26:20; return `<g transform="${headOn?'translate(24 62)':'translate(14 62) skewY(1)'}">
        ${headOn?'':`      <path d="M4 0L${24+depth} -24H${222+depth}L222 0Z" fill="url(#a-shell)" stroke="#222328"/>
      <path d="M222 0L${222+depth} -24V15L222 44Z" fill="url(#a-edge)"/>
`}      <rect width="222" height="44" rx="2" fill="url(#a-edge)" stroke="#131317"/>
      ${steel?'<path d="M2 1H220V2H2Z" fill="#999a9e"/>':''}
      ${front}</g>`; };
    if (isSCRack(model)) {
      // Rack orientation only. Two IR ratings share the short silver chassis.
      const depth=SC_DEPTH[model], short=depth===405, width=short?220:220.5;
      const dx=headOn?0:depth*.059, dy=dx*.61;
      body=`<g class="sc-case sc-rack" data-depth="${depth}" data-width="${width*2}" data-finish="black"
          transform="translate(${135-(width-dx)/2} ${headOn?66:69})">
        ${headOn?'':`<path d="M0 0L${-dx} ${-dy}h${width}L${width} 0Z" fill="${short?'url(#a-metal)':'url(#a-shell)'}" stroke="#27292b" stroke-width=".6"/>
          <path d="M0 0L${-dx} ${-dy}v43.1L0 43.1Z" fill="${short?'#a6a7aa':'url(#a-side)'}" stroke="#28292a" stroke-width=".6"/>
          ${short?'<path d="M-20 -5l6 4v18l-6 -4zm10 6l6 4v18l-6 -4z" stroke="#757779" fill="#bcbec2"/>':''}` }
        <rect width="${width}" height="43.1" rx="1.4" fill="#2b2b2e" stroke="#111214" stroke-width=".7"/>
        <rect x="2" y="1" width="57" height="41" rx=".7" fill="#37383b"/>
        <path d="M4 1H218M4 42H218" stroke="#68696c" stroke-width=".4"/>
        <rect x="60" y="2" width="106" height="39" fill="url(#a-dots)" stroke="#1b1c1d" stroke-width=".65"/>
        <rect x="102" y="16" width="22" height="11" rx="1" fill="#333538"/>
        <text x="113" y="23.4" font-size="5.4" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" fill="#eee">EATON</text>
        <path d="M171 1v41M217 1v41" stroke="#111214" stroke-width=".8"/>
        <rect x="177" y="10" width="30" height="22" rx="1.2" fill="#191a1c" stroke="#0c0c0e"/>
        <rect x="179" y="12" width="18" height="18" rx=".5" fill="url(#a-glass)" stroke="#484b51" stroke-width=".45"/>
        ${repeat(3,i=>`<circle cx="202" cy="${14.5+i*6.5}" r="2.5" fill="#141516" stroke="#47484b" stroke-width=".45"/>`)}
        <path d="M202 13v1.5m-.9-.8a1.25 1.25 0 1 0 1.8 0M201 21h2m-2 6l1 .7-1 .7" stroke="#ceced0" fill="none" stroke-width=".55"/>
      </g>`;
    } else if (isSC(model)) {
      const depth=SC_DEPTH[model], dx=headOn?0:depth*.135, dy=dx*.31;
      body=`<g class="sc-case" data-depth="${depth}" data-finish="black" transform="translate(${90+dx/2} 19)">
        ${headOn?'':`<path d="M0 0L${-dx} ${-dy}h90L90 0Z" fill="url(#a-shell)"/>
          <path d="M0 0L${-dx} ${-dy}v126L0 126Z" fill="url(#a-side)" stroke="#19191c"/>`}
        <rect width="90" height="126" rx="2" fill="url(#a-edge)" stroke="#121214"/>
        <rect x="2" y="3" width="86" height="121" rx="1" fill="#343437"/>
        <path d="M3 2H87" stroke="#69696c" stroke-width=".7"/>
        <rect x="3" y="40" width="84" height="49" rx="1" fill="url(#a-dots)" stroke="#1c1d1f"/>
        <rect x="35" y="59" width="20" height="10" rx="1" fill="#393a3c"/>
        <text x="45" y="65.8" font-size="5" font-family="Arial,sans-serif" font-weight="900" text-anchor="middle" fill="#eee">EATON</text>
        <rect x="54" y="7" width="32" height="28" rx="1" fill="#161618" stroke="#080809"/>
        <rect x="56" y="10" width="19" height="22" rx=".6" fill="url(#a-glass)" stroke="#414549" stroke-width=".45"/>
        ${repeat(3,i=>`<circle cx="80.5" cy="${13+i*8}" r="3.1" fill="#151517" stroke="#535456" stroke-width=".5"/>`)}
        <path d="M80.5 11v2m-1-1a1.6 1.6 0 1 0 2 0M79 21h3m-2 7l1.5 1-1.5 1" fill="none" stroke="#cbcccf" stroke-width=".6"/>
      </g>`;
    } else if (shape === 'pfc' || shape === 'pfc-small' || shape === 'value' || shape === 'pfc-eu-gen2') {
      const small = shape === 'pfc-small', vp = shape === 'value';
      const ports = shape==='pfc-eu-gen2' || ['cyberpower_cp1000pfclcd','cyberpower_cp1500pfclcd'].includes(model);
      const w = small ? 54 : 48, depth = small ? 23 : 32;
      body = `<g transform="translate(${135-(w+(headOn?0:depth))/2} 11)">
        ${headOn?'':`        <path d="M${w} 2l${depth} 16v107l-${depth} 9Z" fill="url(#a-side)" stroke="#1e1e23"/>
        <g transform="translate(${w+2} 11) skewY(25)">${vents(5,small?5:7,3.7,3.4)}</g>
        <g transform="translate(${w+2} 111) skewY(-12)">${vents(5,small?5:7,3.7,3.2)}</g>
`}        <path d="M0 4Q${w/2} -4 ${w} 3V133Q${w/2} 136 0 133Z" fill="url(#a-rail)" stroke="#1e2027"/>
        <g transform="translate(${(w-38)/2} 0)">
          <path d="M0 5Q19 2 38 5V131H0Z" fill="url(#a-glass)" stroke="#05060a"/>
          ${vp?`<g transform="translate(19 17)">${powerKey}</g>
          <rect x="4" y="25" width="30" height="23" fill="#1e2027"/>
          <path d="M4 51H34V56H4ZM19 51V56" fill="#18191e" stroke="#62646e" stroke-width=".5"/>`:
          `<g transform="translate(5 15)">${powerKey}</g>
          ${repeat(3,i=>`<rect x="${11+i*9}" y="11" width="8" height="8" fill="#101116" stroke="#56555d" stroke-width=".45"/>`)}
          <path d="M13 14h4l-2 2ZM22 16h4l-2 -2ZM30 15h5" fill="#ccc" stroke="#ccc" stroke-width=".5"/>
          <path d="M0 64H38V74L0 ${headOn?74:72}" fill="#050509"/>
          <g transform="translate(0 24)">${lcd}</g>
          <rect y="74" width="38" height="14" fill="#23232a" stroke="#0a0a0d" stroke-width=".55"/>
          ${ports?'<g class="pfc-ports" fill="#08080a" stroke="#a8a7aa" stroke-width=".6"><rect x="7" y="79" width="10" height="3.5"/><rect x="23" y="79" width="7" height="3.5" rx="1.6"/></g>':''}
          ${shape==='pfc-eu-gen2'?'':`<text x="19" y="126" text-anchor="middle" fill="#aaa" font-size="3.1">${name.match(/\d+/)[0]} VA</text>`}`}
          ${brand(19,119,5)}
        </g></g>`;
    } else if (shape.startsWith('cp-pfc-eu')) {
      // Gen.1 230 V front. UK and Schuko photos are byte-identical by size.
      // The physical LCD is blank: the card status/meter below is HA data.
      const small=shape==='cp-pfc-eu-small', w=small?48:49, h=small?114:137, d=small?25:31, y=149-h;
      const frontH=h-11;
      body = `<g class="cp-eu-pfc" transform="translate(${135-(w+(headOn?0:d))/2} ${y})">
        ${headOn?'':`        <path d="M4 5Q${w/2} -2 ${w} 5L${w+d} 18L${w+d} ${h-12}L${w} ${h}L1 ${h}Z" fill="url(#a-side)" stroke="#17181b"/>
        <path d="M3 5Q${w/2} -3 ${w} 5L${w+d} 18L${w+5} 9L${w-3} 6Q${w/2} 1 3 8Z" fill="#57585b" opacity=".62"/>
        <path d="M${w} 5L${w+d} 18V${h-12}L${w} ${h}Z" fill="url(#a-shell)" stroke="#16171b"/>
        <g transform="translate(${w+8} 16) skewY(27)">${vents(3,small?5:6,2.6,2.4)}</g>
        <g transform="translate(${w+7} ${h-19}) skewY(-20)">${vents(4,small?5:6,2.7,2.3)}</g>
`}        <path d="M0 7Q${w/2} -4 ${w} 7V${h-5}L${w-5} ${h}H5Q0 ${h-3} 0 ${h-8}Z" fill="url(#a-edge)" stroke="#18191b"/>
        <path d="M5 8Q${w/2} 1 ${w-6} 8V${h-12}H5Z" fill="url(#a-glass)" stroke="#141418"/>
        <g transform="translate(${w/2} 17)">${powerKey}</g>
        <rect x="9" y="27" width="${w-18}" height="22" rx=".6" fill="#12171d"/>
        <path d="M10 28H${w-10}L10 42Z" fill="#bfcdd9" opacity=".045"/>
        ${repeat(3,i=>`<rect class="cp-pfc-control" x="${9+i*(w-18)/3}" y="50" width="8" height="7" rx=".5" fill="#16171b" stroke="#76777a" stroke-width=".4"/><circle cx="${13+i*(w-18)/3}" cy="53" r=".9" fill="#a4a4a4"/>`)}
        ${small?'':`<g class="cp-usb-a-pair" fill="#060709" stroke="#96979a" stroke-width=".45"><rect x="12" y="77" width="10" height="3.5"/><rect x="${w-22}" y="77" width="10" height="3.5"/><path d="M14 78h6M${w-20} 78h6" stroke="#63666b"/></g>`}
        ${brand(w/2,frontH-12,5.5)}
      </g>`;
    } else if (shape === 'value-small') {
      const w=54, h=112, d=29;
      body=`<g class="cp-value-small" transform="translate(${135-(w+(headOn?0:d))/2} 35)">
        ${headOn?'':`       <path d="M0 4Q${w/2} -3 ${w} 4L${w+d} 16V${h-10}L${w} ${h}H0Z" fill="url(#a-side)" stroke="#16171a"/>
       <path d="M${w} 4L${w+d} 16V${h-10}L${w} ${h}Z" fill="url(#a-shell)"/>
       <g transform="translate(${w+3} 11) skewY(25)">${vents(6,7,3,2.7)}</g>
       <g transform="translate(${w+3} ${h-20}) skewY(-18)">${vents(5,7,3,2.7)}</g>
`}       <path d="M0 4Q${w/2} -3 ${w} 4V${h}H0Z" fill="url(#a-edge)" stroke="#18191d"/>
       <path d="M7 12Q27 8 47 12V105H7Z" fill="url(#a-glass)" stroke="#101014"/>
       <g transform="translate(27 18)">${powerKey}</g>
       <rect x="13" y="27" width="28" height="25" rx=".7" fill="#15191f"/>
       <path d="M14 28H40L14 43Z" fill="#ddd" opacity=".04"/>
       <rect x="12" y="55" width="14" height="6" rx=".4" fill="#17191d" stroke="#666"/>
       <rect x="28" y="55" width="14" height="6" rx=".4" fill="#17191d" stroke="#666"/>
       ${brand(27,99,5.5)}
      </g>`;
    } else if (shape.startsWith('cp-pr-tower')) {
      const small=shape==='cp-pr-tower-small', sl=shape==='cp-pr-tower-sl';
      const w=small?82:92, h=small?97:123, d=small?40:48, y=147-h, x=(270-w-(headOn?0:d))/2;
      body=`<g class="cp-pr-tower" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 5L${d} -12H${w+d}L${w} 5Z" fill="url(#a-shell)" stroke="#27282a"/>
        <path d="M${w} 5L${w+d} -12V${h-13}L${w} ${h}Z" fill="url(#a-side)" stroke="#323436"/>
        <g transform="translate(${w+8} 10) skewY(-21)">${vents(13,small?8:10,3.5,3.3)}</g>
`}        <path d="M0 4H${w}V${h-3}H${w*.76}L${w*.72} ${h-9}H${w*.28}L${w*.24} ${h-3}H0Z" fill="url(#a-edge)" stroke="#18191b"/>
        <rect x="9" y="2" width="${w-18}" height="${h-10}" rx="2" fill="#313337" stroke="#16171a"/>
        <path d="M${w*.25} 2H${w*.75}V${sl?h*.55:h*.45}Q${w*.75} ${sl?h*.58:h*.48} ${w*.67} ${sl?h*.58:h*.48}H${w*.33}Q${w*.25} ${sl?h*.58:h*.48} ${w*.25} ${sl?h*.55:h*.45}Z" fill="url(#a-glass)" stroke="#121318"/>
        <g transform="translate(${w/2} 11)">${powerKey}</g>
        ${sl?'':`<g fill="#696b6c"><circle cx="${w*.32}" cy="10" r="1.1"/><circle cx="${w*.67}" cy="10" r="1.1"/><circle cx="${w*.67}" cy="16" r="1.1"/></g>`}
        <rect x="${w*.32}" y="20" width="${w*.36}" height="${sl?30:18}" rx="1.1" fill="#12171c" stroke="#5c5e66" stroke-width=".5"/>
        ${repeat(sl?3:5,i=>`<rect x="${w*.3+i*w*.4/(sl?3:5)}" y="${sl?53:42}" width="${w*.4/(sl?3:5)-1}" height="4.2" rx=".4" fill="#202126" stroke="#777" stroke-width=".4"/>`)}
        <g transform="translate(${w*.26} ${h*.63})">${repeat(5,j=>repeat(8,i=>`<rect x="${i*w*.06}" y="${j*2.2}" width="${w*.044}" height="1.4" rx=".75" fill="#17181a"/>`))}</g>
        <rect x="${w*.32}" y="${h*.79}" width="${w*.36}" height="9" rx="1" fill="#111216"/>${brand(w/2,h*.79+6.5,6)}
        <path d="M${w*.29} ${h-8}H${w*.71}L${w*.76} ${h}H${w*.24}Z" fill="#141518"/>
      </g>`;
    } else if (shape.startsWith('cp-pr-rack')) {
      const long=shape.endsWith('-long'), newer=shape.includes('-c-')||shape.includes('-lithium-'), lithium=shape.includes('-lithium-'), d=long?26:18,w=220;
      body=`<g class="cp-pr-rack" transform="translate(${(270-w-(headOn?0:d))/2} 62)${headOn?'':' skewY(1)'}">
        ${headOn?'':`        <path d="M0 0L${d} -23H${w+d}L${w} 0Z" fill="url(#a-shell)" stroke="#202125"/>
        <path d="M${w} 0L${w+d} -23V20L${w} 43Z" fill="url(#a-side)" stroke="#232427"/>
`}        <rect width="${w}" height="43" rx="1.8" fill="${lithium?'#c7c8cb':'url(#a-edge)'}" stroke="#151619"/>
        <rect x="3" y="3" width="138" height="37" fill="${lithium?'#d6d7d9':'#303237'}"/>
        <g transform="translate(5 5)">${repeat(7,j=>repeat(12,i=>`<rect x="${i*11.1+(j%2)*2}" y="${j*4.8}" width="8.4" height="2.8" rx="1.4" fill="#08090b"/>`))}</g>
        <rect x="6" y="14" width="41" height="12" fill="#121316" rx=".5"/>${brand(26.5,22,6.1)}
        <rect x="143" y="2" width="42" height="39" fill="#15171a" stroke="#515459" stroke-width=".48"/>
        <g transform="translate(164 9) scale(.68)">${powerKey}</g>
        <circle cx="149" cy="9" r="1" fill="#777"/><circle cx="178.5" cy="8" r="1" fill="#777"/><circle cx="178.5" cy="12" r="1" fill="#777"/>
        <rect x="146" y="15" width="36" height="${newer?14:13}" rx=".8" fill="#151a20" stroke="#62666c" stroke-width=".4"/>
        ${repeat(5,i=>`<rect x="${146+i*7.3}" y="33" width="6.1" height="4.2" rx=".48" fill="#1a1c21" stroke="#626569" stroke-width=".4"/>`)}
        <rect x="187" y="2" width="30" height="39" fill="${lithium?'#d9dade':'#15161a'}" stroke="#393a40" stroke-width=".45"/>
        <text x="202" y="19" text-anchor="middle" font-size="3.2" fill="${lithium?'#252529':'#e5e5e7'}" font-weight="bold">PROFESSIONAL</text>
        <path d="M193 21h18" stroke="#c34745" stroke-width="1.7"/>
        ${lithium?'<text x="202" y="27" text-anchor="middle" font-size="3.2" fill="#b33434">LITHIUM</text>':''}
      </g>`;
    } else if (shape.startsWith('br-mi') || shape==='br-si') {
      const si=shape==='br-si', small=shape==='br-mi-small', w=small?47:si?52:54, h=small?98:136, d=small?44:51, top=146-h, left=135-(w+(headOn?0:d))/2;
      const keys = y => repeat(3,i=>`<circle cx="${w/2+(i-1)*10}" cy="${y}" r="3.5" fill="url(#a-key)" stroke="#777" stroke-width=".45"/>`);
      body = `<g class="br-exterior ${si?'br-si':'br-mi'}" transform="translate(${left} ${top})">
        ${headOn?'':`        <path d="M0 0L${d} -13H${w+d}L${w} 0Z" fill="url(#a-shell)"/>
        <path d="M${w} 0L${w+d} -13V${h-25}L${w} ${h}Z" fill="url(#a-side)" stroke="#1c1d21"/>
        <g transform="translate(${w+4} ${h*.71}) skewY(-24)">${vents(5,Math.floor((d-8)/3),3,3)}</g>
`}        <rect width="${w}" height="${h}" rx="4" fill="url(#a-edge)" stroke="#1c1d21"/>
        <rect x="8" y="1" width="${w-16}" height="${h-2}" rx="3" fill="url(#a-glass)" stroke="#111215"/>
        ${!si?keys(8):''}<rect class="br-display" x="12" y="${si?8:17}" width="${w-24}" height="${si?27:22}" rx="1.3" fill="#101722" stroke="#57595e" stroke-width=".6"/>
        ${si?keys(42)+`<g class="br-usb-ports"><rect x="${w/2-13}" y="51" width="13" height="4.5" fill="#08080a" stroke="#78797c"/><rect x="${w/2+3}" y="51" width="8" height="4.5" rx="2" fill="#08080a" stroke="#78797c"/></g>`:''}
        ${word(w/2,h*.7,9)}<text x="${w/2}" y="${h-9}" text-anchor="middle" font-size="4" fill="#bbb">Back-UPS Pro</text>
        </g>`;
    } else if (shape === '5e') {
      body = `${headOn?'':`<path d="M55 27L141 10L218 15L132 36Z" fill="#343438"/>
        <path d="M132 36L218 15V108L132 144Z" fill="url(#a-side)"/>
        <g transform="translate(136 40) skewY(-14)">${vents(8,24,3.3,3)}</g>
        <g transform="translate(136 117) skewY(-21)">${vents(5,24,3.3,3)}</g>
`}        <g transform="${headOn?'translate(96.5 27)':'translate(55 27) skewY(6)'}">
          <rect width="77" height="109" rx="2" fill="url(#a-side)" stroke="#181819"/>
          <path d="M1 1H76V34H1Z" fill="url(#a-edge)"/>
          <rect x="16" y="8" width="10" height="10" rx="1" fill="#101114" stroke="#bababa"/>
          <path d="M18 16v-4l2-2h3l1 2v4Z" fill="#43444a"/>
          <g transform="translate(53 14) scale(1.45)">${powerKey}</g>
          <rect y="35" width="77" height="41" fill="url(#a-dots)"/>
          <rect x="25" y="49" width="27" height="13" fill="#232326"/>${brand(38,58,8)}
        </g>`;
    } else if (shape === 'rack-cp') {
      body = rack(`<rect x="3" y="3" width="146" height="38" fill="#45464b"/>
        <g transform="translate(6 5)" fill="#09090b">${repeat(8,j=>repeat(11,i=>`<rect x="${13*i}" y="${4.4*j}" width="10" height="3" rx="1.5"/>`))}</g>
        <rect x="10" y="17" width="40" height="10" fill="#28292d"/>${brand(30,24,6)}
        <rect x="151" y="2" width="69" height="40" rx="2" fill="#111216"/>
        <g transform="translate(182 10)">${powerKey}</g><rect x="156" y="16" width="35" height="15" fill="#1d2431"/>
        ${repeat(5,i=>`<rect x="${156+7*i}" y="33" width="6" height="4" rx=".7" fill="url(#a-key)"/>`)}
        <path d="M196 13h19M196 26h19M196 37h19" stroke="#717176" stroke-width="2"/>`);
    } else if (shape.startsWith('eaton-3s-')) {
      // 3S Gen2: physical outlets differ regionally. No outlet state shown.
      const [, ,region,size]=shape.split('-'),large=size==='large',iec=region==='i',n=iec||large?4:3;
      const w=202,h=large?103:88,x=headOn?34:28,y=headOn?(146-h)/2:large?20:27,dy=11,d=17;
      const socket=(cx,cy)=>{
        const holes=region==='b'?'<path d="M-1.7 -6H1.7V-.5H-1.7ZM-7.2 3H-1.2V6.3H-7.2ZM1.2 3H7.2V6.3H1.2Z" fill="#090b0d"/>':
          iec?'<path d="M-8 -6H8L11 -2V6H-11V-2Z" fill="#111215" stroke="#7a7c80" stroke-width=".6"/><path d="M-1.3 -4H1.3V-.8H-1.3ZM-6 1H-2.8V4H-6ZM2.8 1H6V4H2.8Z" fill="#b6b7b8"/>':
          `<circle r="9.5" fill="#33363a" stroke="#121316" stroke-width=".9"/><circle cx="-4" cy="2" r="1.7" fill="#090a0b"/><circle cx="4" cy="2" r="1.7" fill="#090a0b"/>${region==='f'?'<circle cy="-4" r="1.3" fill="#b1b2b4" stroke="#343639" stroke-width=".4"/>':'<path d="M-2 -8h4M-2 8h4" stroke="#a2a4a7" stroke-width="1.2"/>'}`;
        return `<g class="eaton-3s-socket ${region}" transform="translate(${cx} ${cy})">${iec?'':region==='b'?'<rect x="-11" y="-10" width="22" height="20" rx="2.2" fill="#424448" stroke="#1e2022"/>':''}${holes}</g>`;
      };
      body=`<g class="eaton-3s-case" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M10 7H${w-4}Q${w+4} 7 ${w+4} 14V${h+d-3}Q${w+4} ${h+d} ${w-3} ${h+d}H10Q2 ${h+d} 2 ${h+d-6}V14Z" fill="url(#a-edge)" stroke="#17191d"/>
        <path d="M3 ${h-3}L${w} ${h-3}L${w+4} ${h+d-3}L7 ${h+d-3}Z" fill="#151619"/>
`}        <path d="M0 4Q0 -1 8 -1H${w-9}Q${w} -1 ${w} 7V${h-8}Q${w} ${h} ${w-8} ${h}H8Q0 ${h} 0 ${h-7}Z" fill="#f1f0ee" stroke="#b4b4b6"/>
        <path d="M3 7V${h-7}Q3 ${h-3} 8 ${h-3}H${w-8}" stroke="#fff" stroke-width="1.1" fill="none"/>
        <g transform="translate(12 ${h/2}) rotate(-90)">${brand(0,0,12,'#1f2225')}<text x="0" y="9" font-size="5" fill="#292b2d" text-anchor="middle">3S</text></g>
        ${[h*.27,h*.73].map((cy,row)=>`<rect x="46" y="${cy-14}" width="${w-57}" height="28" rx="4" fill="#303236" stroke="#1a1c1f" stroke-width=".6"/>${repeat(n,i=>socket(60+i*(w-80)/(n-1),cy))}<text x="39" y="${cy+3}" font-size="7" text-anchor="middle" fill="#282a2f">${row?'⊞':'ϟ'}</text>`).join('')}
        ${large?`<g class="eaton-3s-usb" fill="#101114" stroke="#707176" stroke-width=".6"><rect x="${w-21}" y="${h/2-3}" width="8" height="4.5"/><rect x="${w-31}" y="${h/2-3}" width="8" height="4.5"/></g>`:''}
        <rect x="${w-8}" y="${h/2-3}" width="3" height="7" rx="1.2" fill="#969898"/>
        ${headOn?'':`        <g transform="translate(${w-18} ${h+8}) scale(.8)">${powerKey}</g>
        <rect x="${w-31}" y="${h+5}" width="5" height="5" rx=".5" fill="#25272b" stroke="#66676a"/>
`}      </g>`;
    } else if (shape.startsWith('eaton-5e-')) {
      // Gen2 chassis uses smooth front, narrow cyan trim and combined USB/ON panel.
      const gen2=shape.includes('-g2-'),large=shape.endsWith('-large');
      const w=large?(gen2?81:92):70,h=large?(gen2?116:126):102,d=large?(gen2?63:90):55,y=146-h,x=(270-w-(headOn?0:d))/2;
      body=`<g class="eaton-5e-case" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 0L${d} -15H${w+d}L${w} 0Z" fill="url(#a-shell)" stroke="#292a2e"/>
        <path d="M${w} 0L${w+d} -15V${h-15}L${w} ${h}Z" fill="url(#a-side)" stroke="#212227"/>
        ${gen2?'':`<g transform="translate(${w+3} 4) skewY(-13)">${vents(7,Math.floor(d/3.3),3,2.6)}</g><g transform="translate(${w+3} ${h-25}) skewY(-13)">${vents(6,Math.floor(d/3.3),3,2.6)}</g>`}
`}        <rect width="${w}" height="${h}" rx="3.2" fill="url(#a-edge)" stroke="#141519"/>
        ${gen2?`<path d="M2 ${h*.42}H${w-2}" stroke="#24252a" stroke-width=".95"/><rect x="${w*.28}" y="2" width="${w*.44}" height="21" rx="2" fill="#17191d" stroke="#3c3e43"/><rect class="eaton-5e-usb" x="${w*.32}" y="5" width="7" height="8" rx=".9" fill="#111215" stroke="#777"/><g transform="translate(${w*.63} 10) scale(.85)">${powerKey}</g><path d="M${w*.31} 17H${w*.69}" stroke="#298ba4" stroke-width="1.15"/>${brand(w/2,h*.89,8)}`:
          `<rect x="2" y="1" width="${w-4}" height="${h*.31}" fill="url(#a-edge)"/><rect class="eaton-5e-usb" x="${w*.24}" y="9" width="11" height="11" rx="1" fill="#15161a" stroke="#696a6d"/><g transform="translate(${w*.72} 14) scale(1.16)">${powerKey}</g><rect y="${h*.34}" width="${w}" height="${h*.4}" fill="url(#a-dots)"/><rect x="${w*.33}" y="${h*.5}" width="${w*.34}" height="12" fill="#292b2e"/>${brand(w/2,h*.5+8.5,8)}`}
      </g>`;
    } else if (shape.startsWith('rack-eaton-5-g2')||shape.startsWith('rack-eaton-9-g2')||shape==='rack-eaton-5-3u'||shape==='rack-eaton-9-3u') {
      const gen2=shape.includes('-g2'),nine=shape.includes('-9-'),tall=shape.endsWith('3u'),higher=shape.endsWith('4u'),large=shape.endsWith('long');
      const w=higher?205:222,h=higher?84:tall?64:44,d=nine&&gen2?(higher?33:30):large?29:21,x=(270-w-(headOn?0:d))/2,y=104-h/2;
      const grille=(xx,ww)=>`<rect x="${xx}" y="3" width="${ww}" height="${h-6}" rx="1.5" fill="${gen2?'#55585c':'url(#a-metal)'}" stroke="#8b8c8f" stroke-width=".5"/><rect x="${xx+1}" y="4" width="${ww-2}" height="${h-8}" fill="url(#a-perf)"/>`;
      const panelX=nine?(w-40)/2:177, cw=nine?40:39, ch=higher?50:tall?39:31, py=(h-ch)/2;
      const fascia=nine&&gen2?`${grille(3,(w-56)/2)}${grille((w+56)/2,(w-56)/2-3)}<rect x="${panelX-6}" y="3" width="${cw+12}" height="${h-6}" fill="#44474b" stroke="#93969a" stroke-width=".65"/><rect x="${w-43}" y="${h/2-5}" width="14" height="10" rx=".7" fill="#d8d9db"/>${brand(w-36,h/2+2.5,4.6,'#1b5077')}`:nine?`${grille(3,74)}${grille(145,74)}<path d="M79 ${h*.36}h4q9 8 0 16h-4ZM143 ${h*.36}h-4q-9 8 0 16h4Z" fill="url(#a-key)"/><rect x="169" y="${h/2-6}" width="28" height="12" rx="1" fill="#dedede"/>${brand(183,h/2+3,8,'#1b5077')}`:
        gen2?`${grille(3,169)}<rect x="13" y="${h/2-6}" width="25" height="12" rx="1" fill="#e9eaeb"/>${brand(25.5,h/2+3,7.5,'#23678d')}`:
          `<rect x="2" y="2" width="52" height="${h-4}" fill="#444649"/>${grille(55,115)}<rect x="97" y="${h/2-6}" width="29" height="12" rx=".6" fill="#303235"/>${brand(111.5,h/2+3,8)}`;
      body=`<g class="eaton-rack-exp" transform="translate(${x} ${y})${headOn?'':' skewY(1)'}">
        ${headOn?'':`        <path d="M0 0L${d} -23H${w+d}L${w} 0Z" fill="url(#a-shell)" stroke="#232429"/>
        <path d="M${w} 0L${w+d} -23V${h-23}L${w} ${h}Z" fill="url(#a-side)" stroke="#29292e"/>
`}        <rect width="${w}" height="${h}" rx="1.8" fill="url(#a-edge)" stroke="#191b1e"/>
        ${fascia}<g transform="translate(${panelX} ${py})">
        <rect width="${cw}" height="${ch}" rx="1.6" fill="#16191e" stroke="#6b6c70" stroke-width=".5"/>
        <rect x="3.5" y="4" width="${cw-7}" height="${ch-12}" rx="1" fill="#17202b" stroke="#101216"/>
        ${repeat(5,i=>`<rect x="${3+i*(cw-6)/5}" y="${ch-6.5}" width="${(cw-6)/5-1}" height="4.7" rx=".6" fill="url(#a-key)"/>`)}
        </g></g>`;
    } else if (shape.startsWith('rack-eaton')) {
      const nine = shape.startsWith('rack-eaton-9');
      const grille = (x,w) => `<rect x="${x}" y="2" width="${w}" height="40" fill="url(#a-metal)" stroke="#909092" stroke-width=".55"/>
        <rect x="${x+1}" y="3" width="${w-2}" height="38" fill="url(#a-perf)"/>`;
      const face = nine ? `${grille(2,73)}${grille(148,72)}
        <path d="M76 15h4q8 7 0 14h-4ZM147 15h-4q-8 7 0 14h4Z" fill="url(#a-key)"/>
        <rect x="170" y="16" width="28" height="12" rx="1" fill="#d5d5d6"/>${brand(184,25,8,'#1e5584')}`
        : `<rect x="1" y="2" width="54" height="40" fill="#434346"/>${grille(56,105)}
        <rect x="96" y="16" width="26" height="12" fill="#37383a"/>${brand(109,25,8)}`;
      body = rack(`${face}<g transform="translate(${nine?96:167} 6) scale(${nine?1:1.6} 1)">
        <rect width="31" height="32" rx="1" fill="#171718"/>
        <rect x="3" y="3" width="25" height="19" rx=".5" fill="#18202f" stroke="#090a0c"/>
        <path d="M4 4H27L4 14Z" fill="#515868" opacity=".23"/>
        ${repeat(5,i=>`<rect x="${2+i*5.6}" y="24" width="4.7" height="6" rx=".65" fill="url(#a-key)"/>`)}
      </g>`,true);
    } else if (shape.startsWith('rack-srt-hv')) {
      const ru=Number(shape.slice(-1)), h=ru===6?111:ru*21, w=ru===6?185:220, y=ru===6?22:Math.round(100-h/2), x=(270-w-(headOn?0:24))/2;
      const half=ru===6?h/2:h, ctr=ru===6?40:42;
      const mesh=(yy,hh,screen) => `<rect x="3" y="${yy+3}" width="${w-6}" height="${hh-6}" rx="1" fill="url(#a-edge)" stroke="#777" stroke-width=".6"/>
        <rect x="6" y="${yy+5}" width="${screen?w-ctr-9:w-12}" height="${hh-10}" fill="url(#a-dots)"/>
        ${word(22,yy+hh/2+3,8)}
        ${screen?`<g transform="translate(${w-ctr} ${yy+Math.max(3,(hh-41)/2)}) scale(.95 1)">${panel}</g>`:''}`;
      body=`<g class="srt-high-rack" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 0L47 -21H${w+24}L${w} 0Z" fill="url(#a-shell)" stroke="#303035"/>
        <path d="M${w} 0L${w+24} -21V${h-22}L${w} ${h}Z" fill="url(#a-side)"/>
`}        <rect width="${w}" height="${h}" rx="3" fill="#24252a" stroke="#111"/>
        ${mesh(0,half,true)}${ru===6?mesh(half,half,false):''}
        ${[-6,w].map(xx=>`<rect x="${xx}" width="6" height="${h}" fill="#4e4f53"/>${repeat(ru,i=>`<circle cx="${xx+3}" cy="${(i+.5)*h/ru}" r="1.35" fill="#111115"/>`) }`).join('')}
        </g>`;
    } else if (shape.startsWith('rack-srt')) {
      body = rack(`<g transform="translate(-9 0)">${ear}</g><g transform="translate(221 0)">${ear}</g>
        <rect x="4" y="4" width="167" height="36" fill="url(#a-dots)" stroke="#101012"/>
        ${word(29,25,10)}<g transform="translate(177 2)">${panel}</g>`);
    } else if (shape === 'strip') {
      const region=sku.slice(-2), usbC=/^BE(?:850|1050)/.test(sku);
      const socket = (i) => {
        const x = 23 + (i===0 || i===4 ? 0 : 35+((i%4)-1)*33), y=22+30*Math.floor(i/4);
        if(region==='UK')return `<g class="be-socket uk" transform="translate(${x} ${y}) rotate(${i<4?0:180})">
          <path d="M-10 -6h6v3h-6ZM4 -6h6v3H4ZM-1.6 3h3.2v8h-3.2Z" fill="#0b0b0d" stroke="#878789" stroke-width=".55"/></g>`;
        const core = region==='IT' ? '<circle cx="-5.5" r="2"/><circle r="1.9"/><circle cx="5.5" r="2"/>' : '<circle cx="-4.6" r="2.2"/><circle cx="4.6" r="2.2"/>';
        return `<g class="be-socket ${region.toLowerCase()}" transform="translate(${x} ${y}) rotate(${region==='IT'?-35:0})">
          <circle r="13.5" fill="#303034" stroke="#9a9a9b" stroke-width=".8"/>
          <circle r="10.7" fill="#555559" stroke="#202025" stroke-width=".6"/>
          <g fill="#111116">${core}</g>
          ${region==='FR'?'<circle cy="-6" r="1.75" fill="#b9b9ba" stroke="#555" stroke-width=".3"/>':'<path d="M-3 -12h6v3h-6ZM-3 9h6v3h-6Z" fill="#c1c1c3" opacity=".75"/>'}</g>`;
      };
      body = `<g transform="${headOn?'translate(20.5 45)':'translate(18 56) skewY(-8)'}">
        ${headOn?'':`        <path d="M0 0H229V69Q228 76 221 76H7Q0 76 0 69Z" fill="url(#a-shell)" stroke="#151516"/>
        <path d="M0 48H229V60H0Z" fill="url(#a-slots)"/><path d="M3 70H226" stroke="#222"/>
`}        <g transform="${headOn?'':'skewX(9) scale(.95 .65)'}">
          <rect width="229" height="72" rx="6" fill="url(#a-edge)" stroke="#141416"/>
          <rect x="4" y="4" width="177" height="64" rx="2" fill="#333335" stroke="#171718"/>
          <rect x="6" y="6" width="142" height="60" fill="#6e6e70"/>
          ${repeat(8,socket)}
          <path d="M110 7V65" stroke="#aaa" stroke-width=".5"/>
          <rect x="154" y="8" width="21" height="16" rx="2" fill="#171719"/>
          <rect class="be-usb-a" x="158" y="10" width="13" height="4" rx=".3" fill="#08080a" stroke="#999" stroke-width=".7"/>
          ${usbC?'<rect class="be-usb-c" x="161" y="17" width="7" height="3" rx="1.5" fill="#08080a" stroke="#999" stroke-width=".65"/>':''}
          ${repeat(4,i=>`<circle cx="${158+4*i}" cy="28" r=".85" fill="#141416"/>`)}
          <circle cx="164" cy="36" r="3" fill="#131417"/><circle cx="164" cy="54" r="5" fill="#19191a" stroke="#777"/>
          <rect x="187" y="4" width="38" height="64" rx="3" fill="#434346" stroke="#151515"/>
          ${word(206,18,9)}
        </g></g>`;
    } else if (shape==='rack-apc-1u') {
      body = `<g transform="translate(${headOn?7.5:5} 67)">
        ${headOn?'':`        <path d="M6 0L53 -25H261L245 0Z" fill="url(#a-metal)" stroke="#46474c"/>
        <path d="M245 0L261 -25V-4L245 22Z" fill="#25262a"/>
`}        <rect x="8" width="237" height="22" rx="1" fill="url(#a-shell)" stroke="#111215"/>
        <rect x="12" y="3" width="145" height="16" rx="1" fill="#121316"/>${repeat(4,i=>`<path d="M14 ${5+3.5*i}H155" stroke="#35363b" stroke-width="2.5"/>`)}
        ${word(30,14,7)}<rect x="163" y="2" width="78" height="18" rx="1.3" fill="#13151a" stroke="#57585b"/>
        <rect x="171" y="5" width="34" height="10" rx="1" fill="#19202b"/>
        ${repeat(4,i=>`<rect x="${211+i*7}" y="7" width="5.5" height="8" rx=".5" fill="url(#a-key)" stroke="#777" stroke-width=".35"/>`)}
        <path d="M0 0H8V22H0ZM245 0H255V22H245Z" fill="#57585a"/>
        <circle cx="4" cy="11" r="2" fill="#16161a"/><circle cx="250" cy="11" r="2" fill="#16161a"/></g>`;
    } else if (shape.startsWith('rack-apc')) {
      body = `<g transform="${headOn?'translate(11 55)':'translate(5 55) skewY(2)'}">
        ${headOn?'':`        <path d="M8 0L${x?84:shape==='rack-apc-deep'?76:shape==='rack-apc-short'?47:55} -24H260L239 0Z" fill="${x?'url(#a-shell)':'url(#a-metal)'}" stroke="#474748"/>
        ${x?'':repeat(5,i=>`<ellipse cx="${49+i*33}" cy="-8" rx="5" ry="1.1" fill="#56585c"/>`)}
        <path d="M239 0L260 -24V19L239 45Z" fill="#28282b"/>
`}        ${ear}<g transform="translate(238 0)">${ear}</g>
        <rect x="9" width="230" height="46" rx="3" fill="url(#a-shell)" stroke="#111"/>
        <rect x="15" y="5" width="162" height="36" rx="1" fill="${x?'url(#a-dots)':'#111113'}" stroke="#49494d"/>
        ${x?'<path d="M15 5H177V41H15Z" fill="url(#a-metal)" opacity=".25"/>':repeat(6,i=>`<path d="M16 ${9+i*5.4}h160" stroke="#272729" stroke-width="3.6"/>`)}
        ${word(37,25,9)}<g transform="translate(183 2)">${panel}</g>
        <path d="M224 1V44M12 2H227" stroke="#828283" stroke-width=".7"/>
        </g>`;
    } else if (shape.startsWith('srt-hv')) {
      const ru=Number(shape.slice(-1)), w=ru===6?78:ru*12.8, h=128, d=ru===6?77:67, x=135-(w+(headOn?0:d))/2, y=16, split=ru===6?w/2:w;
      body=`<g class="srt-high-tower" transform="translate(${x} ${y})">
        ${headOn?'':`        <path d="M0 3L${d} -7H${w+d}L${w} 3Z" fill="url(#a-metal)"/>
        <path d="M${w} 3L${w+d} -7V104L${w} ${h+3}Z" fill="url(#a-side)" stroke="#222328"/>
`}        <rect y="3" width="${w}" height="${h}" rx="2.3" fill="url(#a-edge)" stroke="#111216"/>
        <rect x="2" y="29" width="${split-4}" height="100" rx="1" fill="url(#a-dots)"/>
        <g transform="translate(2 5) scale(${(split-4)/38} .60)">${panel}</g>
        ${word(split/2,120,6)}
        ${ru===6?`<rect x="${split+1}" y="5" width="${w-split-3}" height="124" rx="1" fill="url(#a-dots)" stroke="#606167" stroke-width=".6"/>${word(split+(w-split)/2,120,6)}<path d="M${split} 4V131" stroke="#101116" stroke-width="1.1"/>`:'<path d="M-9 130h'+(w+18)+'v4H-9Z" fill="#37383b"/>'}
        </g>`;
    } else if (shape.startsWith('srt')) {
      const d=shape==='srt-short'?43:shape==='srt-long'?56:50, far=133+d;
      body = `<g transform="translate(${headOn?15:0} 0)">${headOn?'<path d="M87 141H153L157 148H83Z" fill="url(#a-edge)" stroke="#292b30"/>':`<path d="M109 115Q98 142 83 144Q78 147 86 148H145Q151 147 145 144Q135 143 134 125L${far-3} 100Q${far} 112 ${far+12} 113Q${far+16} 117 ${far-2} 118L142 144Z" fill="url(#a-edge)"/>
        <path d="M107 17L${107+d} 6H${far}L133 17Z" fill="url(#a-metal)"/>
        <path d="M133 17L${far} 6V110L133 144Z" fill="url(#a-shell)"/>
        <path d="M141 103l${Math.max(18,d-21)}-14v4l-${Math.max(18,d-21)} 14Z" fill="#171718"/>
`}        <rect x="107" y="17" width="26" height="127" rx="2" fill="url(#a-edge)"/>
        <g transform="translate(109 20) scale(.58 .61)">${panel}</g>
        <rect x="109" y="47" width="22" height="94" fill="url(#a-dots)"/>${word(120,132,6)}</g>`;
    } else if (shape==='smt-large') {
      body = `<g transform="translate(${headOn?107.5:71} 11)">
        ${headOn?'':`        <path d="M0 16L57 0H112L55 16Z" fill="url(#a-metal)"/>
        <path d="M55 16L112 0V111L55 138Z" fill="url(#a-shell)" stroke="#111215"/>
        <g transform="translate(61 30) skewY(-17)">${vents(6,13,3.5,3)}</g>
`}        <rect y="16" width="55" height="122" rx="2.5" fill="url(#a-edge)" stroke="#16171b"/>
        <path d="M4 16H51V74H4ZM4 77H51V134H4Z" fill="url(#a-shell)"/>
        <path d="M13 17Q27.5 13 42 17V137H13Z" fill="url(#a-rail)" stroke="#141418"/><g transform="translate(14 20) scale(.74 .78)">${panel}</g>
        <path d="M4 74H51" stroke="#777" stroke-width=".75"/>
        ${word(27.5,66,9)}</g>`;
    } else if (shape==='smx-hv4') {
      body=`<g transform="translate(${headOn?108.5:63} 10)">
        ${headOn?'':`        <path d="M0 16L74 0H127L53 16Z" fill="url(#a-shell)"/>
        <path d="M53 16L127 0V111L53 138Z" fill="url(#a-side)"/>
`}        <rect y="16" width="53" height="122" rx="2" fill="url(#a-edge)" stroke="#1d1e22"/>
        <rect x="2" y="18" width="25" height="118" rx="1" fill="#121317"/><rect x="29" y="18" width="22" height="118" rx="1" fill="#15161a"/>
        <g transform="translate(3 20) scale(.61 .61)">${panel}</g>
        ${repeat(6,i=>`<path d="M${4+i*3.7} 47V133M${31+i*3} 21V133" stroke="#43464b" stroke-width="1.9"/>`)}
        ${word(39,26,5.5)}
        <path d="M-5 136h65v5H-5Z${headOn?'':'M110 115h23v4h-23Z'}" fill="#393b3e"/>
        </g>`;
    } else if (shape==='smx-tower') {
      body = `<g transform="translate(${headOn?121:99} 8)">
        ${headOn?'':`        <path d="M0 10L49 0H77L28 10Z" fill="url(#a-shell)"/>
        <path d="M28 10L77 0V103L28 139Z" fill="url(#a-side)"/>
`}        <rect y="10" width="28" height="129" rx="2" fill="url(#a-shell)" stroke="#17171a"/>
        <g transform="translate(2 14) scale(.63 .63)">${panel}</g>
        <rect x="2.5" y="44" width="23" height="90" rx="1" fill="url(#a-metal)" opacity=".54"/>
        <rect x="4" y="45" width="20" height="88" rx="1" fill="url(#a-dots)"/>
        ${word(14,125,6)}<path d="M-7 138h43v4H-7Z" fill="#34373c"/></g>`;
    } else if (shape.startsWith('smt')) {
      const small=shape==='smt-small';
      body = `<g transform="translate(${headOn?(small?48.6:27):small?25:0} ${small?39:0}) scale(${small?.8:1} ${small?.73:1})">${headOn?'':`<path d="M64 26L129 7H200L152 26Z" fill="url(#a-metal)"/>
        <path d="M152 26L200 7V108L152 141Z" fill="url(#a-shell)"/>
        ${repeat(13,i=>`<path d="M183 ${28+i*2.7}l11 -5" stroke="#131315" stroke-width="1.4"/>`)}
`}        <path d="M64 26Q108 21 152 26V141H64Z" fill="url(#a-edge)" stroke="#171719"/>
        <path d="M85 28Q108 21 131 28V142Q108 136 85 142Z" fill="url(#a-shell)" stroke="#171719"/>
        <g transform="translate(89 32)">${panel}</g>
        <path d="M90 78Q108 82 126 78V142Q108 136 90 142Z" fill="url(#a-edge)" stroke="#141415"/>
        ${word(108,106,11)}</g>`;
    } else {
      const [w,h,d] = shape==='bx-compact' ? [54,76,68] : shape==='bx-small' ? [66,88,78] : [77,105,86];
      const dx=d, dy=24, x0=135-(w+(headOn?0:dx))/2, y0=143-h, g=w*.67, gx=(w-g)/2;
      body = `<g class="bx-housing" transform="translate(${x0} ${y0})">
        ${headOn?'':`        <path d="M0 0L${dx} -${dy}H${w+dx}L${w} 0Z" fill="url(#a-shell)"/>
        <path d="M${w} 0L${w+dx} -${dy}V${h-42}L${w} ${h}Z" fill="url(#a-edge)"/>
        <path d="M${w+12} 3L${w+dx-9} -15V8L${w+12} 28ZM${w+12} ${h-38}L${w+dx-9} ${h-64}V${h-45}L${w+12} ${h-14}Z" fill="url(#a-slots)"/>
        <path d="M${w} ${h*.58}L${w+dx} ${h*.58-dy}" stroke="#717277" stroke-width=".5"/>
`}        <rect width="${w}" height="${h}" rx="6" fill="url(#a-edge)" stroke="#1a1a1e"/>
        <rect x="${gx}" y="1" width="${g}" height="${h-2}" rx="4" fill="url(#a-glass)" stroke="#08080c"/>
        <path d="M${gx} ${h*.27}L${gx+g} ${h*(headOn?.27:.31)}v5L${gx} ${h*.32}Z" fill="url(#a-metal)" opacity=".7"/>
        <circle cx="${w/2}" cy="${h*.15}" r="4.5" fill="#111214" stroke="#505155"/>
        <path d="M${w/2} ${h*.15-2.7}v2.8m-2 -1a3 3 0 1 0 4 0" fill="none" stroke="#929495" stroke-width=".7"/>
        <path d="M${gx-1} ${h*.34}V${h*.9}M${gx+g+1} ${h*.34}V${h*.9}" stroke="#46494c" stroke-width=".95"/>
        ${word(w/2,h-10,8)}</g>`;

    }
    // The face-on view is independently centered, without perspective projection or hidden faces.
    // Narrower/deeper rating siblings intentionally share the same front where the OEM face is identical.
    const faceShadowY = shape==='strip'?120:shape.startsWith('eaton-3s')?(shape.endsWith('large')?127:120):
      shape==='rack-apc-1u'?92:shape.startsWith('rack-apc')?104:
      shape.startsWith('rack-srt-hv')?(shape.endsWith('4')?145:shape.endsWith('6')?136:134):
      shape.startsWith('rack-eaton-9-g2')?(shape.endsWith('4u')?148:138):
      shape==='rack-eaton-5-3u'||shape==='rack-eaton-9-3u'||shape.endsWith('g2-3u')?138:
      shape.startsWith('rack-eaton-5-g2')?128:shape.startsWith('rack')||shape.startsWith('cp-pr-rack')?109:148;
    return `<svg class="range-panel" viewBox="0 0 270 170" role="img" aria-label="${esc(label+' '+name)}">
      <defs>
        ${gradient('side',['15161a','2e3036','202126','191a1e'])}
        ${gradient('rail',['242529','62636a','17181d','49494f','1d1d22'])}
        <pattern id="a-perf" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx=".75" cy=".75" r=".7" fill="#191a1d"/><circle cx="2.25" cy="2.25" r=".7" fill="#191a1d"/>
        </pattern>
        ${gradient('edge',['1d1e22','505054','28292d','17181a','3d3d41'])}
        ${gradient('shell',['101013','303035','141416','3c3d40'])}
        ${gradient('metal',['67686c','efefee','939498','45464b'])}
        ${gradient('glass',['171820','262932','0a0b0e'])}
        ${gradient('key',['141416','66676b','1b1b1c'])}
        <pattern id="a-slots" width="2" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="4" fill="#222328"/><path d="M0 0v4" stroke="#101113" stroke-width="1.2"/></pattern>
        <pattern id="a-dots" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="4" fill="#333336"/><circle cx="1" cy="1" r="1.2"/><circle cx="3" cy="3" r="1.2"/></pattern>
      </defs>
      <g data-ups-sku="${esc(name.split(" ")[1])}" data-ups-shape="${esc(shape)}" data-ups-view="${headOn?'front':'side'}" class="ups-range">
        <ellipse cx="134" cy="${headOn?faceShadowY:shape.startsWith('eaton-3s-')?(shape.endsWith('large')?142:134):shape.startsWith('rack-eaton-9-g2')?148:shape.startsWith('rack-eaton-5-g2-3u')||shape.endsWith('eaton-5-3u')||shape.endsWith('eaton-9-3u')?137:shape.startsWith('rack')||shape.startsWith('cp-pr-rack')?112:146}" rx="${headOn?(shape.startsWith('rack')||shape.startsWith('cp-pr-rack')||shape==='strip'||shape.startsWith('eaton-3s')?108:34):shape==='srt'?64:106}" ry="${headOn?2:5}" opacity=".12"/>
        ${body}
        <g class="range-readings"${isSCRack(model)?' transform="translate(0 -25)"':''} font-size="9" fill="var(--primary-text-color,#777)">
          ${isSC(model)?'<path class="sc-cue" d="M99 149H171" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="6 6"/>':''}
          <text x="82" y="164" text-anchor="end" id="uplcd"/><text x="188" y="164" id="uplcds"/>
          <rect x="90" y="154" width="90" height="4" rx="2" class="range-charge"/>
          <rect x="90" y="161" width="90" height="3" rx="1.5" class="range-load"/>
        </g>
      </g></svg>`;
  };

  const outputLead = model => {
    const start = 112;
    return `M${start} 132 V140 Q${start} 148 ${start + 8} 148 H200 Q208 148 208 140 V128`;
  };
  const brPortrait = (label,headOn=false) => `<svg class="range-panel" viewBox="0 0 270 170" role="img" aria-label="${esc(label)}">
    <ellipse cx="135" cy="157" rx="48" ry="4" opacity=".14"/>
    <g transform="translate(${headOn?41.5:25} 0)">${br1500(headOn)}</g></svg>`;
  const SVG = (label, model, view) => model === "apc_br1500gi" ? brPortrait(label, view==='front') : typeof model === 'string' && UPS_RANGE[model] ? upsPortrait(label, model, view==='front') : `
<svg viewBox="0 0 270 170" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="upbody" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2a2f35"/><stop offset=".5" stop-color="#3c434a"/><stop offset="1" stop-color="#23282d"/></linearGradient>
  <linearGradient id="upside" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1b1f23"/><stop offset="1" stop-color="#2a2f35"/></linearGradient>
 </defs>
 <ellipse cx="135" cy="160" rx="128" ry="5" fill="#000" opacity=".18"/>
 <!-- prise murale -->
 <g class="mains">
  <rect x="8" y="70" width="34" height="40" rx="5" fill="#eef1f4" stroke="#b9c1c8"/>
  <circle cx="25" cy="90" r="11" fill="#dfe4e8" stroke="#b9c1c8"/><circle cx="21" cy="90" r="1.8" fill="#5b636b"/><circle cx="29" cy="90" r="1.8" fill="#5b636b"/>
  <path d="M25 52 l-6 10 h5 l-3 8 l9 -12 h-5 l3 -6 z" fill="#ffd43b"/>
 </g>
 <g class="cut"><path d="M25 52 l-6 10 h5 l-3 8 l9 -12 h-5 l3 -6 z" fill="#8a9097"/><path d="M15 54 L36 70" stroke="#e53935" stroke-width="2.6" stroke-linecap="round"/></g>
 <!-- câble secteur → onduleur -->
 <path class="cable" d="M25 101 V140 Q25 148 33 148 H82 Q90 148 90 140 V132"/>
 <path class="amp" d="M25 101 V140 Q25 148 33 148 H82 Q90 148 90 140 V132"/>
 ${model === 'apc_bx950' ? `
  <!-- onduleur APC : photo détourée, le voyant « On Line » de la photo suit l'état (pas d'écran : textes cachés) -->
  <image href="${IMG_APC950}" x="62" y="18" width="103" height="134.4"/>
  <circle class="pwr" cx="93.9" cy="38.6" r="2.4"/>
  <g style="display:none"><text id="uplcd">--</text><text id="uplcds">UPS</text>
  <g id="upleds"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g></g>
 ` : model === 'eaton_5sc' ? `
  <!-- onduleur Eaton 5SC : photo détourée, écran LCD bleu de la photo recouvert par le % de charge, bouton marche = voyant d'état -->
  <image href="${IMG_5SC}" x="60" y="32" width="107.7" height="120"/>
  <rect x="142.2" y="59.9" width="12.9" height="15.6" rx="1" class="lcdbg"/>
  <text class="lcd" id="uplcd" x="148.7" y="69.2" style="font-size:6px">--</text>
  <text class="lcds" id="uplcds" x="148.7" y="73.6" style="font-size:3px">UPS</text>
  <circle class="pwr" cx="160.5" cy="61.1" r="2.6"/>
  <g id="upleds" style="display:none"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g>
 ` : model === 'eaton_3s' ? `
  <!-- onduleur Eaton 3S : photo détourée (multiprise), le voyant vert de la photo suit l'état (pas d'écran : textes cachés) -->
  <image href="${IMG_3S}" x="54" y="52" width="120" height="100"/>
  <circle class="pwr" cx="85.7" cy="107.2" r="2.2"/>
  <g style="display:none"><text id="uplcd">--</text><text id="uplcds">UPS</text>
  <g id="upleds"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g></g>
 ` : model === 'cyberpower_vp1000' ? `
  <!-- onduleur : photo détourée, voyant sur le bouton, écran de la photo recouvert par le % de charge -->
  <image href="${IMG_VP1000}" x="68" y="18" width="77" height="134.4"/>
  <rect x="88.5" y="58" width="18" height="10" rx="1.5" class="lcdbg"/>
  <text class="lcd" id="uplcd" x="97.5" y="65.6" style="font-size:7px">--</text>
  <text class="lcds" id="uplcds" x="97.5" y="70.6" style="font-size:3.6px">UPS</text>
  <circle class="pwr" cx="98" cy="40.4" r="4.2"/>
  <g id="upleds" style="display:none"><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/><rect class="ld" x="0" y="0" width="1" height="1"/></g>
 ` : `
 <!-- onduleur tour -->
 <path d="M126 30 L144 22 V142 L126 150 Z" fill="url(#upside)"/>
 <rect x="76" y="30" width="50" height="120" rx="5" fill="url(#upbody)" stroke="#16191c"/>
 <path d="M76 36 Q76 30 82 30 L100 22 H138 Q144 22 144 22 L126 30 Z" fill="#4a5158"/>
 <!-- batterie visible par la grille du flanc -->
 <rect x="130" y="50" width="10" height="64" rx="2" fill="#16191c" transform="skewY(-24) translate(0 58)"/>
 <g transform="skewY(-24) translate(0 58)"><rect x="131.5" y="52" width="7" height="60" rx="1.5" fill="#262b30"/><rect class="batf" x="131.5" y="52" width="7" height="60" rx="1.5"/></g>
 <rect x="84" y="42" width="34" height="26" rx="3" class="lcdbg" stroke="#0d0f11"/>
 <text class="lcd" id="uplcd" x="101" y="56">--</text>
 <text class="lcds" id="uplcds" x="101" y="64">UPS</text>
 <g id="upleds"><rect class="ld" x="86" y="76" width="5" height="4" rx="1"/><rect class="ld" x="92.5" y="76" width="5" height="4" rx="1"/><rect class="ld" x="99" y="76" width="5" height="4" rx="1"/><rect class="ld" x="105.5" y="76" width="5" height="4" rx="1"/><rect class="ld" x="112" y="76" width="5" height="4" rx="1"/></g>
 <circle cx="101" cy="98" r="8" fill="#1b1f23" stroke="#4a5158"/>
 <path d="M101 93 V98 M97.5 95 A5 5 0 1 0 104.5 95" fill="none" stroke="#8a9097" stroke-width="1.4" stroke-linecap="round"/>
 <circle class="pwr" cx="101" cy="112" r="2.4"/>
 <g stroke="#1b1f23" stroke-width="1.2"><path d="M84 122 H118 M84 127 H118 M84 132 H118 M84 137 H118"/></g>
 `}
 <path class="beep" d="M150 48 q5 6 0 12"/><path class="beep" d="M155 44 q7 10 0 20"/>
 <!-- câble onduleur → appareils protégés -->
 <path class="cable" d="${outputLead(model)}"/>
 <path class="amp out" d="${outputLead(model)}"/>
 <path class="cable" d="M208 140 Q208 148 216 148 H238 Q246 148 246 140 V86"/>
 <path class="amp out" d="M208 140 Q208 148 216 148 H238 Q246 148 246 140 V86"/>
 <!-- box internet -->
 <g class="dev">
  <rect x="180" y="106" width="56" height="22" rx="4" fill="#eef1f4" stroke="#b9c1c8"/>
  <path d="M190 106 V94 M226 106 V94" stroke="#b9c1c8" stroke-width="2" stroke-linecap="round"/>
  <circle class="devled" cx="190" cy="117" r="1.6"/><circle class="devled" cx="196" cy="117" r="1.6"/><circle class="devled" cx="202" cy="117" r="1.6"/>
 </g>
 <!-- NAS -->
 <g class="dev">
  <rect x="226" y="36" width="38" height="50" rx="4" fill="#2a2f35" stroke="#16191c"/>
  <rect x="231" y="42" width="28" height="9" rx="1.5" fill="#3c434a"/><rect x="231" y="54" width="28" height="9" rx="1.5" fill="#3c434a"/><rect x="231" y="66" width="28" height="9" rx="1.5" fill="#3c434a"/>
  <circle class="devled" cx="255" cy="46.5" r="1.4"/><circle class="devled" cx="255" cy="58.5" r="1.4"/><circle class="devled" cx="255" cy="70.5" r="1.4"/>
 </g>
</svg>`;

  const TILES = [
    ['charge', 'mdi:battery-high', 'show_charge'],
    ['runtime', 'mdi:timer-sand', 'show_runtime'],
    ['load', 'mdi:gauge', 'show_load'],
    ['power', 'mdi:flash', 'show_power'],
    ['input', 'mdi:power-plug', 'show_voltage'],
    ['output', 'mdi:power-socket-eu', 'show_voltage'],
    ['energy', 'mdi:lightning-bolt-circle', 'show_energy'],
    ['battery_voltage', 'mdi:current-dc', 'show_battery_voltage'],
    ['nominal_power', 'mdi:gauge-full', 'show_nominal_power'],
    ['beeper', 'mdi:volume-high', 'show_beeper'],
    ['output_current', 'mdi:current-ac', 'show_voltage', 'output_current'],
    ['power_factor', 'mdi:angle-acute', 'show_voltage', 'power_factor'],
    ['bypass', 'mdi:debug-step-over', 'show_voltage', 'bypass_voltage'],
    ['firmware', 'mdi:package-up', 'show_status', 'firmware'],
  ]; // fourth item: there only when entity_… is set

  class ApplianceUpsCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'energy', entity: 'sensor:ups_status|status!charger|battery|line|ambient|input|display',
        entity_charge: 'sensor@battery:battery_charge|ups_battery_charge|ups_battery_level|ups_battery;$battery',
        entity_runtime: 'sensor:battery_runtime|ups_battery_runtime|time_left|ups_runtime!low|restart', entity_load: 'sensor:ups_load|load_capacity',
        entity_power: 'sensor@power:ups_realpower|ups_output_power|ups_power!nominal', entity_input_voltage: 'sensor@voltage:input_voltage|line_voltage|ups_input_voltage!nominal|high|low',
        entity_output_voltage: 'sensor@voltage:output_voltage|ups_output_voltage!nominal', entity_battery_voltage: 'sensor@voltage:battery_voltage!nominal|high|low',
        entity_nominal_power: 'sensor@power:ups_realpower_nominal|nominal_output_power', entity_beeper: 'sensor:ups_beeper_status',
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config

    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {});
      const f = (re, dom) => ids.find((i) => (!dom || i.startsWith(dom + '.')) && re.test(i)) || '';
      return {
        entity: f(/(ups|onduleur).*status_data/i, 'sensor') || f(/(ups|onduleur).*status/i, 'sensor'),
        entity_charge: f(/(ups|onduleur).*(battery_charge|batterie)/i, 'sensor'),
        entity_runtime: f(/(ups|onduleur).*runtime/i, 'sensor'),
        entity_load: f(/(ups|onduleur).*load/i, 'sensor'),
      };
    }
    setConfig(c) {
      if (isSC(rangeKey(c?.model))) {
        c=Object.fromEntries(Object.entries(c).filter(([k])=>scFields.has(k)));
        c.view=c.view==='side'?'side':'front';
      }
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_charge: true, show_runtime: true, show_load: true, show_power: true, show_voltage: true, show_energy: true, show_battery_voltage: true, show_nominal_power: true, show_beeper: true,
        battery_low: 20, load_max: 90, mains_min: 100, ...c };
      this._c.model = rangeKey(this._c.model);
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { const l = this._lang(); return T[l][k] ?? T.en[k] ?? UF.t(l, k) ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) {
      const st=this._st(id);
      if (!UPS_RANGE[this._c.model]) return window.applianceNum(st);
      // Explicitly mapped numeric sensors, not a number parsed from a text prefix.
      const raw=String(st?.state??'').trim().replace(',','.');
      const v=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(raw)?Number(raw):NaN;
      return Number.isFinite(v)&&v>=0?v:NaN;
    }
    _watts(id) {
      if (!UPS_RANGE[this._c.model]) return window.applianceWatts(this._st(id));
      const u=String(this._unit(id,'W')).trim();
      return /^kw$/i.test(u)?this._num(id)*1000:/^w$/i.test(u)?this._num(id):NaN;
    }
    _volts(id) {
      const v=this._num(id);
      if(!UPS_RANGE[this._c.model])return v;
      const u=String(this._unit(id,'V')).trim();
      return u==='mV'?v/1000:u==='kV'?v*1000:/^v$/i.test(u)?v:NaN;
    }
    _amps(id) {
      const v=this._num(id);
      if(!UPS_RANGE[this._c.model])return v;
      const u=String(this._unit(id,'A')).trim();
      return u==='mA'?v/1000:/^a$/i.test(u)?v:NaN;
    }
    _unit(id, d) { const s = this._st(id); return (s && s.attributes && s.attributes.unit_of_measurement) || d; }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // autonomie en minutes : NUT la donne en secondes
    _minutes(id) {
      const v = this._num(id); if (isNaN(v)) return NaN;
      const u = String(this._unit(id, 's')).trim().toLowerCase();
      if(UPS_RANGE[this._c.model]&&!['s','sec','secs','second','seconds','min','mins','minute','minutes','h','hr','hrs','hour','hours'].includes(u))return NaN;
      return UPS_RANGE[this._c.model] ? (/^(min|mins|minute|minutes)$/.test(u) ? v : /^(h|hr|hrs|hour|hours)$/.test(u) ? v * 60 : v / 60) : u==='min'?v:u==='h'?v*60:v/60;
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c, uf = UNIFI[ufKey(c.model)], outs = uf && Array.isArray(c.outlets) ? c.outlets.slice(0, uf.pdu ? 20 : 14) : [];
      this._uf = uf; this._outs = outs; this._pow = Array.isArray(c.outlets_power) ? c.outlets_power : []; if (uf && uf.pdu) this._pow = outletPower(outs, this._pow);
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="uptitle"></div><div class="badge" id="upbadge"></div></div>
        ${uf ? UFSVG(c.name || uf.label, uf, outs.length, outs) : SVG(c.name || this._t('name'), c.model, c.view)}
        <div class="alert${uf ? ' line' : ''}" id="upalert"></div>
        <div class="tiles">${TILES.filter((t) => !t[3] || this._c[`entity_${t[3]}`]).map(([k, ic]) => `<div class="tile hide" data-k="${esc(k)}"><div class="l"><ha-icon icon="${esc(ic)}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity || this._c.entity_charge));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const cc = this._c, k = el.dataset.k;
        this._more({ charge: cc.entity_charge, runtime: cc.entity_runtime, load: cc.entity_load, power: cc.entity_power,
          input: cc.entity_input_voltage, output: cc.entity_output_voltage, energy: cc.entity_energy,
          battery_voltage: cc.entity_battery_voltage, nominal_power: cc.entity_nominal_power, beeper: cc.entity_beeper,
          output_current: cc.entity_output_current, power_factor: cc.entity_power_factor, bypass: cc.entity_bypass_voltage, firmware: cc.entity_firmware }[k]);
      }));
      root.querySelectorAll('.sock').forEach((g) => g.addEventListener('click', (e) => { e.stopPropagation(); this._more(outs[g.dataset.i]); }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, s = this._st(c.entity);
      if (isSC(c.model)) return scReport(this._hass,c);
      const scoped = !!UPS_RANGE[c.model];
      const percent = (id, max) => {
        const value = this._num(id);
        if (!scoped) return value;
        return String(this._unit(id, '%')).trim() === '%' && Number.isFinite(value) && value >= 0 && value <= max ? value : NaN;
      };
      const charge = percent(c.entity_charge,100), vin = this._volts(c.entity_input_voltage);
      let load = percent(c.entity_load,Infinity); if (this._uf && this._uf.pdu && isNaN(load)) load = this._watts(c.entity_power) / (this._watts(c.entity_nominal_power) || NaN) * 100; // the USP PDU Pro reports watts only
      const raw = s ? String(s.state) : '', up = raw.toUpperCase(), alerts = [], negated = scoped && /\b(?:NOT|NO|WITHOUT)\b/.test(up);
      // codes NUT (OL, OB, LB, CHRG, RB, OVER…) et libellés en clair
      if (!negated && /\bRB\b|REPLACE/.test(up)) alerts.push('replace_battery');
      if ((!negated && /\bOVER\b|OVERLOAD/.test(up)) || (!isNaN(load) && load > Number(c.load_max))) alerts.push('overload');
      let st;
      if (s && /^(unavailable|unknown)$/.test(raw)) st = 'unavailable';
      else if (s && s.entity_id.startsWith('binary_sensor.')) st = raw === 'on' ? 'online' : UPS_RANGE[c.model] && raw !== 'off' ? 'unavailable' : 'on_battery';
      else if (s && !negated && (scoped ? /\bOFF\b|\bOFFLINE\b/.test(up) : /\bOFF\b|OFFLINE|\bFSD\b/.test(up))) st = 'offline';
      else if (scoped && s) {
        // Source and charge direction are separate NUT facts.
        const line = /\bOL\b|\bON ?LINE\b|\bSECTEUR\b/.test(up);
        const battery = /\bOB\b|\bON ?BATT(?:ERY)?\b|\bSUR BATTERIE\b/.test(up);
        // FSD is a forced-shutdown flag, not proof that output is already off.
        st = negated || /\b(?:FSD|BYPASS|WAIT|TEST|ALARM)\b/.test(up) || line === battery ? 'unavailable' : line ? 'online' : 'on_battery';
      }
      else if (scoped) st = 'unavailable';
      else if (s && /\bOB\b|ON ?BATT|DISCHRG|DISCHARG|SUR BATTERIE/.test(up)) st = 'on_battery';
      else if (s && /\bLB\b|LOW ?BATT/.test(up)) st = 'on_battery';
      else if (s && /\bOL\b|ONLINE|SECTEUR|\bCHRG\b|CHARGING/.test(up)) st = 'online';
      else if (!isNaN(vin)) st = vin < Number(c.mains_min) ? 'on_battery' : 'online';
      else if (!UPS_RANGE[c.model] && !s && !isNaN(charge)) st = 'online';
      else st = UPS_RANGE[c.model] ? 'unavailable' : s ? 'online' : 'unavailable';
      const low = (!negated && /\bLB\b|LOW ?BATT/.test(up)) || (!isNaN(charge) && charge < Number(c.battery_low));
      if (st === 'on_battery' && low) st = 'low_battery';
      if (st === 'online' && (scoped ? /\bCHRG\b|\bCHARGING\b/ : /\bCHRG\b|CHARGING/).test(up) && (!scoped || !/\bDISCHRG\b|\bDISCHARGING\b/.test(up))) st = 'charging';
      if (st === 'low_battery' || (scoped && low)) alerts.unshift('low_battery');
      if(scoped&&!negated){if(/\bFSD\b/.test(up))alerts.push('FSD');if(/\bALARM\b/.test(up))alerts.push('ALARM');if(/\bBYPASS\b/.test(up))alerts.push('bypass');}
      return { st, charge, load, vin, alerts };
    }

    // UniFi: state of the device on the network, then its power. Off the network, nothing is known of the power any more
    _unifi(st, charge) {
      const c = this._c, r = this._root, card = this._card, m = this._c.entity, key = m ? UF.key(this._st(m), this._st(c.entity_reboot), this._st(c.entity_firmware)) : st === 'unavailable' ? 'unavailable' : 'connected';
      const base = UF.base(key), lost = base === 'offline' || base === 'unavailable' || key === 'restarting';
      card.classList.add('uf'); if (lost) { card.classList.remove(st); card.classList.add('lost'); }
      card.classList.toggle('lit', base === 'offline' && key !== 'disconnected'); card.classList.toggle('dead', key === 'disconnected'); card.classList.toggle('uf-gone', base === 'unavailable'); card.classList.toggle('nobat', isNaN(charge));
      UF.show(card, key); if (base === 'unavailable') card.classList.add('uf-gone'); UF.led(card, this._st(c.entity_led)); card.classList.toggle('fwnew', UF.firmware(this._st(c.entity_firmware))[0]);
      const n = isNaN(charge) || charge <= 0 ? 0 : Math.min(5, Math.floor(charge / 20) + 1);
      r.querySelectorAll('.ld').forEach((el, i) => el.setAttribute('class', `ld${i < n ? ' on' : ''}`));
      r.querySelectorAll('.sock').forEach((g) => {
        const i = g.dataset.i, s = this._st(this._outs[i]), p = this._st(this._pow[i]), v = s ? String(s.state) : '', w = this._watts(this._pow[i]);
        const k = v === 'on' ? 'on' : v === 'off' ? 'off' : 'gone'; g.setAttribute('class', `sock ${g.dataset.c || (this._uf.pro || this._uf.pdu ? 'tl ' : '')}${k}${w > .5 ? ' pow' : ''}`);
        const t = g.querySelector('.pw'); if (t) t.textContent = !p || isNaN(w) || k !== 'on' ? '' : w >= 999.5 ? `${this._fmt(w / 1000, 1)} kW` : `${this._fmt(w, 0)} W`;
        g.querySelector('title').textContent = [(s && s.attributes.friendly_name) || this._outs[i], p && !isNaN(w) ? `${this._fmt(w, 0)} W` : ''].filter(Boolean).join(' · ');
      });
      return key === 'connected' ? (this._uf.pdu ? UF.t(this._lang(), 'p_yes') : this._t(st)) : key === 'disconnected' ? UF.t(this._lang(), 'offline') : lost || st === 'online' ? this._t(key) : `${this._t(key)} · ${this._t(st)}`;
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      const { st, charge, load, vin, alerts } = this._compute();
      const clamp = (x) => Math.max(0, Math.min(1, x));
      const bat = isNaN(charge) ? (UPS_RANGE[c.model] ? 0 : 1) : clamp(charge / 100);
      card.className = `${st}${UPS_RANGE[c.model] ? ' ups-range-model' : ''} ${!Number.isFinite(charge) ? '' : bat < 0.2 ? 'lowbat' : bat < 0.5 ? 'midbat' : ''} ${c.animations === false ? 'noanim' : ''}`;
      card.style.setProperty('--bat', bat.toFixed(3));
      card.style.setProperty('--load', Number.isFinite(load) ? String(clamp(load / 100)) : '0');
      card.classList.toggle('no-charge', !!UPS_RANGE[c.model] && !Number.isFinite(charge));
      card.classList.toggle('no-load', !!UPS_RANGE[c.model] && !Number.isFinite(load));
      // barre de LED : une LED par tranche de 20 % de charge connectée
      const n = isNaN(load) ? 0 : Math.ceil(clamp(load / 100) * 5);
      r.querySelectorAll('.ld').forEach((el, i) => el.setAttribute('class', `ld${i < n ? ' on' : ''}${i >= 3 ? ' hi' : ''}${i >= 4 ? ' max' : ''}`));

      const rt = this._minutes(c.entity_runtime);
      // minutes arrondies d'abord, puis découpées en h / min (évite « 1 h 60 »)
      const fmtRt = (m0) => { if (isNaN(m0)) return '--'; const m = Math.round(m0); return m >= 60 ? `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}` : `${m} min`; };
      r.getElementById('uplcd').textContent = st === 'offline' || st === 'unavailable' ? '- - -' : isNaN(charge) ? (st === 'online' || (UPS_RANGE[c.model] && st === 'charging') ? 'AC' : 'BATT') : `${Math.round(charge)}%`;
      r.getElementById('uplcds').textContent = st === 'on_battery' || st === 'low_battery' ? (isNaN(rt) ? 'BATT' : fmtRt(rt)) : st === 'charging' ? 'CHARGE' : isNaN(vin) ? 'UPS' : `${Math.round(vin)} V`;

      if (UPS_RANGE[c.model] && (st === 'offline' || st === 'unavailable')) {
        r.getElementById('uplcds').textContent = '';
        if (this._st(c.entity)?.state === 'unknown') r.getElementById('uplcd').textContent = '?';
      }
      r.getElementById('uptitle').textContent = c.name || (this._uf ? this._uf.label : UPS_RANGE[c.model]?.[0] || this._t('name'));
      const badge = r.getElementById('upbadge'); badge.textContent = this._uf ? this._unifi(st, charge) : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('upalert'); al.textContent = alerts.map((a) => ['FSD','ALARM'].includes(a)?a:this._t(a)).join(' · '); if (this._uf) al.title = al.textContent; al.classList.toggle('on', alerts.length > 0);

      const pw = this._watts(c.entity_power), vout = this._volts(c.entity_output_voltage), energy = UPS_RANGE[c.model] && !/^(?:[kM]?Wh)$/i.test(this._unit(c.entity_energy,'kWh')) ? NaN : this._num(c.entity_energy);
      const vbat = this._volts(c.entity_battery_voltage), pnom = this._watts(c.entity_nominal_power);
      if (this._uf && this._uf.pro) { // its screen: outlets, load, charge; the same picture on the case
        card.style.setProperty('--load', isNaN(load) ? 0 : clamp(load / 100).toFixed(3)); card.classList.toggle('nold', isNaN(load) && isNaN(pw));
        r.getElementById('uplw').textContent = [isNaN(pw) ? '' : `${this._fmt(pw, 0)} W`, isNaN(load) ? '' : `${this._fmt(load, 0)} %`].filter(Boolean).join(' · ');
        const p = r.getElementById('upscn').cloneNode(true); p.querySelectorAll('[id],[data-i]').forEach((e) => { e.removeAttribute('id'); e.removeAttribute('data-i'); }); r.querySelector('.mini').replaceChildren(...p.childNodes);
      }
      if (this._uf && this._uf.pdu) { // its power, the limit, and the bar between them
        card.style.setProperty('--load', isNaN(load) ? 0 : clamp(load / 100).toFixed(3)); card.classList.toggle('nold', isNaN(load)); card.classList.toggle('over', alerts.includes('overload'));
        r.getElementById('uplcd').textContent = isNaN(pw) ? (c.entity_power ? '--' : '') : `${this._fmt(pw, 0)} W`; r.getElementById('uplcds').textContent = isNaN(pnom) ? '' : `/ ${this._fmt(pnom, 0)} W`; r.getElementById('uplw').textContent = isNaN(load) ? '' : `${this._fmt(load, 0)} %`;
      }
      const bst = c.entity_beeper && this._hass.states[c.entity_beeper];
      const beeper = !bst || /^(unavailable|unknown)$/.test(String(bst.state)) ? '--' : (this._hass.formatEntityState ? this._hass.formatEntityState(bst) : String(bst.state));
      const V = {
        charge: [c.entity_charge, this._fmt(charge, 0), '%'],
        runtime: [c.entity_runtime, fmtRt(rt), ''],
        load: [c.entity_load, this._fmt(load, 0), '%'],
        power: [c.entity_power, isNaN(pw) ? '--' : this._fmt(pw, 0), 'W'],
        input: [c.entity_input_voltage, this._fmt(vin, 0), 'V'],
        output: [c.entity_output_voltage, this._fmt(vout, 0), 'V'],
        energy: [c.entity_energy, this._fmt(energy, 2), this._unit(c.entity_energy, 'kWh')],
        battery_voltage: [c.entity_battery_voltage, this._fmt(vbat, 1), 'V'],
        nominal_power: [c.entity_nominal_power, isNaN(pnom) ? '--' : this._fmt(pnom, 0), 'W'],
        beeper: [c.entity_beeper, beeper, ''],
        output_current: [c.entity_output_current, this._fmt(this._amps(c.entity_output_current), 1), 'A'],
        power_factor: [c.entity_power_factor, this._fmt(this._num(c.entity_power_factor), 2), this._unit(c.entity_power_factor, '')],
        bypass: [c.entity_bypass_voltage, this._fmt(this._volts(c.entity_bypass_voltage), 0), 'V'],
        firmware: [this._uf && c.entity_firmware, UF.firmware(this._st(c.entity_firmware))[1], ''],
      };
      const bad = { charge: alerts.includes('low_battery'), load: alerts.includes('overload'), input: st === 'on_battery' || st === 'low_battery' };
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); if (!el) return; const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false);
        el.classList.toggle('bad', !!bad[k]);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
      window.applianceExtraTiles(this, r.querySelector('.tiles'), c.extra_tiles, this._hass, c);
    }
  }
  customElements.define(TAG, ApplianceUpsCard);

  /* ---- éditeur visuel ---- */
  class ApplianceUpsCardEditor extends HTMLElement {
    setConfig(c) { const m=rangeKey(c.model); this._c = m===c.model ? c : {...c,model:m}; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const prior=this._c.model; this._c = e.detail.value;
          if(this._c.model!==prior) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', custom_value: true, options: [['cyberpower_vp1000', 'CyberPower VP1000ELCD (legacy photo)'], ['apc_bx950', 'APC Back-UPS 950'], ['eaton_5sc', 'Eaton 5SC'], ['eaton_3s', 'Eaton 3S'], ...Object.entries(UPS_RANGE).filter(([k])=>!isSC(k)).map(([value,[label]])=>[value,label]), ...Object.entries(UNIFI).map(([k, m]) => [k, m.label]), ...Object.keys(SC_DEPTH).map(k=>[k,UPS_RANGE[k][0]])].map(([value, label]) => ({ value, label })) } } },
        ...(UPS_RANGE[this._c.model] ? [{ name: 'view', default: isSC(this._c.model)?'front':'side', selector: { select: { mode: 'dropdown', options: ['front','side'].map(value=>({value,label:T[window.applianceLang(T,this._c,this._hass)]['v_'+value]})) } } }] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        ent('entity'), ent('entity_charge', 'sensor'), ent('entity_runtime', 'sensor'), ent('entity_load', 'sensor'), ent('entity_power', 'sensor'),
        ent('entity_input_voltage', 'sensor'), ent('entity_output_voltage', 'sensor'), ent('entity_energy', 'sensor'),
        ent('entity_battery_voltage', 'sensor'), ent('entity_nominal_power', 'sensor'), ent('entity_beeper'),
        ...(ufKey(this._c.model) ? [ent('entity_output_current', 'sensor'), ent('entity_power_factor', 'sensor'), ent('entity_bypass_voltage', 'sensor'), ent('entity_firmware', 'update'), ent('entity_led', 'light'), ent('entity_reboot', 'button'),
          { name: 'outlets', selector: { entity: { domain: 'switch', multiple: true } } }, { name: 'outlets_power', selector: { entity: { domain: 'sensor', multiple: true } } }] : []),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        { type: 'grid', name: '', schema: [num('battery_low', 0, 100, 1, 20, '%'), num('load_max', 10, 100, 1, 90, '%'), num('mains_min', 0, 250, 1, 100, 'V')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [
          bool('show_status'), bool('show_charge'), bool('show_runtime'), bool('show_load'), bool('show_power'), bool('show_voltage'), bool('show_energy'), bool('show_battery_voltage'), bool('show_nominal_power'), bool('show_beeper'), bool('animations'),
        ] },
      ];
      if (isSC(this._c.model)) {
        this._form.schema=this._form.schema.map(f=>f.schema?{...f,schema:f.schema.filter(x=>scFields.has(x.name))}:f)
          .filter(f=>f.schema?f.schema.length:scFields.has(f.name));
      }
      if ((UNIFI[ufKey(this._c.model)] || {}).pdu) { // no battery, and only its power is measured
        const own = (l) => l.filter((f) => !/^(entity|show)_(charge|runtime|load|battery_voltage|input_voltage|output_\w+|voltage|power_factor|bypass_voltage|energy|beeper)$|^(battery_low|mains_min)$/.test(f.name)).map((f) => (f.schema ? { ...f, schema: own(f.schema) } : f));
        this._form.schema = own(this._form.schema);
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='view' ? (T[window.applianceLang(T, this._c, this._hass)].view ?? T.en.view) : ['entity_runtime', 'show_runtime'].includes(s.name)
        ? (T[window.applianceLang(T, null, this._hass)].runtime ?? T.en.runtime)
        : window.applianceEditorLabel(s.name === 'model' ? 'mini_pc_model' : s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceUpsCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: 'Appliance – UPS / Onduleur', names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Onduleur animé : courant du secteur ou de la batterie, coupure de courant, bips, charge batterie, autonomie et charge connectée (NUT).', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
