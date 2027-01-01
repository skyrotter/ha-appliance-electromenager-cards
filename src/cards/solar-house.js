/* Carte « Maison solaire » — custom:appliance-solar-house-card
 * Schéma animé d'une installation photovoltaïque : panneaux sur la toiture, tableau électrique (onduleur) dans la maison, batterie de
 * stockage, réseau électrique (poteaux), et en option borne de recharge, chauffe-eau (routeur solaire) et pompe à chaleur (unité extérieure).
 * Des points lumineux circulent le long des câbles dans le sens réel de l'énergie, plus vite quand la puissance est forte :
 *   panneaux → maison, maison → batterie (charge) ou batterie → maison (décharge), maison → réseau (injection) ou réseau → maison
 *   (soutirage), maison → borne, maison → chauffe-eau. Chaque élément affiche sa puissance en temps réel (légendes dynamiques).
 * Entités (toutes facultatives sauf la production) : production solaire (W ou kW), consommation de la maison (sinon calculée),
 * puissance de la batterie (+ = charge) et niveau (%), réseau (+ = soutirage, − = injection, ou deux capteurs séparés), borne, ballon.
 * Mise à jour automatique à chaque changement d'état des entités (pas d'interrogation périodique).
 */
(() => {
  const TAG = 'appliance-solar-house-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n solar_house*/{};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

  // couleurs des flux selon leur source : soleil (jaune), batterie (vert), réseau (violet)
  const COL = { solar: '#ffb300', battery: '#2fbf71', grid: '#8c6cf0', idle: '#c3cad3' };
  const THR = 10; // en dessous de 10 W, un flux est considéré comme nul

  // Exact front-panel model choices, independent of the SolarNet site layout.
  const FRONIUS = Object.freeze({
    fronius_primo_3_0_1: { name:'Fronius Primo 3.0-1', family:'PRIMO', kind:'snap', width:432.5,height:642.5 },
    fronius_primo_5_0_1: { name:'Fronius Primo 5.0-1', family:'PRIMO', kind:'snap', width:432.5,height:642.5 },
    fronius_symo_20_0_3_m: { name:'Fronius Symo 20.0-3-M', family:'SYMO', kind:'snap', width:510,height:725 },
    fronius_symo_gen24_10_plus: { name:'Fronius Symo GEN24 10.0 Plus', family:'SYMO', kind:'gen24', width:529,height:595 },
    fronius_verto_25_400: { name:'Fronius Verto 25.0 (400 V)', family:'Verto', kind:'verto', width:539.6,height:730.4 },
  });
  const FRONIUS_STATUS = new Set(['bootloading','error','idle','ready','running','sleeping','standby','startup']);
  // An inverter AC power measurement is not site solar production, battery power or a meter direction.
  function froniusTelemetry(states,c) {
    const power=c.entity_inverter_ac_power && states[c.entity_inverter_ac_power];
    const unit=power?.attributes?.unit_of_measurement, raw=String(power?.state??'').trim(), units={W:1,kW:1000,MW:1000000};
    const w=/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)&&Object.hasOwn(units,unit)?Number(raw)*units[unit]:null;
    const watts=w!==null&&Number.isFinite(w)?w:null;
    const report=c.entity_inverter_status && states[c.entity_inverter_status]?.state, status=String(report??'').trim().toLowerCase();
    const mapped=[c.entity_inverter_ac_power,c.entity_inverter_status].filter(Boolean);
    const offline=mapped.length>0&&mapped.every(id=>states[id]?.state==='unavailable');
    const state=offline?'unavailable':FRONIUS_STATUS.has(status)?status:'unknown';
    // A true measurement can pulse a neutral AC glyph; never imply PV origin, export or battery charge.
    // Explicit contradictory/unknown status stops motion. A status report alone never creates power.
    const active=watts!==null&&watts!==0&&(state==='running'||(!c.entity_inverter_status&&!offline));
    return {watts,state,active};
  }
  function froniusPortrait(model) {
    const m=FRONIUS[model], h=170,w=h*m.width/m.height,x=(280-w)/2,y=7;
    const logo=(cx,cy,scale=1)=>`<g transform="translate(${cx} ${cy}) scale(${scale})"><ellipse cx="0" cy="0" rx="21" ry="5.6" fill="#cc1728"/><text y="2" fill="#fff" font-size="7.5" font-style="italic" font-weight="700" text-anchor="middle">Fronius</text></g>`;
    const bolt=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.65" fill="#969797" stroke="#c8c9c9" stroke-width=".5"/>`;
    const port=(x,y)=>`<rect x="${x}" y="${y}" width="5" height="4" rx="1" fill="#171a1c"/>`;
    return `<svg class="fronius-svg" viewBox="0 0 280 210" aria-hidden="true"><defs><linearGradient id="fronius-shell" x1="0" y1="0" x2="1" y2=".15"><stop stop-color="#c6c7c8"/><stop offset=".15" stop-color="#e8e8e7"/><stop offset=".8" stop-color="#efeeed"/><stop offset="1" stop-color="#bcbdbd"/></linearGradient><linearGradient id="fronius-band" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#465155"/><stop offset="1" stop-color="#263136"/></linearGradient><pattern id="fronius-grille" width="3" height="3" patternUnits="userSpaceOnUse"><rect width="3" height="3" fill="#222629"/><path d="M0 1.5H3M1.5 0V3" stroke="#62676b" stroke-width=".55"/></pattern></defs>
      <g class="fronius-portrait" data-model="${model}" transform="translate(${x.toFixed(3)} ${y})">
      ${m.kind==='snap'?`<path d="M14 0H${w-14}L${w-3} 10Q${w} 14 ${w} 22V${h-18}Q${w} ${h} ${w-19} ${h}H19Q0 ${h} 0 ${h-18}V22Q0 14 3 10Z" fill="url(#fronius-shell)" stroke="#9c9e9e" stroke-width=".8"/>
        <path d="M14 1L9 11V${h-25} M${w-14} 1L${w-9} 11V${h-25}" fill="none" stroke="#f5f5f3" stroke-opacity=".6"/>
        <path d="M1 ${h-28}H${w-1}V${h-18}Q${w-1} ${h} ${w-19} ${h}H19Q1 ${h} 1 ${h-18}Z" fill="url(#fronius-band)"/>
        ${logo(w/2,h*.47)}${[12,w-12].flatMap(xx=>[h*.29,h*.74,h*.92].map(yy=>bolt(xx,yy))).join('')}
        <g class="fronius-lcd"><rect x="16" y="${h*.69}" width="28" height="22" rx="1.5" fill="#62696b" stroke="#8d9595"/><rect x="22" y="${h*.69+3}" width="17" height="11" rx=".8" fill="#31433b" stroke="#27332d"/>${[0,1,2].map(i=>`<circle cx="19" cy="${h*.69+4+i*3.3}" r=".8" fill="#262a2a"/>`).join('')}${[0,1,2,3].map(i=>`<rect x="${21+i*4.6}" y="${h*.69+16}" rx=".7" width="3.5" height="3.3" fill="#3b4245"/>`).join('')}</g><text x="${w-12}" y="${h-33}" fill="#c51e30" text-anchor="end" font-size="6.4" font-weight="700">FRONIUS ${m.family}</text>`:
      m.kind==='gen24'?`<rect width="${w}" height="${h}" rx="13" fill="url(#fronius-shell)" stroke="#bbbdbd"/><rect x="14" y="11" width="${w-28}" height="${h-28}" rx="10" fill="#eeedec" stroke="#d6d5d4"/>
        <circle cx="${w/2}" cy="${h*.405}" r="22" fill="url(#fronius-grille)" stroke="#343838"/><circle cx="25" cy="${h*.59}" r="8" fill="#303338" stroke="#b8bbbc" stroke-width="1.3"/><path d="M20 ${h*.59+2}h10v-4H20z" fill="#929397"/>
        <path d="M14 ${h*.72}H${w-14}V${h-25}Q${w-14} ${h-17} ${w-23} ${h-17}H23Q14 ${h-17} 14 ${h-25}Z" fill="#373a42"/>
        <rect x="${w/2-12}" y="${h*.72-1}" width="24" height="3" rx="1.5" fill="#d9d9d9" stroke="#94999a"/>${logo(w/2,h*.82,.67)}<text x="${w-20}" y="${h-24}" fill="#f3f0ee" text-anchor="end" font-size="5.7" font-weight="600">${m.family}</text>${bolt(24,h-6)}${bolt(w-24,h-6)}${port(w*.58,h)}${port(w*.72,h)}`:
      `<rect width="${w}" height="${h}" rx="11" fill="url(#fronius-shell)" stroke="#a7a8a9"/><rect x="12" y="10" width="${w-24}" height="${h*.58-10}" rx="6" fill="#e4e4e3" stroke="#bfc1c3"/>${logo(w/2,h*.27)}
        <rect x="12" y="${h*.57}" width="${w-24}" height="4" fill="#53585c"/>${Array.from({length:Math.floor((w-24)/2)},(_,i)=>`<path d="M${12+i*2} ${h*.57}v4" stroke="#b0b3b5" stroke-width=".65"/>`).join('')}
        <rect x="14" y="${h*.65}" width="${w-28}" height="${h*.24}" rx="4" fill="#26343b"/><path d="M${w/2-11} ${h*.65}h22" stroke="#dad9d7" stroke-width="2.4" stroke-linecap="round"/><circle cx="${w/2}" cy="${h*.65}" r="2.2" stroke="#d5d5d5" fill="#33383c"/><text x="${w-22}" y="${h*.86}" fill="#dce2e4" text-anchor="end" font-size="6.2" font-weight="600">Verto</text>${[15,w/2,w-15].map(xx=>bolt(xx,h-7)).join('')}${port(13,h)}${port(w-18,h)}`}
      </g>
      <g transform="translate(140 196)" class="fronius-ac-symbol"><path d="M-28 0h17m2 0q4-9 8 0t8 0m2 0h17" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></g>
    </svg>`;
  }

  const CSS = `
:host{display:block;height:100%}ha-card{height:100%;box-sizing:border-box;display:block;padding:10px 12px 12px;overflow:hidden}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.autonomous .badge{background:color-mix(in srgb,#2fbf71 22%,transparent);color:#2fbf71}
.injecting .badge{background:color-mix(in srgb,#ffb300 24%,transparent);color:#e0a000}
.offgrid .badge{background:color-mix(in srgb,#ff9800 24%,transparent);color:#e07b00}
.pill.alert rect,.night .pill.alert rect{stroke:#ff9800;stroke-width:1.6}
.drawing .badge{background:color-mix(in srgb,#8c6cf0 22%,transparent);color:#8c6cf0}
svg{display:block;width:100%;max-width:calc(100% * var(--illus-scale,1));height:auto;margin:6px auto 0;border-radius:12px;cursor:pointer}
/* Fronius standalone display: the AC glyph is symbolic, not a physical lamp or fan. */
.fronius-card .head{display:grid;grid-template-columns:minmax(0,1fr);gap:3px;align-items:start}
.fronius-card .title{min-width:0;min-height:2.6em;line-height:1.3;overflow-wrap:anywhere}
.fronius-card .badge{justify-self:start}
.fronius-svg{max-width:calc(280px * var(--illus-scale,1));overflow:visible}
.fronius-card .fronius-ac-symbol{color:#9aa1a9;opacity:.3}
.fronius-card.fronius-active .fronius-ac-symbol{color:#29a6da;opacity:1;animation:shpulse 1.2s ease-in-out infinite}
.fronius-card.fronius-error .badge{background:color-mix(in srgb,#d64242 20%,transparent);color:#d64242}
.fronius-card.fronius-running .badge{background:color-mix(in srgb,#29a6da 20%,transparent);color:#29a6da}
.fronius-card.fronius-unavailable .fronius-portrait{opacity:.56}
@media(prefers-reduced-motion:reduce){.fronius-card *,.fronius-card *::before,.fronius-card *::after{animation:none!important;transition:none!important}}
/* ciel : clair le jour, bleu nuit la nuit */
.sky{transition:fill 1s}.night .sky{fill:#1b2440}
.sun{transition:opacity 1s}.night .sun{opacity:0}.moon{opacity:0;transition:opacity 1s}.night .moon{opacity:1}
.stars{opacity:0}.night .stars{opacity:.8}
.ray{transform-box:fill-box;transform-origin:center;animation:shspin 24s linear infinite}
.night .win{fill:#ffd36b}
/* câbles : gris au repos, couleur de la source quand l'énergie circule */
.cable{fill:none;stroke:#c3cad3;stroke-width:3;stroke-linecap:round;stroke-linejoin:round;transition:stroke .4s}
.cable.on{stroke-width:3.4}
.dot{filter:drop-shadow(0 0 3px currentColor)}
/* panneaux : reflet qui balaie quand ça produit */
.glint{opacity:0}.producing .glint{opacity:.55;animation:shglint 3.2s ease-in-out infinite}
.cell{transition:fill .6s}
/* batterie : niveau, voyant */
.blevel{transition:height .8s,y .8s,fill .4s}
/* étiquettes (légendes dynamiques) */
.pill rect{fill:#fff;stroke:rgba(0,0,0,.08)}.pill text{font:600 10px system-ui,-apple-system,Roboto,sans-serif;fill:#26313d}
.pill .k{font-weight:500;fill:#6b7784}
.night .pill rect{fill:#2a3350;stroke:rgba(255,255,255,.12)}.night .pill text{fill:#f1f4f8}.night .pill .k{fill:#aab4c2}
.pill.off{opacity:.55}
.lamp{opacity:0;transition:opacity .4s}.home-on .lamp{opacity:1}
.heat{opacity:0;transition:opacity .4s}.wh-on .heat{opacity:1;animation:shpulse 1.6s ease-in-out infinite}
/* pompe à chaleur : le ventilateur de l'unité extérieure tourne quand elle consomme */
.hpfan{transform-box:fill-box;transform-origin:center}.hp-on .hpfan{animation:shspin 1.1s linear infinite}
.evled{fill:#9aa3ad}.ev-on .evled{fill:#38a8ff;filter:drop-shadow(0 0 3px #38a8ff);animation:shpulse 1.4s ease-in-out infinite}
.hide{display:none}
/* tuiles */
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(88px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .s{font-size:10px;color:var(--secondary-text-color);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile.hide,.tiles.hide{display:none}
.noanim *{animation:none!important}
@keyframes shspin{to{transform:rotate(360deg)}}
@keyframes shpulse{50%{opacity:.45}}
@keyframes shglint{0%{transform:translateX(-60px)}60%,100%{transform:translateX(120px)}}
`;

  // panneaux solaires sur le pan de toit (trapèze vu de face) : grille de 2 × 5 modules par interpolation bilinéaire
  const ROOF = { tl: [158, 64], tr: [272, 64], bl: [120, 116], br: [310, 116] };
  const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
  const at = (u, v) => lerp(lerp(ROOF.tl, ROOF.tr, u), lerp(ROOF.bl, ROOF.br, u), v);
  const PANELS = (() => {
    const cols = 5, rows = 2, mu = .08, mv = .12, gu = .02, gv = .06, out = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const u0 = mu + c * ((1 - 2 * mu + gu) / cols), u1 = u0 + (1 - 2 * mu + gu) / cols - gu;
      const v0 = mv + r * ((1 - 2 * mv + gv) / rows), v1 = v0 + (1 - 2 * mv + gv) / rows - gv;
      const p = [at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)];
      // lignes des cellules (3 horizontales, 2 verticales) pour l'aspect « module »
      const lines = [];
      for (let k = 1; k < 3; k++) { const a = at(u0 + (u1 - u0) * k / 3, v0), b = at(u0 + (u1 - u0) * k / 3, v1); lines.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`); }
      for (let k = 1; k < 4; k++) { const a = at(u0, v0 + (v1 - v0) * k / 4), b = at(u1, v0 + (v1 - v0) * k / 4); lines.push(`M${a[0].toFixed(1)} ${a[1].toFixed(1)}L${b[0].toFixed(1)} ${b[1].toFixed(1)}`); }
      out.push(`<path class="cell" d="M${p.map((q) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L')}Z" fill="url(#shpv)" stroke="#9fb4c8" stroke-width=".8"/><path d="${lines.join('')}" stroke="#5d7a96" stroke-width=".35" opacity=".8"/>`);
    }
    return out.join('');
  })();

  // tracés des câbles (le sens « avant » va du premier au dernier point)
  const PATHS = {
    solar: 'M215 110 V134',                    // panneaux → tableau
    home: 'M204 146 H182',                     // tableau → pièce de vie (fenêtre gauche)
    battery: 'M204 154 H186 V200 H74',         // tableau → batterie (le long du sol)
    grid: 'M226 158 V184 H302 V132 L372 70',   // tableau → réseau (poteau)
    ev: 'M222 158 V198 H332',                  // tableau → borne
    water: 'M226 146 H254',                    // tableau → chauffe-eau (fenêtre droite)
    heatpump: 'M204 150 H192 V174 H116',       // tableau → pompe à chaleur (sous la fenêtre gauche, unité sur le mur gauche)
  };

  // une à trois batteries côte à côte (zone x = 6 à 74) ; chaque batterie a son niveau, son éclair de charge et, si plusieurs, son pourcentage
  const BATTS = (n) => {
    const span = 68, gap = n > 1 ? 4 : 0, w = n === 1 ? 34 : (span - gap * (n - 1)) / n, x0 = n === 1 ? 40 : 6, out = [];
    for (let i = 0; i < n; i++) {
      const x = x0 + i * (w + gap), pad = n === 1 ? 6 : 4, iw = w - 2 * pad, cx = x + w / 2;
      out.push(`<g><rect x="${x.toFixed(1)}" y="146" width="${w.toFixed(1)}" height="62" rx="5" fill="url(#shbatt)" stroke="#aab4bf"/>
    <rect x="${(x + pad).toFixed(1)}" y="156" width="${iw.toFixed(1)}" height="44" rx="3" fill="#dfe5ea"/><rect class="blevel" data-i="${i}" x="${(x + pad).toFixed(1)}" y="200" width="${iw.toFixed(1)}" height="0" rx="3" fill="#2fbf71"/>
    <rect x="${(cx - 5).toFixed(1)}" y="150" width="10" height="2.4" rx="1.2" fill="#9aa3ad"/>
    <path class="bbolt" data-i="${i}" d="M0 0l-5 9h4l-2 7 6-10h-4z" transform="translate(${(cx).toFixed(1)} 166)" fill="#fff" opacity=".9"/>
    ${n > 1 ? `<text class="bsoc" data-i="${i}" x="${cx.toFixed(1)}" y="190" text-anchor="middle" font-size="8" font-weight="700" fill="#4b5560"></text>` : ''}</g>`);
    }
    return out.join('');
  };

  const SCENE = () => `<svg viewBox="0 0 400 226" role="img">
  <defs>
    <linearGradient id="shsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cfe8ff"/><stop offset="1" stop-color="#f2f8ff"/></linearGradient>
    <linearGradient id="shpv" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b4a73"/><stop offset=".55" stop-color="#1c3252"/><stop offset="1" stop-color="#2f5687"/></linearGradient>
    <linearGradient id="shroof" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#b65a3c"/><stop offset="1" stop-color="#8f4027"/></linearGradient>
    <linearGradient id="shwall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fbf6ee"/><stop offset="1" stop-color="#efe6d8"/></linearGradient>
    <linearGradient id="shbatt" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9edf1"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#d9dfe5"/></linearGradient>
    <linearGradient id="shglint" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <clipPath id="shroofclip"><path d="M${ROOF.tl.join(' ')}L${ROOF.tr.join(' ')}L${ROOF.br.join(' ')}L${ROOF.bl.join(' ')}Z"/></clipPath>
  </defs>
  <rect class="sky" width="400" height="226" fill="url(#shsky)"/>
  <g class="stars" fill="#fff">${[[30, 20], [70, 46], [110, 18], [300, 24], [340, 48], [250, 14], [180, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>
  <g class="sun"><g class="ray" stroke="#ffc533" stroke-width="2.2" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<line x1="44" y1="14" x2="44" y2="19" transform="rotate(${a} 44 36)"/>`).join('')}</g><circle cx="44" cy="36" r="12" fill="#ffc533"/></g>
  <path class="moon" d="M50 24a13 13 0 1 0 8 22a11 11 0 1 1 -8 -22z" fill="#f4e7b5"/>
  <!-- sol -->
  <rect y="208" width="400" height="18" fill="#cfe3b4"/><rect y="208" width="400" height="3" fill="#b5d095"/>
  <!-- maison : murs, toit, panneaux -->
  <rect x="120" y="116" width="190" height="94" fill="url(#shwall)" stroke="#d9ccb8"/>
  <path d="M104 118 L158 62 L272 62 L326 118 Z" fill="url(#shroof)"/><path d="M104 118 L326 118" stroke="#7b3720" stroke-width="3" stroke-linecap="round"/>
  ${PANELS}
  <g clip-path="url(#shroofclip)"><rect class="glint" x="120" y="60" width="40" height="60" fill="url(#shglint)" transform="skewX(-20)"/></g>
  <!-- fenêtre gauche (pièce de vie, lampe) et fenêtre droite (chauffe-eau) -->
  <rect class="win" x="136" y="140" width="46" height="32" rx="2" fill="#dbe9f5" stroke="#b8c7d4"/><path d="M159 140v32M136 156h46" stroke="#b8c7d4"/>
  <g class="lamp"><path d="M159 141v5" stroke="#6b7784"/><path d="M153 146h12l-3 5h-6z" fill="#ffcf5a"/><circle cx="159" cy="154" r="9" fill="#ffd36b" opacity=".35"/></g>
  <rect class="win" x="254" y="140" width="40" height="32" rx="2" fill="#dbe9f5" stroke="#b8c7d4"/>
  <g class="whg"><rect x="266" y="142" width="16" height="28" rx="7" fill="#f7f9fb" stroke="#aab4bf"/><circle cx="274" cy="153" r="3.2" fill="none" stroke="#7b8794" stroke-width=".9"/>
    <rect class="heat" x="268" y="161" width="12" height="6" rx="3" fill="#ff7043"/></g>
  <!-- porte -->
  <rect x="190" y="172" width="22" height="38" rx="2" fill="#a8744f"/><circle cx="207" cy="191" r="1.3" fill="#f1d9a6"/>
  <!-- tableau électrique / onduleur -->
  <rect x="204" y="134" width="22" height="24" rx="3" fill="#ffffff" stroke="#9aa3ad"/><path d="M209 141h12M209 146h12M209 151h7" stroke="#c3cad3" stroke-width="1.6" stroke-linecap="round"/><circle cx="221" cy="151" r="1.5" fill="#2fbf71"/>
  <!-- compteur (Linky) sur le mur droit -->
  <rect x="296" y="166" width="12" height="16" rx="2" fill="#e8f3d8" stroke="#9ab27a"/><rect x="298.5" y="169" width="7" height="4" rx="1" fill="#2c3a22"/>
  <!-- batterie(s) de stockage : dessinées dynamiquement (battery_count) -->
  <g class="batt" id="battg"></g>
  <!-- pompe à chaleur : unité extérieure sur équerres, contre le mur gauche -->
  <g class="hpg"><path d="M112 172 V178 M86 172 V178 M84 178 H118" stroke="#8a939c" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="80" y="146" width="38" height="27" rx="2.5" fill="#f4f6f8" stroke="#a9b2bb"/><circle cx="94" cy="159.5" r="10" fill="#e2e7ec" stroke="#b9c1c9"/>
    <g class="hpfan" fill="#7d8893"><path d="M94 159.5 Q90 151 96 151.5Z"/><path d="M94 159.5 Q102.5 156 101.5 162Z"/><path d="M94 159.5 Q93 168.5 87.5 164.5Z"/><circle cx="94" cy="159.5" r="1.8"/></g>
    <path d="M94 150 V169 M84.5 159.5 H103.5 M87.5 153 L100.5 166 M100.5 153 L87.5 166" stroke="#b9c1c9" stroke-width=".5"/>
    <path d="M108 151 H115 M108 154 H115 M108 157 H115 M108 160 H115 M108 163 H115 M108 166 H115" stroke="#c3cad3" stroke-width="1"/></g>
  <!-- borne de recharge -->
  <g class="evg"><rect x="330" y="164" width="16" height="44" rx="3" fill="#3a4047"/><rect x="332" y="168" width="12" height="20" rx="2" fill="#f2f4f6"/><rect class="evled" x="335.5" y="171" width="5" height="10" rx="2"/>
    <path d="M346 186c8 2 8 12 0 14" fill="none" stroke="#2b3036" stroke-width="2"/></g>
  <!-- poteau électrique (réseau) -->
  <g class="pole"><rect x="369" y="60" width="6" height="150" fill="#8d6e55"/><rect x="352" y="64" width="40" height="5" rx="1.5" fill="#7a5d47"/>
    ${[356, 372, 388].map((x) => `<rect x="${x - 2}" y="58" width="4" height="7" rx="1.5" fill="#cfd8e3"/>`).join('')}
    <path d="M388 60 Q396 66 404 62M356 60 Q348 66 340 64" stroke="#55606b" stroke-width=".8" fill="none"/></g>
  <!-- câbles et flux -->
  ${Object.entries(PATHS).map(([k, d]) => `<path id="fp-${k}" class="cable c-${k}" d="${d}"/>`).join('')}
  <g id="dots"></g>
  <!-- légendes dynamiques -->
  ${[['solar', 215, 44], ['battery', 57, 132], ['grid', 344, 44]].map(([k, x, y]) =>
    `<g class="pill p-${k}" transform="translate(${x} ${y})"><rect x="-27" y="-9" width="54" height="16" rx="8"/><text class="k" x="0" y="-12" text-anchor="middle" font-size="8"></text><text class="v" x="0" y="2.5" text-anchor="middle"></text></g>`).join('')}
  ${[['home', 159, 128, 'M2 7l5-4.5 5 4.5v5H8.5V9h-3v3H2z'], ['water', 274, 128, 'M7 1.5C4.4 4.8 3 6.8 3 8.5a4 4 0 0 0 8 0c0-1.7-1.4-3.7-4-7z'], ['ev', 338, 217, 'M8 1L3.5 7.5h3l-1 4.5L10 5.5H7z'], ['heatpump', 99, 186, 'M7 7Q3.5 1 8.5 1.8ZM7 7Q13.5 6.5 11.5 11ZM7 7Q5 13.5 2 9.5Z'], ['backup', 274, 156, 'M7 1.5L2.5 3.5V7c0 2.6 1.9 4.4 4.5 5.5 2.6-1.1 4.5-2.9 4.5-5.5V3.5z']].map(([k, x, y, ic]) =>
    `<g class="pill p-${k}" transform="translate(${x} ${y})"><rect x="-27" y="-8" width="54" height="15" rx="7.5"/><path d="${ic}" fill="#ffb300" transform="translate(-24 -6.5)"/><text class="k" x="0" y="0" font-size="0"></text><text class="v" x="5" y="3" text-anchor="middle"></text></g>`).join('')}
</svg>`;

  const TILES = [['production', 'mdi:solar-power-variant'], ['consumption', 'mdi:home-lightning-bolt-outline'], ['selfuse', 'mdi:solar-power'], ['battery', 'mdi:home-battery-outline'], ['grid', 'mdi:transmission-tower'], ['ev', 'mdi:ev-station'], ['water', 'mdi:water-boiler'], ['heatpump', 'mdi:heat-pump-outline'], ['backup', 'mdi:shield-home-outline'], ['batttime', 'mdi:timer-sand']];

  class ApplianceSolarHouseCard extends HTMLElement {
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const S = (hass && hass.states) || {}, ids = Object.keys(S), pw = (i) => i.startsWith('sensor.') && (S[i].attributes || {}).device_class === 'power';
      return { entity_solar: ids.find((i) => pw(i) && /(solar|pv|photo|production|onduleur|inverter)/i.test(i)) || '',
        entity_grid: ids.find((i) => pw(i) && /(grid|reseau|linky|net)/i.test(i)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { max_power: 6000, show_tiles: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    // puissance d'une entité en W (kW et MW convertis), NaN si absente ou indisponible
    _w(id) {
      const s = id && this._hass.states[id];
      if (!s || /^(unavailable|unknown|none|)$/i.test(String(s.state))) return NaN;
      const v = parseFloat(String(s.state).replace(',', '.')); if (!isFinite(v)) return NaN;
      const u = String((s.attributes && s.attributes.unit_of_measurement) || 'W').trim();
      return v * ({ kW: 1000, MW: 1e6, mW: 1e-3 }[u] || 1);
    }
    _fmt(w) {
      if (!isFinite(w)) return '--';
      const loc = window.applianceLocale(this._c, this._hass), a = Math.abs(w);
      return a >= 1000 ? `${(w / 1000).toLocaleString(loc, { maximumFractionDigits: a >= 10000 ? 1 : 2, minimumFractionDigits: 1 })} kW` : `${Math.round(w).toLocaleString(loc)} W`;
    }

    // durée avant batterie vide (décharge, jusqu'au seuil battery_min_soc) ou pleine (charge, jusqu'à 100 %), d'après le niveau, la capacité (kWh) et la puissance ; NaN si inconnue
    _hours(v, chg, dis) {
      const c = this._c, cap = Number(String(c.battery_capacity ?? '').replace(',', '.')), minSoc = Math.max(0, Math.min(99, Number(c.battery_min_soc) || 0));
      if (!(cap > 0) || !isFinite(v.soc) || !(chg || dis)) return NaN;
      const kwh = dis ? cap * Math.max(0, v.soc - minSoc) / 100 : cap * Math.max(0, 100 - v.soc) / 100;
      return kwh / (Math.abs(v.batt) / 1000);
    }
    _dur(h) {
      if (!isFinite(h)) return '--';
      const m = Math.round(h * 60);
      if (m < 60) return `${m} min`;
      if (m >= 48 * 60) return '> 48 h';
      return `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
    }

    // mode secours / hors réseau (EPS) : capteur binaire (on / true) ou texte d'onduleur (off_grid, island, eps…)
    _off(id) { const s = id && this._hass.states[id]; return !!s && /^(on|true|off_grid|offgrid|island|islanding|eps|backup|active)$/i.test(String(s.state).trim()); }

    // bilan des puissances (W) ; les entités manquantes valent 0, la consommation est calculée si elle n'est pas fournie
    _compute() {
      const c = this._c, z = (v) => (isFinite(v) ? v : 0);
      const sol = Math.max(0, z(this._w(c.entity_solar)));
      // puissance d'une batterie (+ = charge) : capteur signé entity_battery[_i]_power (battery_invert inverse le signe), sinon deux capteurs
      // séparés entity_battery[_i]_charge / entity_battery[_i]_discharge (toujours positifs) → charge − décharge
      const key = (i, k) => (i === 1 ? c[`entity_battery_${k}`] : c[`entity_battery_${i}_${k}`]);
      const bw = (i) => {
        let w = this._w(key(i, 'power')); if (isFinite(w) && c.battery_invert) w = -w;
        const ch = key(i, 'charge'), di = key(i, 'discharge');
        if (!isFinite(w) && (ch || di)) { const a = this._w(ch), b = this._w(di); if (isFinite(a) || isFinite(b)) w = Math.abs(z(a)) - Math.abs(z(b)); }
        return w;
      };
      let batt = bw(1);
      let grid = this._w(c.entity_grid); if (isFinite(grid) && c.grid_invert) grid = -grid;
      if (!isFinite(grid) && (c.entity_grid_import || c.entity_grid_export)) grid = z(this._w(c.entity_grid_import)) - z(this._w(c.entity_grid_export));
      const ev = Math.max(0, z(this._w(c.entity_ev))), wh = Math.max(0, z(this._w(c.entity_water_heater))), hp = Math.max(0, z(this._w(c.entity_heat_pump)));
      let home = this._w(c.entity_home);
      // une consommation ne peut pas être négative (pince ampèremétrique qui oscille autour de 0…) : négatif = 0, sauf show_negative: true (valeur affichée avec son signe)
      if (isFinite(home) && !c.show_negative) home = Math.max(0, home);
      // consommation calculée : production + soutirage + décharge − injection − charge − borne − ballon − pompe à chaleur
      if (!isFinite(home)) home = Math.max(0, sol + z(grid) - z(batt) - ev - wh - hp);
      // plusieurs batteries (battery_count, 1 à 3) : soit chacune a ses entités (entity_battery_2_power / _soc…), la puissance totale est alors la somme
      // et le niveau la moyenne ; soit elles reflètent toutes les entités uniques (capteurs combinés)
      const MAXB = 3, inv = (x) => (isFinite(x) && c.battery_invert ? -x : x), socOf = (id) => { const st = id && this._hass.states[id]; const x = st ? parseFloat(st.state) : NaN; return x; };
      const idx = [2, 3].filter((i) => ['power', 'soc', 'charge', 'discharge'].some((k) => c[`entity_battery_${i}_${k}`]));
      const own = idx.length > 0, nb = Math.max(1, Math.min(MAXB, Math.round(Number(c.battery_count)) || 1, MAXB));
      const count = own ? Math.max(nb, ...idx) : nb;
      const bats = [];
      for (let i = 1; i <= count; i++) {
        const pid = i === 1 ? c.entity_battery_power : c[`entity_battery_${i}_power`], sid = i === 1 ? c.entity_battery_soc : c[`entity_battery_${i}_soc`];
        const w = own ? bw(i) : batt, sc = own ? socOf(sid) : socOf(c.entity_battery_soc);
        bats.push({ w, soc: sc });
      }
      if (own) { const ws = bats.map((x) => x.w).filter(isFinite); if (ws.length) batt = ws.reduce((x, y) => x + y, 0); }
      const socs = bats.map((x) => x.soc).filter(isFinite);
      const soc = socs.length ? socs.reduce((x, y) => x + y, 0) / socs.length : NaN;
      const carS = c.entity_car_soc && this._hass.states[c.entity_car_soc], car = carS ? parseFloat(carS.state) : NaN;
      const sun = this._hass.states['sun.sun'];
      const night = sun ? sun.state === 'below_horizon' : sol < THR;
      return { sol, batt, grid, ev, wh, hp, home, soc, car, night, bats, hasBatt: !!(c.entity_battery_power || c.entity_battery_charge || c.entity_battery_discharge || c.entity_battery_soc || bats.some((x) => isFinite(x.w) || isFinite(x.soc))), hasGrid: isFinite(grid), hasEv: !!(c.entity_ev || c.entity_car_soc), hasWh: !!c.entity_water_heater, hasHp: !!c.entity_heat_pump };
    }

    _buildFronius() {
      const root=this.shadowRoot||this.attachShadow({mode:'open'}), model=this._c.model;
      root.innerHTML=`<style>${CSS}</style><ha-card class="fronius-card"><div class="head"><div class="title" id="shtitle"></div><div class="badge" id="shbadge"></div></div>${froniusPortrait(model)}<div class="tiles" id="shtiles"><div class="tile" data-k="inverter_ac_power"><div class="l"><ha-icon icon="mdi:sine-wave"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="s"></div></div></div></ha-card>`;
      window.applianceBindIllus(this,root.querySelector('svg'),()=>this._more(this._c.entity_inverter_ac_power||this._c.entity_inverter_status));
      root.querySelector('.tile').addEventListener('click',()=>this._more(this._c.entity_inverter_ac_power));
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;
    }
    _renderFronius() {
      if(!this._built)this._buildFronius();const c=this._c,r=this._root,t=froniusTelemetry(this._hass.states,c);
      this._card.className=`fronius-card fronius-${t.state}${t.active?' fronius-active':''}${c.animations===false?' noanim':''}`;
      r.getElementById('shtitle').textContent=c.name||FRONIUS[c.model].name;
      const badge=r.getElementById('shbadge');badge.textContent=this._t('inverter_'+t.state);badge.style.display=c.show_status===false?'none':'';
      const tiles=r.getElementById('shtiles');tiles.classList.toggle('hide',c.show_tiles===false);
      r.querySelector('.tile .lbl').textContent=this._l('inverter_ac_power');
      r.querySelector('.tile .v').textContent=t.watts===null?'—':`${(t.watts===0?0:t.watts).toLocaleString(window.applianceLocale(c,this._hass),{maximumFractionDigits:1})} W`;
    }
    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="shtitle"></div><div class="badge" id="shbadge"></div></div>
        ${SCENE()}
        <div class="tiles" id="shtiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div><div class="s"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_solar));
      const ENT = { production: 'entity_solar', consumption: 'entity_home', battery: 'entity_battery_soc', grid: 'entity_grid', ev: 'entity_ev', water: 'entity_water_heater', heatpump: 'entity_heat_pump', backup: 'entity_backup' };
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c, k = el.dataset.k;
        this._more(c[ENT[k]] || (k === 'battery' && (c.entity_battery_power || c.entity_battery_discharge || c.entity_battery_charge)) || (k === 'grid' && (c.entity_grid_import || c.entity_grid_export)) || (k === 'backup' && c.entity_offgrid) || c.entity_solar);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._sig = ''; this._nB = null; this._built = true;
    }

    // points lumineux : 3 par flux actif, sens et vitesse selon la puissance ; reconstruits seulement quand un flux change
    _flows(F) {
      const max = Number(this._c.max_power) > 0 ? Number(this._c.max_power) : 6000;
      const dur = (w) => Math.max(.7, 3.4 - 2.7 * Math.min(1, Math.abs(w) / max));
      const sig = JSON.stringify(F.map((f) => [f.k, f.rev, f.col, Math.round(dur(f.w) * 10)]));
      const r = this._root;
      Object.keys(PATHS).forEach((k) => { const f = F.find((x) => x.k === k), p = r.querySelector(`.c-${k}`); p.classList.toggle('on', !!f); p.style.stroke = f ? f.col : ''; });
      if (sig === this._sig) return;
      this._sig = sig;
      r.getElementById('dots').innerHTML = F.map((f) => {
        const d = dur(f.w).toFixed(2);
        return [0, 1, 2].map((i) => `<circle class="dot" r="3.2" fill="${f.col}" style="color:${f.col}"><animateMotion dur="${d}s" repeatCount="indefinite" begin="${(-i * d / 3).toFixed(2)}s" keyPoints="${f.rev ? '1;0' : '0;1'}" keyTimes="0;1" calcMode="linear"><mpath href="#fp-${f.k}"/></animateMotion></circle>`).join('');
      }).join('');
    }

    _pill(k, label, value, on, show = true) {
      const g = this._root.querySelector(`.p-${k}`); if (!g) return;
      g.classList.toggle('hide', !show); g.classList.toggle('off', !on);
      g.querySelector('.k').textContent = label; g.querySelector('.v').textContent = value;
      const ico = !!g.querySelector('path'), w = Math.max(ico ? 50 : 54, value.length * 6.2 + (ico ? 24 : 14)); const rc = g.querySelector('rect'); rc.setAttribute('width', w); rc.setAttribute('x', -w / 2);
      g.querySelector('.k').style.display = ico ? 'none' : ''; // pastilles à icône (maison, ballon, borne) : pas de libellé au-dessus
      if (ico) { g.querySelector('path').setAttribute('transform', `translate(${(-w / 2 + 4).toFixed(1)} -6.5)`); g.querySelector('.v').setAttribute('x', '6'); }
    }

    _render() {
      if (Object.hasOwn(FRONIUS,this._c.model)) { this._renderFronius(); return; }
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, v = this._compute();
      const bk = c.entity_backup ? Math.abs(this._w(c.entity_backup)) : NaN, off = this._off(c.entity_offgrid), hasBk = !!(c.entity_backup || c.entity_offgrid);
      const exp = v.hasGrid && v.grid < -THR, imp = v.hasGrid && v.grid > THR, chg = v.hasBatt && v.batt > THR, dis = v.hasBatt && v.batt < -THR;
      const st = exp ? 'injecting' : imp ? 'drawing' : v.sol > THR ? 'autonomous' : 'idle';
      card.className = `${st}${v.night ? ' night' : ''}${v.sol > THR ? ' producing' : ''}${off ? ' offgrid' : ''}${v.home > THR ? ' home-on' : ''}${v.ev > THR ? ' ev-on' : ''}${v.wh > THR ? ' wh-on' : ''}${v.hp > THR ? ' hp-on' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('shtitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('shbadge'); badge.textContent = off ? this._t('offgrid') : this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      // éléments facultatifs masqués si l'entité n'est pas configurée
      r.querySelector('.batt').classList.toggle('hide', !v.hasBatt); r.querySelector('.c-battery').classList.toggle('hide', !v.hasBatt);
      r.querySelector('.evg').classList.toggle('hide', !v.hasEv); r.querySelector('.c-ev').classList.toggle('hide', !v.hasEv);
      r.querySelector('.whg').classList.toggle('hide', !v.hasWh); r.querySelector('.c-water').classList.toggle('hide', !v.hasWh);
      r.querySelector('.hpg').classList.toggle('hide', !v.hasHp); r.querySelector('.c-heatpump').classList.toggle('hide', !v.hasHp);
      // niveau de la batterie (vert, orange sous 30 %, rouge sous 15 %)
      const nB = v.bats.length, many = nB > 1;
      if (this._nB !== nB) { this._nB = nB; r.getElementById('battg').innerHTML = BATTS(nB); r.querySelector('.p-battery').setAttribute('transform', `translate(${nB === 1 ? 57 : 40} 132)`); }
      v.bats.forEach((b, i) => {
        const soc = isFinite(b.soc) ? Math.max(0, Math.min(100, b.soc)) : 50, lv = r.querySelector(`.blevel[data-i="${i}"]`), hh = 44 * soc / 100;
        lv.setAttribute('y', (200 - hh).toFixed(1)); lv.setAttribute('height', hh.toFixed(1)); lv.setAttribute('fill', soc < 15 ? '#ef5350' : soc < 30 ? '#ffa726' : '#2fbf71');
        r.querySelector(`.bbolt[data-i="${i}"]`).style.opacity = isFinite(b.w) && b.w > THR ? '.95' : '0';
        const tx = r.querySelector(`.bsoc[data-i="${i}"]`); if (tx) tx.textContent = isFinite(b.soc) ? `${Math.round(b.soc)}` : '';
      });
      // source dominante des consommateurs : soleil, sinon batterie, sinon réseau
      const src = v.sol > THR ? COL.solar : dis ? COL.battery : imp ? COL.grid : COL.solar;
      const F = [];
      if (v.sol > THR) F.push({ k: 'solar', w: v.sol, col: COL.solar });
      if (v.home > THR) F.push({ k: 'home', w: v.home, col: src });
      if (chg) F.push({ k: 'battery', w: v.batt, col: v.sol > THR ? COL.solar : COL.grid });
      if (dis) F.push({ k: 'battery', w: v.batt, col: COL.battery, rev: true });
      if (exp) F.push({ k: 'grid', w: v.grid, col: v.sol > THR ? COL.solar : COL.battery });
      if (imp) F.push({ k: 'grid', w: v.grid, col: COL.grid, rev: true });
      if (v.ev > THR) F.push({ k: 'ev', w: v.ev, col: src });
      if (v.wh > THR) F.push({ k: 'water', w: v.wh, col: src });
      if (v.hp > THR) F.push({ k: 'heatpump', w: v.hp, col: src });
      this._flows(F);
      // légendes dynamiques
      this._pill('solar', this._l('production'), this._fmt(v.sol), v.sol > THR);
      this._pill('home', this._l('consumption'), this._fmt(v.home), v.home > THR);
      this._pill('battery', isFinite(v.soc) ? `${this._l('battery')} ${Math.round(v.soc)} %` : this._l('battery'), isFinite(v.batt) ? `${chg ? '+' : dis ? '−' : ''}${this._fmt(Math.abs(v.batt))}` : '--', chg || dis, v.hasBatt);
      // réseau : valeur sans signe (le libellé donne le sens), ou avec son signe (+ import, − export) si show_negative: true
      const gv = this._c.show_negative ? v.grid : Math.abs(v.grid);
      this._pill('grid', exp ? this._l('export') : imp ? this._l('import') : this._l('grid'), v.hasGrid ? this._fmt(gv) : '--', exp || imp, v.hasGrid);
      this._pill('ev', this._l('ev'), `${isFinite(v.car) ? `${Math.round(v.car)} % · ` : ''}${this._fmt(v.ev)}`, v.ev > THR || isFinite(v.car), v.hasEv);
      const evTxt = r.querySelector('.p-ev .v'); if (evTxt) evTxt.style.fill = isFinite(v.car) && v.car < 20 ? (v.car < 10 ? '#e53935' : '#ef8a00') : '';
      this._pill('water', this._l('water_heater'), this._fmt(v.wh), v.wh > THR, v.hasWh);
      this._pill('heatpump', this._l('heat_pump'), this._fmt(v.hp), v.hp > THR, v.hasHp);
      // secours / EPS : puissance du circuit de secours, et « Hors réseau » quand le mode secours est actif
      this._pill('backup', this._l('backup'), isFinite(bk) ? this._fmt(bk) : off ? this._t('offgrid') : '--', off || bk >= THR, hasBk);
      const bkp = r.querySelector('.p-backup'); if (bkp) bkp.classList.toggle('alert', off);
      // tuiles
      const tiles = r.getElementById('shtiles'); tiles.classList.toggle('hide', c.show_tiles === false);
      const set = (k, show, val, sub) => { const el = r.querySelector(`.tile[data-k="${k}"]`); el.classList.toggle('hide', !show); el.querySelector('.lbl').textContent = this._l(k === 'water' ? 'water_heater' : k === 'heatpump' ? 'heat_pump' : k); el.querySelector('.v').textContent = val; el.querySelector('.s').textContent = sub || ''; };
      set('backup', hasBk, isFinite(bk) ? this._fmt(bk) : off ? this._t('offgrid') : '--', off && isFinite(bk) ? this._t('offgrid') : '');
      const bh = this._hours(v, chg, dis);
      set('batttime', isFinite(bh), this._dur(bh), dis ? `${this._t('floor')} ${Math.max(0, Math.min(99, Number(c.battery_min_soc) || 0))} %` : this._t('charging'));
      const btl = r.querySelector('.tile[data-k="batttime"] .lbl'); if (btl) btl.textContent = dis ? this._t('empty_in') : this._t('full_in');
      set('production', true, this._fmt(v.sol));
      set('consumption', true, this._fmt(v.home));
      // autoconsommation : part de la consommation de la maison couverte par le solaire (le reste vient du réseau ou de la batterie)
      const covered = v.home > THR && v.sol > THR ? Math.min(v.sol, v.home) : 0;
      set('selfuse', v.home > THR && v.sol > THR, `${Math.round(covered / v.home * 100)} %`, `${this._fmt(covered)} ${this._t('from_solar')}`);
      set('battery', v.hasBatt, isFinite(v.soc) ? `${Math.round(v.soc)} %` : this._fmt(v.batt), chg ? `${this._t('charging')} ${this._fmt(v.batt)}` : dis ? `${this._t('discharging')} ${this._fmt(-v.batt)}` : '');
      set('grid', v.hasGrid, this._fmt(gv), exp ? this._t('export') : imp ? this._t('import') : '');
      set('ev', v.hasEv, this._fmt(v.ev), isFinite(v.car) ? `${this._t('car')} ${Math.round(v.car)} %` : '');
      const evSub = r.querySelector('.tile[data-k="ev"] .s'); if (evSub) evSub.style.color = isFinite(v.car) && v.car < 20 ? (v.car < 10 ? '#e53935' : '#ef8a00') : ''; set('water', v.hasWh, this._fmt(v.wh));
      set('heatpump', v.hasHp, this._fmt(v.hp));
    }
  }
  customElements.define(TAG, ApplianceSolarHouseCard);

  /* ---- éditeur visuel ---- */
  class ApplianceSolarHouseCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          const model=this._c?.model;this._c = e.detail.value;
          if (model!==this._c.model) this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const pw = (name) => ({ name, selector: { entity: { domain: 'sensor', device_class: 'power' } } });
      const bool = (name, def = true) => ({ name, selector: { boolean: {} }, default: def });
      const tr = { ...T.en, ...T[window.applianceLang(T, this._c, this._hass)] };
      this._form.hass = this._hass; this._form.data = { ...this._c };
      const model={name:'model',selector:{select:{mode:'dropdown',options:[{value:'default',label:tr.name},...Object.entries(FRONIUS).map(([value,m])=>({value,label:m.name}))]}}};
      if(Object.hasOwn(FRONIUS,this._c?.model)) this._form.schema=[
        {name:'name',selector:{text:{}}},model,pw('entity_inverter_ac_power'),{name:'entity_inverter_status',selector:{entity:{domain:'sensor'}}},
        {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},
        {name:'transparent',selector:{boolean:{}}},...window.applianceTileFields(this._hass),{name:'extra_tiles',selector:{object:{}}},...window.applianceActionFields,window.applianceLanguageField(T),
        {type:'grid',name:'',schema:[bool('show_status'),bool('show_tiles'),bool('animations')]},
      ]; else this._form.schema = [
        model,
        { name: 'name', selector: { text: {} } },
        pw('entity_solar'), pw('entity_home'),
        pw('entity_battery_power'), pw('entity_battery_charge'), pw('entity_battery_discharge'), { name: 'entity_battery_soc', selector: { entity: { domain: 'sensor' } } },
        { name: 'battery_count', default: 1, selector: { number: { min: 1, max: 3, step: 1, mode: 'box' } } },
        { type: 'grid', name: '', schema: [{ name: 'battery_capacity', selector: { number: { min: 0, max: 1000, step: 0.1, mode: 'box', unit_of_measurement: 'kWh' } } }, { name: 'battery_min_soc', selector: { number: { min: 0, max: 99, step: 1, mode: 'box', unit_of_measurement: '%' } } }] },
        pw('entity_battery_2_power'), pw('entity_battery_2_charge'), pw('entity_battery_2_discharge'), { name: 'entity_battery_2_soc', selector: { entity: { domain: 'sensor' } } },
        pw('entity_battery_3_power'), pw('entity_battery_3_charge'), pw('entity_battery_3_discharge'), { name: 'entity_battery_3_soc', selector: { entity: { domain: 'sensor' } } },
        pw('entity_grid'), pw('entity_grid_import'), pw('entity_grid_export'),
        pw('entity_backup'), { name: 'entity_offgrid', selector: { entity: { domain: ['binary_sensor', 'sensor', 'switch'] } } },
        pw('entity_ev'), { name: 'entity_car_soc', selector: { entity: { domain: 'sensor' } } }, pw('entity_water_heater'), pw('entity_heat_pump'),
        { type: 'grid', name: '', schema: [bool('battery_invert', false), bool('grid_invert', false), bool('show_negative', false),
          { name: 'max_power', default: 6000, selector: { number: { min: 500, max: 50000, step: 100, mode: 'box', unit_of_measurement: 'W' } } }] },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_tiles'), bool('animations')] },
      ];
      this._form.computeLabel = (s) => tr[`f_${s.name}`] || window.applianceEditorLabel(s.name, this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceSolarHouseCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Schéma animé d\'une maison solaire : panneaux sur le toit, batterie, réseau (poteaux), borne, chauffe-eau et pompe à chaleur, avec des points lumineux qui suivent le sens et la puissance de l\'énergie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/solar-house.md',
  });
})();
