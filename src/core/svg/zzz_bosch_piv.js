// German Serie 6 HC1E profiles. Measurements in mm, looking down from the front.
// The centre outlines are permanent markings, independent of any report.
const BOSCH_PIV_HC = new Map([
  ["bosch_piv831hc1e",{sku:"PIV831HC1E",width:802,depth:522,zones:[
    [152,122,145],[152,346,180],[372,201,240],[637,122,145],[637,330,210]
  ]}],
  ["bosch_piv931hc1e",{sku:"PIV931HC1E",width:918,depth:522,zones:[
    [149,137,180],[149,346,180],[459,212,210,260,320],[755,122,145],[755,330,210]
  ]}]
]);

function pivHobFront({sku,width,depth,zones}){
  const scale=112/width;
  const outlines=zones.map(([x,y,...diameters])=>`
    <g class="piv-zone" transform="translate(${x} ${y})" stroke="#606368" fill="none" stroke-width="1.7">
      ${diameters.map(d=>`<circle r="${d/2}"/>`).join("")}
      <path d="M-15 ${diameters.at(-1)/2}h30" stroke="#979c9e" stroke-width="3"/>
    </g>`).join("");
  return `<defs>
    <linearGradient id="ID-piv-glass" x2=".95" y2=".34">
      <stop stop-color="#141415"/><stop offset=".52" stop-color="#262629"/><stop offset="1" stop-color="#161617"/>
    </linearGradient>
  </defs>
  <g class="piv-hob" data-model="${sku}" data-width="${width}" data-depth="${depth}" data-view="top" role="img" aria-label="Bosch ${sku}">
    <g transform="translate(4 ${65-depth*scale/2}) scale(${scale})">
      <rect width="${width}" height="${depth}" rx="7" fill="url(#ID-piv-glass)"/>
      ${outlines}
      <path d="M1 506H${width-1}v10H1Z" fill="#454548"/>
      <g transform="translate(${width/2} 481)" stroke="#87898d" fill="none">
        <path d="M-83 0H83" stroke-width="4" stroke-dasharray="4 6"/>
        <path d="M-82 -14h24m27 0h14m63 0h36" stroke-width="5" stroke-dasharray="5 4"/>
      </g>
      <rect x="${width-131}" y="480" width="129" height="15" fill="#62676b"/>
      <text x="${width-115}" y="492" font-size="13" font-weight="bold" fill="#191b1f">BOSCH</text>
    </g>
    <path class="ttx-local" d="M39 ${75+depth*scale/2}h42" stroke="#319fc7" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 5"/>
  </g>`;
}
const beforePivHob=SVG.hob;
SVG.hob=c=>BOSCH_PIV_HC.has(c?.model)?pivHobFront(BOSCH_PIV_HC.get(c.model)):beforePivHob(c);
