// Gaggenau 200 series. Standard recirculation installation without optional flue.
// Installation drawings show a 452 mm vertical projection of the angled glass.
const GAGGENAU_AW = new Map([
  ["gaggenau_aw250172",{sku:"AW250172",width:690}],
  ["gaggenau_aw250192",{sku:"AW250192",width:890}]
]);

function awFront(model) {
  const {sku,width}=GAGGENAU_AW.get(model);
  const w=width*.12, h=452*.12, x=60-w/2;
  return `<defs>
    <radialGradient id="ID-aw-glass" cx=".46" cy=".41" r=".67">
      <stop stop-color="#777983"/><stop offset=".44" stop-color="#50515a"/>
      <stop offset=".91" stop-color="#26272d"/><stop offset="1" stop-color="#191a20"/>
    </radialGradient>
    <linearGradient id="ID-aw-edge" x2=".25" y2="1">
      <stop stop-color="#aaaab3"/><stop offset=".64" stop-color="#5a5b64"/><stop offset="1" stop-color="#2d2e34"/>
    </linearGradient>
  </defs>
  <g class="hood-front lc-hood aw-hood" data-model="${model}" data-width="${width}" data-view="front" role="img" aria-label="Gaggenau ${sku}">
    <rect x="${x}" y="40" width="${w}" height="${h}" fill="#16171b" rx=".45"/>
    <rect x="${x+1.35}" y="38.8" width="${w-2.7}" height="${h}" fill="url(#ID-aw-glass)" stroke="url(#ID-aw-edge)" stroke-width=".55"/>
    <text x="60" y="54" font-size="1.45" letter-spacing=".15" fill="#d8d9db" text-anchor="middle">GAGGENAU</text>
    <g stroke="#b3b4b9" fill="none" stroke-width=".37">
      <circle cx="46" cy="57" r=".62"/>
      <path d="M51 57h1.7m16.6 0H71m-.85-.85v1.7M55 57h11" stroke-dasharray="1.7 .8"/>
      <circle cx="75" cy="57" r=".65"/>
    </g>
    <path class="bh-light" d="M33 95h54" stroke="#ffe4ad" stroke-linecap="round" stroke-width="2"/>
    <path class="lc-report" d="M44 104h32" stroke="#39a9d2" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
  </g>`;
}
const beforeAwHood=SVG.range_hood;
SVG.range_hood=c=>GAGGENAU_AW.has(c?.model)?awFront(c.model):beforeAwHood(c);
