// Open K1 SE frame. No glazing, door pull, enclosure fan or simulated print.
const k1SEFrame=(w,d)=>`
  <g class="k1se-open">
    ${d?`<path d="M0 6L13 0H${w+d}V102L${w} 108V104L${w+d-4} 99V4H14L0 10Z" fill="#424951"/>
      <path d="M${w} 6l13 -6v5l-13 6ZM${w} 97l13 -6v11l-13 6Z" fill="#262a31"/>`:""}
    <rect x="4" y="6" width="${w-8}" height="97" rx="2" fill="#1c2026"/>
    <path d="M7 11H${w-7}V96H7Z" fill="#30353b"/>
    <path d="M10 14H${w-10}M10 19H${w-10}M10 24H${w-10}" stroke="#14171b" stroke-width="3"/>
    <path d="M10 17H${w-10}M10 22H${w-10}M10 27V94M${w-10} 27V94" stroke="#a2abb4" stroke-width="1.1"/>
    <path d="M5 26V98M${w-5} 26V98" stroke="#15191c" stroke-width="3"/>
    <rect x="1" y="4" width="${w-2}" height="102" rx="3" fill="none" stroke="url(#ID-svv-silver)" stroke-width="4"/>
    <rect x="0" y="2" width="${w}" height="6" rx="2" fill="url(#ID-svv-silver)"/>
    <text x="${w/2}" y="6.6" font-size="4" font-weight="bold" fill="#343b44" text-anchor="middle">CREALITY</text>
    ${[3,w-3].map(x=>[10,16,23,91,97].map(y=>`<circle cx="${x}" cy="${y}" r=".7" fill="#25282c"/>`).join("")).join("")}
    <rect x="${w/2-8}" y="9" width="16" height="18" rx="2" fill="url(#ID-svv-silver)"/>
    <circle cx="${w/2}" cy="20" r="5" fill="url(#ID-svv-mesh)" stroke="#45484c"/>
    <path d="M${w/2-2} 27h4l-2 3Z" fill="#958774"/>
    <path d="M6 74l7 -4H${w-13}l7 4v5H6Z" fill="#15181e" stroke="#70747b" stroke-width=".6"/>
    <rect x="13" y="75" width="12" height="3.6" fill="#dadde1"/>
    <text x="19" y="78" font-size="3.3" text-anchor="middle" fill="#111">K1 SE</text>
    <rect x="4" y="93" width="${w-8}" height="12" fill="url(#ID-svv-darkpanel)"/>
    <rect x="12" y="97" width="4" height="1.5" fill="#111"/>
    <path d="M${w-32} 89h27l-3 16h-27Z" fill="#0d1218" stroke="#8e949a" stroke-width=".7"/>
    <path d="M4 109h9m${w-26} 0h9" stroke="#171a20" stroke-width="4"/>
  </g>`;
// K1 series. Static mechanical illustration, separate Moonraker status strip.
const k1Front = (m,side) => {
  const carbon=m.front==="k1c", max=m.front==="k1max";
  const h=110,w=h*m.w/m.h,x=60-w/2-(side?6:0),y=6;
  const d=side?13:0, screen=w-31, handle=carbon?5:3;
  return svvDefs+`<g class="svv-front k1-front" data-model="${m.front}" data-finish="${m.finish}" data-width="${m.w}" data-depth="${m.depth}" data-height="${m.h}" data-view="${side?"side":"front"}">
    <g class="svv-shell" transform="translate(${x} ${y})">
      <ellipse cx="${(w+d)/2}" cy="113" rx="${(w+d)/2}" ry="2" fill="#101722" opacity=".17"/>
      ${m.front==="k1se"?k1SEFrame(w,d):`
      ${side?`<path d="M0 2L13 -4H${w+d}L${w} 2Z" fill="#686e76"/>
        <path d="M${w} 2l13 -6v108l-13 6Z" fill="#23292f" stroke="#606872" stroke-width=".6"/>
        <path d="M${w+2} 12l9 -5v82l-9 5Z" fill="url(#ID-svv-glass)"/>`:""}
      <rect width="${w}" height="110" rx="3" fill="url(#ID-svv-${carbon?"silver":"black"})" stroke="#555d67" stroke-width=".8"/>
      <rect x="2" y="1" width="${w-4}" height="6" rx="1" fill="#777e83" opacity="${max ? .22 : .65}"/>
      <text x="${w/2}" y="5.7" font-size="3.8" font-weight="bold" fill="#eceff1" text-anchor="middle">CREALITY</text>
      <rect x="4" y="9" width="${w-8}" height="86" rx="1.6" fill="#101418" stroke="#050708" stroke-width="1.2"/>
      <path d="M8 17H${w-8}M10 14V89M${w-10} 14V89" stroke="#48515b" stroke-width="1.6"/>
      <circle cx="${w-21}" cy="30" r="9" fill="url(#ID-svv-mesh)" stroke="#333b42"/>
      <rect x="${w/2-8}" y="14" width="16" height="14" rx="2" fill="url(#ID-svv-black)" stroke="#525a63" stroke-width=".6"/>
      <circle cx="${w/2}" cy="21" r="4.3" fill="url(#ID-svv-mesh)" stroke="#707782" stroke-width=".4"/>
      <path d="M${w/2-2} 28h4l-2 3Z" fill="#8a8987"/>
      <path d="M8 72l7 -6h${w-30}l7 6v3H8Z" fill="#343c43" stroke="#66727e" stroke-width=".6"/>
      <rect x="4" y="9" width="${w-8}" height="86" rx="2" fill="url(#ID-svv-glass)" stroke="#606a74" stroke-width=".65"/>
      <path d="M6 10H${w*.58}L6 81Z" fill="#e6f8ff" opacity=".045"/>
      <path d="M4 14v10m0 55v10" stroke="#15181a" stroke-width="4"/>
      <rect x="${w-7}" y="45" width="${handle}" height="11" rx="1.5" fill="#bcc2c8" stroke="#4a5158" stroke-width=".7"/>
      <rect x="3" y="97" width="${w-6}" height="11" rx="1" fill="url(#ID-svv-darkpanel)"/>
      <rect x="${screen}" y="96" width="25" height="14" rx="1.2" fill="#101419" stroke="#687480" stroke-width=".7"/>
      <rect x="${screen+2}" y="98" width="21" height="10" rx=".6" fill="#1b2833"/>
      <path d="M4 111h8m${w-24} 0h8" stroke="#171a20" stroke-width="3"/>
    `}
    </g>
    <g class="svv-telemetry"><rect x="4" y="119" width="112" height="18" rx="4" fill="#17232e" stroke="#58616d"/>
      <text class="svv-lcd" x="22" y="128" font-size="6.2" text-anchor="middle" fill="#dcf4ff">—</text>
      <text class="svv-progress-value" x="53" y="128" font-size="6.2" text-anchor="middle" fill="#dcf4ff">—</text>
      <text class="k1-duration" x="90" y="128" font-size="6.2" text-anchor="middle" fill="#dcf4ff">—</text>
      <rect x="10" y="131" width="100" height="2.5" rx="1" fill="#435565"/>
      <rect class="svv-progress" x="10" y="131" width="100" height="2.5" rx="1" fill="#4accb2"/>
    </g></g>`;
};
const K1_PREV=SVG.printer_3d;
SVG.printer_3d=c=>k1Model(c?.model)?k1Front(k1Model(c.model),c.view==="side"):K1_PREV(c);
