/* Sage Oracle Dual Boiler SES995, UK BSS and BTR front elevation.
   Original drawing based on the manufacturer's model, not an image of the screen's state.
   The outside line is a card-level warmup indication; no brew/steam/grind simulation. */
const CF_SAGE_PREV = SVG.coffee_maker;
SVG.coffee_maker = (c) => {
  if (!sageCoffeeStyle(c)) return CF_SAGE_PREV(c);
  const black = cfStyle(c) === "sage_oracle_dual_boiler_btr";
  return `<defs>${DEFS}
  <linearGradient id="ID-sg-face"><stop stop-color="${black ? '#23272d' : '#9b9fa1'}"/><stop offset=".13" stop-color="${black ? '#50555b' : '#e0e2e1'}"/><stop offset=".45" stop-color="${black ? '#30343a' : '#b8bdbf'}"/><stop offset=".86" stop-color="${black ? '#2c3036' : '#d2d5d5'}"/><stop offset="1" stop-color="${black ? '#191c20' : '#7f878a'}"/></linearGradient>
  <linearGradient id="ID-sg-steel"><stop stop-color="#5a6266"/><stop offset=".15" stop-color="#f1f2f1"/><stop offset=".32" stop-color="#9da3a7"/><stop offset=".55" stop-color="#f9fafa"/><stop offset=".82" stop-color="#8a9095"/><stop offset="1" stop-color="#4b5055"/></linearGradient>
  <linearGradient id="ID-sg-back"><stop stop-color="#444d54"/><stop offset=".16" stop-color="#aeb7bb"/><stop offset=".32" stop-color="#e6e9e8"/><stop offset=".7" stop-color="#c8d0d2"/><stop offset=".87" stop-color="#e4e7e7"/><stop offset="1" stop-color="#596166"/></linearGradient>
  <linearGradient id="ID-sg-dark" x2="0" y2="1"><stop stop-color="#555a5b"/><stop offset=".35" stop-color="#292d2f"/><stop offset="1" stop-color="#0e1113"/></linearGradient>
  <linearGradient id="ID-sg-depth" x2="0" y2="1"><stop stop-color="#171d22"/><stop offset="1" stop-color="#4c555a"/></linearGradient>
  <radialGradient id="ID-sg-knob"><stop stop-color="#edf0f1"/><stop offset=".65" stop-color="#b0b6b8"/><stop offset=".84" stop-color="#e5e9e9"/><stop offset="1" stop-color="#646b70"/></radialGradient>
  </defs>
  <g class="sage-front" data-sage-finish="${black ? 'btr' : 'bss'}">
    <ellipse cx="60" cy="134.5" rx="53" ry="3.4" fill="#30383e" opacity=".28"/>
    <!-- Feet, low chrome trim and sculpted full-width drip tray -->
    <path d="M10 123H110V130Q104 135 93 135H27Q16 135 10 130Z" fill="#171b1d"/>
    <path d="M7 112H113L110 126Q108 131 98 131H22Q12 131 10 126Z" fill="url(#ID-sg-face)" stroke="#626a6e" stroke-width=".45"/>
    <path d="M15 126H105L103 129H17Z" fill="url(#ID-sg-steel)"/>
    <!-- Rear brew bay and curved uprights -->
    <path d="M14 44H106V112H14Z" fill="url(#ID-sg-back)"/>
    <path d="M14 47h8v58q0 5 6 8H8q6-4 6-11zM106 47h-8v58q0 5-6 8h20q-6-4-6-11z" fill="url(#ID-sg-face)"/>
    <path d="M23 48v54q0 6 7 8h60q7-2 7-8V48" fill="none" stroke="#3b464c" opacity=".65" stroke-width="1.4"/>
    <path d="M28 54V100M92 54V100" stroke="#f7f7f3" opacity=".35" stroke-width="1.1"/>
    <!-- Reflective steel tray slats -->
    <path d="M19 106H101L112 112H8Z" fill="url(#ID-sg-steel)" stroke="#30373b" stroke-width=".4"/>
    ${Array.from({length:15},(_,i)=>`<path d="M${22+i*5.4} 108l-1.5 2.4h3.3" fill="none" stroke="#333b40" stroke-width=".7" stroke-linecap="round"/>`).join('')}
    <ellipse cx="61" cy="109.5" rx="12" ry="1.6" fill="#333a3e" opacity=".45"/>
    <!-- Hopper on the left: smoked ribbed bean container with locking ring -->
    <path d="M22 9Q18 7 18 5Q18 2 23 2H55Q60 2 59 6L57 12Q56 16 48 20V24H31V20Q24 16 22 9Z" fill="url(#ID-sg-dark)" stroke="#666b6d" stroke-width=".55"/>
    <ellipse cx="39" cy="4.5" rx="21" ry="2.3" fill="#34383b" stroke="#6c7275" stroke-width=".55"/>
    ${Array.from({length:13},(_,i)=>`<path d="M${23+i*2.5} 7l${i<6?4:-4} 9" stroke="#7d8282" stroke-opacity=".22" stroke-width=".6"/>`).join('')}
    <circle cx="15.6" cy="6" r="3.4" fill="none" stroke="#44494d" stroke-width="1"/>
    <rect x="29" y="20" width="21" height="4.5" rx="1" fill="url(#ID-sg-steel)"/>
    <!-- Grinder, group and steam assembly inside the bay -->
    <path d="M18 53H43V64L39 70H23L18 64Z" fill="url(#ID-sg-steel)" stroke="#6d7579" stroke-width=".45"/>
    <path d="M20 64H42L40 70H22Z" fill="url(#ID-sg-dark)"/><path d="M24 71H39V77Q39 81 31.5 82Q24 81 24 77Z" fill="#292e31" stroke="#666f73" stroke-width=".45"/>
    <path d="M46 52H75L73 63Q72 67 67 68H53Q48 67 47 62Z" fill="url(#ID-sg-steel)" stroke="#666e73" stroke-width=".45"/>
    <rect x="49" y="64" width="23" height="5.5" rx="2" fill="url(#ID-sg-steel)" stroke="#545b61" stroke-width=".45"/>
    <path d="M57 69Q53 72 53 76Q54 79 59 79H64Q68 79 70 75Q70 72 66 70Z" fill="url(#ID-sg-depth)"/>
    <path d="M58 76H65L64 99Q63 102 61.5 102Q59 102 58 99Z" fill="#181d21" stroke="#4a5155" stroke-width=".6"/>
    <circle cx="61.5" cy="76" r="6.5" fill="#111719" stroke="#7b848a" stroke-width=".7"/>
    <circle cx="61.5" cy="76" r="5" fill="url(#ID-sg-knob)" stroke="#b7bec1" stroke-width=".55"/>
    <path d="M92 55q-5 4-4 11l2 8v28" stroke="#292e31" stroke-width="3" fill="none" stroke-linecap="round"/>
    <path d="M92 55q-5 4-4 11l2 8v28" stroke="url(#ID-sg-steel)" stroke-width="2.15" fill="none" stroke-linecap="round"/>
    <rect x="88.5" y="76" width="3" height="8" rx="1" fill="#363b3e"/><rect x="89" y="77" width="2" height="2" rx=".5" fill="#bc453d"/>
    <path d="M90 101v3" stroke="#e3e6e6" stroke-width="2" stroke-linecap="round"/>
    <!-- Sculpted fascia: power button, 5.7-inch screen, Sage embossing, dual boiler mark -->
    <path d="M15 23Q12 23 11 28V47Q11 53 26 57L36 61H84L94 57Q109 53 109 47V28Q108 23 105 23Z" fill="url(#ID-sg-face)" stroke="#5f676a" stroke-width=".55"/>
    <path d="M12 27H108" stroke="url(#ID-sg-steel)" stroke-width="1.2"/>
    <path d="M12 48q3 7 15 8l9 5h48l9-5q12-1 15-8" stroke="#161a1e" stroke-opacity=".5" stroke-width=".55" fill="none"/>
    <circle cx="29" cy="40" r="3.9" fill="url(#ID-sg-knob)" stroke="#717b7e" stroke-width=".55"/>
    <path d="M29 37.9v2m-1.4-.9a1.8 1.8 0 1 0 2.8 0" fill="none" stroke="#687074" stroke-width=".32"/>
    <rect x="40" y="31" width="39" height="18" rx="2.1" fill="#14191e" stroke="#4b5257" stroke-width=".85"/>
    <path d="M43 33h32" stroke="#545f67" opacity=".6" stroke-width=".45"/>
    <text x="90" y="41" text-anchor="middle" font-family="Arial,sans-serif" font-size="4.1" font-style="italic" fill="${black ? '#898e94' : '#697277'}" opacity=".9">Sage</text>
    <text x="60" y="58" text-anchor="middle" font-family="Arial,sans-serif" font-size="2.3" letter-spacing="1.05" fill="${black ? '#b4babd' : '#51585d'}">DUAL BOILER</text>
    <path class="sage-phase" d="M21 139h78"/>
  </g>`;
};
