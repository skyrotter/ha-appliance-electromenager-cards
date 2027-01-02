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
  if (customElements.get(TAG)) return;

  const T = /*@i18n electric_meter*/{};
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

  const P1_IMG = "data:image/webp;base64,UklGRuA4AABXRUJQVlA4WAoAAAAQAAAAEwEAowEAQUxQSG0DAAABoIRts2k7+qtO7KRt23Ywss1R2zPbto3hRdu2bdvd175J1R8fXOxqroiYAOQtqgCgGLbf/h173yHQ7ixWqiooviqAfltPO6K84pnq2pqOXFv1dMXd3dh7T542a+acXQb3AqBSJBFg0PAzn/uOGfnnd+8+eJscoFIMBbY68Nl6knQz845u3Vsn6ST5062jVwe0YCIYfOr3JM3cmX3dnW7mZNvLBw6DSGEUmPMC6ebM1m4knxsJSCEUw05qpjszuBtZc/oayOWnWOd+0pjR3chHN4TmI1jnQZozu7vx5fGQVRNZ70GaM9Mbq+ZAVw03cDGzvrFqPHKrIDi8yTzzcTFf2QCyEsE2P9MZgMbH1oCsQKT3tTRGoDvPyKksp5jc6h4CdGtZCAUg6PcgjUFofHUYBFDsUUWPAvrig1d0HJ1xwC+3ggJ9H6cFgvPQ5fauoscBzV8YAsEMhoKzYRQUp7ozEo3niMg9tGB4oR96PxAO32+LXX+gh4KTszC8Lh5mYv+a5L/kv85qVkhMiwc6zwkI430aEZUhcXfyX/Jf8l/y3/9VqY6I4XURseO3EdHjPlo86N3Jf8l/yX/Jf8l/yX/JfyVxTy4iyhERz68eD87q/SKiZv/kv+S/5L/kv+S/5L/kv+S/5L9/o6kMifsiAufSA2I66fEwKyRm/r+J6pCoGx4RX++A2dFgvLcHxraEw92CNT+mhYLzeKBXmYeCc9E4KI5nKBg/WheK4X/SQ+FaEUGujBYIziOhUBy42D0MjF9sCYFg2Mu0MHCeDgGgONA8Csy/2BQKQGS152lRwNMhWF4xoto9BIwvrSsrgsrpNA8A95qxUKxYsMZjtAjghVCsXLDh47Ss58a7homsAhQbPk7zbLeIDw+CYJUVGzxOepYzfrM3cshTseG9xsWZzYwP7QNF3oJ+xzXSLZsZeedgKAookDH3km6eudxYc9EQKAoqgr7HfkDSzDOUm5MvjgMEhVZgw4XlTSStwN55d1luRvLz09eBCgovCvSacPUTtexq3TpPL2EzJ9n+8embAYriigIYsO9xx13+1jt5v/VFJ9ZlL/roumnrAiIouqhg+SF5Dx206fRZMzvnWdMvvL/y7s6x8tHfamtKtP7re+4+bty6AERQmqKaE3St2llK/z0P2L9Eh++QUwCiggICAFZQOCBMNQAA0MgAnQEqFAGkAT5hLJJHJCIiIaYVG6iADAlnKJuxXMpvicd2ps8pSIuu9u8Hu21KPJn5jy6dsfuA+gHpr2/XmH/Xz1dPyA923oAfrh1yHoMfpT5R3xA/uH6M2qP9gO43/Ofbl6i/j/1b+l/NDmh9a+Zv84/DP7b+2+jn/b8P/jz/meoL+Xf03/a+nv992n2r/7f/mf6L2CPXr6t/xv7z44/+n6G/Y7/g+4B/LP7H/yf7x7Uf6jwyvsv+3/a34Av5T/dP+j/iv9D+5X0wf1H/t/zH+1/br23fnn+d/9/+j+An+d/3L/zeu1/7/dh+7v//91j9qv/sZmcZfnhL39EA+ivNiVy0Z89NKqvE2H3Jf0FyNFzlvgZpsJt+zQrSMVT/+Y6ncQC/7klbM0l5yZP9eNhkEarNc3VInKc3nzTUMMWwnSq/E1U+UbYguNLaVO213pUlMlJepLYDc0bGKGe5aSGyLxjQjDXqLDuIs372jf1QDGWy+KQzy7TvvKt/ZIfBp2SXZ63j4vSnIFAjdarhfvfWxBcQXLAVDf4dNsCVcYM419CxqLiKGj0e3quI4BshBukSGiet/aOej1x15E9A0uO/mAvnR3Dq5n2Lsd8+OQ8ocSUyxDGOzjMna4HlUYQ9fQbssCU+CaELEZT52NgcZx+tHDDFAIEqlYeAR8nRqBR9ck7gWhHPVDy2QYiQZ8+41moGHrU699qiOLJ1JdMxQnmtd4W5ZlhwSzcBrT5RwLiMiJTh1i0gz+wXhXf6sCoGvk9Ac8MG/OvE3wKq2dx/mS4EmIyGminWruPlAoQdahSbCNoGPEfjwL0pUke1FSjrMpt0rAiUGLRsX4frUFCQ7YgSfUeCewwxl1ZQLHmXz8OjN4QDlsLTVfYjYcCYitmzlW0lB4rRsY7+e7HKJk3tLGUvEpyHXUHvbcbfxW0WTdEE6BcPBCa3+Eqz3IK7h0Ul7IRCReAaQhG7L9vmiv6wO87b+A9IX3V+K8s10MpGtHxf879ZhLd9ud95SUqfBfa//diP+KCSBuzm3su8tDZC5M3q8zXm3eKvSlsDb/IwFLXLnuGbgrr0MVxfw6BTH54+8TQi33wkdfcYvTzHjqYF29gCp6WnXD1Q9hpEJcbH1fJBgipFill2glH1maKkg8jYrlbxJ4kW3uvOFQ4jeb0qU2KxRP9vF4BnIucZAZ9B5Q1pEhNK0lvD2M9TAkg+2VXrFFtbj6Ikto5Ti44kIa49QMjsTGoYd1JjMK17rZv2amzbRh8Xzo2aVlQQ+mRIMyKn2i1XYEImcquDYDvFHATMjiNDMfO5T8+tVzvpL2BQVX75QL+3tv6KAzQVJIm8276P+mKdz5MWV6aUETMONb2ebFUlZ7NGIlDe+8HXvnSPJNavkYcUQgyquGO+6U688I/kZC/xDt4ZslEi/NziW4wYyuOalMIG4Ds/YyOaRd4hhGoJUbT/MVAsWXZDiKwjXIReWWNNKcE7NMiRXpDugJ6MWdTAGgWpFpHdD9QdfvZvv9tl/W82qFwgVYweCR1dKiP0oUmiuIAhqkE9EVzB2OFGxcmuGN6IUDrAjE41ZQIjOJ0rNoWl98XOtB1nFkd/Y/wVYPep06ajGHr67yPDF0aX8iy62ENAPd3rFnlyw3HnXpFHmwM2KO/ThZwHko8JtmwOSF0b3s7PV+hpUdUdCMSDVcPaNtch9GgK44V6Ng3smIYhJp6Aki1How+eZmt9ArOWkD+yfPL1sYC1IvTwq/0Xm4e3YlUr6YgsggU716EqDxmSoHHs8PYZYWXYcGOiZzJtNUx9PazYICczkoQYmsZ9HmJz7Bqoj5Ybk32Ga1lcXM15LKW0Q573QjsqCiHzfvF3XWjy+Gi2Eox9cG+kn2NGYlX2I4CvF/PQ1gW9CkmIHRfNu0lrddDRSGhpooFllGJPewrl8b7eke5t26V/Ol4HuzRcQiRdm8hXxplidYuiuLBRlYtW6/clj/WDGNv8OC81iJ7hh1x5Mgp9H9iLL/c1rCA/M0dLbh0v2jmV11SFj6cABYPjrGX70PFf1jZEFPOGJy1HgSQKG+BiIywkjI+Dqhsj+ruSSb93zsyF0tO/x64lLQ7SwB9CYhHIt+D7PV7Eznr9KQzelMTZ+jrCt8Rdkm8bdJIXdqPSaqGCiDPSAAD+9x+Wy9lpYDk2j+j8bSjOblLegTLMyUWsp7GO0OE7u/LE2/p2Afz64PBRe/rHd04EHbGux8x8IFohB1x1/uQ6u/hV+4SCe0QuxmYHly4xjxMsoPQIX01/BFFPR2bo83V3AvlLBFFoHrMP98lQ3X7gmZtCI/yapob6UNUILgnSLQlhHGRU6J8viIypcbYBVobVWDDXwsvISX9PnBNbjeRpmwkAnQL1aiOpH5KjVCyNGuCqsDJMeIEOzehoU1+vLarE38kQVslAQimiALSbzNtrK61ur/sW5Of6Khzi1SOT7+1c9DJ3zlWCykxMgRYD999CskrUkRM0F8PlqxYUyRPJF8ZX9XnxYzZMRFDls4Jl7Ki///2/tWJMm+4v2b/OeTPbYOAI75TpCZ3PweSoVsb0o98j+w2iczhYsqdOzvxSr8qPldPgQWGFpnBZB+HRd4rzFQHVuqUYhOG5lnUC4pZZ3gx/zmGmitNO/qmkix0ov8DdfBC6MgZmlr0TQeIorgR8GZLEwbc5Xo/qn6wiwhtu/hKIdLK904Ag0Hsmwk7m2kpGA6COJ3lqm89GLJ+lhaQjwG9rcF335Fe6v7sYEPnXbMyvhxl5mku2zeY60CcMP/JrT1qxeXMFsb6tpPq5oo0kIYwffz4ZqFmLwq6/b2QcvTEq4Q4fJMMewEvdUinhiCYV2AOu8G/WNqpqQCckfTTu4+Pfxv1vTDg57T1nr2yCQHIkElBFHDYmW1fHZkZw8ajUx1wtYQbog8x5nK+gkAeFw57WxbPIky7wtO2m+42jmAtFYmQIURpS6l5LSq+4W/E1wjqxPQ22xOw1nz8wQYDnYMSax7NKEnnrBZONgyae7dD0enVoFQ0iPqTat4tgszNGMM7sGIYwto606PdSfsNBiZh7non0xqw5qtozH1N5ah5Uvs+QIhwwUH6VezkfcTjhTMkgXxpNohN/MTzrYgEg2RLMfDOr1bzkGXR+1XxQQQlcBTTYru87bpW+0nfbyOCInvNQ+MjKFAYeDX9pUTLG7g5vPekKXLDVQUNgo3OktIhqLRuzRrFMRTo8cWoxsPvJTszFXUJlj8Yzpit8JeE9Ly5jJOfzpjy67E4hPLjhFJfUJi+Z8tHRA3AdtXk7eKQq2lV1n2+fhXwcM70vuaTAxLJyWCWIC2r0gVw2YWtHs4Q+WWv0EGmaYaRqgvj91qXThqy0XCmyvdq1F2hS0rRgDXvj11ZlvDTuDcnab6eXEf+wwbtRNwX4+h22fM3UJhG/1j6rGeBCAD5sR09zNZL2SqiCnAQ4ZNH32MJuZFCmp6eIxEARxw+ohwnQgLBb1u6/KfcfS5tq3eCM+TgRxUp5lptJa6SEhVRqbQkt/CM0i+Sk7kUEk/cPldOlYgAQWHezm9rdgEcNIirc1zXgeloSNl69k1JDCpuOzU6KlnyksDYScEPB5AfceCgxsq0yloyLRkXQ6mIiBKXhYRubwQV9LHVr7UnFcgq8YdrBtYBz7ZXiddGxEosU1MPzWDtTvpeiHDjNmefTEsAgsSW5+9m6e13L5Z9F8EeEBWMeo1nVoR1YMHS/YPm8N1behB+K4Y4iV+Y3N/LaquA60+FQizYiCoR+jooVat7WXquOWveHJDotRBfXsoTqeWjor6oMk8uF0GmuDBNK+x7qP8e8X/jyJ6mJUsTFlyB20N10n9ae4bWWEn787EcCvdiKpXWdePtUi5s9iCYOGqwyPGDZsqlKky++hnLsX0Ks4WCTvGMsIL9k5R3AYt5urOBJd3Du0sCI8r73j8Zk1awxx2p7kfH8sSUc5Ikeg+2LiZCYMWaAAQ8a8LJKN9G0UDs+8/u9gWhxV3//4X3P/IX00n3/IX/mYYIVMVbUFECSE8TwwSvJCpqzdET5/Vv7wVG4HDJml5FiB8FuB5T0eN83Lp36MhV64NxhHkEPHZAlF32X/Tv0dA33hG+St3aQonpkOfEaEt5qloWMn2IIlJsnmYXZtNfnVnQmm7VHd2+axprOQT69CebTCP6eA+aGAV4l7ZVdHMTxSB2o36vBfov1F0VojO6P7NakFCXMCLkyHWtK4huR3bJZyNZi/+Vz8mxjqzHaV89ZDR/ZrrBiHn4KjLvuOHUcmBYRJbXrRZY/rag+XJCw9skE/xz3Ar/g1/MeNXc32q+HQqYmxKtxS6K+qU5QSUjt7pfKy6g0M06SfRX0S/f+kGV6Pyz7NKPrubNP4LMGc8o1IKa82vinDVOWcGxn9YPFCOTAQvF1sK3OhuqEFi0Uo7cK6n/sWzQ7pQTy1gMZDlcdPvL5jnpcLYBEX0Oj4gwZAgS4gVCu6v6z3dl5YfCCBmY9pbflOO5lIuiry/Puq2jiXmRdl/0n8DBB1Q9QkvqrSZas6Yle3lYRccbOPCVbYmM5nao8uuhFE8kMKu4dvVX/10RTpaVVZ8ews+U6mJ8P+zZ3k3d2nn7h3T8gneNf5oMpLwgZn441CRBdcAaKYn5Cpv/VDvKwB1c0UV3L1b10afQH0fShwNwij3lFCkY9M5cir4wgbl+/PqTFmx60mNKxQtu7evavFqzN0Jf2DChBk/m6hxjKD8STFqWLif2sEFE5VzETj0PyUEuJY6otdsE3IUCDIgBpTEEG+BBwgdm5oORQEq3/msCZRH//vTUVBRJtY4hUkf9Fs9ObYfeBuxLqtqj+LjCtKmeMXABNLRJJwhnrFdwNPsAs6En5xYX6Nj3nM1PChLl6ceZqVLkKWvWh5nHyBbUQr/ZjU1Z3nIlKZHqBrJGr/F6w4GqiyK//AhNy312snsrZQBzxKBCmCFM2iqy/YqbPReq7hjPY9gLqw3Op1j/9niG9hcecx/p1dC1Iov+JBNqzBDPohug3P/bfPS1itVw3cd/sVQSDPwb5M5fcqW0UX/pR53wpzoJQ+KSaeZOvYY0BX2N0ubvpnyAyrOVJKTqV+RildZ5CG6tJqyymaBvcBkUDij/g4g91Z8P8X6YijJ6LoIk3aN32rxu16mtZi2oah/1kF0O8cxbEsNgdpGA90rCvHhx5/u2N3sB3Blh8aB7A3nTxapd7Yzu+fk/RkFcDytP8wuv7hK7oSzUEfxGRyRj6w4mf050/eICMvWIZl9Rk+mav2Pw0StXw2B9czLHMVQUc20Qt5ptZFMmkAPrHe5AMjm2EH0UF9/76hlz5GHBy6KouyShRbvVePb7jzRqmZj9AHh/ZY5V5FQWWK464NJj5vs4EZ8HWCI1vTttVVxlUJSfQ9lmdAw8H4Eu31RRQ4+Vy5U6/jUAzkP/2q1z757sxLYmFb4d2FNBrJd5hTILmIcaA0sfVaZ9IrQz2wtHE9VOpVMvMxdExk7nVUMgHHVjyoNQO+ye29QwUGJqkeVuajrghvyXLWDkprQD9KqlSF8VvKIlyhiv7n6x0e+DQGp3QpvS+25uXdOX//G2wzj5VDEV6dsDiIWnoKydi4OSJumCJq970nPFiWika3yAwgdEVtp6nhRBvNsjZDVKh5fA0Uhg9ToIZLFOdymjIDtXyvoGEtUI0YYAc0jFMCYQ8KTaD1YsOpSbkh2StNJcnDq8XQ1Pso4w1dFLvnwjSbFDyMwDbbiW+tzy0ykOx/FDfPOiXuWv7a6MtdbTQiD4gPrNWhFnbQ+tqcnf9ZtSVQxlF+5aBkpj4f39w7mX1L0qxlKVKeMskHMPRf+ZDoKzP1R9Jf/EDORZ4YsY/+IVCLPB5KRUxHE6SaU/hFUBdOCgJE9tVQDbM05crINPseTxdw4VFDiS6AwcKWzRUXA8vvPXCQqw0n9xUKmLunEJAcytCV7dwXWY9+Izpn5opgKV8WL9qYKWyVhOHBELWutgXxmxsKx5Alp3iLDw7K/q/14NCyhDGvpUHFemItiZW1ceuVx26M3CRLk9PyCyc+5UT20WqT8SiS3g2U6m6BeO2R8yrotSW7n9Spo7dE2xeDF4UsAUq5w6K1gEhtmSOlaI6CrIfcceCiCoVNIUMc5WCUgazW74jpHEyyoeb+bAiEp4c3aaLOH/U6bIQtLqpWl+B1Ryrt1jUG7boUHLbtSYvXCZyoPpe/h69sWlkZ8qD3fqbLFIkUPzmr7faN7NX2dqED8xIaF6vsCp2aueK3ZkVgsk98Hqv0V8C5FuX9cG/ocvur+G0SvVKggqwx1CdWy5RrcKO094yrZkzr00JKDbF8HCE/GociUIMHFR/F2cJu2FFPvZWsjyydtopt2AXOZA5j/kpM8YZr2ClrN1RZydhg9ZIoz/hFQcFFmeNPkpMAc/vhnrIqPsXJ0ZweStYzgJnRXVbCTsZAWvvzvC1LQpSl0t/GyWBxnyFPo24cKDdvzIF8dZiubLXmY8OXUkYAtkRzjB/bd49AnJM450X4w7iDOd8AZzzRqooG5buH4fRTg4Ag3X40/FxEojqOfdWL6NRrHMAtakrqeHV/Hb/ZhsjFwwU2tYNztwXZtll1R4WC2aIl5kO0hetRhE322ze0J4llrOqpHpEthl/Iiv8QVId+uIXyByiAI2Tjw+rckJ/WtBWaqYQZpnAgb2deInXcgaqxfRpOQ1aRCFxvD+p4akA4Qxz+lLRKZZd+aMI7jJb+0nScPDp1wjOAMR6SRGOcnfMRxNOXF4dTb7/L5zz7BnCWpu0MHfUUNMzL+OIMm67FvJv8WqwBl3qbsHBa8nKd3b0n3yWRPNE8Ox12Uch8QboxQzK+x8aWkoW1QpvEZKfAPv2Sxk9zjkzaKTySJosm3L4AP+qJrhos/L84rVD2y7pXYKSBEjfO/4XMETr1LpnVaqb+UFdhET3CAQ3NEnlUWwrfbLMrVd/bN1weBA7h20Z3Wbw6Ae4gadj73WwHjkAD7H5LvEcgF96XkCwNq4VpQLqNL9S8KRIsA1atuDd6hAlyDkKTrm1YBL3IlmkLhAipGUUJZ/IYIO5+HyLl/nT01t8MT7frtF9Gpf7Q99HzDqkshRvOpvoH3dQ0LkN97ArXsPsgIUHH5SnHIeCgEJmzDe44LKjMZU1Qm+EvBGs5XwelH06wDuzHHIHl2MsIWupMlZ6ViVu5GYe8d8uT1RCQ3a79F09CFTkez7675v9Ui4L9Lg5Nab+avjsCTOHQXa/vJAm5hAxM0RKdjjM6leekgd69CWWmzqpfSBwoqJZtb7Po3Orhjhr8c7dFLnQfwmynTWsVe2j87+rOC98q3ihdAv189fIxWqhbewobPevqsirOrrUO4dHoi+3GpNwJ8A/cxLpf/MOQglvQkkF2sC7AW72jXR1XctENssTU1NEtXwzc0EUwON6UbnsZ/lZTqQJ9FwSfyVlYsLgcn6l3R7J0lE0cyrG472PZvPIlyyJ3cdZXQLFaImQtf1vI4DPGY9mnLMPcDy5hXVFj2i/uB7hyOC6om8WkGA3KxTSluigyoAy2NMwg38iJV/+eDx7Sk3S166a7ezBESgmtWIh+dlOahu0xERIQXtMjuiG5/YWFsXklW4aEcze7S/1liN9CWN0njyYLrkANA6x7HTRG1P5r/zLtfRk1v02x9kJJcWW2Q2a4rOBUQmt51xYR0DxO3jOPNCW/wvrvgB+2jkpt2vCvVLUBiApAlTFQNeBFFoDxdqRVDnje39sYS0SQauVVfgUepvIHgr6UjGKprB4c04FPcBoFi85bNtk/ItLLZw5lAVYnXyY2t1COUrQhRlD3dWgbCDXXHfRZW1BBjRhM0Rlmsbx49nKGN59R/2k5+wgCZUiQfUBjLkoYwr/VdrxiVrv+pjiSLRIGfCB1NZiPTe0x6V/PrXkdjpRJTWtp19LU0si0I8MQn2QdjP4mZ0OA4ZyQHlWqLjGX1oBa40Eihet9e+safRdDE3zCIiu3xh8vyQ5J5G4pXwe7ps3TyxpXHNNz5v0+LVFyZ2TdLcW+G8QWAerJ+MIONABrFru1Wwz9YD81X2sNVy02RETbm915em0vXHokoEoacu/RxTOzUO6Mj568YNqarC77loSeb2zx7hbnWtsXxayX24hz+eFuVc7Q2YXhTNGVnFl+a0tbGmU1tcVk/Wp13MQNxeP1chmEWXUwnJnuVNciILM9LouiMbvB4jVp5bovF/fGuHOg6PIHjQTzchOLnEVIrivU50oG7E4To0ylMvZ6H6JncrDqGbAdRSxCmAo7oQP+w7MrtvYY8vDfwkXSIT3OshrYBoM3EHsfNoNWYvapt6z3WtJDFIDBsmphGkCpZZ9Wot7tO+rcgwd+2B+/W+rjUhDj61sLWJJiMugc8NBeOEsXSoHtTGg/cv1Af4UqoX5vzVhQBcnlxlUnOqcxY8N5DUmSLw2n4ky4FMkocuFntIdFFdYYuVz7fmB3muCNvzrxCm79nKF8t2hp6tnrb4hqMSjozCrOgCkoORNRarhOLCFD88NySVwmL0I3NIwytxMrtGS+gHmuo5ufCPmpXy6Qyl7og4+uzy2RqTI9HEkyd8WnKsqQo4e2fcfAXsQp/3de5F68fRvDkZbGX3he84DYkNqVownSR3uHjtnFctjJSpfvWUDP90I5zTKmZvQ0Kax5dEIBPLl9cYIb8ccvsYSOyWXSlxyTXRPMUdAox88wcwT9c/0Uruh7NgDUIlktH7y6GL3kHw7bOIzyvUdgkn5kZR5KN69AXPRxlpRgACzUTJ+P/4Yv8I4IJ09ehnGtnvsCNBYMGEbkb0wklGtTticzyymAaeo7K6vxtnuuqE3cXjfCN/o9YdUhNXnW1ny/vVrWfFjP7iiSLDlg1RZE0jPJ7QTajem5e44XuulteZ+rTnu9ZtaBOwmByOhVmBUh8sNUwX4nO5zadpP9eZRTLb9xg+huC4xtPDvyeK3D+QivtmUuqzgEZA7o7K7LYHIvPYn59sbIVIr/Qo3OsIcNeFM+qDG4/DOtwQV4wxl8pVgk4kzSyCoTDy/hOBzaDs/3uzIlWWk6FaLLEzT9Lxa0wNHvhzOOb1eT4bnOgECYlG0vd+yTPll4xOC0OSTPYjmFvHUW9ndHnr4MWDkddGlSJ94LKqV16By5KvNGEKrtpUh+/VEIsueZ3PW7f5S+kvytVduPVBe/GGhxlpU/ibZf6HOJ5co0Bac/2PqrcxcSRLhExrAAzFQ3qrhnu0+O+oy8mc/hsnvhRlEogz4+WyemY/KEzTYgXE5KZGkXL8qZSQqOLxD1wYYa0ncbGvb5wT/7CFNi0RZ2vn92q08jmtB3J2AJxpqn1vd6sOIakiVekpifgRk7+91UXhrIG2WvPP5Awy89tsrdpOYg3cLY4OnK8ZCv92a9Fj+da6BROmxgcAZRBudgigHBp/eVAdb0GiWiV1ir+O7GHyA0OLnOlYrEGtnVmEzK4xH0fZxqNwcej7gkEmEDFHWKJqShYwzooJynxXOanKrbDcR+gYqNwsGH8cLB6OWEbflv1BpJfr9GQTQV3hnss3AHMqlgGyyj3Tg9pOiDRvuIy+cWfsbwmA+LkoTup8pdbLKQxnWUaeFFC/6CIbs3QwfdEuJBo5OZFi/5On9OOwi62yBc6dq+tUtcD6POzqGAJ1u3kdGjr8RL9X05Bnr2VWiA5k/xpkrCz5k7YkkIyzugaqRoL76BI6UsugRXkdccq+uPRq4twH1O5OY14GozW/+w3Ywb6iwCL0lW1Nb+ztpvTqqZ7YCAHJLN0joQGYtthBtytAUOWUcuNL/WqYYlH6bGs2bSFm82k2Ck7ESup5BnoV3pXPnF9wtjmjpZxguyTxVzdXTC+v3S4yqbuwEkGe0d4MjJ+7c7uTey1FqCCoZP4x6SWgFzVenNIvZEcFRYdoPPWwxMxdBBwQVhjsYdo+dyKe9bhcSRsLTvcOUoQx5BN1sQz2WNi3nnZlysPqy8Jk2m33sYGfCjzLQyzAmJfnvnPv4nR26BGt/qvu8rfPffdp6wF/H+0HvHZ/CtuAVV5/P3zRLQ+qjw/jUUoXooSY5kmHW9VlsnO/yc27NFG5Pmc1hQMDBRsB2wxqseSdn+yhHKg7a7CNgBXpyX0DsX8sWoi5Zz8OYL6pv6amW+bjKG7wIdf4kmEswkVbkSWM3u/6dM7aZMhCjHGDcH4iReXB9AdS+baj4WSldTRX/raP4fxU4aceQLIdGPvYvjDz8W5qOoUyN2NHLgYtvFDrm+wN9LQ0odasOSHifgyofv0lU3m0cNzvgBYDLYTQdFTMTlM2XN6/DwytyH+1qQ38YuQ/fQk0ds/zg4a9df5IalGx//IQ3ifE/MxxwvzUP/A8Zej6Bp5XqKd1H6xcsnJf853wu4M/yke9N7CUHNMabjFYeGvXn+25G64LgyEpNv+ZuN4lBSt6jUpZgaS7qgQD/GNGB2JWSdyU7XR208Vvctl6vi+D1DZPpmPrDsAajvJ+EpVUrGWAwN/MJWIJ47fYs5nlLRKimrWF16lZ76DfWB7Hw0FCDcsu/6r/+aOvvgamtHLN2sid+kS68rCaHa8CWtQHV0cEa3bd5/Zli7MjHwPFoiZjOm2Icud3dCapiOL+NbCwVFiMY4rX54wHo1qkj21PkyBEFZK/duJTB3jl1NVY2G6saTb/JoYmnwNkbjYzhgrCjjmB7vMh3g7xMcrRgrtNyikklcODQLxLVGGE33+DC6Hw8nlwme1jFfkx49hC4AInEbhAbQXxKnHhv7sXcx2ZO2B2LLBP+92tAmjZO3d5YNlPggfxaQyDCg7sGYV6JuPseRnMQYoyMcNlDa/yJXl3h5A1p8RLM3MYNjjUPt54lm/gA+/OFODWdHmeHaFG65ErFH1l4JHkexe/4c1fCuPI/CNLhIrZ3urNWLYiNbwf04MBz2KrhKsjNTFUnRMshNDR3+RJtByVcXDK6JJ5+xKtYh4di4g6HdlwCfX32smcXEJmfeqoePOFTNQvIHH3Wwv4HBTM4IKXnnoqjZjzdv+PkIk30pSqXkdoWI4s2SrbfdtpRuh4Bd6MukPZMaGrkmdYvWwRMrrdOBIlAkxQaVDQ7/oCPsyYr3AAZdZQ/hx3Gm/gnoM5URmSt3zvggqEM/RB065V8sK2gjRis4UEMGcrqYLGfUFp5jg9RufLCslYT5dBBtyT04ggoXtmMXuCG9aotENBQPWwCZENuJ5pI5Y1vRusi2ut1IbyVJGihwlzffwEZF8JPO+WjfN8xhKt9APVqeuVDVQvZS6dgGCWVqNQRJDuXhvM8twmRqZLy8FPQktx31KTbr/Qs9l0QSAv4SA9ZdwAmBsGeS/+M2ddz2iaCCLHQK4d+FKytCXk6ODiguE66WLhFTiehyDlCSD+wqds8QmFsJVLoqK4tJrfMd4DTjp5umEJfnJpwaFSvMlvxKvct1qkfbsvdLt68/+DZlzPqMDk0/OKyYIFjf8rrRrOnDDykEx5cpGxT0C5BOMSK2tNP+TahrOhGo/7R8EuwgnBz1jyIM8yq7b7oOemd2g0YYsvNHDitT7TsKCGSEQRqfacziVCy3gQb3o3H+ABcki88+NKYYVLJN7sTP/PVLcLZmH50drFUBd0DQh0qsHYjrk6q5ZWONVFz12eMF5l/bpVRF/vS0JiLyUgrJh0DSqaqFVrAamcO5ekOkyJpZGLZVfO4pPrWLi0DWZyI2+LTYGCJR/D0BPZtpq7wM8aGh4kecQHCEsBAmIsTUPwFrPnQ+aowlp7aCPisFiJS8vKco8T2EI7tLBL/mKZlOTIRqaK2hHd+eN5FHeayF7NSbfiNR8KLgSm/sI0LQzGrV/Ue2imj5TzVZZ2rsRqqXvxH+cJrFmjkARTU8aDzryfaI5NqqRFD8m68y6/L2Q/OaROwO9J7Ol4WG6KzTyCllGOu9up4/O0jxOIaBB5fl2uYtzkpokD8Bvzlupi5WpQAi4ykWSAuSpORbgVYZCtNhW8vi7kh4KUZxbNT5EpshC5Te7pTpogNOYAprHSb7lZwdd0j/j0GKdY0mnb6ziqUDcU0kdXkD220lf44Xly5oPLO5d4xSsHuy1u7yJpKhzsIT4EAcKvLVcmqxrAAgi++5HVPpMkMipA2gZM1TfG6GtqCe1ixnJDySsmiZQs3y+LNpMejryHtsXyLw5xe9Fhn7gZCjaHiRr3TnJbt3KnFrGw6mxOvxGvSSHZI4rEgfelhBiH+rc/cu7HEYualIJhVRSUvhOwvmBtKjejTwF7YljGzn0TT6TCdV9KS6E7lBS/VKoInNa4mOrcACSgEeDZszZT1tGkvZmKz6WI59xXquKwFlJiHEoVg8X0Cx4DU1/ixB+ZGpsd5gntCbeYbgdM9L0MlwmMYVr+8dffFUSyA0ojIh3zsf7nKacsKzNXMsIaCPN9Sm62Zl8S6VDHOig9S3/TvWgVUfxTRznPxc7LvwP0EdLxQod+5hZhT+YS3E5+FX2D23U1ad58RJwjnO0PC4RjURJFDUH2/+VMMvyWYJSNo4WG14JLPrtEI0RemgW/h13RYTTWyOL9iaM0fZeJZvFioON08nv6pqT0rCf0Hp/rWZ51yCqT3SLua9mXZyo+A25ctFSldO9HX3VOJeDvsitQG4L/4hzdaRPpV8RocqUO9Wk5vFS8esCOMpzJIWu8m97u9nnAd2ZnMtw63pJ87Hi3yJ71uFnqkrfE+dcbfWslptm6BUXEMyVoUYaqHIhzP/e0qT5FQnnTiGVM+h+CoJn/YpYyqjUOzT4rwzdsipNO6Jw6paMtorUKpquBpOD0YNZj2A4qCESQoOUhB69FwUU8Mq1fAUaHkCdgQY2QBQ64v4JMX40RP8euN1uGLsDZmYFBd2Z1SyDQQJU2LqIh2GNid9Cpjl902yL9Ut8cyLjNw7Bu4RO3j34Zlx5zh9dIXBau0xD8l295Tx3GOSoWItzG/CKndyH4sLPOTXjslWQ2tSK71yjE1HyUZa/u+8kcRqYrE43PWP1fhOuozH0+6l4hk6Af8ICKALDKg2qUaMqcZTvF4vAQ1rwNjeiOqXiXOejwPyODe/vTNkjLLd986urxAjDIYkjLQily4OMVxoQMD0QljjnqrHpD1+r2dJpu9sKe9fEWqpJDpZ328ruJgUmxumcBGQAmxc0pOMwd9M67jCZ4e/oOA5P0hsKpMmVbjBfPBaIQt8FDUulrZsfnOQipPrMuBf0XbBBiJgVJ296e9TlAwtJiM/LMjrXJ8rGHsPWz9RgB2heN7aoK/LH34Xf00GjnvX0HoNpq/Tq4/aDTfKyrFmnXn+O7BttvvCE+lKav6Ow7oZfTP3OqLLJ9tcxcjiAlR75Dw6ugeYwWChI7YFDoltwVDbd1OWuR1mSHKegj82qL0tnU2o68H+lq5+nClusHHmkJtCCleBRdYNK5W3BpTxus8jqpflHkSWKXAnwQjPt//6j/I7//P/8Sz4pP/BJPf+3xHvx1YX9W/Ebxj+hGmh+jyOX/BHT7/19/6kr5JY4npFL7s/OUdUwA/Iq6Tl1U/y7rHEnviGEa9bVnVx0eWi9oGrR+R/0UccTDxPCWVpJUcq8AVRJRjqTQ+u7h87y7mubAlcO5N/Lp+etc/S/Ke7K6IXX2aocMfEnnlNJBKZoP3V7bZTl7SoOx1AQOUWI+C5pSlm+l61YxD4CDzV/5cU/9XwT+175dSe1rD4e+XGdagjChgudhrvHkvdlJUBunhA+CecRyl8rFV+EM/Wp+D0VzL80pgc3FbvzS9WlUwzt4HHoQtXs6vMU7JaRFKlfKOkrydnVQExIBfRHGg/R9ndQQNqL9m9t7Uxpw7wDvGbfjzkcmQ7pyyh3xZbSqg0rpYv0Ay2U5oejRhHxjwbSW8iQBaPGpqT+BJ7dBQaFYc0bjaEy597vkV4teK38d7ycas7HIvoWmW6V0pADDsr0wuQGkieKQLbVTWUMSKWMxabUCcnc4NHvLAUWRp5pHNHlVocx09tdzCr2c2j+0ThkT7AiSacnm7GcchBC/z2CEPkFxeBcHkXj1w+B34gbygq3AbnKZMTa/MogIdf0eyCwZBnV1bX3qeVbLr4NZEyO/4xize/H78QLgpeRLrj2EwbphgM0nYcqS8HV8JpfM9jU2Fd+5oGop2CsOu/+ckhE7mGyzX8M5yp948x5EOLv2CgKejWYvDdT4/MO1L63zB3WyJVkqtL7iRqJO1A1HqrYmN2vEcDxTTvKcwQmbtjio34pEk5ZZsZwjw1eEPNmNfSGEwEUKdV6yxiTFw2B9VBvANFoBkSOONPxiADrU9sm/5xrX3c2KSRcUh99i/gXy8sfuVMChXM0PUIR3Mrq3l7vrsm7Y7FZQnqKV0DXKLuLZvF2YdRRefE2hUyKLmOiUI4hWaiAU3kqfkurATCk+lE0T+a8aZmza2h1s7lFjIfgfR2AWqF6tQC6URHxePRfwgvLZx9VX7LAy7GIVT82xIYPpEmCzWt9ZiRvGo4P4Tqu5TV/N9AHI1ujoEs0Oa/6T9qpUfgsacLLGXWzb2J4vrtRDYJ3QcvykVtI/i4ZRc2tnw62C9LDJi6UbaYkAg0FK73zXH/eN7web1oQYuqdZpR8O8udWjUZXeBnYGye35p2toQA/lF1ztDCRHS2qRPIT2G3YcEwqU5hxPH59L9JLEKLh3wD4+mhqwq5vbCq05DTdEfYE4CKMmvpVGx87+UIhwcVth0tT5jgUGmaANaqv5HnUqbWTXD2dD4jZnee1xO9MF5TSqJPD+vCXrCkh7nXUXynlivfbmblhahkrUcMbNrlI95iSl7vXEUWRVKTG3HOV3H6XLJEE9Vt9ms23N/gxXv3dJOqTd1oH3ZYBHSXSLBVLfasnyw9jMebIb/1lViDCoJkFJZeQD0ujNU8LYWhMrjLMnAuZYtGtiFORd4CQAUbsyYzXNaBCllqn0oPB8jOrgbHtri3J6VdnDE9Pg61rNB8OwsfJSqfCVH/SEWKMFMK3a2TrVpMgJqjwEDBKxRkb+ke09VugQYSMPlpjz5KszFKCO20qH2UzolBerDYODZnMnQwHMLLNX3OnGUQhMUOhWCjWTkNSbPiTG2EOVYweZ7CE3M85O0aTaGVRxi2ef55RPsgUl8LyCyHQc0pAeS80H0Hp35htyvfvVSM6lOM2Hi4QN5YAj9mUvpWNrxNdny34wogzIcD9IW2X4lmQYZr5scwe9sCmZuRjWcKf7BKwfdZiigIqZnPlpQtwMqSBX3B3iLnjU0OMpWpou4PdXbipP9LOS4VoyUxzbd2Pm1IoIAlJApzNktx0AWteQCW3XwLWZKu7YPyQLWvS884ligTbQH4DyWCB0HLsuDJlGNnHfTj0r6otBa+DHLpJUGp598KyT/XB0Wei64T7jL5Tb3xjjIwO6WlUHrocU785w+kpiYBRBd8MCzDAQaHLmih9uOgbVzBQlCf2gwMF14DdT0o6L8imDwX8hYhnnRKEFhA4j0fcCWntir80VfQauMH1jYXp7ZAQnAQ2xcYV60Cwr7/CzTyr8g/OgQd3PHC4Vuq6VCUWyHzip/K1x8VQ24IZaQAIHSy31ixBK3pUSHrpqWQlD+CUHty2kZbMBgcQx/g0BiCVHa+NFps7Qsi/Yyjo7DIrA0luhRfI8OjZSxQ0FdmqHiUCuyCAMFf6YKigF/DIBniNCsG68qX8HENl1iykzVGXN5QZ4/zHA4azyMS4D1oFMC2LQx3pzqV8cAgblr+Bn10KXS1HcixdJCG3fJ00JpVsO6JF9CsdCpL7D2OrECFY07gzAbAkPRMndgcxJcumaH1LEbcXshyMinstkOBCXhaRgf1nxK7HubEeACnK9iF3nh9kts+UOJp/IARa8eKniOdUrfnr90oGvUG4zFFXmkXK7BL12sP3oBOZBYbuo40ohmMLubRSyCLFULkjDMstV28Ksk8ptO2SKIjX5QarlrFqtU6uytwRhJgGgTtp2J11QPoBD0PQ9K78c8BOygbryzf4S0zHguOHWCKmOf/Hgddquj+UcngG0JrkU2lN1NvTe+e3QOfVf43sF21RwNvz6+TlHIm9XfxoeSWXU2fuSqW8gUhxXceQCeBTfCfOmLE2+QPoKCyEb8wuY5ojxzpJN6f9klZstr0/ksaDxrqNrW6/5Fdg38J/fSplcMexXeNSBVerBkUyZzXAUPU1H4lCfTcbi5M+EEHMWt3W9JFY7wawNrP1dhf6p/oechP58hcDILbJeyBgveRZXs/OTXHE+7pmSG6W/zEE/zKREy5qzaLy1B7159tW3B9iZxqiF3mpjPpnyq/xtIuPQFjG/7PqdayXPnD//4p1/43q67HbpgJ8FOQv0/UBCYqb8zSPcyMnZAWg40XN5XXjcURHP7JQ2D0qy3HsJ28q2yZxrDSjegr7bduqLr5d/iQRPjSf1UfKe/2iPI0rxU+Ee7YiTJdaCO4KpKTGgn3UpabBnP5gV56/QzxguveDCDMDV8Lp0SBxDIJrcwNNC9AMi4QZvhf/tC9l3Bk2z1S2a7pnW2N3/0xs+/n56FENOjJV2Ee4MEllkk+hEXpgC78L9z1sfVbgXjk8JUpD3LlFrLAVCxBs6CEygmuHh0xSwYFBVrkBhQY4pC4mUf/xRDqtGXYVH1v6/lu1BnIP3EF96b3nT7B7qE2A0tSIXYixgzkCeICHeFQO6qlda8KMZ63HW4/EWuAjxRfCOknOP76mMJVMeAf2I3pS5MKxE/2C3rjT0VViHdRuI2NWDoAVKdX05qtk2R5Z1Tv69istwRiaLFPGusC4ysE24Gp+Ft0Fqnp/tdAZi+7fiee0COTk1OJpe0ZRv57kICPwBYBeDzl0mYWxgNdeO9jzrwB2sGokVdDCpey/I6Ak7RbIjy1rfP0tZ2GC2VEybUVaMKvbjxtPmfG/jK3au179/FRGITD+Y5G6AgCoFVPigUWhFr1wdzDevh9JGHk3/j5C1jJoOgJgWiGok4r71WqQF9gBpcfJNiMi4CkAB1QklP4KPWo0Zb4ADzIaZIvmZRmLKhiWjZjalBxu6wdXkpsf2ig7QNcAbCZ3nMFAzXPEHPMDvPmPZFZGKbGomWx72l43Jr1mYdTY65eMP3vXKscb/ukf/Dg6esdsBlm01WYcN7ImkQDEW3ASgpUWEY2JFP3jyz03SvGTN4Z7ASHs6iuIEg2wc75P19b9KHJ+sEs0WB/LvM7gVti6D5Jh49ZplefhseC5aKFBRTnAGFGoZPdk3KCvecu9f/ctCYuozfy2xktSdrc1hd9fgoHrYLV9sneVoUYj1zs1CJfec7uwX3yPEHehX4D679js5wUNEIOfvel/hTwLrEXkuwe900xM1WkZN9pbREU8y/hXlmE0IhDVr1cdxL/Z3KMj9b2X2454KuNomoF8gXM026K0QR0Tyq7HWXOHd3rX1aOHOjFtTI0CP97Z+JtMGLdAsqzgH8NudSL4NMG+NpUU0Z6qRVF5pA0eVvEtzrC3cnf+6YavTXx2zG531jKDVyMQnPhRl0Pb/H3ogmM/lyKAIZHQdB3imwPJySBGIT23djGp+qFLSexABibuA/nQrRLnPJI6SAQB1hqlFMMtGZIaAVoBgqdxak6VAXbQeza6unUxWjq0Q5yAQ/Pm+1LvJLPcyAfXQ4sxn/9UO39uQtRQgUHZ6bt/gaz/8qJy52hkAoxH5xPp3VCx2p2kze7b/xLmmNsQzhx1ExyO/ADODjRaeVor4QiV87TaWL2S5IqwlQC2l/Wi3r7uRfp6INoyJP6NLr2IY8U0o5zD74DeEBY24ydS1xMHPb66zz6tBbNbdetNy0JRUqCsLBm/dAYnSgK+5gAGbTnfxxpNJ2pSyU5x92hE+KqZpXNw0Y2ZRzoTLG05HTvcRDTKdateqHrnYP0G7W39Bv//o3a42U6/zt8E98ZybbOAm/KFsxEw5S+XRx8qjiTewnPr//grh/VPGW5raJwEtyX1HLFcOnf/8yg/96D6/Rq7Cn+Sq5EdWV0Uq9T/2fv19DrzXSI211sAUQEdbSrW9cYswoCBSmXldpTZLXWGtIZAmK6BZBwai/v/r40HCvfh4f3HBeZLB9BDcdXiKNCXPY+PqTI3r45i+d4D/XJg9I8PYhiG6EYJLS7Iqu66l7ZYTKOJ1vRnWkhchRXxEeeknvqisB/T1G9AbzYfIIbho/GF+FjQ7+J8ZaTUXOidK5ifdpJ4Z+EfRHxN1+3Q2Dfiz5hraiB4wGWm7p/9LqjMAAAAA";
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
  const E360_IMG = "data:image/webp;base64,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";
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
  customElements.define(TAG, ApplianceElectricMeterCard);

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
  customElements.define(TAG + '-editor', ApplianceElectricMeterCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Compteur électrique animé : disque rotatif, LED d\'impulsion, totalisateur kWh, puissance, consommation du jour, coût, tarif et phases.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards',
  });
})();
