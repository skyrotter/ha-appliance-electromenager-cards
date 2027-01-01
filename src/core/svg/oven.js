// Exact front portraits of connected AEG/Electrolux single ovens. See docs/cards/aeg-electrolux-ovens.md.
// This is an illustration of reported operation, not heater/fan/steam telemetry.
const ELUX_OVENS = Object.freeze({
  aeg_bpe558370m: { brand: "AEG", finish: "stainless_frame", panel: "knobs", handle: "silver" },
  aeg_bbs6402b: { brand: "AEG", finish: "black", panel: "knobs", water: "round", handle: "black" },
  aeg_bpk748380b: { brand: "AEG", finish: "black", panel: "excite", handle: "black" },
  aeg_tp9sb83fab: { brand: "AEG", finish: "black", panel: "touch8", water: "square", handle: "black", upperTrim: true },
  aeg_po7000pt: { brand: "AEG", finish: "matt_black", panel: "touch4", handle: "black" },
  aeg_po8000st: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "square", handle: "black" },
  aeg_nbe7p731at: { brand: "AEG", finish: "matt_black", panel: "touch4", handle: "black" },
  aeg_nbt9p831ab: { brand: "AEG", finish: "black", panel: "touch8", handle: "black" },
  aeg_nbp9s831ab: { brand: "AEG", finish: "black", panel: "touch8", water: "square", handle: "black" },
  aeg_po9000st: { brand: "AEG", finish: "matt_black", panel: "touch8", water: "square", handle: "black" },
  aeg_tr7pb731sb: { brand: "AEG", finish: "black", panel: "touch4", water: "round", handle: "black", upperTrim: true },
  aeg_tr7pb731st: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "round", handle: "silver", upperTrim: true },
  aeg_nbr7p731sb: { brand: "AEG", finish: "black", panel: "touch4", water: "round", handle: "black" },
  aeg_tt9pb831ab: { brand: "AEG", finish: "black", panel: "touch8", handle: "black", upperTrim: true },
  aeg_po9000pt: { brand: "AEG", finish: "matt_black", panel: "touch8", handle: "black" },
  aeg_nbr7p731st: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "round", handle: "black" },
  aeg_tt9pb831at: { brand: "AEG", finish: "matt_black", panel: "touch8", handle: "silver", upperTrim: true },
  aeg_nbe7p731ab: { brand: "AEG", finish: "black", panel: "touch4", handle: "black" },
  aeg_te7pb731at: { brand: "AEG", finish: "matt_black", panel: "touch4", handle: "silver", upperTrim: true },
  aeg_te7pb731ab: { brand: "AEG", finish: "black", panel: "touch4", handle: "black", upperTrim: true },
  aeg_po7001spt: { brand: "AEG", finish: "matt_black", panel: "touch4", water: "round", handle: "black" },
  aeg_bse999330m: { brand: "AEG", finish: "stainless_frame", panel: "rotary", water: "square", handle: "silver", diagnostic: true },
  aeg_bse788380m: { brand: "AEG", finish: "stainless_frame", panel: "excite", water: "small_square", handle: "silver", diagnostic: true },
  aeg_kmk965090t: { brand: "AEG", finish: "matt_black", panel: "rotary", handle: "black", diagnostic: true, compact: true, mesh: true },
  aeg_oe7p621ab: { brand: "AEG", finish: "black", panel: "four_knobs", handle: "silver", upperTrim: true, diagnostic: true },
  aeg_bs7800b: { brand: "AEG", finish: "black", panel: "cooksmart", water: "small_square", handle: "black", diagnostic: true },
  aeg_cm7600b: { brand: "AEG", finish: "black", panel: "cooksmart", handle: "black", diagnostic: true, compact: true, mesh: true },
  aeg_ksk998230t: { brand: "AEG", finish: "matt_black", panel: "rotary", water: "square", handle: "black", diagnostic: true, compact: true },
  electrolux_eod6p77wz: { brand: "Electrolux", finish: "black", panel: "explore", handle: "black" },
  electrolux_koddp77wx: { brand: "Electrolux", finish: "stainless_top_bottom", panel: "knobs", handle: "silver" },
  electrolux_eod6p77wx: { brand: "Electrolux", finish: "stainless_trim", panel: "explore", handle: "silver" },
});
const eluxOvenModel = (c) => Object.hasOwn(ELUX_OVENS, c?.model) ? ELUX_OVENS[c.model] : null;
const eluxOvenState = (c, entity) => {
  const word = String(entity?.state ?? "").trim().toLowerCase();
  if (!entity || word === "unavailable") return "unavailable";
  const domain = domainOf(c.entity);
  if (domain === "binary_sensor" && entity.attributes?.device_class === "running") return word === "on" ? "running" : word === "off" ? "idle" : "unknown";
  if (domain !== "sensor") return "unknown";
  // Strictly meaningful actual operation-state words, not the selected program or power.
  if (/^(running|run|cooking)$/.test(word)) return "running";
  if (/^(heating)$/.test(word)) return "heating";
  if (/^(preheat|preheating)$/.test(word)) return "preheating";
  if (/^(off|power_off)$/.test(word)) return "off";
  if (/^(ready|ready_to_start|idle|standby|on|power_on|paused|pause|delayed|delayed_start|scheduled|finished|complete|completed|end|end_of_cycle|error|alarm|fault)$/.test(word)) return ({ on: "idle", power_on: "idle", ready_to_start: "ready", pause: "paused", delayed_start: "delayed", scheduled: "delayed", complete: "finished", completed: "finished", end: "finished", end_of_cycle: "finished", alarm: "error", fault: "error" })[word] || word;
  return "unknown";
};
const eluxOvenNumeric = (entity) => {
  const raw = String(entity?.state ?? "").trim();
  return /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) && Number.isFinite(Number(raw)) ? Number(raw) : null;
};
// Diagnostic-backed physical variants. Actual narrow 45 cm fronts preserve the
// control fascia height; only the single glass-door section is proportioned shorter.
const eluxDiagnosticOvenView = (c, m) => {
  const y = m.compact ? 40.4 : 15, h = 123-y, top = 21.5, split = y+top, steel = m.finish === "stainless_frame", matt = m.finish === "matt_black";
  const face = matt ? "#242527" : "url(#ID-eluxdiagglass)", rotary = m.panel === "rotary", four = m.panel === "four_knobs", cooksmart = m.panel === "cooksmart", screenW = rotary || cooksmart ? 38 : four ? 25 : 38;
  const frameX = steel ? 11 : 6, frameW = 120-2*frameX, doorY=split+2, handleY=doorY+5, windowY=handleY+6, windowH=123-windowY-18;
  const knob = (x,cy,r,metal) => `<circle class="elux-panel-knob" cx="${x}" cy="${cy}" r="${r}" fill="${metal ? 'url(#ID-chrome)' : 'url(#ID-eluxdiaghandle)'}" stroke="#58595b" stroke-width=".4"/><path d="M${x} ${cy-r+1}v1.7" stroke="#c5c5c7" stroke-width=".5"/>`;
  return `<defs>${DEFS}<linearGradient id="ID-eluxdiagglass" x2=".9" y2="1"><stop stop-color="#1a1b1e"/><stop offset=".55" stop-color="#07080a"/><stop offset=".7" stop-color="#202124"/><stop offset="1" stop-color="#050608"/></linearGradient><linearGradient id="ID-eluxdiaghandle"><stop stop-color="#292a2c"/><stop offset=".5" stop-color="#565759"/><stop offset="1" stop-color="#1c1d20"/></linearGradient><pattern id="ID-eluxdiagmesh" width="1.1" height="1.1" patternUnits="userSpaceOnUse"><circle cx=".55" cy=".55" r=".2" fill="#969699" opacity=".36"/></pattern></defs>
  <g class="built-in elux-oven" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-water="${m.water || 'none'}" data-handle="${m.handle}" data-upper-trim="${m.upperTrim === true}" data-cavities="1" data-chassis="${m.compact ? 'compact45' : 'full60'}" data-physical-height="${m.compact ? 455 : 594}">
    <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/><rect class="elux-physical-face" x="6" y="${y}" width="108" height="${h}" rx=".6" fill="${steel ? 'url(#ID-inox)' : face}"/>
    ${steel ? `<rect x="${frameX}" y="${y+12}" width="${frameW}" height="${top-12}" fill="${face}"/>` : `<rect x="6" y="${y}" width="108" height="${top}" fill="${face}"/>`}
    <rect x="${60-screenW/2}" y="${y+3}" width="${screenW}" height="${rotary ? 8.6 : 12.5}" rx=".25" fill="#06080a"/>
    <g transform="translate(60 ${y+(rotary ? 7.3 : 9)}) scale(${four ? .4 : .5})"><text class="lcd" x="0" y="0" text-anchor="middle" dominant-baseline="central" fill="#e2e4e8"></text></g>
    <path class="elux-cycle" d="M${60-screenW*.34} ${y+(rotary ? 10.5 : 14)}h${screenW*.68}" stroke="#ee614f" stroke-width=".6" opacity="0"/>
    ${rotary ? knob(60,y+16.1,4.4,steel) : four ? [18,30,90,102].map(x=>knob(x,y+11.5,3.6,true)).join('') : ''}
    ${cooksmart ? `<text x="14" y="${y+9}" fill="#858589" font-size="3" font-weight="bold">AEG</text><path d="M25 ${y+8}h6" stroke="#737478" stroke-dasharray=".5 1" stroke-width=".4"/>` : ''}
    ${m.water ? `<rect class="elux-water" x="${m.water==='small_square'?96:92}" y="${y+(m.water==='small_square'?7:4)}" width="${m.water==='small_square'?10:14}" height="${m.water==='small_square'?6:13}" rx=".5" fill="${steel ? 'url(#ID-inox)' : '#111216'}" stroke="#66676a" stroke-width=".5"/>` : ''}
    ${m.upperTrim ? `<rect x="6" y="${split-1}" width="108" height="1.2" fill="url(#ID-chrome)"/>` : ''}<path d="M6 ${split}h108" stroke="#65666b" stroke-width=".45"/>
    <rect x="${frameX}" y="${doorY}" width="${frameW}" height="${120-doorY}" fill="${face}"/>
    <rect x="13" y="${handleY}" width="94" height="3.5" rx=".6" fill="${m.handle==='silver'?'url(#ID-chrome)':'url(#ID-eluxdiaghandle)'}"/>
    <rect x="18" y="${windowY}" width="84" height="${windowH}" rx=".7" fill="#0a0b0d" stroke="#25262a" stroke-width=".5"/>
    <g opacity=".18" fill="none" stroke="#858589" stroke-width=".5"><circle cx="60" cy="${windowY+windowH*.48}" r="${m.compact?8:13}"/><path d="M22 ${windowY+windowH*.64}h76M22 ${windowY+windowH*.86}h76"/></g>
    ${m.mesh ? `<rect x="18" y="${windowY}" width="84" height="${windowH}" fill="url(#ID-eluxdiagmesh)"/>` : ''}
    <path d="M19 ${windowY+1}h32L19 ${windowY+windowH*.69}z" fill="#fff" opacity="${matt?.02:.04}"/>
    ${cooksmart ? '' : '<text x="60" y="116" text-anchor="middle" fill="#a5a5a7" font-size="3.8" font-weight="600">AEG</text>'}
    <g class="elux-symbol-door" opacity="0" fill="none" stroke="#e8ac62" stroke-width=".65"><rect x="109" y="${y+2}" width="3.5" height="5.4"/><path d="M109 ${y+2}l-2 1v5l2-.6"/></g>
    <text class="elux-symbol-error" opacity="0" x="110" y="${split-2}" text-anchor="middle" font-size="4" fill="#f16d63">!</text>
  </g>`;
};
const eluxOvenView = (c) => {
  const m = eluxOvenModel(c); if (!m) return "";
  if (m.diagnostic) return eluxDiagnosticOvenView(c, m);
  const steel = m.finish.startsWith("stainless"), frame = m.finish === "stainless_frame", trim = m.finish === "stainless_trim" || m.finish === "stainless_top_bottom", narrowTrim = m.finish === "stainless_top_bottom";
  const matt = m.finish === "matt_black", fascia = matt ? "#252525" : "url(#ID-eluxglass)", screenW = m.panel === "touch8" ? 44 : m.panel === "touch4" ? 32 : m.panel === "excite" ? 19 : 21;
  const knobs = m.panel === "knobs" || m.panel === "explore", kfill = steel ? "url(#ID-chrome)" : "#1e2023";
  const dial = (x) => `<circle cx="${x}" cy="28" r="3.8" fill="${kfill}" stroke="#55575b" stroke-width=".5"/><path d="M${x} 24.8v1.2" stroke="#b0b0b0" stroke-width=".4"/>`;
  const logo = m.brand === "AEG" ? "AEG" : "Electrolux";
  return `<defs>${DEFS}<linearGradient id="ID-eluxglass" x2=".9" y2="1"><stop stop-color="#1c1d20"/><stop offset=".52" stop-color="#090a0c"/><stop offset=".68" stop-color="#1b1c20"/><stop offset="1" stop-color="#030405"/></linearGradient><linearGradient id="ID-eluxhandle"><stop stop-color="#27292c"/><stop offset=".45" stop-color="#525357"/><stop offset="1" stop-color="#1b1c1f"/></linearGradient></defs>
  <g class="built-in elux-oven" data-model="${c.model}" data-view="front" data-finish="${m.finish}" data-panel="${m.panel}" data-water="${m.water || 'none'}" data-handle="${m.handle}" data-upper-trim="${m.upperTrim === true}" data-cavities="1">
  <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/><rect x="6" y="15" width="108" height="108" rx=".8" fill="${frame ? 'url(#ID-inox)' : fascia}"/>
  <rect x="${frame ? 11 : 6}" y="${trim ? 17 : 15}" width="${frame ? 98 : 108}" height="20" fill="${frame ? 'url(#ID-inox)' : fascia}"/>
  ${frame ? '<rect x="11" y="27" width="98" height="8" fill="#0e0f11"/>' : ''}${trim ? '<rect x="6" y="15" width="108" height="2" fill="url(#ID-inox)"/>' : ''}${trim && !narrowTrim ? '<rect x="6" y="34" width="108" height="2" fill="url(#ID-inox)"/>' : ''}${narrowTrim ? '<rect x="35" y="17" width="50" height="10" fill="#353537"/>' : ''}
  ${m.upperTrim ? '<rect x="6" y="35" width="108" height="1.4" fill="url(#ID-chrome)"/>' : ''}
  ${knobs ? dial(narrowTrim ? 44 : 30) + dial(narrowTrim ? 76 : 90) : ''}${m.panel === "explore" ? '<g fill="none" stroke="#8d8d90" stroke-width=".3"><path d="M23 24h3m-3 4h3m-3 4h3m8-8h3m-3 4h3m-3 4h3"/></g>' : ''}
  ${m.water === "round" ? '<circle class="elux-water" cx="101" cy="26" r="${knobs ? 4 : 4.7}" fill="#17181a" stroke="#515255" stroke-width=".45"/>' : m.water === "square" ? '<rect class="elux-water" x="91" y="18" width="13" height="14" rx=".5" fill="#17181a" stroke="#505054" stroke-width=".5"/>' : ''}
  <rect x="${60-screenW/2}" y="19.3" width="${screenW}" height="${knobs ? 9 : 11}" rx=".2" fill="#07090b"/>
  <g transform="translate(60 ${knobs ? 23.6 : 24.5}) scale(${m.panel === 'touch8' ? .59 : m.panel === 'touch4' ? .44 : .33})"><text class="lcd" x="0" y="0" text-anchor="middle" dominant-baseline="central" fill="#e2e4e8"></text></g>
  <path class="elux-cycle" d="M${60-screenW*.34} ${knobs ? 27 : 28}h${screenW*.68}" stroke="#ee614f" stroke-width=".6" opacity="0"/>
  ${knobs || m.panel === "excite" ? '<path d="M49 31h22" stroke="#777" stroke-width=".5" stroke-dasharray=".8 2.9"/>' : '<text x="15" y="25" fill="#888" font-size="2.7">AEG</text>'}
  <rect x="${frame ? 11 : 6}" y="37" width="${frame ? 98 : 108}" height="${trim ? 78 : 86}" fill="${fascia}"/>
  <rect x="17" y="44" width="86" height="3.5" rx=".6" fill="${m.handle === "silver" ? 'url(#ID-chrome)' : 'url(#ID-eluxhandle)'}"/>
  <rect x="18" y="51" width="84" height="55" rx=".7" fill="#0b0c0e" stroke="#27282c" stroke-width=".5"/>
  <g opacity=".22" fill="none" stroke="#7b7d80" stroke-width=".55"><circle cx="60" cy="77" r="13"/><circle cx="60" cy="77" r="10"/>${Array.from({length:12},(_,i)=>`<path d="M60 76q5-3 3-8" transform="rotate(${i*30} 60 77)"/>`).join('')}<path d="M22 68h76M22 87h76M22 97h76"/></g>
  <path d="M18 51h84v55H18z" fill="none" stroke="#29292a" stroke-width=".7"/><path d="M19 52h35L19 89z" fill="#fff" opacity="${matt ? .018 : .045}"/>
  ${trim ? `<rect x="6" y="${narrowTrim ? 119 : 115}" width="108" height="${narrowTrim ? 4 : 8}" fill="url(#ID-inox)"/>` : ''}<text x="60" y="${narrowTrim ? 113 : 119}" text-anchor="middle" fill="${trim && !narrowTrim ? '#1b1c1e' : '#a5a5a7'}" font-size="${m.brand === 'AEG' ? 3.8 : 2.6}" font-weight="600">${logo}</text>
  <g class="elux-symbol-door" opacity="0" fill="none" stroke="#e8ac62" stroke-width=".65"><rect x="102" y="20" width="4.5" height="5.4"/><path d="M102 20l-2 1v5l2-.6"/></g>
  <text class="elux-symbol-error" opacity="0" x="106" y="32" text-anchor="middle" font-size="4" fill="#f16d63">!</text>
  </g>`;
};

// Four encastré simple, de face. Les vues de côté et double conservent leur géométrie.
const ovensView = (model) => {
  const brand = new Map([["bosch_hbg7741b1b", "BOSCH"], ["siemens_hb776g1b1b", "SIEMENS"], ["neff_b54cr71n0b", "NEFF"]]).get(model);
  if (!brand) return "";
  const bosch = brand === "BOSCH", neff = brand === "NEFF", siemens = brand === "SIEMENS";
  const edge = neff ? 14 : 9, handle = neff ? 17 : 13;
  return `<defs>${DEFS}
    <linearGradient id="ID-glass" x2=".6" y2="1"><stop stop-color="#313239"/><stop offset=".45" stop-color="#15161b"/><stop offset="1" stop-color="#050609"/></linearGradient>
    <pattern id="ID-mesh" width="1.5" height="1.5" patternUnits="userSpaceOnUse"><circle cx=".7" cy=".7" r=".35" fill="#111214" opacity=".32"/></pattern>
  </defs>
  <g class="built-in">
    <ellipse cx="60" cy="124" rx="56" ry="4" fill="url(#ID-shadow)"/>
    <rect x="6" y="16" width="108" height="108" rx=".8" fill="${neff ? 'url(#ID-inox)' : '#050607'}"/>
    <rect x="${edge-2}" y="16" width="${124-2*edge}" height="108" fill="url(#ID-glass)"/>
    <rect x="${edge}" y="34" width="${120-2*edge}" height="1.8" fill="${siemens ? 'url(#ID-chrome)' : '#070708'}"/>
    <path d="M24 36h72" stroke="#000" stroke-width="1.3"/>
    ${bosch ? '<circle cx="60" cy="25" r="8.1" fill="#101014" stroke="#58575c" stroke-width="1.4"/><circle cx="60" cy="25" r="6.9" fill="none" stroke="#e14451"/>' :
      `<rect x="45" y="19" width="30" height="11.5" rx="1" fill="#08090c"/>
       <path d="M46 30h28" stroke="${neff ? '#c24638' : '#35c5da'}" stroke-width=".7"/>`}
    <g transform="translate(60 25) scale(${bosch ? '.31' : '.62'})"><text class="lcd" text-anchor="middle" dominant-baseline="central">OFF</text></g>
    <circle class="led l1" cx="32" cy="25" r="1.1"/>
    <path d="M37 25h6m34 0h12" stroke="#aaa" stroke-width=".9" stroke-dasharray="1.5 3"/>
    <rect x="${handle}" y="41" width="${120-handle*2}" height="4" rx=".6" fill="#07080a"/>
    <rect x="${handle}" y="40" width="${120-handle*2}" height="3.2" rx=".6" fill="${siemens ? '#26272b' : 'url(#ID-chrome)'}"/>
    <rect x="21" y="51" width="78" height="53" rx=".8" fill="#141313"/>
    <rect class="ilight" x="21" y="51" width="78" height="53" fill="url(#ID-warm)"/>
    <g stroke="#555" fill="none"><circle cx="60" cy="77" r="13"/><circle cx="60" cy="77" r="10"/>
      ${Array.from({length:8},(_,i)=>`<path d="M60 76q5-3 3-8" transform="rotate(${i*45} 60 77)"/>`).join("")}</g>
    <path class="element" d="M26 57h6l4-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 5 3 5-3 4 3h5"/>
    <path d="M24 92h72M24 94h72M24 82h6m60 0h6M24 72h6m60 0h6" stroke="#909098"/>
    <g class="haze"><path d="M42 87q-4-5 0-10t0-10M78 87q-4-5 0-10t0-10"/></g>
    <rect x="21" y="51" width="78" height="53" fill="url(#ID-mesh)"/>
    <path d="M21 51h49l-49 39z" fill="white" opacity=".045"/>
    <text x="60" y="${siemens ? 114 : 42.45}" font-weight="bold" font-size="${siemens ? 3.2 : 2.4}" text-anchor="middle" fill="${siemens ? '#bbb' : '#333'}">${brand}</text>
  </g>`;
};

SVG.oven = (c) => eluxOvenView(c) || ovensView(c?.model) || `
<defs>${DEFS}<clipPath id="ID-win"><rect x="22" y="56" width="76" height="56" rx="4"/></clipPath>
<linearGradient id="ID-cavity" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3330"/><stop offset="1" stop-color="#181412"/></linearGradient></defs>
<ellipse cx="60" cy="133" rx="52" ry="5" fill="url(#ID-shadow)"/>
<rect x="10" y="10" width="100" height="120" rx="5" fill="url(#ID-inox)" stroke="#949ca5" stroke-width=".8"/>
<rect x="10" y="10" width="100" height="22" rx="5" fill="url(#ID-dark)"/>
<rect x="10" y="26" width="100" height="6" fill="url(#ID-dark)"/>
<circle cx="24" cy="21" r="7" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<circle cx="24" cy="21" r="4.6" fill="#2a3036"/><g class="knob"><line x1="24" y1="21" x2="24" y2="17.2" stroke="#e7eaed" stroke-width="1.3" stroke-linecap="round"/></g>
<circle cx="96" cy="21" r="7" fill="url(#ID-chrome)" stroke="#5c646d" stroke-width=".5"/>
<circle cx="96" cy="21" r="4.6" fill="#2a3036"/><line x1="96" y1="21" x2="99" y2="18.5" stroke="#e7eaed" stroke-width="1.3" stroke-linecap="round"/>
${lcd(43, 15, 34, 12)}
<circle class="led l1" cx="38" cy="21" r="1.3"/>
<rect x="14" y="36" width="92" height="90" rx="3" fill="url(#ID-inox)" stroke="#8f979f" stroke-width=".6"/>
<rect x="20" y="40.5" width="80" height="4.5" rx="2.25" fill="url(#ID-chrome)" stroke="#7d858e" stroke-width=".5"/>
<rect x="24" y="44.5" width="3" height="4" fill="#8f979f"/><rect x="93" y="44.5" width="3" height="4" fill="#8f979f"/>
<rect x="22" y="56" width="76" height="56" rx="4" fill="url(#ID-cavity)"/>
<g clip-path="url(#ID-win)">
  <rect class="ilight" x="22" y="56" width="76" height="56" fill="url(#ID-warm)"/>
  <path class="element" d="M26 61h8l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3l3 3l3-3h8"/>
  <path d="M24 97h72M24 99.5h72" stroke="#8d8680" stroke-width=".9"/>
  <path d="M36 97l3-10h42l3 10z" fill="#b5442f"/>
  <path d="M39 87q21-8 42 0z" fill="#d06a3c"/>
  <ellipse cx="60" cy="86.5" rx="5" ry="1.4" fill="#5b2a1a"/>
  <path d="M42 90h36" stroke="#e48a5c" stroke-width=".8"/>
  <g class="haze"><path d="M44 82q-3-5 0-10t0-10M60 80q-3-5 0-10t0-10M76 82q-3-5 0-10t0-10"/></g>
</g>
<path d="M22 70L44 56h16L22 82z" fill="#fff" opacity=".08"/>
<rect x="22" y="56" width="76" height="56" rx="4" fill="none" stroke="#5d656d" stroke-width="1.2"/>
<rect x="14" y="118" width="92" height="8" rx="1.5" fill="#000" opacity=".12"/>`;
