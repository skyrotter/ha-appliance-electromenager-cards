/* Carte « Compteur électrique » — custom:appliance-electric-meter-card
 * Compteur à disque : disque rotatif qui tourne selon la puissance, LED d'impulsion qui clignote, totalisateur kWh
 * (5 chiffres + 1 décimale rouge). Tous les capteurs sont optionnels : puissance (W, kW, MW), index (Wh, kWh, MWh),
 * consommation du jour, coût, tarif en cours, puissance par phase (L1 / L2 / L3), puissance souscrite (kVA).
 * Sans capteur de puissance, la puissance est déduite des variations de l'index.
 * Au-dessus de subscribed_power : état « Dépassement » (bandeau d'alerte).
 * model: landis_gyr_e360_3p : compteur belge Landis+Gyr E360-3P (triphasé, port P1), même principe (photo détourée, LCD, indicateurs P- / P+, tarif actif).
 * model: sagemcom_xs212 : compteur belge à port P1 (Sagemcom / Siconia XS212, photo détourée) dont l'écran LCD fait défiler les index
 * (import / export, tarifs 1 et 2, puissance, tension, courant) ; capteurs P1 (HomeWizard…) : entity_import_t1 / t2, entity_export_t1 / t2,
 * entity_export, entity_peak (pointe du mois), entity_avg, entity_voltage, entity_current, entity_battery.
 */
(() => {
  // Dedicated read-only profiles. Each instrument uses explicit sensor readings only.
  const CB_MODELS = Object.fromEntries([1,2,3,4].flatMap(poles =>
    [10,16,25,32,40,63].map(rating => ['shelly_pro_'+poles+'cb_c'+rating, ['Shelly Pro '+poles+'CB C'+rating,poles,rating]])));
  const INSTRUMENTS = {
    ...Object.fromEntries(Object.entries(CB_MODELS).map(([id,v])=>[id,v[0]])),
    shelly_plug_pm_gen3_white: 'Shelly Plug PM Gen3 White',
    shelly_plug_pm_gen3_black: 'Shelly Plug PM Gen3 Black',
    shelly_em_gen1: 'Shelly EM',
    shelly_3em_gen1: 'Shelly 3EM',
    shelly_em_gen3: 'Shelly EM Gen3',
    shelly_em_gen4: 'Shelly EM Gen4',
    shelly_em_mini_gen4: 'Shelly EM Mini Gen4',
    shelly_plus_pm_mini: 'Shelly Plus PM Mini',
    shelly_pm_mini_gen3: 'Shelly PM Mini Gen3',
    shelly_3em_63w_gen3: 'Shelly 3EM-63W Gen3',
    shelly_3em_63t_gen3: 'Shelly 3EM-63T Gen3',
    shelly_pro_em_50: 'Shelly Pro EM-50',
    shelly_pro_3em: 'Shelly Pro 3EM',
    shelly_pro_3em_400: 'Shelly Pro 3EM-400',
    shelly_pro_3em_3ct_63: 'Shelly Pro 3EM-3CT63',
    sonoff_pow_ring: 'SONOFF POWCT',
    sonoff_mini_1gp: 'SONOFF MINI-1GP',
    sonoff_mini_zb1gp: 'SONOFF MINI-ZB1GP',
    sonoff_pro_3pct120: 'SONOFF PRO-3PCT120',
  };
  // The API family name and the v2 store entry describe existing meters.
  function meterConfig(c) {
    if (c?.model === 'shelly_pro_em') return { ...c, model: 'shelly_pro_em_50' };
    if (c?.model === 'shelly_pro_3em_v2') return { ...c, model: 'shelly_pro_3em' };
    return c;
  }
  const CHANNELS = {
    power: ['power', { W: 1, kW: 1000 }, 'W', 'flash'],
    index: ['energy', { Wh: .001, kWh: 1 }, 'kWh', 'counter'],
    voltage: ['voltage', { V: 1 }, 'V', 'sine-wave'],
    current: ['current', { A: 1, mA: .001 }, 'A', 'current-ac'],
  };
  function reading(state, key) {
    const [kind, scales] = CHANNELS[key];
    const attrs = state?.attributes || {};
    const unit = String(attrs.unit_of_measurement ?? '').trim();
    const raw = String(state?.state ?? '').trim();
    if ((attrs.device_class != null && attrs.device_class !== kind) || !Object.hasOwn(scales,unit)
      || !/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)) return NaN;
    const value = Number(raw) * scales[unit];
    return Number.isFinite(value) && (key==='power'||value>=0) ? value : NaN;
  }
  function sonoffInstrumentSVG(model, view) {
    const side = view === 'side';
    const sonoff = () => {
      if(model==='sonoff_pow_ring'){
        return `<g data-case="powct" transform="${side?'matrix(.94 .05 0 .93 -6 0)':''}">
          ${side?'<rect x="78" y="14" width="56" height="104" rx="4" fill="#acacb0"/><path d="M120 47v34m4-34v34m4-34v34" stroke="#76777c"/>':''}
          <rect x="65" y="4" width="7" height="13" rx="1" fill="#bf9642" stroke="#786234"/>
          <path d="M65 7h7m-7 3h7" stroke="#ffde9e"/>
          <rect x="55" y="13" width="58" height="106" rx="3" fill="url(#inst-case)" stroke="#b7b7ba" stroke-width=".7"/>
          <circle cx="68" cy="29" r="5.5" fill="url(#inst-face)" stroke="#ccc"/>
          <circle cx="85" cy="27" r="1.1" fill="#a4a4a4"/><circle cx="93" cy="27" r="1.1" fill="#a4a4a4"/>
          <rect x="54" y="45" width="60" height="46" rx="1" fill="url(#inst-metal)"/>
          <rect x="59" y="49" width="50" height="37" rx="1" fill="#515950"/><path d="M59 49h49L59 79Z" fill="#fff1"/>
          <path d="M53 56v24m62-24v24" stroke="#9f9fa4" stroke-width="1.6"/>
          <path d="M56 94h56" stroke="#0002"/>
        </g>`;
      }

      const ct = model === 'sonoff_pro_3pct120';
      const marks = (text,x,y,step) => text.split(' ').map((t,i)=>`<text x="${x+i*step}" y="${y}">${t}</text>`).join('');
      const wells = (n,x,y,d) => Array.from({length:n},(_,i)=>`<g transform="translate(${x+i*d} ${y})"><circle r="2.55" fill="#15161a" stroke="#65666b" stroke-width=".25"/><circle r="1.9" fill="#08090d"/></g>`).join('');
      const common = `<defs>
        <linearGradient id="sf-glass" x2=".78" y2=".65"><stop stop-color="#4d5058"/><stop offset=".45" stop-color="#282932"/><stop offset="1" stop-color="#101116"/></linearGradient>
        <linearGradient id="sf-edge" x2=".12" y2="1"><stop stop-color="#515560"/><stop offset=".5" stop-color="#30333c"/><stop offset="1" stop-color="#1c1d22"/></linearGradient>
        <linearGradient id="sf-mini" x2=".4" y2="1"><stop stop-color="#fdfdfd"/><stop offset=".65" stop-color="#eaeaec"/><stop offset="1" stop-color="#d9dadd"/></linearGradient>
      </defs>`;
      if(ct) return common+`<g transform="${side?'matrix(.92 -.018 0 .97 -9 4)':'translate(0 0)'}" fill="#cacbd0" font-size="2.75" text-anchor="middle">
        ${side?`<path d="M103 3l35 2v31l-3 1v41l3 1v38l-22 3H82V3Z" fill="url(#sf-edge)"/>
        <path d="M133 12v7h2v-7ZM133 103v7h2v-7Z" fill="#121317"/>
        <path d="M103 15H94V34H85V90H94V108H103" fill="none" stroke="#0006"/>
        <path d="M102 34l20 1v54l-20 1" fill="#26282e"/>`:''}
        <g transform="translate(${side?19:0} 0)">
          <rect x="65" y="3" width="38" height="117" rx=".7" fill="url(#sf-edge)" stroke="#141519" stroke-width=".45"/>
          ${marks('CTN CTA CTB CTC',70,10,9)}
          ${wells(4,71,113,8.6)}${marks('N A B C',71,118.4,8.6)}
        </g>
        <g transform="translate(${side?9:0} 0)">
          <rect x="65" y="15" width="38" height="93" fill="url(#sf-edge)" stroke="#111217" stroke-width=".6"/>
          <path d="M65 15h38M65 108h38" stroke="#ffffff44" stroke-width=".45"/>
          <text x="71.8" y="19">RS 485</text><text x="94" y="19">LAN</text>
          ${wells(2,69,23,5.6)}${marks('D− D+',69,28,5.6)}
          ${wells(2,92,101,5.6)}${marks('NO COM',92,106,5.6)}
        </g>
        <rect x="64.6" y="33" width="38.8" height="57" rx=".8" fill="url(#sf-glass)" stroke="#111319" stroke-width=".8"/>
        <rect x="65.4" y="33.7" width="37.2" height="55.6" fill="none" stroke="#fff3" stroke-width=".38"/>
        <text x="84" y="39" font-size="3.4">SONOFF</text>
        <rect x="68.6" y="41.8" width="30.8" height="38.5" rx=".4" fill="#08090c"/>
        <path d="M69 42h30L69 78Z" fill="#ffffff0d"/>
        <text x="76" y="86" fill="#a4a5ab" font-size="2.4">PRO-3PCT120</text>
        <rect x="90" y="83" width="7.8" height="4.2" rx="1.35" fill="#ff752e" stroke="#b94616" stroke-width=".55"/>
        <path d="M91 84h5" stroke="#ffc297" stroke-width=".5"/>
      </g>`;
      const matter = model === 'sonoff_mini_1gp';
      return common+`<g transform="${side?'matrix(.86 .05 0 .945 2 1)':'translate(0 0)'}">
        ${side?'<rect x="58" y="4" width="111" height="109" rx="18" fill="url(#inst-case)" stroke="#b5b6ba"/><path d="M160 12v91" stroke="#0002"/>':''}
        <rect x="22" y="7" width="124" height="112" rx="18" fill="url(#sf-mini)" stroke="#bcbec4" stroke-width=".68"/>
        <rect x="23" y="8" width="122" height="110" rx="17" fill="none" stroke="#fff9"/>
        <path d="M22 87h124" stroke="#0003" stroke-width=".58"/><path d="M22 88h124" stroke="white" stroke-width=".6"/>
        <g transform="translate(43 27)" fill="#858588">${matter?
          '<path d="M0-10v7l6-3M-9 0l6 3v7M9 0L3 3v7M-6-6l6 3" stroke="#858588" stroke-width="2.3" stroke-linecap="round" fill="none"/>':
          '<circle r="10.5"/><path d="M-5-6H5L-6 6H6" stroke="#f9f9fa" fill="none" stroke-width="2.4"/>'}</g>
        <circle cx="125" cy="27" r="10" stroke="#777" stroke-width=".62" fill="url(#inst-face)"/>
        <circle cx="127" cy="60" r="3" fill="url(#inst-case)" stroke="#fff" stroke-width=".5"/>
        <g fill="#747579" text-anchor="middle" font-size="6.5"><text x="84" y="63" font-weight="600" letter-spacing=".34" font-size="9">SONOFF</text>
        ${marks('N L L',54,82,20)}<text x="114" y="82">L Out</text></g>
        ${[54,74,94,114].map(x=>`<g transform="translate(${x} 102)"><circle r="8.4" fill="#fff" stroke="#adb0b6" stroke-width=".65"/><circle r="7.55" fill="#494b4d"/><circle r="6.68" fill="url(#inst-metal)" stroke="#777"/><path d="M-6 0H6M0-4V4" stroke="#424247" stroke-width="1.9"/></g>`).join('')}
      </g>`;
    };
    return `<svg class="instrument" role="img" aria-label="${INSTRUMENTS[model]}" data-view="${side?'side':'front'}" viewBox="0 0 168 130" font-family="Arial,sans-serif">
     <defs>${[['case','#f0f0f6','#fff','#c5c7cf'],['dark','#303338','#191b1f','#303138'],['metal','#aaa9ac','#f8faff','#898e9a'],['face','#f6f6fb','#e0dfeb','#d3d2dc']].map(([k,a,b,c])=>`<linearGradient id="inst-${k}" x2=".23" y2="1"><stop stop-color="${a}"/><stop offset=".4" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}
     <radialGradient id="inst-shadow"><stop stop-color="#0003"/><stop offset="1" stop-color="#0000"/></radialGradient></defs>
     <ellipse cx="84" cy="121" rx="68" ry="5" fill="url(#inst-shadow)"/>
     ${sonoff()}</svg>`;
  }
  function instrumentSVG(model, view) {
    if(model.startsWith('sonoff_'))return sonoffInstrumentSVG(model,view);
    const side = view === 'side', dark = model.endsWith('_black'), three = model.startsWith('shelly_pro_3em');
    const ink = dark ? '#dce1e6' : '#4d5159';
    const screw = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">
      <circle r="5.6" fill="#191b1f"/><circle r="4.6" fill="url(#inst-metal)"/>
      <path d="M-4 0H4M0 -3V3" stroke="#303135" transform="rotate(${x%2?24:-26})" stroke-width="1.25"/></g>`;
    const plug = () => `${side?`<path d="M84 6L130 0A57 57 0 0 1 130 114L84 120Z" fill="${dark?'url(#inst-dark)':'url(#inst-case)'}" stroke="#8888"/>
      <circle cx="92" cy="62" r="57" fill="none" stroke="#9699a0"/>`:''}
      <circle cx="84" cy="63" r="57" fill="url(#inst-metal)" stroke="#b0b2b8" stroke-width=".7"/>
      <circle cx="84" cy="63" r="54" fill="${dark?'#14161c':'#c9c9d9'}" stroke="#fff8" stroke-width="2"/>
      <circle cx="84" cy="63" r="43" fill="${dark?'url(#inst-dark)':'url(#inst-case)'}"/>
      ${[0,180].map(a=>`<g transform="rotate(${a} 84 63)">
        <path d="M76 10H92V22H76Z" fill="#212328"/><path d="M80 10H88L87 23H81Z" fill="url(#inst-metal)"/>
        <path d="M31 54H43V72H31Z" fill="${dark?'#23252b':'#e4e6ef'}" stroke="#8885"/>
        <path d="M81 28h6m-5 2h4m-3 2h2m-1 -4v-3" stroke="${ink}" fill="none" stroke-width=".8"/>
      </g>`).join('')}
      ${[60,108].map(x=>`<circle cx="${x}" cy="63" r="6.4" fill="${dark?'#080a0c':'#a09fae'}" stroke="#16182433"/>
        <path d="M${x-4} 65q4 4 8 0" stroke="#fff4" fill="none"/>`).join('')}
      <g fill="${ink}" text-anchor="middle"><text x="84" y="43" fill="${dark?'#ddd':'#3475a5'}" font-size="10" font-weight="bold" font-style="italic">Shelly</text>
        <text x="84" y="52" font-size="7">Plug PM</text><text x="105" y="77" font-size="5">16A</text></g>
      <path d="M29 66A55 55 0 0 1 87 8" stroke="#fffa" stroke-width="1.8" fill="none"/>`;
    const em = () => `${side?'<path d="M25 10L55 1H177Q182 1 182 10V78L152 108L117 118Z" fill="url(#inst-case)" stroke="#a7a7b0"/><path d="M150 11l32 -8M149 87l33 -9" stroke="#aaaaaf"/>':''}
      ${model==='shelly_em_gen4'?'<path d="M19 92L38 91L54 108H114L131 91H149V120H19Z" fill="#202225"/>':''}
      <path d="M25 8H142Q148 8 148 17V86L116 118H52L20 86V17Q20 8 25 8Z" fill="url(#inst-case)" stroke="#c4c6cd"/>
      <rect x="28" y="5" width="112" height="23" fill="url(#inst-dark)" rx="2"/>
      ${[37,53,115,131].map(x=>screw(x,18)).join('')}
      ${[61,84].map(x=>`<path d="M${x} 27V8l3 -5h16l3 5v19Z" fill="#17171a" stroke="#393a3d"/><rect x="${x+5}" y="5" width="12" height="5" fill="#45454a"/>`).join('')}
      <path d="M20 31H148" stroke="white" stroke-width="2"/>
      <g text-anchor="middle" fill="#555" font-size="7">
      ${['O','I','IB','IA','L','N'].map((v,i)=>`<text x="${[37,53,72,95,115,131][i]}" y="40">${v}</text>`).join('')}
      <path d="M28 34v8h112v-8M37 42V69M53 42V69M115 42V85M131 42V85" stroke="#777" stroke-width=".55" fill="none"/>
      <path d="M72 42V60H94V42M82 58V79H131" stroke="#888" stroke-width=".65" stroke-dasharray="1 1" fill="none"/>
      ${[[37,56],[84,58],[84,71],[105,56],[105,70]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" stroke="#888" stroke-width=".55" fill="none"/>`).join('')}
      <text x="49" y="78">2A / 240V~</text><text x="116" y="94">110-240V~</text>
      <text x="71" y="106" font-size="13" font-style="italic" font-weight="bold">Shelly</text>
      <rect x="96" y="98" width="21" height="8" rx="4"/><text x="106" y="104" fill="white" font-size="5.6">Gen${model==='shelly_em_gen4'?4:3}</text></g>`;
    // Shared 94 × 19 × 69 mm enclosure. The CT package is external.
    const din = () => `<g transform="translate(${side?41:71} 2)">
      ${side?`<path d="M0 38L28 32V20L51 15V4L78 0V47H72V74L78 73V110L26 121L0 105Z" fill="url(#inst-case)" stroke="#868797" stroke-width=".5"/>
        <path d="M26 39L78 27M26 105L72 94M49 15L75 10M28 27L48 23" stroke="#9999ac" stroke-width=".6"/>
        <g transform="translate(40 38) skewY(-12)" stroke="#838495" stroke-width=".55" fill="none">
          <rect width="28" height="51"/><path d="M0 8H28M0 37H28M5 8V26H14V37M19 8V24H26M9 19H4M0 46H28"/><circle cx="18" cy="27" r="4"/>
        </g>`:''}
      <rect x="2" y="3" width="23" height="117" rx="2" fill="url(#inst-case)" stroke="#b1b2bc" stroke-width=".7"/>
      <path d="M4 104H23V120H4Z" fill="#28292d"/>
      <path d="M7 119v-9h13v9h-4v2h-5v-2Z" fill="#0a0b0e" stroke="#52545b" stroke-width=".55"/>
      <path d="M8 111h11" stroke="#b79c6c" stroke-width="1.25" stroke-dasharray=".78 .62"/>
      <path d="M3 18h21m-21 16h21" stroke="#acaeb9" stroke-width=".65"/>
      ${(three?[4,20]:[4]).map(y=>`<g transform="translate(0 ${y})"><rect x="2" width="23" height="13" rx="1.5" fill="#45876a"/><path d="M3 1h21" stroke="#82b598"/><path d="M3 12h21" stroke="#2c6951"/>
        ${screw(8,7,.69)}${screw(19,7,.69)}</g>`).join('')}
      ${three?'':'<rect x="3" y="20" width="20" height="12" fill="#efeef4" stroke="#c2c2c9"/>'}
      <rect y="37" width="27" height="68" rx="1.5" fill="url(#inst-face)" stroke="#a9a8b2" stroke-width=".55"/>
      <path d="M1 103V38h25" stroke="#fff" fill="none" stroke-width=".55"/>
      <path d="M26 38v66H1" stroke="#9999a5" fill="none" stroke-width=".5"/>
      <g font-size="3.6" font-weight="bold" fill="#2c2c32">
      ${['Power','Wi-Fi','LAN',three?'':'Out','Count'].map((s,i)=>s?`<text x="16" y="${44+i*6}" text-anchor="end">${s}</text><circle cx="20" cy="${43+i*6}" r=".95"/>`:'').join('')}
      <text x="13.5" y="79" text-anchor="middle" font-size="5.8" font-style="italic">Shelly</text>
      <circle cx="13.5" cy="90" r="5" fill="url(#inst-case)" stroke="#adb0bc" stroke-width=".55"/>
      <text x="13.5" y="100" text-anchor="middle">Reset</text></g></g>`;

    // PM1 telemetry only. These are always-on metering products, not relay models.
    const miniPM = () => {
      const gen3 = model === 'shelly_pm_mini_gen3', gen4 = model === 'shelly_em_mini_gen4';
      return `<g>
      ${side?'<path d="M19 10L50 2H177V99L148 119H19Z" fill="url(#inst-case)" stroke="#b4b5ba"/>':''}
      <rect x="14" y="9" width="140" height="111" rx="12" fill="url(#inst-case)" stroke="#b1b3bc"/>
      <rect x="26" y="8" width="116" height="27" rx="2" fill="${gen4?'#8f9197':gen3?'#292b2f':'#6878bf'}"/>
      ${[36,60,108,132].map(x=>screw(x,20,1.04)).join('')}
      <g text-anchor="middle" fill="#35363a">
        ${['O','O','L','N'].map((t,i)=>`<text x="${[36,60,108,132][i]}" y="45" font-size="7.5">${t}</text>`).join('')}
        <text x="84" y="65" font-size="8.5">${INSTRUMENTS[model]}</text>
        <text x="84" y="109" font-size="17" font-style="italic" font-weight="bold">Shelly</text>
      </g></g>`;
    };
    // Both OEM variants share the white enclosure and three circular sensing apertures.
    // Different flat-terminal vs wire arrangement is visible but not a wiring diagram.
    const compact3em = () => {
      const terminal = model === 'shelly_3em_63t_gen3';
      return `<g class="meter-63" data-terminal="${terminal?'flat':'wire'}">
       ${side?'<path d="M15 31L45 13H178V92L143 117H15Z" fill="url(#inst-case)" stroke="#b6b8bf"/>':''}
       <rect x="14" y="25" width="140" height="86" rx="2.4" fill="url(#inst-case)" stroke="#b7b9c1"/>
       <path d="M15 27H153M16 28V108" fill="none" stroke="#fff" stroke-width="1.2"/>
       ${[39,84,129].map((x,i)=>`<g>
         <circle cx="${x}" cy="48" r="12.7" fill="#a1a1b1" stroke="#e9e9ef" stroke-width="1.8"/>
         <circle cx="${x}" cy="48" r="9.7" fill="#7d7e8d"/>
         ${terminal?`<rect x="${x-4.3}" y="36" width="8.6" height="24" rx="1.6" fill="url(#inst-metal)" stroke="#92939a" stroke-width=".55"/>`:''}
         <text x="${x}" y="32" font-size="5.2" fill="#555a66" text-anchor="middle">${['A','B','C'][i]}</text>
       </g>`).join('')}
       <text x="84" y="78" font-size="8.2" fill="#44464d" text-anchor="middle">3EM-63${terminal?'T':'W'} Gen3</text>
       <text x="84" y="95" font-size="15" fill="#44464d" text-anchor="middle" font-style="italic" font-weight="bold">Shelly</text>
       ${terminal?'':'<path d="M105 24q6-19 35-18q24 1 15 18" stroke="#333941" stroke-width="3.6" fill="none"/>'}
      </g>`;
    };

    // Four OEM pole-count enclosures; the six current ratings are printed identities,
    // not measured thresholds. Static orange linked lever is illustrative: no physical
    // trip position inferred, no reset/reclose/other action or service call.
    const breaker = () => {
      const [label,poles,rating] = CB_MODELS[model];
      const mod=24,width=mod*(poles+1),x=84-width/2,y=7,h=112;
      return `<g class="cb-face" data-poles="${poles}" data-rating="C${rating}">
       ${side?`<path d="M${x} ${y}l21 -6h${width}v109l-21 9Z" fill="url(#inst-case)" stroke="#acadb3"/>`:''}
       <rect x="${x}" y="${y}" width="${width}" height="${h}" rx="2" fill="url(#inst-case)" stroke="#b3b6bf"/>
       <path d="M${x} 31H${x+width}V107H${x}Z" fill="url(#inst-face)" stroke="#b4b7bf"/>
       <path d="M${x+2} 33H${x+width-2}" stroke="#fff" stroke-width="1.35"/>
       <rect x="${x+4}" y="12" width="16" height="10" rx="1.6" fill="#303338"/>
       ${Array.from({length:poles},(_,i)=>`<g>
         ${screw(x+mod*(i+1.5),19,.87)}
         ${screw(x+mod*(i+1.5),112,.8)}
         <path d="M${x+mod*(i+1)} 31V107" stroke="#c1c3cb"/>
         <rect x="${x+mod*(i+1)+7}" y="55" width="9" height="4" rx=".8" fill="#7c8383"/>
         <rect x="${x+mod*(i+1)+4}" y="69" width="16" height="24" rx="3" fill="#fff" stroke="#c0c0c7"/>
         <path d="M${x+mod*(i+1)+5} 72h14v20h-14Z" fill="#f4702e"/>
       </g>`).join('')}
       <rect x="${x+mod+1}" y="87" width="${mod*poles-2}" height="13" rx="3" fill="#f66b26" stroke="#b84b1c" stroke-width=".55"/>
       <g text-anchor="middle" fill="#44484f" font-size="5.1">
         <text x="${x+12}" y="45" font-style="italic">Shelly</text><text x="${x+12}" y="52">Pro ${poles}CB</text>
         <text x="${x+12}" y="64" font-weight="bold" font-size="8">C${rating}</text>
       </g><rect x="${x+5}" y="69" width="3" height="6" rx=".4" fill="#93989d"/>
       <circle cx="${x+13}" cy="79" r="2.3" fill="#a2a5a9"/>
      </g>`;
    };

    const legacyEM=()=>{
      const three=model==='shelly_3em_gen1';
      if(three){
       const face=`<rect x="53" y="8" width="62" height="110" rx="8" fill="#e8e5d9" stroke="#bcbcb5"/><rect x="55" y="8" width="58" height="17" rx="3" fill="#d3d3ca"/>${Array.from({length:6},(_,i)=>screw(59+i*9.5,17,.65)).join('')}<path d="M57 27h54v84H57Z" fill="#e3e1d6"/><circle cx="106" cy="68" r="3.5" fill="#a6b3a0"/><text x="84" y="90" text-anchor="middle" fill="#777a70" font-size="10" font-style="italic">Shelly</text><text x="84" y="103" text-anchor="middle" font-size="7" fill="#77796f">3EM</text>`;
       return side?`<g><path d="M53 8L77 0h62v109l-24 9H53Z" fill="url(#inst-case)" stroke="#aaa9a4"/>${face}</g>`:face;
      }
      const shape='M27 9H141L154 25V85L123 118H45L14 85V25Z';
      const face=`<path d="${shape}" fill="#363337" stroke="#262429"/><rect x="25" y="8" width="118" height="27" rx="3" fill="#3074a8" stroke="#1e496e"/>${Array.from({length:6},(_,i)=>screw(34+i*20,21,.71)).join('')}<text x="84" y="58" font-size="11" text-anchor="middle" fill="#d5d4d5">Shelly EM</text><text x="84" y="100" font-size="16" text-anchor="middle" fill="#bbb" font-style="italic" font-weight="bold">Shelly</text>`;
      return side?`<g><path d="M27 9l24 -7h117v79l-29 29-16 8H45Z" fill="#252429" stroke="#444247"/>${face}</g>`:face;
    };
    const pro = model.startsWith('shelly_pro_');
    return `<svg class="instrument" role="img" aria-label="${INSTRUMENTS[model]}" data-view="${side?'side':'front'}" viewBox="0 0 168 130" font-family="Arial,sans-serif">
     <defs>${[['case','#f0f0f6','#fff','#c5c7cf'],['dark','#303338','#191b1f','#303138'],['metal','#aaa9ac','#f8faff','#898e9a'],['face','#f6f6fb','#e0dfeb','#d3d2dc']].map(([k,a,b,c])=>`<linearGradient id="inst-${k}" x2=".23" y2="1"><stop stop-color="${a}"/><stop offset=".4" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></linearGradient>`).join('')}
     <radialGradient id="inst-shadow"><stop stop-color="#0003"/><stop offset="1" stop-color="#0000"/></radialGradient></defs>
     <ellipse cx="84" cy="121" rx="${pro?38:68}" ry="5" fill="url(#inst-shadow)"/>
     <g transform="${!side?'translate(0 0)':pro?'matrix(.95 .07 0 .93 5 0)':'matrix(.78 .04 0 .96 0 1)'}">${Object.hasOwn(CB_MODELS,model)?breaker():pro?din():/^shelly_(?:3?em)_gen1$/.test(model)?legacyEM():model.startsWith('shelly_3em_63')?compact3em():model.includes('pm_mini')||model==='shelly_em_mini_gen4'?miniPM():/^shelly_em_gen[34]$/.test(model)?em():plug()}</g></svg>`;
  }
  const TAG = 'appliance-electric-meter-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"fm_measured_power":"Measured active power","fm_consumed":"Energy consumed","fm_produced":"Energy produced","fm_unknown":"Unknown","name":"Electric meter","idle":"No flow","consuming":"Consuming","overload":"Overload","unavailable":"Unavailable","overload_alert":"Power above the subscribed power ({n} kVA)","power":"Power","today":"Today","index":"Index","cost":"Cost","tariff":"Tariff","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Export T1","export_t2":"Export T2","export":"Export","peak":"Peak (month)","avg":"Average demand","voltage":"Voltage","current":"Current","battery":"Batteries","breaker_output":"Output","on":"On","off":"Off","unknown":"Unknown","view":"View","v_front":"Front","v_side":"Side"},"cs":{"fm_measured_power":"Měřený činný výkon","fm_consumed":"Spotřebovaná energie","fm_produced":"Vyrobená energie","fm_unknown":"Neznámé","name":"Elektroměr","idle":"Bez odběru","consuming":"Odběr","overload":"Přetížení","unavailable":"Nedostupné","overload_alert":"Výkon nad rezervovaným příkonem ({n} kVA)","power":"Výkon","today":"Dnes","index":"Stav","cost":"Cena","tariff":"Tarif","l1":"L1","l2":"L2","l3":"L3","import_t1":"Odběr T1","import_t2":"Odběr T2","export_t1":"Dodávka T1","export_t2":"Dodávka T2","export":"Dodávka","peak":"Špička (měsíc)","avg":"Průměrný odběr","voltage":"Napětí","current":"Proud","battery":"Baterie","breaker_output":"Výstup","on":"Zapnuto","off":"Vypnuto","unknown":"Neznámé","view":"Pohled","v_front":"Zepředu","v_side":"Z boku"},"da":{"fm_measured_power":"Målt aktiv effekt","fm_consumed":"Forbrugt energi","fm_produced":"Produceret energi","fm_unknown":"Ukendt","name":"Elmåler","idle":"Intet forbrug","consuming":"Forbruger","overload":"Overbelastning","unavailable":"Utilgængelig","overload_alert":"Effekt over den abonnerede effekt ({n} kVA)","power":"Effekt","today":"I dag","index":"Indeks","cost":"Pris","tariff":"Tarif","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Eksport T1","export_t2":"Eksport T2","export":"Eksport","peak":"Spids (måned)","avg":"Gns. belastning","voltage":"Spænding","current":"Strøm","battery":"Batterier","breaker_output":"Udgang","on":"Tændt","off":"Slukket","unknown":"Ukendt","view":"Visning","v_front":"Forfra","v_side":"Fra siden"},"de":{"fm_measured_power":"Gemessene Wirkleistung","fm_consumed":"Verbrauchte Energie","fm_produced":"Erzeugte Energie","fm_unknown":"Unbekannt","name":"Stromzähler","idle":"Kein Verbrauch","consuming":"Verbrauch läuft","overload":"Überlast","unavailable":"Nicht verfügbar","overload_alert":"Leistung über der vertraglichen Leistung ({n} kVA)","power":"Leistung","today":"Heute","index":"Zählerstand","cost":"Kosten","tariff":"Tarif","l1":"L1","l2":"L2","l3":"L3","import_t1":"Bezug T1","import_t2":"Bezug T2","export_t1":"Einspeisung T1","export_t2":"Einspeisung T2","export":"Einspeisung","peak":"Spitze (Monat)","avg":"Durchschnittslast","voltage":"Spannung","current":"Strom","battery":"Batterien","breaker_output":"Ausgang","on":"An","off":"Aus","unknown":"Unbekannt","view":"Ansicht","v_front":"Vorne","v_side":"Seite"},"es":{"fm_measured_power":"Potencia activa medida","fm_consumed":"Energía consumida","fm_produced":"Energía producida","fm_unknown":"Desconocido","name":"Contador eléctrico","idle":"Sin consumo","consuming":"Consumiendo","overload":"Sobrecarga","unavailable":"No disponible","overload_alert":"Potencia por encima de la contratada ({n} kVA)","power":"Potencia","today":"Hoy","index":"Índice","cost":"Coste","tariff":"Tarifa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Consumo T1","import_t2":"Consumo T2","export_t1":"Vertido T1","export_t2":"Vertido T2","export":"Vertido","peak":"Pico (mes)","avg":"Demanda media","voltage":"Tensión","current":"Corriente","battery":"Baterías","breaker_output":"Salida","on":"Encendido","off":"Apagado","unknown":"Desconocido","view":"Vista","v_front":"Frente","v_side":"Lateral"},"fr":{"fm_measured_power":"Puissance active mesurée","fm_consumed":"Énergie consommée","fm_produced":"Énergie produite","fm_unknown":"Inconnu","name":"Compteur électrique","idle":"Pas de consommation","consuming":"Consommation en cours","overload":"Dépassement","unavailable":"Indisponible","overload_alert":"Puissance supérieure à la puissance souscrite ({n} kVA)","power":"Puissance","today":"Aujourd'hui","index":"Index","cost":"Coût","tariff":"Tarif","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Export T1","export_t2":"Export T2","export":"Export","peak":"Pointe du mois","avg":"Demande moyenne","voltage":"Tension","current":"Courant","battery":"Batteries","breaker_output":"Sortie","on":"Marche","off":"Arrêt","unknown":"Inconnu","view":"Vue","v_front":"Face","v_side":"Côté"},"hu":{"fm_measured_power":"Mért hatásos teljesítmény","fm_consumed":"Fogyasztott energia","fm_produced":"Termelt energia","fm_unknown":"Ismeretlen","name":"Villanyóra","idle":"Nincs fogyasztás","consuming":"Fogyaszt","overload":"Túlterhelés","unavailable":"Nem elérhető","overload_alert":"Teljesítmény az előfizetett felett ({n} kVA)","power":"Teljesítmény","today":"Ma","index":"Index","cost":"Költség","tariff":"Tarifa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Export T1","export_t2":"Export T2","export":"Export","peak":"Havi csúcs","avg":"Átlagos igény","voltage":"Feszültség","current":"Áram","battery":"Akkumulátorok","breaker_output":"Kimenet","on":"Be","off":"Ki","unknown":"Ismeretlen","view":"Nézet","v_front":"Elölről","v_side":"Oldalról"},"it":{"fm_measured_power":"Potenza attiva misurata","fm_consumed":"Energia consumata","fm_produced":"Energia prodotta","fm_unknown":"Sconosciuto","name":"Contatore elettrico","idle":"Nessun consumo","consuming":"In consumo","overload":"Sovraccarico","unavailable":"Non disponibile","overload_alert":"Potenza superiore a quella impegnata ({n} kVA)","power":"Potenza","today":"Oggi","index":"Indice","cost":"Costo","tariff":"Tariffa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Prelievo F1","import_t2":"Prelievo F2","export_t1":"Immissione F1","export_t2":"Immissione F2","export":"Immissione","peak":"Picco (mese)","avg":"Potenza media","voltage":"Tensione","current":"Corrente","battery":"Batterie","breaker_output":"Uscita","on":"Acceso","off":"Spento","unknown":"Sconosciuto","view":"Vista","v_front":"Fronte","v_side":"Lato"},"nb":{"fm_measured_power":"Målt aktiv effekt","fm_consumed":"Forbrukt energi","fm_produced":"Produsert energi","fm_unknown":"Ukjent","name":"Strømmåler","idle":"Ikke noe forbruk","consuming":"Forbruk pågår","overload":"Overbelastning","unavailable":"Utilgjengelig","overload_alert":"Effekt over abonnert effekt ({n} kVA)","power":"Effekt","today":"I dag","index":"Målerstand","cost":"Kostnad","tariff":"Tariff","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Eksport T1","export_t2":"Eksport T2","export":"Eksport","peak":"Topp (måned)","avg":"Gjennomsnittlig effektuttak","voltage":"Spenning","current":"Strøm","battery":"Batterier","breaker_output":"Utgang","on":"På","off":"Av","unknown":"Ukjent","view":"Visning","v_front":"Forfra","v_side":"Fra siden"},"nl":{"fm_measured_power":"Gemeten actief vermogen","fm_consumed":"Verbruikte energie","fm_produced":"Geproduceerde energie","fm_unknown":"Onbekend","name":"Elektriciteitsmeter","idle":"Geen verbruik","consuming":"Verbruik bezig","overload":"Overbelasting","unavailable":"Niet beschikbaar","overload_alert":"Vermogen boven het gecontracteerde vermogen ({n} kVA)","power":"Vermogen","today":"Vandaag","index":"Meterstand","cost":"Kosten","tariff":"Tarief","l1":"L1","l2":"L2","l3":"L3","import_t1":"Afname T1","import_t2":"Afname T2","export_t1":"Teruglevering T1","export_t2":"Teruglevering T2","export":"Teruglevering","peak":"Piek (maand)","avg":"Gemiddelde vraag","voltage":"Spanning","current":"Stroom","battery":"Batterijen","breaker_output":"Uitgang","on":"Aan","off":"Uit","unknown":"Onbekend","view":"Aanzicht","v_front":"Voorkant","v_side":"Zijkant"},"pl":{"fm_measured_power":"Zmierzona moc czynna","fm_consumed":"Zużyta energia","fm_produced":"Wyprodukowana energia","fm_unknown":"Nieznany","name":"Licznik energii elektrycznej","idle":"Brak przepływu","consuming":"Pobór","overload":"Przeciążenie","unavailable":"Niedostępny","overload_alert":"Moc powyżej mocy umownej ({n} kVA)","power":"Moc","today":"Dzisiaj","index":"Indeks","cost":"Koszt","tariff":"Taryfa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Pobór T1","import_t2":"Pobór T2","export_t1":"Oddawanie T1","export_t2":"Oddawanie T2","export":"Oddawanie","peak":"Szczyt (miesiąc)","avg":"Średnie zapotrzebowanie","voltage":"Napięcie","current":"Prąd","battery":"Baterie","breaker_output":"Wyjście","on":"Włączony","off":"Wyłączony","unknown":"Nieznany","view":"Widok","v_front":"Przód","v_side":"Bok"},"pt-BR":{"fm_measured_power":"Potência ativa medida","fm_consumed":"Energia consumida","fm_produced":"Energia produzida","fm_unknown":"Desconhecido","name":"Medidor de energia","idle":"Sem consumo","consuming":"Consumindo","overload":"Sobrecarga","unavailable":"Indisponível","overload_alert":"Potência acima da demanda contratada ({n} kVA)","power":"Potência","today":"Hoje","index":"Leitura","cost":"Custo","tariff":"Tarifa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Importação T1","import_t2":"Importação T2","export_t1":"Exportação T1","export_t2":"Exportação T2","export":"Exportação","peak":"Máxima (mês)","avg":"Demanda média","voltage":"Tensão","current":"Corrente","battery":"Baterias","breaker_output":"Saída","on":"Ligado","off":"Desligado","unknown":"Desconhecido","view":"Vista","v_front":"Frente","v_side":"Lateral"},"pt-PT":{"fm_measured_power":"Potência ativa medida","fm_consumed":"Energia consumida","fm_produced":"Energia produzida","fm_unknown":"Desconhecido","name":"Contador elétrico","idle":"Sem consumo","consuming":"A consumir","overload":"Sobrecarga","unavailable":"Indisponível","overload_alert":"Potência acima da potência contratada ({n} kVA)","power":"Potência","today":"Hoje","index":"Índice","cost":"Custo","tariff":"Tarifa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Importação T1","import_t2":"Importação T2","export_t1":"Exportação T1","export_t2":"Exportação T2","export":"Exportação","peak":"Máximo (mês)","avg":"Potência média","voltage":"Tensão","current":"Corrente","battery":"Baterias","breaker_output":"Saída","on":"Ligado","off":"Desligado","unknown":"Desconhecido","view":"Vista","v_front":"Frente","v_side":"Lado"},"ro":{"fm_measured_power":"Putere activă măsurată","fm_consumed":"Energie consumată","fm_produced":"Energie produsă","fm_unknown":"Necunoscut","name":"Contor electric","idle":"Fără consum","consuming":"Consum în curs","overload":"Suprasarcină","unavailable":"Indisponibil","overload_alert":"Putere peste puterea abonată ({n} kVA)","power":"Putere","today":"Azi","index":"Index","cost":"Cost","tariff":"Tarif","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Export T1","export_t2":"Export T2","export":"Export","peak":"Vârf (lună)","avg":"Putere medie","voltage":"Tensiune","current":"Curent","battery":"Baterii","breaker_output":"Ieșire","on":"Pornit","off":"Oprit","unknown":"Necunoscut","view":"Vedere","v_front":"Față","v_side":"Lateral"},"ru":{"fm_measured_power":"Измеренная активная мощность","fm_consumed":"Потреблённая энергия","fm_produced":"Произведённая энергия","fm_unknown":"Неизвестно","name":"Электросчётчик","idle":"Нет расхода","consuming":"Идёт потребление","overload":"Перегрузка","unavailable":"Недоступно","overload_alert":"Мощность выше заявленной ({n} кВА)","power":"Мощность","today":"Сегодня","index":"Показания","cost":"Стоимость","tariff":"Тариф","l1":"L1","l2":"L2","l3":"L3","import_t1":"Потребление Т1","import_t2":"Потребление Т2","export_t1":"Отдача Т1","export_t2":"Отдача Т2","export":"Отдача","peak":"Пик (месяц)","avg":"Средняя мощность","voltage":"Напряжение","current":"Сила тока","battery":"Батареи","breaker_output":"Выход","on":"Вкл","off":"Выкл","unknown":"Неизвестно","view":"Вид","v_front":"Спереди","v_side":"Сбоку"},"sr":{"fm_measured_power":"Измерена активна снага","fm_consumed":"Потрошена енергија","fm_produced":"Произведена енергија","fm_unknown":"Непознато","name":"Електрично бројило","idle":"Нема протока","consuming":"Троши","overload":"Преоптерећење","unavailable":"Недоступно","overload_alert":"Снага је изнад уговорене ({n} kVA)","power":"Снага","today":"Данас","index":"Стање бројила","cost":"Трошак","tariff":"Тарифа","l1":"L1","l2":"L2","l3":"L3","import_t1":"Преузимање T1","import_t2":"Преузимање T2","export_t1":"Предаја T1","export_t2":"Предаја T2","export":"Предаја","peak":"Вршна (месец)","avg":"Просечна потражња","voltage":"Напон","current":"Струја","battery":"Батерије","breaker_output":"Излаз","on":"Укључено","off":"Искључено","unknown":"Непознато","view":"Поглед","v_front":"Спреда","v_side":"Са стране"},"sr-Latn":{"fm_measured_power":"Izmerena aktivna snaga","fm_consumed":"Potrošena energija","fm_produced":"Proizvedena energija","fm_unknown":"Nepoznato","name":"Električno brojilo","idle":"Nema protoka","consuming":"Troši","overload":"Preopterećenje","unavailable":"Nedostupno","overload_alert":"Snaga je iznad ugovorene ({n} kVA)","power":"Snaga","today":"Danas","index":"Stanje brojila","cost":"Trošak","tariff":"Tarifa","l1":"L1","l2":"L2","l3":"L3","import_t1":"Preuzimanje T1","import_t2":"Preuzimanje T2","export_t1":"Predaja T1","export_t2":"Predaja T2","export":"Predaja","peak":"Vršna (mesec)","avg":"Prosečna potražnja","voltage":"Napon","current":"Struja","battery":"Baterije","breaker_output":"Izlaz","on":"Uključeno","off":"Isključeno","unknown":"Nepoznato","view":"Pogled","v_front":"Spreda","v_side":"Sa strane"},"sv":{"fm_measured_power":"Uppmätt aktiv effekt","fm_consumed":"Förbrukad energi","fm_produced":"Producerad energi","fm_unknown":"Okänd","name":"Elmätare","idle":"Ingen förbrukning","consuming":"Förbrukar","overload":"Överbelastning","unavailable":"Otillgänglig","overload_alert":"Effekten överstiger abonnerad effekt ({n} kVA)","power":"Effekt","today":"Idag","index":"Index","cost":"Kostnad","tariff":"Tariff","l1":"L1","l2":"L2","l3":"L3","import_t1":"Import T1","import_t2":"Import T2","export_t1":"Export T1","export_t2":"Export T2","export":"Export","peak":"Topp (månad)","avg":"Medeleffekt","voltage":"Spänning","current":"Ström","battery":"Batterier","breaker_output":"Utgång","on":"På","off":"Av","unknown":"Okänd","view":"Vy","v_front":"Framifrån","v_side":"Från sidan"},"tr":{"fm_measured_power":"Ölçülen aktif güç","fm_consumed":"Tüketilen enerji","fm_produced":"Üretilen enerji","fm_unknown":"Bilinmiyor","name":"Elektrik sayacı","idle":"Akış yok","consuming":"Tüketiyor","overload":"Aşırı yük","unavailable":"Kullanılamıyor","overload_alert":"Güç abone gücünün ({n} kVA) üzerinde","power":"Güç","today":"Bugün","index":"Endeks","cost":"Maliyet","tariff":"Tarife","l1":"L1","l2":"L2","l3":"L3","import_t1":"Tüketim T1","import_t2":"Tüketim T2","export_t1":"Üretim T1","export_t2":"Üretim T2","export":"Üretim","peak":"Tepe (aylık)","avg":"Ortalama talep","voltage":"Gerilim","current":"Akım","battery":"Piller","breaker_output":"Çıkış","on":"Açık","off":"Kapalı","unknown":"Bilinmiyor","view":"Görünüm","v_front":"Önden","v_side":"Yandan"},"uk":{"fm_measured_power":"Виміряна активна потужність","fm_consumed":"Спожита енергія","fm_produced":"Вироблена енергія","fm_unknown":"Невідомо","name":"Лічильник електроенергії","idle":"Немає потоку","consuming":"Споживає","overload":"Перевантаження","unavailable":"Недоступно","overload_alert":"Потужність перевищує дозволену ({n} кВА)","power":"Потужність","today":"Сьогодні","index":"Показання","cost":"Вартість","tariff":"Тариф","l1":"L1","l2":"L2","l3":"L3","import_t1":"Імпорт Т1","import_t2":"Імпорт Т2","export_t1":"Експорт Т1","export_t2":"Експорт Т2","export":"Експорт","peak":"Пік (місяць)","avg":"Середня потужність","voltage":"Напруга","current":"Струм","battery":"Батареї","breaker_output":"Вихід","on":"Увімк","off":"Вимк","unknown":"Невідомо","view":"Вигляд","v_front":"Спереду","v_side":"Збоку"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr

  // conversion en W (puissance) et en kWh (énergie) selon l'unité du capteur
  const PWR = { w: 1, kw: 1000, mw: 1e6, va: 1, kva: 1000 };
  const NRG = { wh: 1 / 1000, kwh: 1, mwh: 1000 };

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--em-on:var(--appliance-power-color,#f5a623);--em-alert:var(--appliance-alert-color,#db4437);--spd:2s}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.consuming .badge{background:color-mix(in srgb,var(--em-on) 22%,transparent);color:var(--em-on)}
.overload .badge{background:color-mix(in srgb,var(--em-alert) 22%,transparent);color:var(--em-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--em-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(230px * var(--illus-scale,1));height:auto;margin:2px auto 0;cursor:pointer}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(68px,1fr));gap:6px;margin-top:6px}
/* illustration_position: left | right : dessin sur un côté, toutes les tuiles de l'autre côté en 2 colonnes serrées (cartes à nombreuses tuiles : tarifs, tension…) */
:host([illus-pos]) ha-card{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:8px;row-gap:0;align-items:start}
:host([illus-pos]) .head{grid-column:1/-1;grid-row:1}
:host([illus-pos]) svg{grid-row:2;align-self:start;justify-self:center;margin:6px 0 0;width:100%}
:host([illus-pos="left"]) svg{grid-column:1}:host([illus-pos="right"]) svg{grid-column:2}
:host([illus-pos]) .tiles{grid-row:2;margin-top:6px;grid-template-columns:repeat(2,minmax(0,1fr));align-content:start}
:host([illus-pos="left"]) .tiles{grid-column:2}:host([illus-pos="right"]) .tiles{grid-column:1}
:host([illus-pos]) .alert{grid-column:1/-1;grid-row:3;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}.tile.bad .v{color:var(--em-alert)}
.measured[data-output="on"] .badge{background:color-mix(in srgb,var(--appliance-ok-color,#43a047) 18%,transparent)}
.measured .badge{transition:background-color .32s,color .32s}
.measured.flow .badge{background:color-mix(in srgb,var(--em-on) 20%,transparent);color:var(--primary-text-color)}
.measured .tiles{grid-template-columns:repeat(2,minmax(0,1fr))}
.measured.compact{display:grid;grid-template-columns:42% 1fr;gap:4px;align-content:center}
.measured.compact .head{grid-column:1/-1}
.measured.compact svg{align-self:center;width:100%;grid-column:1;grid-row:2}
.measured.compact .tiles{grid-column:2;grid-row:2;gap:3px}
.measured.compact .tile{padding:4px 1px}
.measured.compact .v{font-size:12px}
.measured.compact .l ha-icon{display:none}
/* Narrow, auto-height cards must retain readable physical front geometry. */
:host{container-type:inline-size}
@container(max-width:220px){
ha-card.measured.compact{display:flex;flex-direction:column;align-content:normal;align-items:stretch;height:auto;gap:4px}
ha-card.measured.compact svg{grid-area:auto;flex:none;align-self:center;width:100%;height:auto;max-height:none;min-height:0;margin:2px auto 0}
ha-card.measured.compact .tiles{grid-area:auto;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px;width:100%;margin-top:4px}
ha-card.measured.compact .tile{padding:4px 2px}
}

.measured.noanim .badge,.measured:not([data-state="reading"]) .badge{transition:none}
@media(prefers-reduced-motion:reduce){.measured[data-output="on"] .badge{background:color-mix(in srgb,var(--appliance-ok-color,#43a047) 18%,transparent)}
.measured .badge{transition:none}}
/* ---- illustration ---- */
.em-disc{transform-box:fill-box;transform-origin:50% 50%}
.consuming .em-disc,.overload .em-disc{animation:emrot var(--spd) linear infinite}
.em-led{fill:#5b1a1a;transition:fill .3s}
.consuming .em-led,.overload .em-led{fill:#ff3b30;animation:emled calc(var(--spd) * .5) steps(1) infinite}
.em-bolt{fill:#ffc107;opacity:.25;transition:opacity .4s}
.consuming .em-bolt{opacity:1;animation:emglow 1.4s ease-in-out infinite alternate}
.overload .em-bolt{fill:#e53935;opacity:1;animation:emblink 1s ease-in-out infinite}
.unavailable svg{filter:grayscale(.7) opacity(.7)}
.p1 svg{max-width:calc(150px * var(--illus-scale,1))}
.p1-lcd{font-family:ui-monospace,Menlo,Consolas,monospace;font-weight:700;fill:#0f2610}
.p1-lcdbg{fill:url(#p1g)}.p1-glow{fill:#c8ff9a;opacity:0}
.consuming .p1-glow,.overload .p1-glow{animation:p1glow 3s ease-in-out infinite}
.p1-seg{fill:#0f2610;opacity:.1;transition:opacity .3s}.p1-seg.on{opacity:.95}
.p1-hl{fill:rgba(140,224,90,.3);stroke:#39a826;stroke-width:.7;opacity:0;transition:opacity .4s}.p1-hl.on{opacity:1}
.p1-arrow{fill:#0f2610;opacity:0}.consuming .p1-arrow{opacity:.9;animation:emled 1.2s steps(1) infinite}
@keyframes p1glow{50%{opacity:.18}}
.noanim .em-disc,.noanim .em-led,.noanim .em-bolt,.noanim .p1-glow,.noanim .p1-arrow{animation:none}
@keyframes emrot{to{transform:rotate(360deg)}}
@keyframes emled{50%{fill:#5b1a1a}}
@keyframes emglow{to{opacity:.55}}
@keyframes emblink{50%{opacity:.3}}
`;

  const WAVE_METERS=Object.freeze({"shelly_wave_pm_mini":{"label":"Wave PM Mini","type":"meter","shape":"mini","case":"#d7dadd","pm":true,"channels":0,"n":4,"codes":["QMEM-0A1PC16EU","QMEM-0A1PC16US","QMEM-0A1PC16AU"],"lr":false},"shelly_wave_pm_mini_lr":{"label":"Wave PM Mini LR","type":"meter","shape":"mini","case":"#d7dadd","pm":true,"channels":0,"n":4,"codes":["QTEM-0A1PC16EU","QTEM-0A1PC16US"],"lr":false}});
  const waveMeter=c=>{const k=String(c?.model||"").toLowerCase();return Object.hasOwn(WAVE_METERS,k)?WAVE_METERS[k]:Object.values(WAVE_METERS).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};
  // Physically front-on, not an electrical diagram. The surrounding indicator is card telemetry,
  // not the printed LEDs or relay contacts. Regional aliases are documented separately.
  const wrModuleArt=(m,cx=84,cy=75,maxH=112)=>{
    const mini=m.shape==='mini',pro=m.shape==='pro'||m.shape==='pro3',wide=m.shape==='pro3',compact=m.shape==='compact',h=pro?maxH:mini?maxH*.71:maxH*.81,w=pro?h*(wide?53/96:19/94):h*(mini?35/29:42/37),x=cx-w/2,y=cy-h/2;
    const color=m.case,dark=color==='#222426'||color==='#282b2d'||color==='#4a4d50';
    const rect=(x,y,w,h,r,fill,stroke='none')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width=".55"/>';
    const text=(x,y,t,sz,fill)=>'<text x="'+x+'" y="'+y+'" fill="'+fill+'" text-anchor="middle" font-size="'+sz+'">'+t+'</text>';
    const screws=(start,yy,ww,n)=>Array.from({length:n},(_,i)=>{const sx=start+(i+.5)*ww/n,r=Math.min(3.7,ww/n*.32);return '<circle cx="'+sx+'" cy="'+yy+'" r="'+r+'" fill="#d5d8d9" stroke="#73787c" stroke-width=".5"/><path d="M'+(sx-r*.65)+' '+(yy-r*.45)+'l'+(r*1.3)+' '+(r*.9)+'" stroke="#7a7f82" stroke-width=".65"/>';}).join('');
    let art='';
    if(pro){
      const n=wide?6:2,terminalW=w*.86;
      if(m.lr)art+='<path d="M'+x+' '+(y+h*.36)+'q-8 -3 -9 -11v-23" fill="none" stroke="#383c41" stroke-width="1.7" stroke-linecap="round"/>';
      art+=rect(x,y,w,h,1.7,color,'#64696d')+rect(x+w*.07,y+1,terminalW,h*.14,1,'#38945e','#3c4b45')+screws(x+w*.07,y+h*.07,terminalW,n)+rect(x+w*.07,y+h*.86,terminalW,h*.13,1,'#2f8856','#535d55')+screws(x+w*.07,y+h*.92,terminalW,wide?6:2)+rect(x+w*.05,y+h*.23,w*.9,h*.58,1,dark?'#24272a':color,'#60656b');
      art+=text(cx,y+h*.53,'Shelly',wide?10:6.3,'#e5e8ea')+text(cx,y+h*.60,m.label.includes('3')?'Pro 3':m.label.includes('2PM')?'2PM':m.label.includes('1PM')?'1PM':m.label.includes('Shutter')?'Shutter':m.label.includes('Pro 2')?'Pro 2':'Pro 1',wide?6:4,'#e2e6e7');
      art+=Array.from({length:m.channels||1},(_,i)=>'<circle cx="'+(cx+(i-(Math.max(m.channels,1)-1)/2)*Math.min(10,w*.2))+'" cy="'+(y+h*.34)+'" r="1.0" fill="#5e6368"/>').join('');
      art+='<circle cx="'+cx+'" cy="'+(y+h*.72)+'" r="'+(wide?3.5:2.8)+'" fill="#555a5e" stroke="#777c80" stroke-width=".5"/>';
    }else{
      art=(compact?'<path d="M'+x+' '+y+'H'+(x+w)+'V'+(y+h*.76)+'L'+(x+w*.78)+' '+(y+h)+'H'+(x+w*.22)+'L'+x+' '+(y+h*.76)+'Z" fill="'+color+'" stroke="#626c74" stroke-width=".8"/>':rect(x,y,w,h,4,color,'#7a848d'));
      art+=rect(x+3,y+3,w-6,h*.20,2,'#e9ebeb','#a1a7ab')+screws(x+5,y+3+h*.1,w-10,m.n);
      art+=text(cx,y+h*.46,m.label.replace(/^Wave /,'').replace(/ \(mesh\/LR\)/,''),Math.min(7,w*.082),color==='#d7dadd'?'#343b41':'#f7f7f7');
      art+=text(cx,y+h*.72,'Shelly',Math.min(13,w*.15),color==='#d7dadd'?'#343b41':'#f7f7f7');
      art+='<path d="M'+(x+4)+' '+(y+h*.29)+'H'+(x+w-4)+'" fill="none" stroke="#fff" stroke-opacity=".27" stroke-width=".7"/>';
    }
    return art;
  };

  const waveMeterVal=(s,cls,units)=>{const a=s?.attributes||{},raw=String(s?.state??'');if(!s||!String(s.entity_id||'').startsWith('sensor.')||(a.device_class&&a.device_class!==cls)||!Object.hasOwn(units,a.unit_of_measurement)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][-+]?\d+)?$/.test(raw))return NaN;const n=Number(raw)*units[a.unit_of_measurement];return Number.isFinite(n)&&(cls==='power'||n>=0)?n:NaN;};
  const WAVE_METER_CSS=`
svg.wave-meter{max-width:calc(170px * var(--illus-scale,1));display:block;margin:auto}
.wave-meter-active{opacity:0;fill:var(--appliance-ok-color,#43a047);transition:opacity .35s}.consuming .wave-meter-active,.overload .wave-meter-active{opacity:1}
.wave-meter-base{fill:#8d959e;opacity:.55}.unavailable .wave-meter-base{opacity:.25}
.noanim .wave-meter *,.unavailable .wave-meter *{transition:none!important;animation:none!important}
@media(prefers-reduced-motion:reduce){.wave-meter *{transition:none!important;animation:none!important}}
`;
  const waveMeterArt=(m,label)=>'<svg class="wave-meter" viewBox="0 0 168 160" role="img" data-view="front" data-model="'+m.label+'" data-order-codes="'+m.codes.join(' ')+'" aria-label="'+esc(label)+'">'+wrModuleArt(m)+'<rect class="wave-meter-base" x="67" y="143" width="34" height="4" rx="2"/><rect class="wave-meter-active" x="67" y="143" width="34" height="4" rx="2"/></svg>';

  const SVG = (label) => `<svg viewBox="0 18 120 108" role="img" aria-label="${esc(label)}"><defs>
    <radialGradient id="emsh"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>
    <linearGradient id="embody" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#fdfdfd"/><stop offset=".6" stop-color="#dfe4ea"/><stop offset="1" stop-color="#aeb6bf"/></linearGradient>
    <radialGradient id="emdisc" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#9aa4ae"/></radialGradient>
    <radialGradient id="emglass" cx=".35" cy=".25" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset=".5" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
    <ellipse cx="60" cy="122" rx="44" ry="4.5" fill="url(#emsh)"/>
    <!-- bornes -->
    <rect x="34" y="112" width="8" height="8" rx="1.5" fill="#6d7680"/><rect x="56" y="112" width="8" height="8" rx="1.5" fill="#6d7680"/><rect x="78" y="112" width="8" height="8" rx="1.5" fill="#6d7680"/>
    <!-- boîtier -->
    <rect x="22" y="22" width="76" height="92" rx="10" fill="url(#embody)" stroke="#8a929b" stroke-width="1"/>
    <!-- totalisateur kWh : 5 chiffres + 1 décimale -->
    <rect x="32" y="30" width="56" height="14" rx="2.5" fill="#20252b"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${34 + i * 8.2}" y="32" width="7.4" height="10" fill="#111"/><text class="em-d" x="${(37.7 + i * 8.2).toFixed(1)}" y="40" text-anchor="middle" font-size="8" fill="#fff" font-family="monospace" font-weight="700">0</text>`).join('')}
    <rect x="75.4" y="32" width="7.4" height="10" fill="#b71c1c"/><text class="em-l" x="79.1" y="40" text-anchor="middle" font-size="8" fill="#fff" font-family="monospace" font-weight="700">0</text>
    <text x="85" y="40.5" font-size="4" fill="#fff" font-family="sans-serif">kWh</text>
    <!-- fenêtre du disque -->
    <circle cx="60" cy="72" r="22" fill="#2b3138"/><circle cx="60" cy="72" r="19" fill="url(#emdisc)"/>
    <g class="em-disc"><circle cx="60" cy="72" r="19" fill="none"/><path d="M60 72V54" stroke="#d32f2f" stroke-width="3" stroke-linecap="round"/><circle cx="60" cy="72" r="2.2" fill="#6d7680"/></g>
    <circle cx="60" cy="72" r="19" fill="url(#emglass)"/>
    <!-- éclair et LED d'impulsion -->
    <path class="em-bolt" d="M32 86l7-10h-4.5l3-9-8 11h4.5z"/>
    <circle class="em-led" cx="88" cy="94" r="3.2" stroke="#7a1313" stroke-width=".6"/>
    <text x="60" y="106" text-anchor="middle" font-size="5" fill="#6d7680" font-family="sans-serif" font-weight="700" letter-spacing=".8">1 imp/Wh</text>
  </svg>`;

  const P1_IMG = window.__acImg("electric-meter",0);
  const MODELS = { sagemcom_xs212: 'p1', sagemcom: 'p1', xs212: 'p1', siconia: 'p1', p1: 'p1',
    landis_gyr_e360_3p: 'e360', landis_gyr_e360: 'e360', landisgyre3603p: 'e360', landisgyre360: 'e360', e360_3p: 'e360', e3603p: 'e360', e360: 'e360', landisgyr: 'e360', landis: 'e360' };
  // compteur belge (photo 276 × 420) : l'écran LCD vert est recouvert par notre propre texte, la LED d'impulsion clignote
  const SVG_P1 = (label) => `<svg viewBox="0 0 276 420" role="img" aria-label="${esc(label)}"><defs>
    <linearGradient id="p1g" x1="0" x2="1"><stop offset="0" stop-color="#4f9150"/><stop offset="1" stop-color="#46893f"/></linearGradient></defs>
    <image href="${P1_IMG}" x="0" y="0" width="276" height="420"/>
    <rect class="p1-lcdbg" x="80" y="47" width="119" height="49" rx="2"/><rect class="p1-glow" x="80" y="47" width="119" height="49" rx="2"/>
    <text class="p1-lcd" id="p1l1" x="84" y="66" font-size="19">1.8.0</text>
    <text class="p1-lcd" id="p1l2" x="84" y="90" font-size="19" textLength="106" lengthAdjust="spacingAndGlyphs"></text>
    <path class="p1-arrow" d="M188 52l5 7h-10z"/>
    <circle class="em-led" cx="208" cy="55" r="4.2" stroke="#7a1313" stroke-width=".8"/>
  </svg>`;

  // compteur belge Landis+Gyr E360-3P (photo 276 × 391, #559) : l'écran LCD est recouvert par notre texte (même défilement que le XS212),
  // indicateurs P- / P+ (export / import) et L1 L2 L3 allumés selon le flux, tarif actif (1.8.1 / 1.8.2 import, 2.8.1 / 2.8.2 export) encadré
  const E360_IMG = window.__acImg("electric-meter",1);
  const SVG_E360 = (label) => `<svg viewBox="0 0 276 390.6" role="img" aria-label="${esc(label)}"><defs>
    <linearGradient id="p1g" x1="0" x2="1"><stop offset="0" stop-color="#4f9150"/><stop offset="1" stop-color="#46893f"/></linearGradient></defs>
    <image href="${E360_IMG}" x="0" y="0" width="276" height="390.6"/>
    <rect class="p1-hl" id="hl181" x="123.4" y="15.4" width="22.0" height="7.0" rx="1.2"/><rect class="p1-hl" id="hl182" x="123.4" y="21.7" width="22.0" height="7.0" rx="1.2"/><rect class="p1-hl" id="hl281" x="149.6" y="15.4" width="22.8" height="7.0" rx="1.2"/><rect class="p1-hl" id="hl282" x="149.6" y="21.7" width="22.8" height="7.0" rx="1.2"/>
    <rect class="p1-lcdbg" x="90.3" y="46.8" width="99.2" height="41.3" rx="1.5"/><rect class="p1-glow" x="90.3" y="46.8" width="99.2" height="41.3" rx="1.5"/>
    <text class="p1-lcd" id="p1l1" x="94.3" y="61.8" font-size="12">1.8.0</text>
    <text class="p1-lcd" id="p1l2" x="94.3" y="77.8" font-size="15" textLength="77.2" lengthAdjust="spacingAndGlyphs"></text>
    <circle class="p1-seg" id="segL1" cx="100.8" cy="83.9" r="1.3"/><circle class="p1-seg" id="segL2" cx="106.6" cy="83.9" r="1.3"/><circle class="p1-seg" id="segL3" cx="112.9" cy="83.9" r="1.3"/><path class="p1-seg" id="segPm" d="M116.60000000000001 82.2h4.2l-2.1 3.4z"/><path class="p1-seg" id="segPp" d="M123.5 85.60000000000001h4.2l-2.1 -3.4z"/><circle class="p1-seg" id="segDay" cx="185.4" cy="52.0" r="1.9"/><path class="p1-seg" id="segNight" d="M179.9 50.0a2.3 2.3 0 1 0 2.2 3.8a1.8 1.8 0 1 1 -2.2 -3.8z"/>
    <circle class="em-led" cx="226.7" cy="63.9" r="2.6" stroke="#7a1313" stroke-width=".5"/>
  </svg>`;

  // Verified Fronius individual meters. Four DIN-module legacy unit, two/three-module TS,
  // one/two/three-phase labels are hardware choices, never a live wiring/relay indication.
  const FM_MODELS={
    fronius_meter_63a_1:{label:'Fronius Smart Meter 63A-1',w:93,phases:1,style:'legacy1',mark:''},
    fronius_meter_63a_3:{label:'Fronius Smart Meter 63A-3',w:186,phases:3,style:'legacy3',mark:''},
    fronius_meter_ts_100a_1:{label:'Fronius Smart Meter TS 100A-1',w:93,phases:1,style:'ts',mark:'100A-1'},
    fronius_meter_ts_65a_3:{label:'Fronius Smart Meter TS 65A-3',w:140,phases:3,style:'ts',mark:'65A-3'},
    fronius_meter_ts_5ka_3:{label:'Fronius Smart Meter TS 5kA-3',w:140,phases:3,style:'ts',mark:'5kA-3'},
  };
  const fmArt=m=>{
    const x=(300-m.w)/2,w=m.w,lag=m.style.startsWith('legacy'),one=m.style==='legacy1',mid=lag?86:83,h=lag?112:139,screenX=x+8,screenW=w-(lag&&!one?51:21),screenH=lag?48:m.phases===1?95:82,screenY=mid+19;
    return `<svg class="fm-portrait" viewBox="0 0 300 290" role="img" aria-label="${esc(m.label)}">
      <defs>
        <linearGradient id="fm-body" x2="1" y2="1"><stop stop-color="#fafafa"/><stop offset=".35" stop-color="#efefeb"/><stop offset="1" stop-color="#c6c9c9"/></linearGradient>
        <linearGradient id="fm-face" x2="1" y2="1"><stop stop-color="#363c3d"/><stop offset=".6" stop-color="#202526"/><stop offset="1" stop-color="#11191a"/></linearGradient>
        <linearGradient id="fm-screen" x2="1" y2="1"><stop stop-color="${lag?'#73867e':'#41606a'}"/><stop offset="1" stop-color="${lag?'#4c655a':'#253b42'}"/></linearGradient>
        <linearGradient id="fm-lip" x2="0" y2="1"><stop stop-color="#ffffff"/><stop offset="1" stop-color="#c1c4c3"/></linearGradient>
      </defs>
      <ellipse cx="150" cy="270" rx="${w*.57}" ry="9" fill="#17242e" opacity=".13"/>
      <rect x="${x+6}" y="13" width="${w-12}" height="254" rx="3" fill="#b7bcbd"/>
      <rect x="${x}" y="11" width="${w}" height="250" rx="3" fill="url(#fm-body)" stroke="#a4a9a9"/>
      <rect x="${x+4}" y="16" width="${w-8}" height="54" rx="2" fill="url(#fm-lip)" stroke="#d6d8d5"/>
      <path d="M${x+7} 36h${w-14}v31H${x+7}Z" fill="#e5e6e2" stroke="#bfc1be" stroke-width=".7"/>
      <path d="M${x+w*.3} 38v-6m${w*.4} 6v-6" stroke="#aaaead" stroke-width="1.7" stroke-linecap="round"/>
      <rect x="${x+1}" y="${mid-5}" width="${w-2}" height="${h+10}" rx="3" fill="#dfe1dd" stroke="#8e9596"/>
      <rect x="${x+5}" y="${mid}" width="${w-10}" height="${h}" rx="2" fill="url(#fm-face)"/>
      <path d="M${x+7} ${mid+3}h${w-14}" stroke="#fff" opacity=".38" stroke-width="1.2"/>
      <text x="150" y="${mid+12}" font-family="Arial,sans-serif" font-size="${m.phases===1?7.8:9}" fill="#cbd0cf" text-anchor="middle" font-weight="700">SMART METER</text>
      <rect x="${screenX}" y="${screenY}" width="${screenW}" height="${screenH}" rx="1" fill="url(#fm-screen)" stroke="#839b9d" stroke-width=".75"/>
      <path d="M${screenX+2} ${screenY+2}h${screenW-4}v6H${screenX+2}Z" fill="#e9f7f8" opacity=".12"/>
      ${!lag?`<g transform="translate(${screenX+3} ${screenY+screenH-8})" fill="#29475c" stroke="#91abb4" stroke-width=".5"><rect width="${(screenW-8)/3}" height="6"/><rect x="${(screenW-8)/3+1}" width="${(screenW-8)/3}" height="6"/><rect x="${2*(screenW-8)/3+2}" width="${(screenW-8)/3}" height="6"/></g><text x="${x+w-11}" y="${mid+h-26}" transform="rotate(-90 ${x+w-11} ${mid+h-26})" font-family="Arial,sans-serif" font-size="7" fill="#b8c0c0">${m.mark}</text>`:one?`<circle cx="${x+w-19}" cy="${mid+h-18}" r="10" fill="#7d8584" stroke="#e2e6dd"/><circle cx="${x+w-19}" cy="${mid+h-18}" r="5" fill="#303637" stroke="#c2c8c3"/>`:`<g fill="#303638" stroke="#e1e4e2"><rect x="${x+w-38}" y="${mid+29}" width="27" height="25" rx="3"/><rect x="${x+w-38}" y="${mid+57}" width="27" height="25" rx="3"/></g><text x="${x+w-24}" y="${mid+45}" fill="#fff" font-size="12" text-anchor="middle">P</text><text x="${x+w-24}" y="${mid+73}" fill="#fff" font-size="12" text-anchor="middle">&gt;</text>`}
      <ellipse cx="${lag&&one?x+w*.41:150}" cy="${mid+h-12}" rx="${Math.min(28,w*.26)}" ry="8" fill="#d73734"/>
      <text x="${lag&&one?x+w*.41:150}" y="${mid+h-9}" font-family="Arial,sans-serif" font-style="italic" font-weight="700" font-size="${Math.min(12,w*.105)}" fill="#fff" text-anchor="middle">Fronius</text>
      <rect x="${x+4}" y="235" width="${w-8}" height="22" rx="2" fill="url(#fm-lip)" stroke="#c3c6c3"/>
      <path d="M${x+6} 247h${w-12}" stroke="#babfbc"/>
      <!-- External card-only measured-power marker, not the meter LCD or physical LED. -->
      <g class="fm-indicator" transform="translate(270 42)"><circle r="12" fill="#758590" opacity=".15"/><circle class="fm-pulse" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle r="3.5" fill="currentColor"/></g>
    </svg>`;
  };
  const TILES = [['power', 'mdi:flash', 'show_power'], ['today', 'mdi:calendar-today', 'show_today'], ['index', 'mdi:counter', 'show_index'], ['cost', 'mdi:cash', 'show_cost'],
    ['tariff', 'mdi:tag-outline', 'show_tariff'], ['l1', 'mdi:numeric-1-box-outline', 'show_phases'], ['l2', 'mdi:numeric-2-box-outline', 'show_phases'], ['l3', 'mdi:numeric-3-box-outline', 'show_phases'],
    ['import_t1', 'mdi:transmission-tower-import', 'show_tariffs'], ['import_t2', 'mdi:transmission-tower-import', 'show_tariffs'],
    ['export_t1', 'mdi:transmission-tower-export', 'show_tariffs'], ['export_t2', 'mdi:transmission-tower-export', 'show_tariffs'], ['export', 'mdi:transmission-tower-export', 'show_tariffs'],
    ['peak', 'mdi:chart-bell-curve-cumulative', 'show_peak'], ['avg', 'mdi:chart-line', 'show_peak'],
    ['voltage', 'mdi:sine-wave', 'show_electrics'], ['current', 'mdi:current-ac', 'show_electrics'], ['battery', 'mdi:home-battery-outline', 'show_battery']];
  // option d'entité de chaque tuile (par défaut entity_<clé>)
  const TILE_ENT = { power: (c) => c.entity_power || c.entity_index, l1: (c) => c.entity_power_l1, l2: (c) => c.entity_power_l2, l3: (c) => c.entity_power_l3 };

  class ApplianceElectricMeterCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'cost',
        entity_power: 'sensor@power:current_electricity_usage|active_power_w|power_consumption|total_power|power!export|exported|production|produced|returned|delivered|delivery|battery|target|peak|average|demand|max|apparent|reactive|phase|l1|l2|l3|s0;sensor@power!export|exported|production|produced|returned|delivered|delivery|battery|target|peak|average|demand|max|apparent|reactive|phase|l1|l2|l3+one',
        entity_index: 'sensor@energy:electricity_imported_total|total_energy_import_kwh|total_consumption;sensor@energy!export|exported|production|produced|returned|delivered|delivery|battery|target|peak|average|demand|max|apparent|reactive|tariff|today|daily|month|year|yesterday+one',
        entity_today: 'sensor@energy:today|energy_today|energy_usage_today|daily|daily_energy!export|exported|production|produced|returned|delivered|delivery|battery|target|peak|average|demand|max|apparent|reactive',
        entity_tariff: 'sensor:electricity_active_tariff|active_tariff|energy_tariff_period', entity_peak: 'sensor@power:monthly_power_peak_w|month_peak|maximum_demand_current_month',
        entity_avg: 'sensor@power:active_power_average_w|average_peak|current_average_demand',
        entity_import_t1: 'sensor@energy:electricity_used_tariff_1|energy_import_tariff_1|consumption_tariff_t1|energy_consumption_low',
        entity_import_t2: 'sensor@energy:electricity_used_tariff_2|energy_import_tariff_2|consumption_tariff_t2|energy_consumption_high',
        entity_export_t1: 'sensor@energy:electricity_delivered_tariff_1|energy_export_tariff_1|energy_production_low',
        entity_export_t2: 'sensor@energy:electricity_delivered_tariff_2|energy_export_tariff_2|energy_production_high',
        entity_export: 'sensor@energy:electricity_exported_total|total_energy_export_kwh|total_production', entity_voltage: 'sensor@voltage!phase|l1|l2|l3|battery+one',
        entity_current: 'sensor@current!phase|l1|l2|l3|max|threshold+one', entity_battery: 'sensor@power:battery_group_power_w',
        ...Object.fromEntries([1, 2, 3].flatMap((n) => [
          ['entity_power_l' + n, `sensor@power:instantaneous_active_power_l${n}_positive|power_consumed_phase_l${n}|phase_${n}_power|power_phase_${n}|power_on_phase_${n}!apparent|reactive`],
          ['entity_voltage_l' + n, `sensor@voltage:instantaneous_voltage_l${n}|voltage_phase_l${n}|phase_${n}_voltage|voltage_phase_${n}`],
          ['entity_current_l' + n, `sensor@current:instantaneous_current_l${n}|current_phase_l${n}|current_phase_${n}`],
        ])),
      };
    }

    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), st = (i) => hass.states[i].attributes || {};
      const s = (i) => i.startsWith('sensor.');
      return {
        entity_power: ids.find((i) => s(i) && st(i).device_class === 'power' && /(grid|house|total|mains|maison|reseau|réseau|compteur|meter)/i.test(i)) || ids.find((i) => s(i) && st(i).device_class === 'power') || '',
        entity_index: ids.find((i) => s(i) && st(i).device_class === 'energy' && st(i).state_class === 'total_increasing') || ids.find((i) => s(i) && st(i).device_class === 'energy') || '',
      };
    }
    setConfig(c) {
      if (Object.hasOwn(FM_MODELS,c?.model) && this._dvIn) c=this._dvIn; // explicit individual-meter mappings only
      c = meterConfig(c);
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { show_status: true, show_power: true, show_today: true, show_index: true, show_cost: true, show_tariff: true, show_phases: true, show_tariffs: true, show_peak: true, show_electrics: true, show_battery: true, power_threshold: 5, ...c };
      if (this._lcdTimer) { clearInterval(this._lcdTimer); this._lcdTimer = null; }
      if(waveMeter(this._c)||Object.hasOwn(INSTRUMENTS,this._c.model)){for(const key of ['extra_controls','tap_action','hold_action','double_tap_action'])delete this._c[key];}
      if (Object.hasOwn(FM_MODELS,this._c.model)) {
        for (const k of ['extra_controls','extra_tiles','tap_action','hold_action','double_tap_action','title_tap_action','status_tap_action']) delete this._c[k];
      }
      this._built = false;
      if (this._hass) this._render();
      if(this.isConnected)this._setupFmVisibility();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    connectedCallback() { this._tick = setInterval(() => { if (this._hass && this._c) this._render(); }, 20000); this._setupFmVisibility(); }
    disconnectedCallback() { clearInterval(this._tick); clearInterval(this._lcdTimer); this._lcdTimer = null;this._fmObserver?.disconnect();this._fmObserver=null; }
    _setupFmVisibility() {
      this._fmObserver?.disconnect();this._fmObserver=null;this.removeAttribute('offscreen');
      if(Object.hasOwn(FM_MODELS,this._c?.model)&&typeof IntersectionObserver!=='undefined'){
        this._fmObserver=new IntersectionObserver(entries=>{for(const e of entries)this.toggleAttribute('offscreen',!e.isIntersecting);});
        this._fmObserver.observe(this);
      }
    }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _pm() { return MODELS[String((this._c && this._c.model) || '').toLowerCase().replace(/[^a-z0-9_]/g, '')] || ''; }
    _p1() { return !!this._pm(); }
    // Landis+Gyr E360-3P : P+ (import) / P- (export), L1 L2 L3, jour / nuit et tarif actif (1.8.1 / 1.8.2, 2.8.1 / 2.8.2) selon les capteurs
    _e360(power) {
      const r = this._root, c = this._c; if (!r) return;
      const thr = Number(c.power_threshold) || 0, imp = !isNaN(power) && power > thr, exp = !isNaN(power) && power < -thr;
      const ts = this._st(c.entity_tariff), tv = ts ? String(ts.state).toLowerCase() : '';
      const night = /night|nuit|nacht|low|off.?peak|creux|^2$|t2|tarif ?2|bas/.test(tv), day = !night && /day|jour|dag|high|peak|plein|^1$|t1|tarif ?1|normal|haut/.test(tv);
      const on = (id, v) => { const el = r.getElementById(id); if (el) el.classList.toggle('on', !!v); };
      on('segPp', imp); on('segPm', exp); on('segDay', day); on('segNight', night);
      const ph = ['l1', 'l2', 'l3'].map((k) => c['entity_power_' + k]);
      ph.forEach((id, i) => on(`segL${i + 1}`, id ? Math.abs(this._watts(id)) > thr : imp || exp));
      const tar = night ? 2 : day ? 1 : 0, grp = exp ? 2 : 1;
      [1, 2].forEach((g) => [1, 2].forEach((t) => on(`hl${g}8${t}`, tar === t && grp === g)));
    }
    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // une valeur du LCD (index = tour de rôle) : code OBIS en haut, valeur et unité dessous
    _lcdShow() {
      const r = this._root, it = this._lcd && this._lcd[(this._lcdI || 0) % this._lcd.length];
      if (!r || !it) return;
      const l1 = r.getElementById('p1l1'), l2 = r.getElementById('p1l2');
      if (l1 && l2) { l1.textContent = it[0]; l2.textContent = `${it[1].padStart(9, '0')} ${it[2]}`.slice(-14); }
    }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _num(id) { const s = this._st(id); if (!s) return NaN; const v = parseFloat(String(s.state).replace(',', '.')); return isFinite(v) ? v : NaN; }
    _unit(id, d) { const s = this._st(id); return String((s && s.attributes && s.attributes.unit_of_measurement) || d).trim(); }
    // puissance en W et énergie en kWh, quelle que soit l'unité du capteur
    _watts(id) { if(waveMeter(this._c))return waveMeterVal(this._st(id),'power',{'W':1,'kW':1000});const v = this._num(id); return isNaN(v) ? NaN : v * (PWR[this._unit(id, 'W').toLowerCase()] ?? 1); }
    _kwh(id) { if(waveMeter(this._c))return waveMeterVal(this._st(id),'energy',{'Wh':.001,'kWh':1,'MWh':1000});const v = this._num(id); return isNaN(v) ? NaN : v * (NRG[this._unit(id, 'kWh').toLowerCase()] ?? 1); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    _pw(w) { return isNaN(w) ? ['--', 'W'] : Math.abs(w) >= 10000 ? [this._fmt(w / 1000, 2), 'kW'] : [this._fmt(w, 0), 'W']; }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }

    _readInstrument() {
      const c = this._c, r = this._root;
      const keys = Object.keys(CHANNELS).filter(k => (!Object.hasOwn(CB_MODELS,c.model)||k==='voltage') && c['entity_'+k] && c['show_'+k] !== false);
      const values = {};
      const status = {};
      for (const k of keys) {
        const id = c['entity_'+k];
        const state = (!this._dvIn || this._dvIn['entity_'+k]===id) && /^sensor[.][a-z0-9_]+$/.test(id) ? this._st(id) : null;
        const n = values[k] = reading(state,k);
        const valid = Number.isFinite(n);
        status[k] = valid ? 'reading' : state?.state === 'unknown' ? 'unknown' : 'unavailable';
        const el = r.querySelector('[data-k="'+k+'"]');
        el.classList.remove("hide");
        el.dataset.state = status[k];
        el.querySelector('.lbl').textContent = this._l(k);
        const unit = document.createElement('small');
        unit.textContent = valid ? CHANNELS[k][2] : '';
        el.querySelector('.v').replaceChildren(valid ? this._fmt(n,3) : '--',unit);
        el.title = valid ? id : this._t(status[k]);
      }
      const primary = keys[0], badge = r.getElementById('embadge');
      const st = status[primary] || 'unavailable';
      badge.textContent = st === 'reading' ? this._fmt(values[primary],3)+' '+CHANNELS[primary][2] : this._t(st);
      if (Object.hasOwn(CB_MODELS,c.model)) {
        const id=c.entity_breaker_output;
        const output=(!this._dvIn || this._dvIn.entity_breaker_output===id) && /^binary_sensor[.][a-z0-9_]+$/.test(id) ? this._st(id) : null;
        const dc=output?.attributes?.device_class;
        const value=(dc==null||dc==='power') && ['on','off','unknown'].includes(output?.state) ? output.state : 'unavailable';
        this._card.dataset.output=value;
        if (id) badge.textContent=this._t('breaker_output')+': '+this._t(value);
      } else delete this._card.dataset.output;
      badge.hidden = c.show_status === false;
      r.getElementById('emtitle').textContent = c.name || INSTRUMENTS[c.model];
      this._card.dataset.state = st;
      this._card.className = 'measured'+(c.compact?' compact':'')+(c.animations===false?' noanim':'');
      // Only change the dashboard highlight when a new, nonzero power reading arrives.
      this._card.classList.toggle('flow',Number.isFinite(values.power) && values.power !== 0);
    }
    _buildFm(){
      const c=this._c,m=FM_MODELS[c.model],root=this.shadowRoot||this.attachShadow({mode:'open'});
      root.innerHTML=`<style>
        :host{display:block;height:100%;container-type:inline-size}ha-card{box-sizing:border-box;height:100%;padding:10px;overflow:hidden}
        .title{font-size:1rem;font-weight:600;text-align:center;overflow-wrap:anywhere;margin:0 0 5px}
        .fm-portrait{display:block;width:min(100%,220px);height:auto;margin:auto;max-width:calc(100% * var(--illus-scale,1))}
        ha-card.compact .fm-portrait{width:min(100%,135px)}
        .fm-indicator{color:#89959e}.fm-indicator[data-state="positive"]{color:#dc923b}.fm-indicator[data-state="negative"]{color:#2198be}
        .fm-indicator[data-active="true"] .fm-pulse{animation:fm-pulse 1.2s ease-in-out infinite;transform-origin:center;transform-box:fill-box}
        @keyframes fm-pulse {50%{opacity:.3;transform:scale(1.24)}}
        :host([offscreen]) .fm-pulse,:host([no-animation]) .fm-pulse,ha-card.noanim .fm-pulse{animation:none!important}
        @media(prefers-reduced-motion:reduce){.fm-pulse{animation:none!important}}
        .fm-status{text-align:center;font-size:.85rem;font-weight:600;margin:2px 0 8px;overflow-wrap:anywhere}
        .fm-stats[hidden]{display:none}.fm-stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,75px),1fr));gap:5px}
        .fm-tile{background:var(--ac-tile-bg,rgba(127,127,127,.09));padding:5px 2px;border-radius:8px;text-align:center;min-width:0;overflow-wrap:anywhere}
        .fm-tile b{display:block;font-size:.9rem}.fm-tile span{font-size:.72rem;opacity:.75}
        @container(max-width:180px){ha-card{padding:5px}.title{font-size:.82rem}.fm-status{font-size:.75rem}.fm-tile b{font-size:.8rem}}
      </style><ha-card><div class="title">${esc(c.name||m.label)}</div>${fmArt(m)}<div class="fm-status" role="status"></div><div class="fm-stats"></div></ha-card>`;
      this._root=root;this._card=root.querySelector('ha-card');this._built=true;
    }
    _renderFm(){
      if(!this._built)this._buildFm();
      const c=this._c,m=FM_MODELS[c.model],r=this._root,S=this._hass.states||{};
      const registry = this._hass.entities || {};
      const sources = [c.entity_power,c.entity_index,c.entity_export];
      for(let n=1;n<=m.phases;n++) sources.push(c['entity_power_l'+n],c['entity_voltage_l'+n],c['entity_current_l'+n]);
      const meter = sources.map(id=>registry[id]?.device_id).find(Boolean);
      const measure=(id,units,signed=false)=>{
        const device = registry[id]?.device_id;
        if (meter && device && meter !== device) return null;
        if(typeof id!=='string'||!id.startsWith('sensor.'))return null;
        const s=S[id];if(!s||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(String(s.state??'').trim())||!Object.hasOwn(units,s.attributes?.unit_of_measurement))return null;
        // last_updated can stay unchanged while a meter keeps reporting the same value.
        if(s.attributes?.restored || s.attributes?.stale || (s.last_reported != null &&
          !(Date.parse(s.last_reported) >= Date.now()-300000))) return null;
        const v=Number(s.state)*units[s.attributes.unit_of_measurement];return Number.isFinite(v)&&(signed||v>=0)?v:null;
      };
      const power=measure(c.entity_power,{W:1,kW:1000,MW:1e6},true),consumed=measure(c.entity_index,{Wh:.001,kWh:1,MWh:1000}),produced=measure(c.entity_export,{Wh:.001,kWh:1,MWh:1000});
      const source=typeof c.entity_power==='string'?S[c.entity_power]?.state:undefined;
      const state=power===null?(source==='unavailable'?'unavailable':'unknown'):power>0?'positive':power<0?'negative':'zero';
      const ind=r.querySelector('.fm-indicator');ind.dataset.state=state;ind.dataset.active=String(state==='positive'||state==='negative');
      this._card.classList.toggle('compact',!!c.compact);
      this._card.classList.toggle('noanim',c.animations===false);
      const fmt=(x,d,u)=>x===null?'—':x.toLocaleString(window.applianceLocale(c,this._hass),{maximumFractionDigits:d})+' '+u;
      const displayPower=x=>Math.abs(x??0)>=1000?fmt(x/1000,2,'kW'):fmt(x,1,'W');
      const status=r.querySelector('.fm-status');status.textContent=power===null?this._t(state==='unavailable'?'unavailable':'fm_unknown'):this._t('fm_measured_power')+' · '+displayPower(power);status.hidden=c.show_status===false;
      const tiles=[];
      if(c.show_power!==false&&c.entity_power)tiles.push([this._l('fm_measured_power'),displayPower(power)]);
      if(c.show_index!==false&&c.entity_index)tiles.push([this._l('fm_consumed'),fmt(consumed,3,'kWh')]);
      if(c.show_tariffs!==false&&c.entity_export)tiles.push([this._l('fm_produced'),fmt(produced,3,'kWh')]);
      if(c.show_phases!==false||c.show_electrics!==false)for(let i=1;i<=m.phases;i++){
        const p=c['entity_power_l'+i],v=c['entity_voltage_l'+i],a=c['entity_current_l'+i];
        if(p&&c.show_phases!==false)tiles.push(['L'+i+' '+this._t('power'),displayPower(measure(p,{W:1,kW:1000,MW:1e6},true))]);
        if(v&&c.show_electrics!==false)tiles.push(['L'+i+' '+this._t('voltage'),fmt(measure(v,{V:1,kV:1000}),1,'V')]);
        if(a&&c.show_electrics!==false)tiles.push(['L'+i+' '+this._t('current'),fmt(measure(a,{A:1,mA:.001}),2,'A')]);
      }
      const box=r.querySelector('.fm-stats');box.hidden=c.show_tiles===false;
      box.innerHTML=tiles.map(([l,v])=>`<div class="fm-tile"><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
    }
    _build() {
      const instrument = Object.hasOwn(INSTRUMENTS,this._c.model);
      const tiles = instrument ? Object.entries(CHANNELS).filter(([k]) => (!Object.hasOwn(CB_MODELS,this._c.model)||k==='voltage') && this._c['entity_'+k] && this._c['show_'+k] !== false)
        .map(([k,v]) => [k,'mdi:'+v[3]]) : TILES;
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const wm=waveMeter(this._c);root.innerHTML = `<style>${CSS}${wm?WAVE_METER_CSS:''}</style><ha-card${this._p1() ? ' class="p1"' : ''}>
        <div class="head"><div class="title" id="emtitle"></div><div class="badge" id="embadge"></div></div>
        ${instrument ? instrumentSVG(this._c.model,this._c.view) : wm?waveMeterArt(wm,this._c.name||this._t('name')):(this._pm() === 'e360' ? SVG_E360 : this._p1() ? SVG_P1 : SVG)(this._c.name || this._t('name'))}
        <div class="alert" id="emalert"></div>
        <div class="tiles">${tiles.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      if(wm)root.querySelector('svg').addEventListener('click',()=>this._more(this._c.entity_power||this._c.entity_index));
      else if (!Object.hasOwn(CB_MODELS,this._c.model)) window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity_power || this._c.entity_index));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const c = this._c, k = el.dataset.k; this._more(TILE_ENT[k] ? TILE_ENT[k](c) : c['entity_' + k]);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    _compute() {
      const c = this._c, now = Date.now();
      if(waveMeter(c)){const power=this._watts(c.entity_power),idx=this._kwh(c.entity_index),consuming=Number.isFinite(power)&&Math.abs(power)>0;return{st:Number.isFinite(power)?consuming?'consuming':'idle':'unavailable',idx,power,consuming};}
      const idx = this._kwh(c.entity_index);
      // puissance : capteur dédié, sinon déduite de l'index (kWh écoulés depuis le dernier changement)
      let power = this._watts(c.entity_power);
      if (!c.entity_power && !isNaN(idx)) {
        // horodatage = last_changed de l'index (pas l'heure où la carte l'a vu) : pas de pic au chargement de la page
        const is = this._st(c.entity_index), at = (is && Date.parse(is.last_changed)) || now;
        if (this._lastIdx == null) { this._lastIdx = idx; this._lastAt = at; this._dpower = 0; }
        else if (idx !== this._lastIdx) {
          const h = Math.max(.0003, (at - this._lastAt) / 3600000);
          this._dpower = idx > this._lastIdx ? (idx - this._lastIdx) * 1000 / h : 0;
          this._lastIdx = idx; this._lastAt = at;
        } else if (now - this._lastAt > 15 * 60000) this._dpower = 0;
        power = this._dpower;
      }
      const consuming = !isNaN(power) && power > (Number(c.power_threshold) || 0);
      const sub = Number(c.subscribed_power) * 1000, overload = sub > 0 && !isNaN(power) && power > sub;
      const anyId = [c.entity_power, c.entity_index, c.entity_today, c.entity_power_l1, c.entity_power_l2, c.entity_power_l3].filter(Boolean);
      const usable = anyId.some((i) => { const s = this._st(i); return s && !/^(unavailable|unknown)$/i.test(String(s.state)); });
      const st = !usable ? 'unavailable' : overload ? 'overload' : consuming ? 'consuming' : 'idle';
      return { st, idx, power, consuming };
    }

    _render() {
      if (Object.hasOwn(FM_MODELS,this._c.model)) return this._renderFm();
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card;
      if (Object.hasOwn(INSTRUMENTS,c.model)) return this._readInstrument();
      const { st, idx, power } = this._compute();
      card.className = `${st}${c.animations === false ? ' noanim' : ''}${this._p1() ? ' p1' : ''}${waveMeter(c)&&c.compact?' measured compact':''}`;
      // vitesse du disque : un tour en 2 s à 1 kW, bornée (plus la puissance est forte, plus il tourne vite)
      card.style.setProperty('--spd', `${Math.max(.25, Math.min(8, 2000 / Math.max(50, power || 0))).toFixed(2)}s`);
      // totalisateur : 5 chiffres de kWh + 1 décimale
      // chiffres tirés d'un entier arrondi (en dixièmes) : pas d'erreur de virgule flottante (12345.3 ≠ …5.2)
      const tenths = isNaN(idx) ? 0 : Math.round(Math.max(0, idx) * 10), whole = Math.floor(tenths / 10);
      const ent = String(whole % 100000).padStart(5, '0'), dec = String(tenths % 10);
      r.querySelectorAll('.em-d').forEach((el, i) => { el.textContent = ent[i]; });
      r.querySelectorAll('.em-l').forEach((el) => { el.textContent = dec; });

      r.getElementById('emtitle').textContent = c.name || this._t('name');
      const [pv, pu] = this._pw(power);
      const badge = r.getElementById('embadge');
      badge.textContent = st === 'consuming' || st === 'overload' ? `${pv} ${pu}` : this._t(st);
      badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('emalert');
      al.textContent = st === 'overload' ? this._t('overload_alert').replace('{n}', this._fmt(Number(c.subscribed_power), 1)) : '';
      al.classList.toggle('on', !!al.textContent);

      const tariff = this._st(c.entity_tariff), ph = (id) => this._pw(this._watts(id));
      const V = {
        power: [waveMeter(c)?c.entity_power:c.entity_power || c.entity_index, pv, pu],
        today: [c.entity_today, this._fmt(this._kwh(c.entity_today), 2), 'kWh'],
        index: [c.entity_index, this._fmt(idx, 1), 'kWh'],
        cost: [c.entity_cost, this._fmt(this._num(c.entity_cost), 2), this._unit(c.entity_cost, window.applianceCurrency(c, this._hass))],
        tariff: [c.entity_tariff, tariff ? String(tariff.state) : '--', ''],
        l1: [c.entity_power_l1, ...ph(c.entity_power_l1)], l2: [c.entity_power_l2, ...ph(c.entity_power_l2)], l3: [c.entity_power_l3, ...ph(c.entity_power_l3)],
        // compteur P1 : index par tarif (1 = plein, 2 = réduit), import / export, pointe du mois, tension, courant, batteries
        import_t1: [c.entity_import_t1, this._fmt(this._kwh(c.entity_import_t1), 2), 'kWh'], import_t2: [c.entity_import_t2, this._fmt(this._kwh(c.entity_import_t2), 2), 'kWh'],
        export_t1: [c.entity_export_t1, this._fmt(this._kwh(c.entity_export_t1), 2), 'kWh'], export_t2: [c.entity_export_t2, this._fmt(this._kwh(c.entity_export_t2), 2), 'kWh'],
        export: [c.entity_export, this._fmt(this._kwh(c.entity_export), 2), 'kWh'],
        peak: [c.entity_peak, ...ph(c.entity_peak)], avg: [c.entity_avg, ...ph(c.entity_avg)],
        voltage: [c.entity_voltage, this._fmt(waveMeter(c)?waveMeterVal(this._st(c.entity_voltage),'voltage',{'V':1,'mV':.001}):this._num(c.entity_voltage), 0), waveMeter(c)?'V':this._unit(c.entity_voltage, 'V')], current: [c.entity_current, this._fmt(waveMeter(c)?waveMeterVal(this._st(c.entity_current),'current',{'A':1,'mA':.001}):this._num(c.entity_current), 2), waveMeter(c)?'A':this._unit(c.entity_current, 'A')],
        battery: [c.entity_battery, ...ph(c.entity_battery)],
      };
      // écran LCD du compteur P1 : fait défiler les valeurs disponibles (code OBIS + valeur)
      if (this._p1()) {
        const k3 = (id) => { const v = this._kwh(id); return isNaN(v) ? null : v.toFixed(3); };
        const imp = c.entity_index || null, items = [
          [imp && '1.8.0', imp && k3(imp), 'kWh'], [c.entity_import_t1 && '1.8.1', k3(c.entity_import_t1), 'kWh'], [c.entity_import_t2 && '1.8.2', k3(c.entity_import_t2), 'kWh'],
          [c.entity_export && '2.8.0', k3(c.entity_export), 'kWh'], [c.entity_export_t1 && '2.8.1', k3(c.entity_export_t1), 'kWh'], [c.entity_export_t2 && '2.8.2', k3(c.entity_export_t2), 'kWh'],
          [c.entity_power && '1.7.0', isNaN(power) ? null : (power / 1000).toFixed(3), 'kW'],
          [c.entity_voltage && '32.7', isNaN(this._num(c.entity_voltage)) ? null : this._num(c.entity_voltage).toFixed(1), 'V'],
          [c.entity_current && '31.7', isNaN(this._num(c.entity_current)) ? null : this._num(c.entity_current).toFixed(2), 'A'],
          // tension / courant par phase (codes OBIS 32.7 / 52.7 / 72.7 et 31.7 / 51.7 / 71.7) ; phase absente (réseau sans neutre) = écran ignoré
          ...[['l1', '32.7', '31.7'], ['l2', '52.7', '51.7'], ['l3', '72.7', '71.7']].flatMap(([p, ov, oc]) => [
            [c['entity_voltage_' + p] && ov, isNaN(this._num(c['entity_voltage_' + p])) ? null : this._num(c['entity_voltage_' + p]).toFixed(1), 'V'],
            [c['entity_current_' + p] && oc, isNaN(this._num(c['entity_current_' + p])) ? null : this._num(c['entity_current_' + p]).toFixed(2), 'A']]),
        ].filter((i) => i[0] && i[1] != null);
        this._lcd = items.length ? items : [['1.8.0', '0.000', 'kWh']];
        this._lcdShow();
        if (!this._lcdTimer) this._lcdTimer = setInterval(() => { this._lcdI = (this._lcdI || 0) + 1; this._lcdShow(); }, 4000);
        if (this._pm() === 'e360') this._e360(power);
      }
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`); const [show, val, unit] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false || (waveMeter(c)&&!['power','index','voltage','current'].includes(k)));
        el.classList.toggle('bad', k === 'power' && st === 'overload');
        el.querySelector('.lbl').textContent = this._l(k);
        const small = document.createElement('small'); small.textContent = unit ?? '';
        el.querySelector('.v').replaceChildren(String(val ?? ''), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceElectricMeterCard);

  /* ---- éditeur visuel ---- */
  class ApplianceElectricMeterCardEditor extends HTMLElement {
    setConfig(c) { this._c = meterConfig(c); this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const ent = (name, domain, extra) => ({ name, selector: { entity: { ...(domain ? { domain } : {}), ...(extra || {}) } } });
      const num = (name, min, max, step, def, unit) => ({ name, default: def, selector: { number: { min, max, step, mode: 'box', ...(unit ? { unit_of_measurement: unit } : {}) } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      const instrument = Object.hasOwn(INSTRUMENTS,this._c.model);
      const locale = T[window.applianceLang(T,this._c,this._hass)] || T.en;
      this._form.data = instrument ? {...this._c,view:this._c.view==='side'?'side':'front'} : this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_position', selector: { select: { mode: 'dropdown', options: ['center', 'left', 'right'].map((value) => ({ value, label: window.applianceEditorLabel('illus_pos_' + value, this._hass) })) } } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(waveMeter(this._c)?[]:(window.applianceControlFields || [])), // extra_controls (#1027)
        ent('entity_power', 'sensor'), ent('entity_index', 'sensor'), ent('entity_today', 'sensor'), ent('entity_cost', ['sensor', 'input_number']), ent('entity_tariff', ['sensor', 'select', 'input_select']),
        ent('entity_power_l1', 'sensor'), ent('entity_power_l2', 'sensor'), ent('entity_power_l3', 'sensor'),
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: '', label: 'Disque / Disc (' + (this._hass && String(this._hass.language).startsWith('fr') ? 'défaut' : 'default') + ')' }, { value: 'sagemcom_xs212', label: 'Sagemcom XS212 (BE, P1)' }, { value: 'landis_gyr_e360_3p', label: 'Landis+Gyr E360-3P (BE, P1)' }, ...Object.entries(FM_MODELS).map(([value,m])=>({value,label:m.label})), ...Object.entries(INSTRUMENTS).map(([value,label])=>({value,label})),...Object.entries(WAVE_METERS).map(([value,m])=>({value,label:'Shelly '+m.label}))] } } },
        ...['entity_import_t1', 'entity_import_t2', 'entity_export_t1', 'entity_export_t2', 'entity_export', 'entity_peak', 'entity_avg', 'entity_voltage', 'entity_current', 'entity_voltage_l1', 'entity_voltage_l2', 'entity_voltage_l3', 'entity_current_l1', 'entity_current_l2', 'entity_current_l3', 'entity_battery'].map((n) => ent(n, 'sensor')),
        { type: 'grid', name: '', schema: [num('subscribed_power', 0, 100, 0.5, 0, 'kVA')] },
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_power'), bool('show_today'), bool('show_index'), bool('show_cost'), bool('show_tariff'), bool('show_phases'), bool('show_tariffs'), bool('show_peak'), bool('show_electrics'), bool('show_battery'), bool('animations')] },
      ];
      if (instrument) {
        const keep = ['name','labels','model','illustration_size','transparent'];
        this._form.schema = [
          ...this._form.schema.filter(field => keep.includes(field.name)),
          {name:'view', selector:{select:{mode:'dropdown', options:['front','side'].map(value=>({value,label:locale['v_'+value]}))}}},
          ...Object.keys(CHANNELS).filter(k=>!Object.hasOwn(CB_MODELS,this._c.model)||k==='voltage').map(k=>ent('entity_'+k,'sensor')),
          ...(Object.hasOwn(CB_MODELS,this._c.model) ? [ent('entity_breaker_output','binary_sensor',{device_class:'power'})] : []),
          bool('compact'), bool('show_status'), bool('animations')
        ];
      }
      if(waveMeter(this._c)){
        this._form.schema=[...this._form.schema.filter(f=>['device','name','labels','model','illustration_position','illustration_size','transparent','entity_power','entity_index','entity_voltage','entity_current'].includes(f.name)),bool('compact',false),bool('show_status'),bool('show_power'),bool('show_index'),bool('show_electrics'),bool('animations'),window.applianceLanguageField(T)];
      }
      const fm = Object.hasOwn(FM_MODELS,this._c.model) && FM_MODELS[this._c.model];
      if (fm) {
        this._form.schema = [
          ...this._form.schema.filter(field => ['name','labels','model'].includes(field.name)),
          ...['power','index','export'].map(k => ent('entity_'+k,'sensor')),
          ...Array.from({length:fm.phases}, (_,i) => ['power','voltage','current'].map(k => ent('entity_'+k+'_l'+(i+1),'sensor'))).flat(),
          ...['compact','animations','show_status','show_power','show_index','show_tariffs','show_phases','show_electrics'].map(k => ({...bool(k),default:k!=='compact'})),
          window.applianceLanguageField(T)
        ];
      }
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      const fmLabels = {entity_power:'fm_measured_power',entity_index:'fm_consumed',entity_export:'fm_produced',
        show_power:'fm_measured_power',show_index:'fm_consumed',show_tariffs:'fm_produced'};
      this._form.computeLabel = (s) => fm && fmLabels[s.name] ? locale[fmLabels[s.name]] : s.name==='view'?locale.view:s.name==='entity_breaker_output'?locale.breaker_output:window.applianceEditorLabel(s.name, this._hass);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceElectricMeterCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Compteur électrique animé : disque rotatif, LED d\'impulsion, totalisateur kWh, puissance, consommation du jour, coût, tarif et phases.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
