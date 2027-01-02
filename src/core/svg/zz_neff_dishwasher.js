const dishReportSymbols = `<g class="ndw-cycle" fill="none" stroke="#45b6e8" stroke-width="1.5" stroke-linecap="round">
      <path d="M29 135H81" stroke-dasharray="8 6"/>
    </g>
    <g class="ndw-lock" transform="translate(91 134)" fill="none" stroke="#64bade" stroke-width="1.2">
      <rect x="-3" width="6" height="5" rx="1"/><path d="M-2 0V-2a2 2 0 0 1 4 0V0"/>
    </g>
    <path class="ndw-open" d="M88 130h6v8h-6zm0 0 5 2v7l-5-1z" stroke="#eeac47" stroke-width="1" fill="none"/>`;
// S145: 598 x 815 mm. Only the brushed fascia belongs to the appliance.
// The fitted door and plinth below it are neutral cabinetry.
const NEFF_DW = new Map([
  ["S145HTS01G", false], ["S145ITS04G", false],
  ["S145HTS01E", false], ["S145HCS03E", false],
  ["S145EBS02D", true], ["S145EBS03D", true], ["S145EBS04D", true],
  ["S145ECS15E", false], ["S145EVS04E", false]
].map(([sku, excellent]) => ["neff_" + sku.toLowerCase(), { sku, excellent }]));

const neffDwFront = ({sku, excellent}) => {
  const keys = x => Array.from({length:7}, (_, i) => `
    <g transform="translate(${x + i*2.56} 20)">
      <rect width="2.56" height="2.8" fill="none" stroke="#494d51" stroke-width=".14"/>
      <path d="M.75 1.4h1.06" stroke="#44484c" stroke-width=".24"/>
    </g>`).join("");
  return semiIntegratedFront("neff-dw", "NEFF", sku, "brushed-steel", `
    <text x="60" y="15.8" font-weight="bold" font-size="2.45" text-anchor="middle" fill="#1b1d21">NEFF</text>
    ${excellent ? '<text x="92" y="18.6" font-size="1.65" fill="#303234">excellent</text>' : ""}
    <g transform="translate(0 -3.2)">${keys(35.8)}${keys(66.28)}<rect x="53.72" y="20" width="12.56" height="2.8" fill="#141519"/></g>
    <rect x="51.6" y="22.2" width="16.8" height="4.25" rx=".32" fill="url(#ID-ndw-grip)" stroke="#303134" stroke-width=".25"/>
  `);
};

// Shared 598 × 815 mm fitted front, illustrated fascia and external status cues.
const semiIntegratedFront = (cls, brand, sku, finish, fascia, width = 598) => {
  const w = width === 598 ? 85.12 : 116 * width / 815;
  const x = width === 598 ? 17.44 : 60 - w / 2;
  return `<defs>${DEFS}
    <linearGradient id="ID-ndw-inox">
      <stop stop-color="#7b7f82"/><stop offset=".25" stop-color="#bcbfc3"/>
      <stop offset=".51" stop-color="#e4e5e5"/><stop offset=".8" stop-color="#a5a8ac"/><stop offset="1" stop-color="#777b80"/>
    </linearGradient>
    <linearGradient id="ID-ndw-grip" x2="0" y2="1">
      <stop stop-color="#101216"/><stop offset=".4" stop-color="#505357"/><stop offset="1" stop-color="#18191c"/>
    </linearGradient>
    <linearGradient id="ID-ndw-front">
      <stop stop-color="#b8b1a5"/><stop offset=".58" stop-color="#e1dbcf"/><stop offset="1" stop-color="#c9c2b8"/>
    </linearGradient>
    <pattern id="ID-ndw-brush" patternUnits="userSpaceOnUse" width="4" height=".65">
      <path d="M0 .1H4" stroke="#fff" stroke-opacity=".22" stroke-width=".12"/>
    </pattern>
  </defs>
  <g class="${cls}" data-model="${sku}" data-view="front" data-finish="${finish}" role="img" aria-label="${brand} ${sku}">
    <ellipse cx="60" cy="130" rx="${width===598?46:w/2+3}" ry="3" fill="url(#ID-shadow)"/>
    <rect x="${width===598?19:x+1.5}" y="115" width="${width===598?82:w-3}" height="13" fill="#807c76"/>
    <rect x="${x}" y="12" width="${w}" height="116" rx=".65" fill="url(#ID-ndw-front)" stroke="#656666" stroke-width=".45"/>
    <path d="M${width===598?17.5:x} 117H${width===598?102.5:x+w}V128H${width===598?17.5:x}Z" fill="#302c27" opacity=".29"/>
    <path d="M${width===598?17.5:x} 117H${width===598?102.5:x+w}" stroke="#4c4944" stroke-width="1.1"/>
    <rect x="${x}" y="12" width="${w}" height="16.5" rx=".45" fill="url(#ID-ndw-inox)" stroke="#45474a" stroke-width=".32"/>
    <rect x="${width===598?17.5:x}" y="12" width="${width===598?85:w}" height="16.5" fill="url(#ID-ndw-brush)"/>
    ${fascia}
    ${dishReportSymbols}
  </g>`;
};
const BEFORE_NEFF_DW = SVG.dishwasher;
SVG.dishwasher = c => NEFF_DW.has(c.model) ? neffDwFront(NEFF_DW.get(c.model)) : BEFORE_NEFF_DW(c);
