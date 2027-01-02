/* « Alarm devices » card — custom:appliance-alarm-device-card
 * The small devices of an alarm that have no card of their own: key fob, alarm keypad, alarm hub and relay (UniFi Protect).
 * The drawing shows what Home Assistant knows: the button that was pressed, on the device itself, for a few seconds; the inputs and outputs
 * on their terminals; status, battery, alarm and settings as marks beside it. The card only shows: it never arms, disarms or switches. */
(() => {
  const TAG = 'appliance-alarm-device-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n alarm_device*/{};

  /*@part unifi-sense*/
  /*@part abode-readonly*/
  /*@part simplisafe-front*/
  const ssTypes = ["base2","base3","keypad","fob","panic","siren","bell","temp"];
  const isSS = m => SS.has(m, ...ssTypes);
  // Existing card kind only: Abode door contact and SimpliSafe contact/motion/safety devices remain separate cards.
  const alarmNative = new Map([...ABODE.opts('alarm').map(o=>[o.value,{brand:'abode',label:o.label}]), ...SS.options(...ssTypes).map(o=>[o.value,{brand:'simplisafe',label:o.label}])]);
  const abModel=c=>alarmNative.get(c?.model)?.brand==='abode'?ABODE.m(c):null;
  const modelOptions=()=>[...USP.options(...MODELS),...Array.from(alarmNative,([value,p])=>({value,label:p.label}))];
  const ssFields=model=>{const k=SS.type(model);return /^base/.test(k)?['entity_alarm']:['siren','bell'].includes(k)?['entity_status','entity_battery']:k==='temp'?['entity_temperature','entity_battery']:['entity_battery'];};
  const ssConfig=c=>{
    const fields=ssFields(c.model),keep=new Set(['device','model','name','language','locale','compact','transparent','illustration_size','animations','show_status','show_battery','show_temperature',...fields]);
    const out=Object.fromEntries(Object.entries(c).filter(([k])=>keep.has(k)));
    // More-info is an explicit inspection action only, not arm/disarm/siren or a programmable command.
    return {...out,extra_controls:[],extra_tiles:[],tap_action:null,hold_action:null,double_tap_action:null};
  };

  const { at, esc, lost, stp, lg, U, DOWN, floor, both, num, word, ico, toggle, value, sw, plain, I } = USP.kit;
  const list = (v) => (Array.isArray(v) ? v : v == null || v === '' ? [] : String(v).split(',')).map((s) => String(s).trim()).filter(Boolean);
  const own = (o, k) => (Object.hasOwn(o, k || '') ? o[k] : undefined), ON = /^(on|open|active|triggered)$/i;

  /* ---- icons, 24 x 24 around 0,0 ---- */
  const shield = '<path d="M0 -12 C3.5 -10 7 -9 10.4 -8.8 V.6 C10.4 6.6 6 10.4 0 12.6 C-6 10.4 -10.4 6.6 -10.4 .6 V-8.8 C-7 -9 -3.5 -10 0 -12Z"/>', body = '<rect class="fl" x="-4.1" y="-1.2" width="8.2" height="6.6" rx="1"/>';
  const lockGlyph = `${body}<path d="M-2.8 -1.6 V-3.6 A2.8 2.8 0 0 1 2.8 -3.6 V-1.6"/>`, openGlyph = `${body}<path d="M-2.8 -1.6 V-4.4 A2.8 2.8 0 0 1 2.6 -5.4"/>`, moonGlyph = '<path class="fl" stroke="none" d="M-.6 -6 A6 6 0 1 0 6.2 1.6 A5.4 5.4 0 0 1 -.6 -6Z"/>', clock = '<circle cy="1" r="5"/><path d="M0 -2 V1 L2.4 2.4"/>';
  const S = { arm: shield + lockGlyph, disarm: shield + openGlyph, night: shield + moonGlyph, plain: shield };
  S.panic = '<path d="M-6.6 6.4 V-3.4 A6.6 6.6 0 0 1 6.6 -3.4 V6.4 M0 -4.4 V.8 M0 3.4 V3.6"/><rect x="-10" y="6.4" width="20" height="4.6" rx="1.4"/>';
  const letter = (t) => `<rect x="-10" y="-10" width="20" height="20" rx="5"/>${word(t, 3.4, 15)}`;
  const BTN = { // the buttons Home Assistant names
    arm: S.arm, disarm: S.disarm, night: S.night, panic: S.panic, left: '<rect x="-10" y="-10" width="20" height="20" rx="5"/><path d="M5 0 H-5 M-1 -4.4 L-5.4 0 L-1 4.4"/>', right: '<rect x="-10" y="-10" width="20" height="20" rx="5"/><path d="M-5 0 H5 M1 -4.4 L5.4 0 L1 4.4"/>',
    function: letter('F'), main: '<rect x="-10" y="-10" width="20" height="20" rx="5"/><circle class="fl" r="4.4"/>', alarm_hub_button: `<rect x="-8" y="-11" width="16" height="22" rx="3"/><circle class="fl" cy="3" r="3.4"/><path d="M-4 -6.4 H4"/>`, input1: letter('I1'), input2: letter('I2'),
  };
  const HUB = { // the events of an alarm hub and of its inputs
    motion: I.motion, entry_opened: '<path d="M-8 10 V-10 H2 M-10 10 H10 M2 -10 L9 -7 V10"/><path class="fl" d="M2 -10 L9 -7 V10 L2 7Z" fill-opacity=".55"/>', entry_closed: '<path d="M-7 10 V-10 H7 V10 M-10 10 H10"/><circle class="fl" cx="3.4" cy="1" r="1.5"/>', smoke: I.smoke,
    glass_break: `${I.glass}<path d="M-1 -1 L-8 -6 M-1 -1 L2 -10 M-1 -1 L8 -3 M-1 -1 L5 10 M-1 -1 L-5 10" stroke-width="1.3"/>`, button_press: '<circle class="fl" cy="-3" r="4"/><path d="M-9 9.6 H9 M-6 9.6 V5.4 H6 V9.6 M-8 -7 Q-10 -3 -8 1 M8 -7 Q10 -3 8 1"/>',
    tamper: `${I.tamper}<path d="M2 -9 L-2.4 -2 L2.4 1 L-1.4 10"/>`, device_tamper: '<rect x="-7.6" y="-10.6" width="15.2" height="21.2" rx="3"/><path d="M1.6 -10 L-2.4 -2.4 L2.4 1 L-1.4 10.4"/>', relay_switched: '<circle class="fl" cx="-8" cy="4" r="2"/><circle class="fl" cx="8" cy="4" r="2"/><path d="M-8 4 L6 -5 M-3 -8 L0 -11 L3 -8 M0 -11 V-6"/>',
    battery_low: `${I.lowbat}<path class="fl" d="M-7.6 -3.6 H-4.6 V3.6 H-7.6Z"/><path d="M1.6 -3 V.6 M1.6 3 V3.2"/>`, battery_connected: `${I.lowbat}<path d="M1 -4 L-4 1 H2 L-3 4.6" stroke-width="1.6"/>`,
  };
  const HOT = { panic: 'red', smoke: 'red', glass_break: 'red', tamper: 'red', device_tamper: 'red', battery_low: 'orange', motion: 'orange', entry_opened: 'orange', button_press: 'orange', arm: 'blue', night: 'violet', disarm: 'green', entry_closed: 'green', battery_connected: 'green' };
  const hue = (k) => own(HOT, k) || 'cyan';
  // state of the alarm the device belongs to
  const PANEL = {
    disarmed: [S.disarm, 'good'], armed_away: [S.arm, 'blue'], armed_night: [S.night, 'blue'], armed_home: [`${shield}<path class="fl" d="M-6 5.4 V-1 L0 -6 L6 -1 V5.4Z"/>`, 'blue'], armed_vacation: [`${shield}<rect class="fl" x="-6" y="-2.6" width="12" height="8" rx="1.4"/><path d="M-2.4 -2.6 V-5.4 H2.4 V-2.6"/>`, 'blue'], armed_custom_bypass: [`${shield}<path d="M-5.4 -2 H5.4 M-5.4 3 H5.4"/><circle class="fl" cx="2.4" cy="-2" r="2"/><circle class="fl" cx="-2.4" cy="3" r="2"/>`, 'blue'],
    arming: [shield + clock, 'blue go'], pending: [shield + clock, 'warn go'], disarming: [`${shield}${clock}<path d="M-4.6 9 H4.6"/>`, 'good go'], triggered: [`${shield}<path d="M0 -6.4 V2 M0 5.4 V5.8" stroke-width="3"/>`, 'red'],
  };
  // last contact with a key fob
  const wave = (n) => `<circle class="fl" cx="0" cy="7.6" r="2.4"/>${[5, 9.4, 13.8].map((r, i) => `<path d="M${(-r * .75).toFixed(1)} ${(7 - r * .66).toFixed(1)} A${r} ${r} 0 0 1 ${(r * .75).toFixed(1)} ${(7 - r * .66).toFixed(1)}"${i < n ? '' : ' stroke-opacity=".28"'}/>`).join('')}`;
  const LINK = { online: [wave(3), 'good'], recently_seen: [wave(2), 'plain'], no_recent_heartbeat: [`${wave(1)}<path d="M9 1 V6 M9 9.4 V9.6" stroke-width="2.6"/>`, 'warn'], device_lost: ['<circle cx="-1.6" cy="-1.6" r="7.4"/><path d="M4 4 L10 10 M-4.4 -4.4 L1.2 1.2 M1.2 -4.4 L-4.4 1.2" stroke-width="2.6"/>', 'red'] };
  const pct = (i) => (v, a) => `${ico(i)}${word(num(v) + (a.unit || ''), 11.4)}`;
  const io = (n, out) => [out ? HUB.relay_switched : I.contact, (v) => {
    const on = ON.test(v), c = out ? (on ? '<path d="M-10 -4 H-4.4 M4.4 -4 H10 M-4.4 -4 H4.4"/>' : '<path d="M-10 -4 H-4.4 M4.4 -4 H10 M-4.4 -4 L3 -10"/>') + '<circle class="fl" cx="-4.4" cy="-4" r="1.8"/><circle class="fl" cx="4.4" cy="-4" r="1.8"/>'
      : `<path d="M-10 -9 V1 M-10 -4 H-${on ? '1' : '5'} M10 -4 H${on ? '1' : '5'} M10 -9 V1"/>${on ? '<circle class="fl" cx="0" cy="-4" r="2.6"/>' : ''}`;
    return `${c}${word(`${out ? 'O' : 'I'}${n}`, 11.4)}`;
  }, (v) => (ON.test(v) ? (out ? 'warm' : 'cyan still') : 'dim')];
  const fresh = (set, k) => (v, a) => (own(set, a.last) || `${ico(own(set, k))}${word(a.last || '–', 11.4)}`), tint = (v, a) => (a.fresh ? `now ${hue(a.last)}` : 'dim');
  const MARKS = {
    e_fob: [I.touch, (v, a) => (a.last ? fresh(BTN, 'main')(v, a) : I.touch), tint], e_hub: [I.bell, (v, a) => (a.last ? fresh(HUB, 'button_press')(v, a) : I.bell), tint],
    link: [wave(0), (v, a) => (own(LINK, v) || [`${ico(wave(3))}${word(a.text, 11.4)}`])[0], (v) => (own(LINK, v) || [0, 'plain'])[1]],
    panel: [S.plain, (v, a) => (own(PANEL, v) || [`${ico(S.plain)}${word(a.text, 11.4)}`])[0], (v) => (own(PANEL, v) || [0, 'plain'])[1]],
    armed: [S.plain, (v) => (v === 'on' ? S.arm : S.disarm), (v) => (v === 'on' ? 'blue' : 'good')], quality: [wave(0), pct(wave(3)), plain], volt: [word('V'), (v) => `${ico(I.lowbat)}${word(`${num(v)}V`, 11.4)}`, plain],
    backup: [I.lowbat, (v, a) => (v === 'ok' ? `${I.lowbat}<path d="M-5 0 L-2 3 L4 -3"/>` : v === 'low' ? HUB.battery_low : v === 'critical' ? `${I.lowbat}<path d="M-4.6 -3 L2.6 3 M2.6 -3 L-4.6 3"/>` : `${ico(I.lowbat)}${word(a.text, 11.4)}`), (v) => ({ ok: 'calm', low: 'warn', critical: 'bad' }[v] || 'plain')], plug: [HUB.battery_connected, (v) => (v === 'on' ? HUB.battery_connected : `${I.lowbat}<path class="cut" d="M-9 9 L9 -9"/>`), (v) => (v === 'on' ? 'calm' : 'bad')],
    fault: [shield, (v) => (v === 'on' ? '<path class="tri" d="M0 -11 L12 9 H-12Z"/><path d="M0 -4 V3 M0 6 V6.2"/>' : '<circle r="10"/><path d="M-4.6 0 L-1.2 3.4 L5 -3.4"/>'), (v) => (v === 'on' ? 'bad' : 'calm')],
    k_beep: [I.note, toggle(I.note), sw], k_arm: [S.arm, toggle(S.arm), sw], k_night: [S.night, toggle(S.night), sw], k_ctl: [S.disarm, (v) => toggle(S.disarm)(v === 'enabled' ? 'on' : 'off'), (v) => (v === 'enabled' ? 'good' : 'dim')],
    k_armb: [S.arm, pct(S.arm), plain], k_nightb: [S.night, pct(S.night), plain], k_armi: [S.arm, (v) => `${ico(S.arm)}${word(`${num(v)} s`, 11.4)}`, plain], k_nighti: [S.night, (v) => `${ico(S.night)}${word(`${num(v)} s`, 11.4)}`, plain],
    in1: io(1), in2: io(2), out1: io(1, true), out2: io(2, true), out3: io(3, true),
  };
  const KEYS = { keyfob: 'e_fob', alarm_hub: 'e_hub', fob_status: 'link', nvr_alarm: 'panel', signal_quality: 'quality', fob_keypad_beep: 'k_beep', fob_keypad_beep_volume: 'vol', fob_keypad_arm_indicator: 'k_arm', fob_keypad_night_indicator: 'k_night', fob_arm_control: 'k_ctl',
    fob_keypad_arm_indicator_brightness: 'k_armb', fob_keypad_night_indicator_brightness: 'k_nightb', fob_keypad_arm_indicator_interval: 'k_armi', fob_keypad_night_indicator_interval: 'k_nighti', alarm_hub_device_tamper: 'tamper' };
  // community integrations give no translation key: device class, then the end of the entity id
  const guess = (id, a) => ({ plug: 'plug', voltage: 'volt', problem: 'fault' }[a.device_class] || (/_armed$/.test(id) ? 'armed' : /battery_status$/.test(id) ? 'backup' : undefined));

  /* ---- drawings: straight from the front, tenths of a millimetre, x from the middle, y from the top; sizes from the data sheets, places
   * measured on the maker's photos. What a state changes is drawn on top, the device itself never changes ---- */
  const gl = (d, x, y, s = 1, c = '#a4aaaf', w = 2.2) => `<g transform="translate(${x} ${y}) scale(${s})" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" color="${c}">${d}</g>`;
  const say = (x, y, t, z, c = '#b1b7bc', more = '') => `<text x="${x}" y="${y}" font-size="${z}" fill="${c}" text-anchor="middle" ${more}>${t}</text>`;
  const LED = (x, y, w, h, r, o) => { // the status light: its colour follows the contact with the device, then the alarm
    const s = o.panel === 'triggered' ? 'device_lost' : o.link || 'free';
    return `<rect class="xled s-${/^[a-z_]+$/.test(s) ? s : 'free'}" x="${(x - w / 2).toFixed(2)}" y="${(y - h / 2).toFixed(2)}" width="${w}" height="${h}" rx="${r}"/>`;
  };
  // which buttons light up: the one just pressed, else the one that fits the alarm
  const lit = (o, k) => {
    if (o.ev && o.ev.fresh && o.ev.type === k) return `now ${hue(k)}`;
    if (o.panel === 'triggered') return k === 'panic' || o.keypad ? 'now red' : '';
    const p = { disarmed: 'disarm', disarming: 'disarm', pending: 'disarm', armed_night: 'night' }[o.panel] || (/^arm/.test(o.panel || '') ? 'arm' : '');
    return p === k && !(k === 'arm' && o.armOff) && !(k === 'night' && o.nightOff) ? `set ${hue(k)}${/ing$/.test(o.panel) ? ' go' : ''}` : '';
  };

  // Alarm Keypad: 40.5 x 135 mm, white, keys lit from behind
  const KP = { k: .163, y: 8, h: 236 }, KEY = { arm: [-95, 193, 147, 138, S.arm], night: [94.5, 193, 147, 138, S.night], disarm: [0, 356, 336, 86, S.disarm] };
  const KEYPAD = () => {
    const cap = (x, y, w, h) => `<rect x="${x - w / 2 - 3}" y="${y - h / 2 - 1}" width="${w + 6}" height="${h + 7}" rx="19" fill="#8d9498" fill-opacity=".4"/><rect x="${x - w / 2 - 1.5}" y="${y - h / 2 - 1.5}" width="${w + 3}" height="${h + 4}" rx="18" fill="#a3a9ad"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="17" fill="url(#adk3)"/><rect x="${x - w / 2 + 3}" y="${y - h / 2 + 3}" width="${w - 6}" height="${h - 7}" rx="14" fill="none" stroke="#fff" stroke-opacity=".85" stroke-width="3"/>`;
    const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map((d, i) => { const x = i % 2 ? 94.5 : -95, y = 580 + (i >> 1) * 153.7; return cap(x, y, 147, 73.5) + say(x, y + 12, d, 34, '#a9aeb1', 'font-weight="300"'); }).join('');
    return `<defs>${lg('adk1', [[0, '#c9cdd0'], [.03, '#eceeef'], [.07, '#dfe2e3'], [.5, '#e4e6e7'], [.93, '#d6d9da'], [.97, '#c3c7c9'], [1, '#a9aeb1']])}${lg('adk2', [[0, '#eff1f1'], [.3, '#e8eaea'], [.75, '#e3e6e5'], [1, '#dcdfdf']], DOWN)}${lg('adk3', [[0, '#f5f6f6'], [.5, '#eceeee'], [.88, '#e6e8e8'], [1, '#d3d7d8']], DOWN)}${lg('adk5', [[0, '#fff'], [.4, '#fff', .3], [.6, '#aeb3b6', .3], [1, '#aeb3b6']])}${lg('adk4', [[0, '#fff', .75], [.02, '#fff', 0], [.97, '#7d8589', 0], [1, '#7d8589', .55]], DOWN)}</defs>${floor(130, 229, 40, 3.4)}
${U(KP.k, 130, KP.y, `<rect x="-202.5" y="0" width="405" height="1350" rx="54" fill="url(#adk1)"/><rect x="-202.5" y="0" width="405" height="1350" rx="54" fill="url(#adk4)"/><rect x="-184" y="16" width="368" height="1318" rx="42" fill="url(#adk2)"/><rect x="-184" y="16" width="368" height="1318" rx="42" fill="none" stroke="url(#adk5)" stroke-width="4"/>
${Object.values(KEY).map(([x, y, w, h, g]) => cap(x, y, w, h) + gl(g, x, y, 1.75, '#aeb3b6', 1.8)).join('')}
<path d="M-176 446 H176" stroke="#fff" stroke-width="7"/><path d="M-176 451 H176" stroke="#c2c7c9" stroke-width="3" stroke-opacity=".7"/><path d="M-180 494 H180" stroke="#aeb4b7" stroke-width="4"/><path d="M-180 499 H180" stroke="#fff" stroke-width="5"/>${digits}
<rect x="-26" y="61" width="52" height="16" rx="7" fill="#b9bfc3"/>`)}`;
  };
  const keyGlow = (o) => Object.entries(KEY).map(([k, [x, y, w, h, g]]) => { const c = lit(o, k), K = KP.k; return c ? `<g class="xk ${c}" transform="translate(130 ${KP.y})"><rect x="${((x - w / 2) * K).toFixed(2)}" y="${((y - h / 2) * K).toFixed(2)}" width="${(w * K).toFixed(2)}" height="${(h * K).toFixed(2)}" rx="3"/>${at((x * K).toFixed(2), (y * K).toFixed(2), g, k === 'disarm' ? .5 : .62, 'xi')}</g>` : ''; }).join('');

  // Remote Control KeyFob: 35 x 67 mm, metal frame, white textured plate in four quarters; two plates in the box: symbols or numbers
  const FB = { k: 2.72 / 10, y: 9, h: 202 }, DISH = { arm: [-84, 183], night: [84, 183], disarm: [-84, 402], panic: [84, 402] };
  const dish = (x, y) => `M${x} ${y - 66} C${x + 32} ${y - 66} ${x + 46} ${y - 44} ${x + 46} ${y} C${x + 46} ${y + 44} ${x + 32} ${y + 66} ${x} ${y + 66} C${x - 32} ${y + 66} ${x - 46} ${y + 44} ${x - 46} ${y} C${x - 46} ${y - 44} ${x - 32} ${y - 66} ${x} ${y - 66}Z`;
  const FOB = (numbers) => () => {
    const plate = 'M-164 175 A164 164 0 0 1 164 175 V412 A164 164 0 0 1 -164 412Z', slot = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(w, h) / 2}" fill="url(#adf5)" stroke="#121315" stroke-width="2.6"/>`;
    return `<defs>${lg('adf1', [[0, '#8b8b8b'], [.03, '#6f6f6f'], [.08, '#a8a8a8'], [.5, '#c6c6c6'], [.92, '#a6a6a6'], [.97, '#6d6d6d'], [1, '#8f8f8f']])}${lg('adf2', [[0, '#2f2f2f', .85], [.09, '#4a4a4a', .55], [.3, '#8a8a8a', 0], [.8, '#fff', 0], [1, '#5f5f5f', .55]], DOWN)}${lg('adf3', [[0, '#bababa'], [.5, '#c9c9c9'], [1, '#adadad']])}${lg('adf4', [[0, '#e6e8e9'], [.45, '#f4f5f5'], [1, '#eceeee']], 'x2=".3" y2="1"')}${lg('adf5', [[0, '#c9cdd0'], [.4, '#fff'], [1, '#e8eaeb']])}<radialGradient id="adf6" cx=".5" cy=".56" r=".62">${stp([[0, '#f0f1f1'], [.62, '#f3f4f4'], [.86, '#ecedee'], [1, '#f6f7f7', .5]])}</radialGradient>${lg('adf7', [[0, '#3c3c3c'], [.4, '#8f8f8f'], [1, '#d8d8d8']], DOWN)}
<pattern id="adf8" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(32)"><path d="M0 1.2 H3" stroke="#fff" stroke-width="1.4"/><path d="M2.6 3.7 H5 M0 2.6 H2.6" stroke="#a4aaae" stroke-opacity=".55" stroke-width=".9"/></pattern>${lg('adf10', [[0, '#3a3a3a', .7], [.45, '#5a5a5a', .35], [.8, '#8a8a8a', .5], [1, '#f2f2f2', .9]], DOWN)}<clipPath id="adf9"><path d="${plate}"/></clipPath></defs>${floor(130, 193, 32, 3.4)}
${U(FB.k, 130, FB.y, `<rect x="-175" y="0" width="350" height="670" rx="175" fill="url(#adf1)"/><rect x="-175" y="0" width="350" height="670" rx="175" fill="url(#adf2)"/><rect x="-165.5" y="9.5" width="331" height="651" rx="165.5" fill="url(#adf3)"/><rect x="-165.5" y="9.5" width="331" height="651" rx="165.5" fill="none" stroke="url(#adf10)" stroke-width="3"/>
<path d="${plate}" fill="#0f1011" stroke="#0f1011" stroke-width="5"/><path d="${plate}" fill="url(#adf4)"/><path d="${plate}" fill="url(#adf8)"/><g clip-path="url(#adf9)"><path d="M-164 175 A164 164 0 0 1 164 175" fill="none" stroke="#fff" stroke-width="9" stroke-opacity=".8"/><path d="M-164 412 A164 164 0 0 0 164 412" fill="none" stroke="#9fa5a9" stroke-width="9" stroke-opacity=".5"/></g>
<path d="M0 12 V576 M-164 293 H164" stroke="#17181a" stroke-width="2.4"/>${Object.entries(DISH).map(([k, [x, y]], i) => `<path d="${dish(x, y)}" fill="url(#adf6)"/>${numbers ? say(x, y + 20, i + 1, 56, '#9a9fa3', 'font-weight="500"') : gl(S[k], x, y, 1.75, '#a2a7ab', 1.7)}`).join('')}
${slot(-9, 114, 18, 138)}${slot(-9, 334, 18, 138)}${slot(-131, 284, 262, 18)}<rect x="-11" y="282.5" width="22" height="21" fill="#8f9599"/>
<path d="M-72 610 C-72 590 -58 584 -34 583 C-12 581 12 581 34 583 C58 584 72 590 72 610 C72 636 50 654 24 655 H-24 C-50 654 -72 636 -72 610Z" fill="url(#adf7)" stroke="#6a6a6a" stroke-width="2"/><path d="M-37 610 C-37 594 -28 589 -14 588 H14 C28 589 37 594 37 610 C37 626 28 633 14 633 H-14 C-28 633 -37 626 -37 610Z" fill="#2a323b" stroke="#4c4c4c" stroke-width="2"/>`)}`;
  };
  const fobGlow = (numbers) => (o) => Object.entries(DISH).map(([k, [x, y]], i) => { const c = lit(o, k), K = FB.k; return c ? `<g class="xk ${c}"><path transform="translate(130 ${FB.y}) scale(${K})" d="${dish(x, y)}"/>${at((130 + x * K).toFixed(2), (FB.y + y * K).toFixed(2), numbers ? `<text class="fd" y="${(20 * K).toFixed(2)}" font-size="${(56 * K).toFixed(2)}" text-anchor="middle" font-weight="500">${i + 1}</text>` : S[k], numbers ? 1 : .6, 'xi')}</g>` : ''; }).join('')
    + (o.ev && o.ev.fresh && /^(left|right)$/.test(o.ev.type) ? (() => { const s = o.ev.type === 'left' ? -1 : 1, x = 130 + s * 47.6, y = FB.y + 255 * FB.k; return `<g class="xs now cyan"><path d="M${x} ${y - 15} V${y + 15}" stroke-width="5"/>${[7, 12, 17].map((r, n) => `<path style="animation-delay:${n * .2}s" d="M${x + s * r * .7} ${y - r} A${r * 1.4} ${r * 1.4} 0 0 ${s > 0 ? 1 : 0} ${x + s * r * .7} ${y + r}"/>`).join('')}</g>`; })() : '');

  // Alarm Hub: 138 x 200 mm: 32 pairs of terminals in four columns, a raised middle, two outputs and the emergency input at the foot
  const HB = { k: .1075, y: 10, h: 236 }, ROW = 73.4, COLS = [[-690, 168, -584, 1], [-327, 174, -215, 1], [153, 174, 215, -1], [522, 168, 584, -1]], TOP = 183;
  const pair = (n) => { const c = n >> 3, r = n & 7, [x, w] = COLS[c]; return [x, TOP + (r * 2 + (r > 3 ? 2 : 0)) * ROW, w, ROW * 2]; };
  const OUTS = [[-295, 221], [74, 221], [-74, 148]]; // output 1, output 2, emergency
  const HUBS = () => {
    const col = ([x, w, sp, dir], c) => {
      const rows = c === 0 || c === 3 ? 20 : 18, dark = dir > 0 ? x + w : x - 9, shade = dir > 0 ? [x + w + 6, 76] : [x - 82, 76]; let s = `<rect x="${shade[0]}" y="${TOP - 6}" width="${shade[1]}" height="${rows * ROW + 8}" rx="8" fill="url(#adh${dir > 0 ? 5 : 6})"/><rect x="${dark}" y="${TOP - 4}" width="9" height="${rows * ROW + 5}" fill="#17191b"/>`;
      for (let r = 0; r < rows; r++) {
        const y = TOP + r * ROW, pale = r === 8 || r === 9 || r > 17, m = r > 9 ? r - 10 : r, cx = dir > 0 ? (x + sp) / 2 : (sp + x + w) / 2, lx = dir > 0 ? (sp + x + w) / 2 : (x + sp) / 2;
        s += `<rect x="${x}" y="${(y + 1.6).toFixed(1)}" width="${w}" height="${ROW - 3.2}" fill="url(#adh${pale ? 4 : 3})"/><path d="M${x} ${(y + ROW - 1).toFixed(1)} h${w}" stroke="${pale ? '#55595d' : '#3f4346'}" stroke-width="3"/><path d="M${sp} ${(y + 2).toFixed(1)} v${ROW - 5}" stroke="${pale ? '#c3c8cb' : '#7b7f82'}" stroke-width="2.4"/><path d="M${lx - 9} ${(y + ROW - 8).toFixed(1)} V${(y + 20).toFixed(1)} a9 9 0 0 1 18 0 V${(y + ROW - 8).toFixed(1)}" fill="none" stroke="${pale ? '#aeb4b8' : '#6b6f72'}" stroke-width="3"/>`;
        if (!pale) s += `<path d="M${cx - 11} ${(y + ROW / 2).toFixed(1)} h22${m % 2 ? '' : ` m-11 -11 v22`}" stroke="#fff" stroke-width="3.6"/>`;
      }
      return s;
    };
    const dots = [0, 1, 2, 3].flatMap((c) => Array.from({ length: 8 }, (_, r) => { const [, y] = pair(c * 8 + r), yy = y + ROW, x = [-410, -44, 41, 410][c], tx = [-378, -14, 14, 380][c]; return `<circle cx="${x}" cy="${yy.toFixed(1)}" r="11" fill="#fff" stroke="#cfd4d7" stroke-width="2.4"/>${say(tx, (yy + 8).toFixed(1), c * 8 + r + 1, 22, '#b4babe')}${say([-487, -117, 117, 487][c], (yy + 6).toFixed(1), 'INPUT', 16, '#aab0b4')}`; })).join('');
    const foot = Array.from({ length: 8 }, (_, i) => { const x = -295 + i * 73.75, pale = i === 3 || i === 4, t = ['NO', 'COM', 'NC', '', '', 'NO', 'COM', 'NC'][i]; return `<rect x="${x + 1.6}" y="1837" width="70.6" height="162" fill="url(#adh${pale ? 4 : 3})"/><path d="M${x + 1} 1892 h72" stroke="${pale ? '#c3c8cb' : '#73777a'}" stroke-width="3"/><path d="M${x + 15} 1880 v-14 a10 10 0 0 1 10 -10 h24 a10 10 0 0 1 10 10 v14Z" fill="none" stroke="${pale ? '#aeb4b8' : '#6b6f72'}" stroke-width="3"/>${t ? say(x + 37, 1950, t, 23, '#fff', 'font-weight="600"') : ''}<path d="M${x + 73.75} 1837 v162" stroke="#4a4e51" stroke-width="2.6"/>`; }).join('');
    const sw2 = (x) => `<rect x="${x}" y="1590" width="222" height="70" rx="14" fill="none" stroke="#d3d7da" stroke-width="3"/><rect x="${x + 66}" y="1607" width="94" height="52" rx="26" fill="#dde1e3" stroke="#a9afb3" stroke-width="3"/><circle cx="${x + 92}" cy="1633" r="23" fill="#fcfcfc" stroke="#8d9498" stroke-width="3.4"/>`;
    return `<defs>${lg('adh1', [[0, '#e3e6e8'], [.03, '#f5f6f7'], [.5, '#f1f3f4'], [.97, '#eef0f1'], [1, '#d3d7da']])}${lg('adh2', [[0, '#fbfcfc'], [.5, '#f6f7f8'], [1, '#eff1f2']], DOWN)}${lg('adh3', [[0, '#c3c5c6'], [.15, '#b1b3b4'], [.85, '#a6a8a9'], [1, '#94979a']], DOWN)}${lg('adh4', [[0, '#fff'], [.8, '#f1f3f4'], [1, '#dfe2e4']], DOWN)}${lg('adh5', [[0, '#aab0b4', .85], [.45, '#cfd4d7', .5], [1, '#e9ebec', 0]])}${lg('adh6', [[0, '#e9ebec', 0], [.55, '#cfd4d7', .5], [1, '#aab0b4', .85]])}${lg('adh7', [[0, '#e6e8ea'], [1, '#a9aeb2']], DOWN)}${lg('adh8', [[0, '#fff', .9], [.015, '#fff', 0], [.97, '#8b9398', 0], [1, '#8b9398', .5]], DOWN)}</defs>${floor(130, 226, 84, 4)}
${U(HB.k, 130, HB.y, `<rect x="-690" y="0" width="1380" height="2000" rx="139" fill="url(#adh1)"/><rect x="-690" y="0" width="1380" height="2000" rx="139" fill="url(#adh8)"/>
<path d="M-331 0 H331 V1520 Q331 1566 285 1572 H-285 Q-331 1566 -331 1520Z" fill="#aab0b4" fill-opacity=".45" transform="translate(0 9)"/><path d="M-327 0 H327 V1520 Q327 1560 285 1564 H-285 Q-327 1560 -327 1520Z" fill="url(#adh2)" stroke="#d5d9dc" stroke-width="3"/>${COLS.map(col).join('')}${dots}
${sw2(-296)}${sw2(74)}<rect x="-39" y="1612" width="78" height="45" rx="22.5" fill="#3a3d40" stroke="#8d9498" stroke-width="3"/><path d="M-26 1621 H26" stroke="#7a7f83" stroke-width="3" stroke-linecap="round"/>
<path d="M-295 1764 Q-295 1755 -286 1755 H286 Q295 1755 295 1764 V1826 H-295Z" fill="url(#adh7)"/>${say(-184, 1800, 'OUTPUT', 20, '#878d91')}${say(0, 1800, 'EMERGENCY', 18, '#878d91')}${say(184, 1800, 'OUTPUT', 20, '#878d91')}<rect x="-295" y="1824" width="590" height="10" fill="#17191b"/>${foot}
${say(-630, 1812, 'PoE OUT', 24)}${say(-412, 1916, '12V BATTERY', 24)}${say(630, 1812, 'PoE IN', 24)}<circle cx="-630" cy="1772" r="9" fill="#fff" stroke="#cfd4d7" stroke-width="2"/><circle cx="-412" cy="1950" r="9" fill="#fff" stroke="#cfd4d7" stroke-width="2"/><path d="M642 1716 a15 15 0 1 1 -24 0 M630 1706 v15 M421 1912 a14 14 0 1 0 1 -10" fill="none" stroke="#c0c5c8" stroke-width="3.4" stroke-linecap="round"/><circle cx="410" cy="1939" r="9" fill="#101113"/>`)}`;
  };
  const no = (v) => (v === 'unavailable' ? 'na' : 'unk');
  const hubFront = (o) => {
    const K = HB.k, X = (v) => +(130 + v * K).toFixed(2), Y = (v) => +(HB.y + v * K).toFixed(2); let s = `<circle class="xled s-${o.panel === 'triggered' ? 'device_lost' : o.link || 'online'}" cx="${X(630)}" cy="${Y(1772)}" r="1.5"/>`;
    const act = [];
    for (const i of o.inputs) {
      if (i.n < 0 || i.n > 31) continue;
      const [x, y, w, h] = pair(i.n), cx = X(x + w / 2), cy = Y(y + h / 2), dot = [X([-410, -44, 41, 410][i.n >> 3]), cy], c = lost(i.v) ? no(i.v) : i.on ? `now ${hue(i.type)}` : i.seen ? 'rest' : 'never';
      s += `<g class="xt ${c}"><rect x="${X(x) + .6}" y="${Y(y) + .6}" width="${(w * K - 1.2).toFixed(2)}" height="${(h * K - 1.2).toFixed(2)}" rx="2"/>${i.on ? at(cx, cy, own(HUB, i.type) || HUB.button_press, .52, 'xi') : lost(i.v) ? at(cx, cy, i.v === 'unavailable' ? '<path d="M-3.6 -3.6 L3.6 3.6 M3.6 -3.6 L-3.6 3.6"/>' : '<path d="M-2.6 -3 Q-2.6 -5.6 0 -5.6 Q2.8 -5.6 2.8 -3.2 Q2.8 -1.4 0 0 V1.8 M0 5 V5.2"/>', 1, 'xq') : ''}<circle class="xd" cx="${dot[0]}" cy="${dot[1]}" r="1.7"/></g>`;
      if (i.on || lost(i.v)) act.push(i);
    }
    o.outputs.slice(0, 3).forEach((v, i) => { const [x, w] = OUTS[i], on = ON.test(v); s += `<g class="xt ${lost(v) ? no(v) : on ? 'now green' : 'rest'}"><rect x="${X(x) + .6}" y="${Y(1837) + .4}" width="${(w * K - 1.2).toFixed(2)}" height="${(162 * K - 1).toFixed(2)}" rx="2"/>${on ? at(X(x + w / 2), Y(1918), '<path class="fl" d="M2 -9 L-5 1 H0 L-2 9 L5 -1 H0Z"/>', .8, 'xi') : ''}</g>`; });
    // the middle: what happened a moment ago, then the inputs that are not at rest, with their number
    const big = o.dead ? [] : [...(o.ev && o.ev.fresh ? [{ type: o.ev.type, n: o.ev.input - 1, on: true }] : []), ...act.filter((i) => i.on), ...act.filter((i) => !i.on)], shown = big.slice(0, big.length > 4 ? 3 : 4);
    shown.forEach((i, r) => { s += `<g class="xc ${i.on ? `now ${hue(i.type)}` : no(i.v)}" transform="translate(130 ${46 + r * 37})"><rect x="-14.5" y="-17" width="29" height="34" rx="5"/>${at(0, i.n >= 0 ? -5 : 0, i.on ? own(HUB, i.type) || own(BTN, i.type) || HUB.button_press : i.v === 'unavailable' ? '<path d="M-5 -5 L5 5 M5 -5 L-5 5"/>' : '<path d="M-3.4 -4 Q-3.4 -7.6 0 -7.6 Q3.8 -7.6 3.8 -4.2 Q3.8 -1.8 0 0 V2.6 M0 6.6 V6.8"/>', .86, 'xi')}${i.n >= 0 ? `<text class="xn" y="14">${i.n + 1}</text>` : ''}</g>`; });
    if (big.length > 4) s += `<g class="xc more" transform="translate(130 ${46 + 3 * 37})"><rect x="-14.5" y="-17" width="29" height="34" rx="5"/><text class="xn" y="5">+${big.length - 3}</text></g>`;
    return s;
  };

  // Relay: 50 x 47.6 mm: chamfered white box, screw terminals behind a grey strip
  const RL = { k: .302, y: 12, h: 172 }, TERM = { in1: -75, in2: -25, out1: 75, out2: 174 }, DOT = { in1: -75, in2: -25, out1: 100, out2: 150 };
  const RELAY = () => {
    const rib = (x0, d) => [0, 1, 2, 3].map((i) => { const x = x0 + d * i * 29.6; return `L${x + d * 7} 9 H${x + d * 18} L${x + d * (i < 3 ? 26 : 27)} ${i < 3 ? -3 : 0} H${x + d * 29.6}`; }).join(' '), up = `M-250 55 L-237 33 L-170 0 ${rib(-170, 1)} H53 ${[3, 2, 1, 0].map((i) => { const x = 170 - i * 29.6; return `H${(x - 29.6).toFixed(1)} L${(x - (i < 3 ? 18 : 19)).toFixed(1)} 9 H${(x - 7).toFixed(1)} L${x.toFixed(1)} ${i ? -3 : 0}`; }).join(' ')} L237 33 L250 55 V423 L240 447 L203 465 H-203 L-240 447 L-250 423Z`;
    const screw = (x) => `<circle cx="${x}" cy="428" r="18.6" fill="#6f7376"/><circle cx="${x}" cy="428" r="16.6" fill="url(#adr3)"/><path d="M${x - 3.4} 412 V444 M${x + 3.4} 412 V444" stroke="#55595c" stroke-width="2.6"/><path d="M${x} 413 V443" stroke="#b9bcbe" stroke-width="3"/><path d="M${x - 14} 421 A16 16 0 0 1 ${x + 6} 413" fill="none" stroke="#e8e9ea" stroke-width="2.4"/>`;
    const teeth = [-118, -88, -58, 58, 88, 118].map((x) => `<path d="M${x - 11} 459 L${x - 5} 471 H${x + 5} L${x + 11} 459Z" fill="#dfe2e4"/>`).join('');
    return `<defs>${lg('adr1', [[0, '#e4e7ea'], [.03, '#f4f5f7'], [.5, '#f3f4f6'], [.97, '#f0f2f4'], [1, '#d6dadd']])}${lg('adr2', [[0, '#fff', .8], [.03, '#fff', 0], [.85, '#8d959b', 0], [1, '#8d959b', .3]], DOWN)}${lg('adr3', [[0, '#d5d7d8'], [.5, '#a9acae'], [1, '#85898b']], 'x2=".7" y2="1"')}${lg('adr4', [[0, '#c2c4c5'], [.12, '#b2b4b5'], [.86, '#a4a7a8'], [.88, '#7d8082'], [1, '#6f7274']], DOWN)}</defs>${floor(130, 156, 74, 5)}
${U(RL.k, 130, RL.y, `<path d="M-206 458 H206 L172 470 H-172Z" fill="#a5aaae"/>${teeth}<path d="${up}" fill="url(#adr1)" stroke="#c9ced2" stroke-width="2" stroke-linejoin="round"/><path d="${up}" fill="url(#adr2)"/><path d="M-246 58 L-234 36 L-168 4 M168 4 L234 36 L246 58" fill="none" stroke="#fff" stroke-width="4"/>
<circle cy="107" r="30.6" fill="#f5f6f8" stroke="#3b3f43" stroke-width="2"/><path d="M-19 89 A26 26 0 0 1 19 89" fill="none" stroke="#fff" stroke-width="3"/><circle cx="125" cy="107" r="7.6" fill="#0d0e10"/><circle cx="-125" cy="107" r="8" fill="#b9c0c5"/><g fill="none" stroke="#b5babe" stroke-width="3.4" stroke-linecap="round"><circle cx="-125" cy="142" r="3.6"/><path d="M-134 135 Q-138 142 -134 149 M-116 135 Q-112 142 -116 149 M-141 131 Q-147 142 -141 153 M-109 131 Q-103 142 -109 153 M133 151 A11.6 11.6 0 1 1 137 141 M132 138 L137.4 142.4 L141 136"/></g>
<path d="M-200 316 V372 M-100 316 V372 M200 316 V372" stroke="#c3c8cb" stroke-width="2"/>${say(-150, 353, 'POWER', 15.5, '#b0b5b9', 'font-weight="600"')}${say(-150, 372, '12-48V', 15.5, '#b0b5b9', 'font-weight="600"')}${say(-50, 362, 'INPUT', 15.5, '#b0b5b9', 'font-weight="600"')}${say(125, 362, 'OUTPUT', 15.5, '#b0b5b9', 'font-weight="600"')}
<circle cx="-150" cy="324" r="7.8" fill="#b9c0c5"/>${Object.values(DOT).map((x) => `<circle cx="${x}" cy="324" r="8" fill="#fff" stroke="#d3d8db" stroke-width="1.6"/>`).join('')}
<rect x="-207" y="384" width="414" height="78" fill="#1a1c1e"/><rect x="-203.5" y="386.5" width="407" height="75" fill="url(#adr4)"/>${[-175, -125, -75, -25, 75, 125, 174].map(screw).join('')}${['+', '-', 'I1', 'I2', 'O1', 'COM', 'O2'].map((t, i) => say([-175, -125, -75, -25, 75, 125, 174][i], 459, t, 9, '#c9cccd')).join('')}`)}`;
  };
  const relayFront = (o) => {
    const K = RL.k, X = (v) => +(130 + v * K).toFixed(2), Y = (v) => +(RL.y + v * K).toFixed(2), live = o.link || 'online'; let s = [[-125, 107], [-150, 324]].map(([x, y]) => `<circle class="xled s-${live}" cx="${X(x)}" cy="${Y(y)}" r="2.3"/>`).join('');
    const one = (k, v, c) => `<g class="xt ${c}"><circle cx="${X(TERM[k])}" cy="${Y(428)}" r="6.6"/><circle class="xd" cx="${X(DOT[k])}" cy="${Y(324)}" r="2.6"/>${lost(v) ? at(X(TERM[k]), Y(428), v === 'unavailable' ? '<path d="M-3.4 -3.4 L3.4 3.4 M3.4 -3.4 L-3.4 3.4"/>' : '<path d="M-2.2 -2.4 Q-2.2 -4.6 0 -4.6 Q2.4 -4.6 2.4 -2.6 Q2.4 -1 0 .2 V1.6 M0 4.2 V4.4"/>', 1, 'xq') : ''}</g>`;
    o.inputs.slice(0, 2).forEach((i, n) => { s += one(`in${n + 1}`, i.v, lost(i.v) ? no(i.v) : i.on ? 'now cyan' : 'rest'); });
    o.outputs.slice(0, 2).forEach((v, n) => { s += one(`out${n + 1}`, v, lost(v) ? no(v) : ON.test(v) ? 'now green' : 'rest'); });
    return s;
  };
  const alarmed = (y, rs) => (o) => (o.panel === 'triggered' || (o.ev && o.ev.fresh && o.ev.type === 'panic') ? `<g class="waves">${rs.map((q, i) => `<path style="animation-delay:${i * .2}s" d="M${130 - q * .9} ${y - q * .44} A${q} ${q} 0 0 0 ${130 - q * .9} ${y + q * .44} M${130 + q * .9} ${y - q * .44} A${q} ${q} 0 0 1 ${130 + q * .9} ${y + q * .44}"/>`).join('')}</g>` : '');
  const at0 = { lens: [130, 84], wave: [130, 30] }, F = (B) => [B.y, B.k], fob = (n) => [n ? 'UniFi KeyFob (numbers)' : 'UniFi KeyFob', FOB(n), at0, , { h: FB.h, back: alarmed(100, [58, 67]), front: (o) => fobGlow(n)(o) + LED(130, F(FB)[0] + 293 * FB.k, 6, 5.7, 1, o) }];
  USP.add({
    unifi_keyfob: fob(false), unifi_keyfob_numbers: fob(true),
    unifi_alarm_keypad: ['UniFi Alarm Keypad', KEYPAD, at0, , { h: KP.h, back: alarmed(118, [46, 57, 68]), front: (o) => keyGlow({ ...o, keypad: true }) + LED(130, KP.y + 69 * KP.k, 8.6, 2.8, 1.4, o) + (o.ev && o.ev.fresh && o.ev.type === 'panic' ? `<path class="xs now red" d="M110 7 H150" stroke-width="5"/>` : '') }],
    unifi_alarm_hub: ['UniFi Alarm Hub', HUBS, at0, , { h: HB.h, wide: true, back: (o) => (o.panel === 'triggered' ? `<rect class="xh" x="${130 - 690 * HB.k - 2}" y="${HB.y - 2}" width="${1380 * HB.k + 4}" height="${2000 * HB.k + 4}" rx="17"/>` : ''), front: hubFront }],
    unifi_relay: ['UniFi Relay', RELAY, at0, , { h: RL.h, wide: true, front: relayFront }],
  }, MARKS, KEYS);
  const MODELS = ['unifi_keyfob', 'unifi_keyfob_numbers', 'unifi_alarm_keypad', 'unifi_alarm_hub', 'unifi_relay'], REMOTE = /keyfob|keypad/;

  const CSS = `
:host{display:block;height:100%} ha-card{display:block;height:100%;box-sizing:border-box;padding:10px 12px 12px;overflow:hidden;--ad-ok:var(--appliance-ok-color,#43a047);--ad-alert:var(--appliance-alert-color,#db4437);--ad-warn:var(--appliance-warn-color,#ffa000);transition:box-shadow .5s}
.head{display:flex;align-items:center;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.ok .badge{background:color-mix(in srgb,var(--ad-ok) 20%,transparent);color:var(--ad-ok)}.warn .badge{background:color-mix(in srgb,var(--ad-warn) 22%,transparent);color:var(--ad-warn)}.alert .badge{background:color-mix(in srgb,var(--ad-alert) 22%,transparent);color:var(--ad-alert)}
ha-card.alert{box-shadow:0 0 0 1px color-mix(in srgb,var(--ad-alert) 60%,transparent),0 0 22px color-mix(in srgb,var(--ad-alert) 30%,transparent)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}.tile.hide{display:none}.tile.low .v{color:var(--ad-warn)}
` + USP.css + `
/* compact: small fixed places (180 x 130 px); the picture takes the height that is left */
ha-card.compact{display:flex;flex-direction:column;padding:6px}.compact .head{flex:none;gap:4px}.compact .title{font-size:12px;line-height:16px}.compact .badge{font-size:10px;padding:0 6px}.compact .tiles{display:none}.compact svg.usp{flex:1 1 130px;min-height:0;height:auto;margin-top:3px}
.usp .violet{color:#a98bff}.usp .green{color:#35d07f}.usp .mk.now:not(.go){animation:usblink 1.1s ease-in-out infinite}.usp .go{animation:usblink .9s steps(2,jump-none) infinite}.usp .mk.still{animation:none}.usp .mk.plain{color:#eef3f7}
.usp .xk{fill:currentColor;fill-opacity:.82;stroke:currentColor;stroke-width:1.2;filter:drop-shadow(0 0 4px currentColor)}.usp .xk.blue{color:#2f86ff}.usp .xk.set{fill-opacity:.3;filter:none}.usp .xk.now{animation:usblink .9s ease-in-out infinite}
.usp .xi{color:#fff;fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round;fill-opacity:1}.usp .xk.set .xi{color:#1f5fc0;stroke:#1f5fc0}.usp .xk.set.green .xi{color:#0f7a42;stroke:#0f7a42}.usp .xk.set.violet .xi{color:#5a3fc0;stroke:#5a3fc0}.usp .xi .tx{fill:#fff;font-size:9px}.usp .xk.set .xi .tx,.usp .xk.set .fd{fill:currentColor}.usp .fd{fill:#fff;stroke-width:.7}
.usp .xs{fill:none;stroke:currentColor;stroke-width:2.6;stroke-linecap:round;filter:drop-shadow(0 0 4px currentColor)}.usp .xs path,.usp path.xs{animation:usblink .9s ease-in-out infinite}
.usp .xh{fill:#ff4a3d;stroke:#ff4a3d;stroke-width:4;filter:drop-shadow(0 0 7px #ff4a3d);animation:usblink .8s ease-in-out infinite}
.usp .xled{fill:#2f86ff;filter:drop-shadow(0 0 3px #2f86ff)}.usp .xled.s-recently_seen{fill:#9cc4ff;filter:none}.usp .xled.s-no_recent_heartbeat{fill:#ffb02e;filter:drop-shadow(0 0 3px #ffb02e)}.usp .xled.s-device_lost{fill:#ff3b2d;filter:drop-shadow(0 0 4px #ff3b2d);animation:usblink .8s steps(2,jump-none) infinite}.usp .xled.s-unavailable{fill:#23282d;filter:none;stroke:#7b848c;stroke-width:.8}.usp .xled.s-unknown{fill:#23282d;filter:none;stroke:#ffd54f;stroke-width:1.2;stroke-dasharray:1.6 1.2}
.usp .xt{fill:currentColor;fill-opacity:.8;stroke:currentColor;stroke-width:1.2}.usp .xt.now{filter:drop-shadow(0 0 3px currentColor);animation:usblink 1.1s ease-in-out infinite}.usp .xt.rest{color:#35a56a;fill-opacity:.1;stroke-width:.9}.usp .xt.never{color:#8f989f;fill-opacity:0}.usp .xt.na{color:#5c656d;fill:#3a4249;fill-opacity:.75;stroke-dasharray:3 2}.usp .xt.unk{color:#ffd54f;fill:#4b431f;fill-opacity:.85;stroke-dasharray:.2 2.6;stroke-linecap:round;stroke-width:1.8}
.usp .xt .xd{fill-opacity:1;stroke-width:.8;stroke-dasharray:none}.usp .xt.rest .xd{fill:#fff}.usp .xt.never .xd{fill:none;stroke-dasharray:1.3 1}.usp .xt.na .xd,.usp .xt.unk .xd{fill:none;stroke-width:1.1}.usp .xq{fill:none;stroke-width:1.7;stroke-linecap:round;stroke-dasharray:none;stroke:#fff}.usp .unk .xq{stroke:#ffd54f}
.usp .xc>rect{fill:#1d242b;stroke:currentColor;stroke-width:2}.usp .xc.now>rect{fill:currentColor}.usp .xc.na>rect{stroke-dasharray:4 2.8}.usp .xc.unk>rect{stroke-dasharray:.2 3.4;stroke-linecap:round}.usp .xc.unk .xi{stroke:#ffd54f}.usp .xc.more{color:#dfe5ea}.usp .xc.now{filter:drop-shadow(0 0 4px currentColor)}
.usp .xn{fill:#fff;stroke:none;font-size:10px;font-weight:700;text-anchor:middle}.usp .xc.orange .xn,.usp .xk.orange .xn{fill:#2a1600}.usp .xc.orange .xi,.usp .xt.orange .xi{color:#2a1600;stroke:#2a1600}.usp .xt.cyan .xi,.usp .xc.cyan .xi{color:#04343b;stroke:#04343b}.usp .xc.cyan .xn{fill:#04343b}
`;
  const TILES = [['last_event', 'mdi:gesture-tap-button'], ['alarm', 'mdi:shield-home'], ['link', 'mdi:access-point'], ['battery', 'mdi:battery'], ['inputs', 'mdi:import'], ['outputs', 'mdi:export']];

  class ApplianceAlarmDeviceCard extends HTMLElement {
    // config under its usual name: card-mod (findConfig) reads node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) { const h = hass || {}, f = (k) => Object.keys(h.states || {}).find((i) => ((h.entities || {})[i] || {}).translation_key === k) || ''; return { model: 'unifi_keyfob', entity_event: f('keyfob'), entity_status: f('fob_status') }; }
    // Read-only discovery. Leave access and alarm controls explicit.
    static deviceRules(c) { return abModel(c)?ABODE.rules(c):isSS(c?.model)?{}:{ _: 'battery', entity_status: 'sensor:fob_status|status' }; }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      const d={event_seconds:30,battery_low:20,show_status:true,...c};
      this._c=abModel(d)?ABODE.config(d):isSS(d.model)?ssConfig(d):d;
      if(!alarmNative.has(this._c.model)&&!MODELS.includes(this._c.model))this._c.model=MODELS[0];
      clearTimeout(this._late);this._late=null;
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if(this._c&&(ch||alarmNative.has(this._c.model)))this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _title() { return this._c.name || (isSS(this._c.model) ? SS.name(this._c.model) : USP.title(this._c.model)); }
    // words of the integration itself, in the language of Home Assistant
    _say(s, attr) {
      const h = this._hass, raw = String((attr ? (s.attributes || {})[attr] : s.state) ?? '');
      if (!attr && lost(raw)) return this._t(raw);
      try { const t = attr ? h.formatEntityAttributeValue && h.formatEntityAttributeValue(s, attr) : h.formatEntityState && h.formatEntityState(s); if (t && t !== raw) return t; } catch (e) { /* raw value */ }
      const t = raw.replace(/_/g, ' '); return t.charAt(0).toUpperCase() + t.slice(1);
    }
    _time(iso) {
      const t = Date.parse(iso); if (!t) return '--';
      const d = new Date(t), loc = this._lang(), time = window.applianceClock(this._hass, d, loc);
      return d.toDateString() === new Date().toDateString() ? time : d.toLocaleDateString(loc, { day: 'numeric', month: 'short' }); // the day alone: the tile is narrow
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}${isSS(this._c.model) ? SS.css : ''}</style><ha-card>
        <div class="head"><div class="title" id="adtitle"></div><div class="badge" id="adbadge"></div></div>
        ${isSS(this._c.model) ? SS.svg(this._c.model) : USP.svg(this._title(), this._c.model)}
        <div class="tiles">${(isSS(this._c.model) && SS.type(this._c.model) === 'temp' ? [...TILES,['temperature','mdi:thermometer']] : TILES).map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      const c = this._c, main = () => isSS(c.model) ? (['base2','base3'].includes(SS.type(c.model)) ? c.entity_alarm : SS.type(c.model) === 'temp' ? c.entity_temperature : ['siren','bell'].includes(SS.type(c.model)) ? c.entity_status : c.entity_battery) : list(c.entity_event)[0] || c.entity_status || c.entity_alarm || list(c.inputs)[0] || list(c.outputs)[0];
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(main()));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more(el.dataset.id)));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // an event entity: its type, whether it is recent, when it stops being so
    _event(id, s) {
      const a = (s && s.attributes) || {}, hold = Math.max(1, Number(this._c.event_seconds) || 30), left = USP.eventOf(s, hold); let type = String(a.event_type || '');
      // one entity per button (UniFi Sensors): the button is in its name
      if (type === 'press' || type === 'pressed') type = (/(disarm|arm|night|panic|left|right|function|main)(?:_\d+)?$/.exec(id) || [0, 'main'])[1];
      if (left) this._due.push(left);
      return { type, fresh: left > 0, seen: !!type, at: Date.parse(s && s.state) || 0, input: Number(a.input) || 0 };
    }

    _ssState(id) {
      if(typeof id!=='string')return null;
      const h=this._hass||{},reg=h.entities?.[id],d=this._c.device,devices=Array.isArray(d)?d:d?[d]:[];
      if(devices.length>1||reg&&(reg.platform!=='simplisafe'||devices.length&&reg.device_id!==devices[0]))return null;
      return h.states?.[id]||null;
    }
    _renderSS() {

      clearTimeout(this._late);
      const c = this._c, r = this._root, kind = SS.type(c.model), isBase = /^base/.test(kind), isSiren = ['siren','bell'].includes(kind), isTemp = kind === 'temp';
      const battery = !isBase && SS.battery(this._ssState(c.entity_battery)), panel = isBase && SS.panel(this._ssState(c.entity_alarm));
      const siren = isSiren && SS.binary(this._ssState(c.entity_status), 'safety'), ts = isTemp && this._ssState(c.entity_temperature), temp = SS.temperature(ts);
      const lo = battery?.state === 'on', panelState = panel?.state;
      const known = isBase ? !!panel : isSiren ? !!siren : isTemp ? Number.isFinite(temp) : !!battery;
      let cls = !known ? 'ss-unavailable' : panelState === 'triggered' || siren?.state === 'on' ? 'ss-alarm' : ['arming','pending'].includes(panelState) ? 'ss-pending' : panelState === 'armed_away' || panelState === 'armed_home' ? 'ss-armed' : lo ? 'ss-low' : 'ss-clear';
      const bv = battery ? (lo ? this._t('battery_low') : this._t('battery_normal')) : this._t('unavailable');
      const val = !known ? this._t('unavailable') : isBase ? this._say(panel) : isSiren ? (siren.state === 'on' ? this._t('alarm') : this._t('reported_clear')) : isTemp ? String(Math.round(temp * 10) / 10) + ' ' + ts.attributes.unit_of_measurement : bv;
      this._card.className = 'ss-device ' + cls + (cls === 'ss-alarm' ? ' alert' : cls === 'ss-low' || cls === 'ss-pending' ? ' warn' : '') + (c.compact ? ' compact' : '') + (c.animations === false ? ' noanim' : '');
      r.getElementById('adtitle').textContent = this._title();
      const badge = r.getElementById('adbadge'); badge.textContent = val; badge.style.display = c.show_status === false ? 'none' : '';
      const V = {
        battery: [!isBase && c.entity_battery, bv, '', lo],
        temperature: [isTemp && c.entity_temperature, Number.isFinite(temp) ? String(Math.round(temp * 10) / 10) : '--', Number.isFinite(temp) ? ts.attributes.unit_of_measurement : '', false],
      };
      r.querySelectorAll('.tile[data-k]').forEach(el => {
        const [id,v,u,l] = V[el.dataset.k] || [];
        el.dataset.id = id || ''; el.classList.toggle('hide', !id || c['show_'+el.dataset.k] === false); el.classList.toggle('low', !!l);
        el.querySelector('.lbl').textContent = this._t(el.dataset.k); const small = document.createElement('small'); small.textContent = u || ''; el.querySelector('.v').replaceChildren(v || '--',small);
      });
    }

    _render() {
      if(abModel(this._c))return ABODE.render(this,k=>this._t(k));
      if (!this._built) this._build();
      if (isSS(this._c.model)) { this._renderSS(); return; }
      const c = this._c, r = this._root, hub = c.model === 'unifi_alarm_hub', relay = c.model === 'unifi_relay', remote = REMOTE.test(c.model); this._due = [];
      const state = (id) => { const s = this._st(id); return s ? String(s.state) : 'unavailable'; }, events = list(c.entity_event), evs = events.map((id) => ({ id, s: this._st(id), ...this._event(id, this._st(id)) })), last = evs.reduce((a, b) => (b.at > (a ? a.at : 0) ? b : a), null);
      const inputs = list(c.inputs).map((id, i) => {
        const s = this._st(id), v = state(id), a = (s && s.attributes) || {};
        if (/^event\./.test(id)) { const e = this._event(id, s); return { id, n: i, v: v === 'unavailable' ? v : 'event', on: e.fresh, seen: e.seen, type: e.type, s }; }
        return { id, n: i, v, on: ON.test(v), seen: true, type: { motion: 'motion', occupancy: 'motion', door: 'entry_opened', window: 'entry_opened', opening: 'entry_opened', garage_door: 'entry_opened', smoke: 'smoke', sound: 'glass_break', tamper: 'tamper' }[a.device_class] || 'button_press', s };
      });
      const outputs = list(c.outputs), outV = outputs.map(state), panel = c.entity_alarm ? state(c.entity_alarm) : '', link = c.entity_status ? state(c.entity_status) : '', conn = list(c.indicators).find((i) => { const s = this._st(i); return s && (s.attributes || {}).device_class === 'connectivity'; }), cut = !!conn && state(conn) === 'off', off = (k) => list(c.indicators).some((i) => ((this._hass.entities || {})[i] || {}).translation_key === k && state(i) === 'off');
      const all = [...events, c.entity_status, c.entity_alarm, ...inputs.map((i) => i.id), ...outputs].filter(Boolean), dead = all.length > 0 && all.every((id) => state(id) === 'unavailable');
      const marks = [...(evs.length > 1 && last ? [[last.id, remote ? 'e_fob' : 'e_hub']] : events.slice(0, 1).map((id) => [id, remote ? 'e_fob' : 'e_hub'])), [c.entity_alarm, 'panel'], [c.entity_status, 'link'], [c.entity_battery, 'battery'],
        ...(relay ? inputs.slice(0, 2).map((i, n) => [i.id, `in${n + 1}`]) : []), ...outputs.slice(0, 3).map((id, n) => [id, `out${n + 1}`]), ...list(c.indicators).map((id) => [id, guess(id, ((this._st(id) || {}).attributes) || {})])];
      USP.draw(this, marks, undefined, undefined, { ev: last, inputs, outputs: outV, panel, link: link || (dead || cut ? 'unavailable' : ''), dead, armOff: off('fob_keypad_arm_indicator'), nightOff: off('fob_keypad_night_indicator') });
      clearTimeout(this._late); this._late = this._due.length ? setTimeout(() => this.isConnected && this._render(), Math.min(...this._due) * 1000 + 200) : 0;

      // badge: what needs a look first. The other entities of the device say what is wrong in words of the card, never « On »
      const wrong = {}, low = Number(c.battery_low);
      [c.entity_battery, ...list(c.indicators)].filter(Boolean).forEach((id) => {
        const s = this._st(id), a = (s && s.attributes) || {}, v = s ? String(s.state) : '', k = KEYS[((this._hass.entities || {})[id] || {}).translation_key] || guess(id, a) || a.device_class || (id === c.entity_battery ? 'battery' : '');
        if (k === 'tamper' && v === 'on') wrong.tamper = 1;
        else if (k === 'backup' && /^(low|critical)$/.test(v)) wrong[`backup_${v}`] = 1;
        else if (k === 'plug' && v === 'off') wrong.backup_off = 1;
        else if (k === 'fault' && v === 'on') wrong.zone_fault = 1;
        else if (k === 'battery' && (/^binary_sensor\./.test(id) ? v === 'on' : id === c.entity_battery && parseFloat(v) < low)) wrong.battery_low = 1;
      });
      const worst = ['backup_critical', 'backup_off', 'zone_fault', 'backup_low', 'battery_low'].find((k) => wrong[k]);
      const now = last && last.fresh ? last : null, hotIn = inputs.filter((i) => i.on), red = (k) => hue(k) === 'red', firstHot = hotIn.find((i) => red(i.type)) || hotIn[0], evText = (e) => this._say({ ...e.s, attributes: { ...e.s.attributes, event_type: e.type } }, 'event_type'), names = (i) => (i.s && i.s.attributes && i.s.attributes.friendly_name) || i.id;
      const main = this._st(c.entity_alarm), lnk = this._st(c.entity_status), gone = all.map(state), busy = [...hotIn.map((i) => i.id), ...outputs.filter((_, i) => ON.test(outV[i]))][0], L = gone.length && gone.every(lost) ? gone.find((v) => v === 'unknown' && !evs.length) || (dead ? 'unavailable' : '') : '';
      const [cls, text] = panel === 'triggered' ? ['alert', this._say(main)] : now && red(now.type) ? ['alert', evText(now)] : firstHot && red(firstHot.type) ? ['alert', names(firstHot)] : wrong.tamper ? ['alert', this._t('tamper')] : now ? ['warn', evText(now)] : /^(pending|arming|disarming)$/.test(panel) ? ['warn', this._say(main)] : link === 'device_lost' ? ['alert', this._say(lnk)] : link === 'no_recent_heartbeat' ? ['warn', this._say(lnk)] : L ? ['off', this._t(L)] : cut ? ['alert', this._t('offline')]
        : firstHot && hub ? ['warn', names(firstHot)] : worst ? [/_(critical|off)$/.test(worst) ? 'alert' : 'warn', this._t(worst)] : lost(link) ? ['off', this._t(link)] : lost(panel) ? ['off', this._t(panel)] : main ? ['ok', this._say(main)] : lnk ? ['ok', this._say(lnk)] : relay && gone.some(lost) ? ['off', this._t(gone.find(lost))] : ['ok', relay && busy ? names({ id: busy, s: this._st(busy) }) : this._t('ready')];
      this._card.className = `usp-on ${cls}${c.compact ? ' compact' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('adtitle').textContent = this._title();
      const badge = r.getElementById('adbadge'); badge.textContent = text; badge.style.display = c.show_status === false ? 'none' : '';

      const bs = this._st(c.entity_battery), bat = parseFloat(bs && bs.state), count = (l, on) => `${l.filter(on).length} / ${l.length}`;
      const V = {
        last_event: [events[0] && ((last && last.id) || events[0]), last && last.type && last.at ? this._time(last.s.state) : '--', ''], alarm: [c.entity_alarm, main ? this._say(main) : '--', ''], link: [c.entity_status, lnk ? this._say(lnk) : '--', ''],
        battery: [c.entity_battery, isNaN(bat) ? '--' : String(Math.round(bat)), isNaN(bat) ? '' : '%', bat < Number(c.battery_low)], inputs: [inputs.length && (firstHot || inputs[0]).id, count(inputs, (i) => i.on), ''], outputs: [outputs[0], count(outV, (v) => ON.test(v)), ''],
      };
      r.querySelectorAll('.tile[data-k]').forEach((el) => {
        const k = el.dataset.k; if (!V[k]) return;
        const [id, val, unit, low] = V[k];
        el.dataset.id = id || ''; el.classList.toggle('hide', !id || c[`show_${k}`] === false); el.classList.toggle('low', !!low);
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(val, small);
      });
    }
  }
  customElements.define(TAG, ApplianceAlarmDeviceCard);

  /* ---- visual editor ---- */
  class ApplianceAlarmDeviceCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const before=this._c?.model;this._c=e.detail.value;if(before!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] }, multi = ['entity_event', 'inputs', 'outputs', 'indicators'];
      const ent = (name, domain, multiple) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(multiple ? { multiple: true } : {}) } } });
      const bool = (name, def = true) => ({ name, default: def, selector: { boolean: {} } });
      this._form.hass = this._hass;
      this._form.data = { ...this._c, ...Object.fromEntries(multi.filter((k) => this._c[k] != null).map((k) => [k, list(this._c[k])])) };
      this._form.computeHelper = s => s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined;
      this._form.schema = abModel(this._c)?[
        {name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},
        {name:'model',selector:{select:{mode:'dropdown',options:modelOptions()}}},
        ...(abModel(this._c).kind==='hub'?[ent('entity_alarm',['alarm_control_panel'])]:[ent('entity_status',['binary_sensor'])]),
        bool('animations'),window.applianceLanguageField(T),
      ]:isSS(this._c.model)?[
        {name:'device',selector:{device:{multiple:false}}},{name:'name',selector:{text:{}}},
        {name:'model',selector:{select:{mode:'dropdown',options:modelOptions()}}},
        ...ssFields(this._c.model).map(k=>ent(k,k==='entity_alarm'?['alarm_control_panel']:k==='entity_temperature'?['sensor']:['binary_sensor'])),
        {name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        bool('show_status'),...(ssFields(this._c.model).includes('entity_battery')?[bool('show_battery')]:[]),...(SS.type(this._c.model)==='temp'?[bool('show_temperature')]:[]),
        bool('compact',false),bool('animations'),window.applianceLanguageField(T)
      ]:[

        ...(window.applianceDeviceWrap ? [{ name: 'device', selector: { device: { multiple: true } } }] : []),
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'model', default: MODELS[0], selector: { select: { mode: 'dropdown', options: modelOptions() } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []),
        ent('entity_event', ['event'], true),
        { name: 'event_seconds', default: 30, selector: { number: { min: 1, max: 600, step: 1, mode: 'box', unit_of_measurement: 's' } } },
        ent('entity_status', isSS(this._c.model) ? ['binary_sensor'] : ['sensor']),
        ...(SS.type(this._c.model) === 'temp' ? [ent('entity_temperature', ['sensor'])] : []),
        ent('entity_alarm', ['alarm_control_panel']),
        ent('inputs', ['event', 'binary_sensor'], true),
        ent('outputs', ['switch', 'binary_sensor'], true),
        ent('entity_battery', ['sensor', 'binary_sensor']),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ent('indicators', null, true),
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), ...TILES.map(([k]) => bool(`show_${k}`)), ...(SS.type(this._c.model) === 'temp' ? [bool('show_temperature')] : []), bool('compact', false), bool('animations')] },
      ];
      this._form.computeLabel = (s) => tr[`f_${s.name}`] ?? (s.name.startsWith('show_') ? tr[s.name.slice(5)] : undefined) ?? window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceAlarmDeviceCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Animated key fob, alarm keypad, alarm hub and relay: buttons pressed, inputs, outputs, status, battery.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/alarm-device.md',
  });
})();
