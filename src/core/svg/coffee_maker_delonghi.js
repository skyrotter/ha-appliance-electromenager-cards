/* Native De'Longhi drawings: model-specific front silhouette, neutral physical
 * controls, and one external HA telemetry indicator. No invented drink,
 * display content, steam, cup, tank level or unattended brewing. */
const DL_COFFEE = Object.freeze({
  delonghi_ecam370_85_sb: ["Dinamica Plus ECAM370.85.SB (silver/black)", "dinamica", "#a6a9ab", "#222427", "ble"],
  delonghi_ecam370_95_s: ["Dinamica Plus ECAM370.95.S (silver)", "dinamica", "#c2c5c6", "#a0a3a5", "ble"],
  delonghi_ecam370_95_t: ["Dinamica Plus ECAM370.95.T (titanium)", "dinamica", "#77736f", "#55514d", "ble"],
  delonghi_ecam550_55_sb: ["PrimaDonna Class ECAM550.55.SB (silver/black)", "class", "#a8abad", "#222427", "ble"],
  delonghi_ecam550_55_w: ["PrimaDonna Class ECAM550.55.W (white)", "class", "#efefeb", "#dadbd9", "ble"],
  delonghi_ecam650_55_ms_ex1: ["PrimaDonna Elite ECAM650.55.MS EX:1 (metal)", "elite", "#b6b9ba", "#9ca0a2", "ble"],
  delonghi_ecam650_85_ms: ["PrimaDonna Elite Experience ECAM650.85.MS (metal)", "experience", "#b6b9ba", "#272a2d", "ble"],
  delonghi_ecam510_55_m: ["PrimaDonna S Evo ECAM510.55.M (metal)", "evo", "#aeb1b3", "#a2a5a6", "ble"],
  delonghi_epam960_75_glm: ["Maestosa EPAM960.75.GLM (metal/black glass)", "maestosa", "#73777a", "#1e2022", "ble"],
  delonghi_ecam610_74_mb: ["PrimaDonna Soul ECAM610.74.MB (metal/black)", "soul", "#aeb1b3", "#26282a", "wifi"],
  delonghi_ecam610_75_mb: ["PrimaDonna Soul ECAM610.75.MB (metal/black)", "soul", "#aeb1b3", "#26282a", "wifi"],
  delonghi_ecam450_86_t: ["Eletta Explore ECAM450.86.T (titanium)", "eletta", "#777875", "#212325", "wifi"],
});
const dlCoffeeModel = (c) => Object.prototype.hasOwnProperty.call(DL_COFFEE, c?.style) ? DL_COFFEE[c.style] : null;
const dlCoffeeOptions = () => Object.entries(DL_COFFEE).map(([value, m]) => ({ value, label: "De'Longhi " + m[0] }));
const dlCoffeeSvg = (c) => {
  const [label, family, metal, base] = dlCoffeeModel(c);
  const din = family === "dinamica", evo = family === "evo", elite = family === "elite" || family === "experience",
    classM = family === "class", soul = family === "soul", maestro = family === "maestosa", eletta = family === "eletta";
  const x = maestro ? 20 : din ? 27 : 23, w = 120 - 2*x, top = maestro ? 13 : eletta ? 20 : 12;
  const panel = din ? [43,25,34,49] : evo ? [x+4,top+9,w-8,12] : maestro ? [42,25,49,25] :
    soul ? [41,27,42,30] : eletta ? [x,top+7,w,20] : [x+2,top+7,w-4,elite ? 23 : 22];
  const [px,py,pw,ph] = panel, spoutY = din ? 77 : soul || maestro ? 60 : evo ? 40 : 48;
  const spoutX = maestro ? 68 : 62, carafeX=x-2, carafeY=din ? 58 : maestro ? 58 : 54, carafeW=maestro?25:18;
  const screen = din ? [px+4,py+4,pw-8,19] : evo ? [px+20,py+2,pw-40,ph-4] :
    elite ? [px+22,py+4,pw-44,ph-8] : classM ? [px+18,py+4,pw-36,ph-8] : [px+4,py+4,pw-8,ph-8];
  const [sx,sy,sw,sh] = screen;
  return `<defs>${DEFS}
    <linearGradient id="ID-dl-shell"><stop stop-color="${metal}"/><stop offset=".45" stop-color="${metal}"/><stop offset=".52" stop-color="#fff" stop-opacity=".42"/><stop offset=".6" stop-color="${metal}"/><stop offset="1" stop-color="${base}"/></linearGradient>
    <linearGradient id="ID-dl-steel" x1="0" x2="1"><stop stop-color="#50565a"/><stop offset=".22" stop-color="#e3e6e7"/><stop offset=".35" stop-color="#8b9296"/><stop offset=".7" stop-color="#ebeeee"/><stop offset="1" stop-color="#656b70"/></linearGradient>
    <linearGradient id="ID-dl-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#2b3136"/><stop offset=".4" stop-color="#11171b"/><stop offset=".65" stop-color="#181d21"/><stop offset="1" stop-color="#090c0d"/></linearGradient>
    <linearGradient id="ID-dl-clear"><stop stop-color="#c9d1d5" stop-opacity=".7"/><stop offset=".25" stop-color="#f4f6f7" stop-opacity=".5"/><stop offset=".75" stop-color="#889399" stop-opacity=".7"/><stop offset="1" stop-color="#d2d9dc" stop-opacity=".8"/></linearGradient>
  </defs>
  <g class="s-delonghi" data-model="${c.style}" aria-label="${esc(label)}">
    <ellipse cx="60" cy="132" rx="43" ry="4" fill="url(#ID-shadow)"/>
    <path d="M${x+7} ${top}H${x+w-7}Q${x+w} ${top} ${x+w} ${top+9}V115H${x}V${top+9}Q${x} ${top} ${x+7} ${top}Z" fill="${base}" stroke="#36393a" stroke-width=".7"/>
    <path d="M${x+3} ${top+8}Q${x+4} ${top+2} ${x+10} ${top+2}H${x+w-10}Q${x+w-3} ${top+2} ${x+w-3} ${top+8}V112H${x+3}Z" fill="url(#ID-dl-shell)" stroke="${metal}" stroke-opacity=".6" stroke-width=".7"/>
    <path d="M${x+7} ${top+4}H${x+w-7}" stroke="#f7fafb" stroke-opacity=".65" stroke-width=".8"/>
    ${maestro?'<path d="M25 14h29v9H25zm33 0h31v9H58z" fill="#191e21" stroke="#697177" stroke-width=".6"/><path d="M30 16h18m15 0h20" stroke="#7c8588" opacity=".45"/>':`<path d="M${x+12} ${top+3}h${w-24}v4H${x+12}z" fill="#363c3f" opacity=".65"/>`}
    <path d="M${din?44:x+18} ${py+ph-3}H${x+w-8}V113H${din?44:x+18}Z" fill="${din||evo||elite?"#767a7b":"#252a2d"}" stroke="#555b60" stroke-width=".5"/>
    <path d="M${spoutX-14} ${spoutY}h28v30h-28z" fill="url(#ID-dl-steel)" stroke="#494f52" stroke-width=".7" rx="4"/>
    <rect x="${spoutX-14}" y="${spoutY}" width="28" height="${din?15:29}" rx="3" fill="url(#ID-dl-steel)" stroke="#62696c" stroke-width=".6"/>
    <path d="M${spoutX-8} ${spoutY+(din?14:28)}v7h4v-7m8 0v7h4v-7" fill="#272b2e" stroke="#9fa5a7" stroke-width=".6"/>
    <rect x="${spoutX-8}" y="${spoutY+3}" width="16" height="4" rx="1" fill="#d5d8d8" stroke="#4b5052" stroke-width=".5"/>
    <rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${din?4:3}" fill="url(#ID-dl-glass)" stroke="#b3b9bc" stroke-width=".7"/>
    <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="1.4" fill="#10171b" stroke="#3a454a" stroke-width=".7"/>
    ${din?'<path d="M50 53h20m-20 5h20m-20 6h20" stroke="#6d787f" stroke-width=".75" stroke-linecap="round"/><circle cx="52" cy="69" r="1" fill="#7c858a"/><circle cx="68" cy="69" r="1" fill="#7c858a"/>':(evo||elite||classM)?`<path d="M${px+5} ${py+5}h8m-8 5h8m${pw-24} -5h6m-6 5h6" stroke="#68747b" stroke-width=".8" stroke-linecap="round"/>`:""}
    <path d="M${carafeX+2} ${carafeY+10}h${carafeW-4}v43h-${carafeW-4}z" fill="url(#ID-dl-clear)" stroke="#8f989c" stroke-width=".7"/>
    <rect x="${carafeX}" y="${carafeY}" width="${carafeW}" height="13" rx="3" fill="#24292b" stroke="#62696c" stroke-width=".7"/>
    <circle cx="${carafeX+carafeW/2}" cy="${carafeY+1}" r="4" fill="url(#ID-dl-steel)" stroke="#292e31" stroke-width=".7"/>
    ${maestro?`<rect x="${carafeX+5}" y="${carafeY+18}" width="6" height="27" rx="2" fill="#171c20" stroke="#a7afb3" stroke-width=".6"/>`:`<path d="M${carafeX+carafeW-2} ${carafeY+10}l8 4 3 8" fill="none" stroke="#afb5b8" stroke-width="2.3" stroke-linecap="round"/>`}
    <path d="M${x-5} 108h${w+10}l2 11v7H${x-7}v-7z" fill="${base}" stroke="#41474a" stroke-width=".7"/>
    <path d="M${x-3} 108h${w+6}l2 8H${x-5}Z" fill="url(#ID-dl-steel)" stroke="#5c6164" stroke-width=".5"/>
    ${Array.from({length:15},(_,i)=>`<path d="M${x+3+i*(w-7)/14} 110v4" stroke="#32373a" stroke-width=".8" stroke-linecap="round"/>`).join("")}
    <rect x="${x-4}" y="119" width="${w+8}" height="4" rx="1.7" fill="${base}" stroke="#555a5c" stroke-width=".5"/>
    <g class="dl-report" transform="translate(108 13)">
      <circle r="7.4" fill="#11191f" stroke="#56626a" stroke-width=".7"/>
      <circle class="dl-track" r="5.1" fill="none" stroke="#aebdc5" stroke-width="1.6" opacity=".45"/>
      <circle class="dl-arc" r="5.1" fill="none" stroke="#65d6cb" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="12 20.05" transform="rotate(-90)"/>
      <circle class="dl-point" r="2.1" fill="#aebdc5"/>
    </g>
  </g>`;
};
