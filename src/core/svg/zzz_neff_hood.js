// NEFF N90. D98IPT2Y5 requires a separately selected pair of Flex Design strips.
// The projected front is 890 x 450 mm. Installed flue extension varies.
const NEFF_N90 = new Map([
  ["D98IPT2S0", "", "Black glass", "#c3c5c7"],
  ["D98IPT2Y5", "Z91BIE9AY0", "Grey", "#818589"],
  ["D98IPT2Y5", "Z91BIE9BY0", "Bronze", "#ac7964"],
  ["D98IPT2Y5", "Z91BIE9DY0", "Black", "#171719"],
  ["D98IPT2Y5", "Z91BIE9MY0", "Silver", "#d4d6d8"]
].map(([sku,kit,finish,trim])=>[
  "neff_"+(sku+(kit?"_"+kit:"")).toLowerCase(),
  {label:"NEFF "+sku+(kit?" + "+kit:"")+" · "+finish,trim}
]));

function neffN90Front(model) {
  const {label,trim}=NEFF_N90.get(model);
  return `<defs>${DEFS}
    <linearGradient id="ID-n90flue"><stop stop-color="#141416"/><stop offset=".4" stop-color="#26272a"/><stop offset="1" stop-color="#323336"/></linearGradient>
    <linearGradient id="ID-n90glass" x2=".96" y2=".34"><stop stop-color="#101012"/><stop offset=".55" stop-color="#444448"/><stop offset="1" stop-color="#171719"/></linearGradient>
  </defs>
  <g class="hood-front lc-hood n90-hood" data-model="${model}" data-width="890" data-view="front" role="img" aria-label="${label}">
    <path fill="url(#ID-n90flue)" d="M43 8h34v49H43z"/>
    <path fill="#101013" d="M43 32h34v.4H43z"/>
    <rect x="6.6" y="56" width="106.8" height="54" rx=".45" fill="url(#ID-n90glass)" stroke="#111" stroke-width=".4"/>
    <path fill="${trim}" d="M6.6 56h2.6v54H6.6zM110.8 56h2.6v54h-2.6z"/>
    <path stroke="#fff" stroke-opacity=".35" stroke-width=".35" d="M7 56v54m104-54v54"/>
    <g fill="#c8c9c9">
      <text x="60" y="92" font-size="2.4" font-weight="bold" text-anchor="middle">NEFF</text>
      <path stroke="#999" stroke-width=".55" stroke-dasharray=".7 1.6" d="M47 95h26"/>
      <rect x="56" y="94.7" width="8" height=".6" fill="#777"/>
    </g>
    <path class="bh-light" d="M17 111h13m60 0h13" stroke="#ffd877" stroke-width="2" stroke-linecap="round"/>
    <path class="lc-report" d="M44 122h32" stroke="#39a9d2" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
  </g>`;
}
