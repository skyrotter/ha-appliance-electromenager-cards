SVG.fan = () => `
<defs>${DEFS}
<radialGradient id="ID-cage" cx=".5" cy=".5" r=".5"><stop offset=".82" stop-color="#cfe6f5" stop-opacity=".1"/><stop offset="1" stop-color="#cfe6f5" stop-opacity=".25"/></radialGradient>
<linearGradient id="ID-blade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe3f7" stop-opacity=".95"/><stop offset="1" stop-color="#6fa9cf" stop-opacity=".85"/></linearGradient></defs>
<ellipse cx="60" cy="128" rx="34" ry="4" fill="url(#ID-shadow)"/>
<g class="fn-air" fill="none" stroke-linecap="round"><path d="M22 40q-10 12 0 26"/><path d="M14 34q-14 18 0 38"/><path d="M98 40q10 12 0 26"/><path d="M106 34q14 18 0 38"/></g>
<ellipse cx="60" cy="122" rx="28" ry="6" fill="url(#ID-dark)"/>
<ellipse cx="60" cy="120" rx="27" ry="5.2" fill="#2a2f35"/>
<path d="M40 119.5q20-5 40 0" stroke="#fff" stroke-opacity=".15" stroke-width="1" fill="none"/>
<circle class="fn-led l1" cx="50" cy="121" r="1.3"/><circle class="fn-led l2" cx="56" cy="121.8" r="1.3"/><circle class="fn-led l3" cx="62" cy="121.8" r="1.3"/>
<circle cx="70" cy="121" r="1.9" fill="url(#ID-chrome)"/>
<rect x="57.5" y="80" width="5" height="40" rx="2" fill="url(#ID-chrome)" stroke="#7d858e" stroke-width=".4"/>
<rect x="56.5" y="96" width="7" height="4" rx="1.5" fill="#59616b"/>
<g class="fn-head">
  <path d="M52 78h16l-2 8h-12z" fill="url(#ID-dark)"/>
  <ellipse cx="60" cy="52" rx="13" ry="11" fill="url(#ID-dark)"/>
  <circle cx="60" cy="52" r="35" fill="url(#ID-cage)" stroke="#d7dce1" stroke-width="1.6"/>
  <g class="fn-blades">
    <path d="M60 52q-6-16 2-28q12 6 2 28z" fill="url(#ID-blade)"/>
    <path d="M60 52q-6-16 2-28q12 6 2 28z" fill="url(#ID-blade)" transform="rotate(72 60 52)"/>
    <path d="M60 52q-6-16 2-28q12 6 2 28z" fill="url(#ID-blade)" transform="rotate(144 60 52)"/>
    <path d="M60 52q-6-16 2-28q12 6 2 28z" fill="url(#ID-blade)" transform="rotate(216 60 52)"/>
    <path d="M60 52q-6-16 2-28q12 6 2 28z" fill="url(#ID-blade)" transform="rotate(288 60 52)"/>
  </g>
  <circle class="fn-blur" cx="60" cy="52" r="30" fill="#bfe3f7"/>
  <g fill="none" stroke="#e6eaee" stroke-opacity=".75" stroke-width=".6">
    <circle cx="60" cy="52" r="10"/><circle cx="60" cy="52" r="18"/><circle cx="60" cy="52" r="26"/>
    <path d="M60 17v70M25 52h70M35.3 27.3l49.4 49.4M84.7 27.3l-49.4 49.4M46.6 19.7l26.8 64.6M73.4 19.7l-26.8 64.6M27.7 38.6l64.6 26.8M92.3 38.6l-64.6 26.8"/>
  </g>
  <circle cx="60" cy="52" r="6" fill="url(#ID-chrome)" stroke="#7d858e" stroke-width=".5"/>
  <circle cx="60" cy="52" r="2.2" fill="#38a3d6"/>
  <path d="M34 34a35 35 0 0 1 22-15" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" fill="none" stroke-linecap="round"/>
  <g class="fn-ribbon"><path d="M93 44q8 2 12 -2q-4 6 -12 6z" fill="#ff7a59"/></g>
</g>`;

const CC_FANS = {
  switchbot_standing_circulator_fan: ['SwitchBot Standing Circulator Fan · Full height', '#f3f1ee', '#9c7555', true],
  switchbot_standing_circulator_fan_middle: ['SwitchBot Standing Circulator Fan · Middle height', '#f3f1ee', '#9c7555', true],
  switchbot_standing_circulator_fan_tabletop: ['SwitchBot Standing Circulator Fan · Tabletop', '#f3f1ee', '#9c7555', true],
  switchbot_circulator_fan: ['SwitchBot Circulator Fan', '#f2f4f6', '#242b32', false],
  switchbot_battery_circulator_fan: ['SwitchBot Battery Circulator Fan', '#f2f4f6', '#242b32', true],
  switchbot_circulator_fan_pro_white: ['SwitchBot Battery Circulator Fan 2 Pro White', '#f3f0eb', '#896b53', true],
  switchbot_circulator_fan_pro_black: ['SwitchBot Battery Circulator Fan 2 Pro Black', '#282d33', '#3f464e', true],
};
const ccFanOriginal = SVG.fan;
SVG.fan = c => {
  const m = c && Object.hasOwn(CC_FANS,c.model) && CC_FANS[c.model];if(!m)return ccFanOriginal(c);
  const [label, shell, grille, battery] = m, pro = c.model.includes('_pro_');
  // An oblique housing with the rotor in its own plane behind the spiral guard.
  if (c.model.startsWith('switchbot_standing_circulator_fan')) {
    // User selects physical rod assembly only; never infer extension or position from HA.
    const tabletop=c.model.endsWith('_tabletop'), middle=c.model.endsWith('_middle');
    const k=tabletop?.84:middle?.58:.43, headY=tabletop?9:middle?4:3, x=60-60*k;
    const poleTop=headY+105*k, foot=20*k/.43;

    const bevel = (name,colors) => `<linearGradient id="ID-stand-${name}">${colors.map((v,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
    return `<defs>${DEFS}
      ${bevel('pole',['#a3a09f','#fcfcfb','#f6f5f4','#d4d3d0','#aaa9a8'])}
      ${bevel('grille',['#775241','#c19578','#f3d3ae','#a9795c','#755140'])}
      <radialGradient id="ID-stand-depth"><stop stop-color="#82817e"/><stop offset="1" stop-color="#343031"/></radialGradient>
    </defs><g class="sb-detail" data-model="${c.model}" data-view="angled" role="img" aria-label="${label}">
      <ellipse cx="60" cy="133" rx="${foot+4}" ry="3" fill="#15131a" opacity=".12"/>
      <path d="M${60-foot} 128v3a${foot} 3 0 0 0 ${2*foot} 0v-3Z" fill="url(#ID-stand-pole)"/>
      <ellipse cx="60" cy="128" rx="${foot}" ry="3" fill="#eeedec" stroke="#cbc8c4" stroke-width=".35"/>
      <path d="M${60-3*k/.43} ${poleTop}h${6*k/.43}V128q-${3*k/.43} 1-${6*k/.43} 0Z" fill="url(#ID-stand-pole)"/>
      <rect x="${60-3.7*k/.43}" y="${poleTop-2}" width="${7.4*k/.43}" height="${10*k/.43}" rx="1.1" fill="url(#ID-stand-pole)"/>
      <path d="M${60-foot*.55} 131Q60 134 ${60+foot*.55} 131" class="cc-fan-light" stroke="#bbb7ad" fill="none" stroke-width="1.2"/>
      <path d="M57.4 119h5.2M58 130h4" stroke="#96928f" stroke-width=".45"/>
      <g transform="translate(${x} ${headY}) scale(${k})">
        <path d="M10 48Q10 106 60 106T111 48" stroke="url(#ID-stand-pole)" stroke-width="8" fill="none"/>
        <g class="fn-head">
          <ellipse cx="64" cy="52" rx="43" ry="46" fill="url(#ID-stand-pole)"/>
          <g transform="translate(0 -1) scale(.84 1)">
            <circle cx="60" cy="52" r="45" fill="url(#ID-stand-depth)" stroke="#e7ddd5" stroke-width="3"/>
            <g class="fn-blades" fill="#eae9e5">${[0,120,240].map(a=>`<path transform="rotate(${a} 60 52)" d="M57 51Q23 25 49 13Q70 6 84 21Q65 24 62 52Z"/>`).join('')}</g>
            <g stroke="url(#ID-stand-grille)" stroke-width="2.4" fill="none">${Array.from({length:42},(_,i)=>`<path transform="rotate(${i*360/42} 60 52)" d="M60 41Q46 25 60 7"/>`).join('')}</g>
            <circle cx="60" cy="52" r="12" fill="url(#ID-stand-grille)" stroke="#edc8a4"/>
            <circle cx="60" cy="52" r="44.5" stroke="#dbb18d" fill="none" stroke-width="1.8"/>
          </g>
        </g>
      </g>
    </g>`;
  }
  const dark = c.model === 'switchbot_circulator_fan_pro_black';
  const finish = dark ? ['#080808','#383739','#1d1e22','#050506'] : pro ? ['#604532','#d6ae86','#f7dcad','#997050'] : ['#111419','#414449','#64666a','#111318'];
    const metal = (id, colors) => `<linearGradient id="ID-${id}">${colors.map((v,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
    return `<defs>${DEFS}
      ${metal('bowl',dark?['#161619','#48494e','#323337','#141417']:pro?['#b7aa98','#fffcf7','#ede8e1','#b9ad9e']:['#a2a6aa','#fafafb','#f2f3f4','#93969a'])}
      ${metal('guard',finish)}
      ${metal('rotor',['#16181c','#797d81','#272b2e'])}
      <radialGradient id="ID-deep"><stop stop-color="#58595a"/><stop offset=".8" stop-color="#1b1c1d"/><stop offset="1" stop-color="#090a0b"/></radialGradient>
      <pattern id="ID-grain" width="6" height="2" patternUnits="userSpaceOnUse"><path d="M0 .3l6 .2M0 1.6l6-.4" stroke="${dark?'#777':'#92633f'}" stroke-width=".3" opacity=".45"/></pattern>
    </defs><g class="sb-detail" data-model="${c.model}" data-view="angled" role="img" aria-label="${label}">
      <ellipse cx="61" cy="129" rx="49" ry="6" fill="url(#ID-shadow)"/>
      ${battery?'':'<path d="M88 117Q98 117 102 121T119 128" fill="none" stroke="#282931" stroke-width="2.2"/>'}
      <ellipse cx="61" cy="122" rx="31" ry="7" fill="#66696b"/>
      <path d="M15 47Q9 48 11 69Q11 106 28 121Q57 132 94 121Q109 111 110 53L101 53Q97 98 86 102Q54 109 35 100Q21 87 22 49Z" fill="url(#ID-bowl)" stroke="#9b9893" stroke-width=".5"/>
      <path d="M28 110Q30 91 60 92T96 110Q64 122 28 110" fill="url(#ID-bowl)"/>
      <path d="M31 110Q60 116 95 110" fill="none" stroke="${dark?'#696a6d':'#fff'}" stroke-width="1"/>
      ${pro?`<ellipse cx="59" cy="103" rx="6" ry="5.3" fill="#262320"/><path d="M33 122Q60 128 90 122" class="cc-fan-light" stroke-width="1.4" stroke="#98908a" fill="none"/>`:'<path d="M32 110L37 100Q56 95 83 100L89 110Q59 116 32 110" fill="url(#ID-guard)"/><path d="M48 99Q60 101 72 99" class="cc-fan-light" stroke="#d8d5ca" fill="none" stroke-width="2.1" stroke-linecap="round"/>'}
      <g fill="none" stroke="${pro?'#a89582':'#aaa'}" stroke-width=".48">${[40,46,72,78].map(x=>`<circle cx="${x}" cy="105" r="1.25"/>`).join('')}</g>
      <g class="fn-head">
        <path d="M53 7C94 7 108 23 108 53S89 97 53 96Z" fill="url(#ID-bowl)" stroke="${dark?'#232327':'#bcbcc0'}" stroke-width=".4"/>
        <path d="M101 47Q103 38 111 44Q115 48 109 85L99 80Z" fill="url(#ID-bowl)"/>
        <g transform="translate(-1 0) scale(.88 1)">
          <circle cx="60" cy="52" r="45" fill="url(#ID-bowl)"/>
          <circle cx="60" cy="52" r="43" fill="url(#ID-deep)" stroke="url(#ID-guard)" stroke-width="1.8"/>
          <g class="fn-blades" fill="${pro?'url(#ID-rotor)':'#dadbdc'}">${[0,120,240].map(a=>`<path transform="rotate(${a} 60 52)" d="M56 55Q26 39 48 14Q59 9 77 17Q53 24 65 50Z"/>`).join('')}</g>
          <circle cx="60" cy="52" r="39" class="fn-blur" fill="#eee"/>
          <g fill="none" stroke="url(#ID-guard)" stroke-width="1.4">${Array.from({length:48},(_,i)=>`<path transform="rotate(${7.5*i} 60 52)" d="M60 41C71 38 80 21 71 10.6"/>`).join('')}</g>
          <circle cx="60" cy="52" r="11.8" fill="${dark?'#28282b':pro?'#d9b998':'#36383c'}" stroke="url(#ID-guard)" stroke-width=".8"/>
          ${dark?'<circle cx="60" cy="52" r="11.5" fill="url(#ID-grain)"/>':pro?'<circle cx="60" cy="52" r="11.5" fill="url(#ID-grain)"/>':'<text x="60" y="53" text-anchor="middle" font-size="3" fill="#eee">SwitchBot</text>'}
        </g>
      </g>
    </g>`;
};

// Orthographic front: centered grille, balanced yoke, straight-on base.
// The earlier oblique portrait remains available explicitly via view: angled.
const ccFanAngled = SVG.fan;
SVG.fan = c => {
  if(!c || !Object.hasOwn(CC_FANS,c.model) || c.view === 'angled') return ccFanAngled(c);
  const [label,shell,grille,battery] = CC_FANS[c.model], standing=c.model.startsWith('switchbot_standing'), pro=c.model.includes('_pro_'), dark=c.model.endsWith('_black');
  const metal=(id,colors)=>`<linearGradient id="ID-${id}">${colors.map((v,i)=>`<stop offset="${i/(colors.length-1)}" stop-color="${v}"/>`).join('')}</linearGradient>`;
  const body=dark?['#161619','#48494e','#323337','#141417']:['#a9a7a4',shell,'#fcfbf9','#b0afac'];
  const guard=pro||standing?(dark?['#1b1c1f','#4d5358','#26262a']:['#795740','#ddba96','#f6deba','#977352']):['#111419','#414449','#64666a','#111318'];
  const head=`<g class="fn-head"><circle cx="60" cy="52" r="46" fill="url(#ID-frontbody)" stroke="#a8a5a3" stroke-width=".45"/><circle cx="60" cy="52" r="43" fill="#22272a" stroke="url(#ID-frontguard)" stroke-width="1.4"/><g class="fn-blades" fill="${dark?'#62666c':'#d8dbdd'}">${[0,120,240].map(a=>`<path transform="rotate(${a} 60 52)" d="M56 55Q26 39 48 14Q59 9 77 17Q53 24 65 50Z"/>`).join('')}</g><circle cx="60" cy="52" r="40" class="fn-blur" fill="#eee"/><g fill="none" stroke="url(#ID-frontguard)" stroke-width="1.5">${Array.from({length:48},(_,i)=>`<path transform="rotate(${i*7.5} 60 52)" d="M60 41C71 38 80 21 71 10.6"/>`).join('')}</g><circle cx="60" cy="52" r="12" fill="url(#ID-frontguard)" stroke="${dark?'#484a4c':'#9c9b95'}" stroke-width=".7"/>${pro||standing?'': '<text x="60" y="53" text-anchor="middle" font-size="3" fill="#eee">SwitchBot</text>'}</g>`;
  const tabletop=c.model.endsWith('_tabletop'),middle=c.model.endsWith('_middle'),k=tabletop?.84:middle?.58:.43,hy=tabletop?6:middle?5:3,foot=20*k/.43,poleTop=hy+105*k;
  return `<defs>${DEFS}${metal('frontbody',body)}${metal('frontguard',guard)}</defs><g class="sb-detail" data-model="${c.model}" data-view="front" role="img" aria-label="${label}"><ellipse cx="60" cy="133" rx="${standing?foot+4:49}" ry="4" fill="url(#ID-shadow)"/>${standing?
    `<rect x="${60-foot}" y="125" width="${foot*2}" height="6" rx="2.5" fill="url(#ID-frontbody)"/><rect x="${60-3*k/.43}" y="${poleTop}" width="${6*k/.43}" height="${125-poleTop}" rx="1.1" fill="url(#ID-frontbody)"/><rect x="${60-3.7*k/.43}" y="${poleTop-2}" width="${7.4*k/.43}" height="${10*k/.43}" rx="1" fill="url(#ID-frontbody)"/><path d="M${60-foot*.55} 128H${60+foot*.55}" class="cc-fan-light" stroke="#bbb7ad" stroke-width="1.2"/><g transform="translate(${60-60*k} ${hy}) scale(${k})"><path d="M10 48V72Q10 106 60 106Q110 106 110 72V48" fill="none" stroke="url(#ID-frontbody)" stroke-width="8"/>${head}</g>`
    :` ${battery?'':'<path d="M88 120Q101 120 105 124L118 128" fill="none" stroke="#282931" stroke-width="2.2"/>'}<path d="M13 46H22V74Q22 96 42 99H78Q98 96 98 74V46H107V76Q107 115 82 124H38Q13 115 13 76Z" fill="url(#ID-frontbody)" stroke="#a8a5a3" stroke-width=".45"/><path d="M28 102Q60 96 92 102L96 113Q60 119 24 113Z" fill="${pro?'url(#ID-frontbody)':'#303439'}"/>${pro?'<circle cx="60" cy="106" r="5" fill="#262320"/><path d="M35 120H85" class="cc-fan-light" stroke="#98908a" fill="none" stroke-width="1.5"/>':'<path d="M48 101H72" class="cc-fan-light" stroke="#d8d5ca" fill="none" stroke-width="2"/>'}<g fill="none" stroke="${pro?'#a89582':'#aaa'}" stroke-width=".55">${[36,43,77,84].map(x=>`<circle cx="${x}" cy="107" r="1.3"/>`).join('')}</g>${head}`}</g>`;
};
