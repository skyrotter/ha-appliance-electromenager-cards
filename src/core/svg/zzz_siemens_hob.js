// UK Siemens 60 cm induction hobs. The printed glass is static and the
// detachable status line is outside the surface, separate from the touch bar.
const SIEMENS_HOBS = new Map([
  ["siemens_ed651hsb1e",{sku:"ED651HSB1E",width:592,depth:522,flex:false}],
  ["siemens_ex675hxc1e",{sku:"EX675HXC1E",width:602,depth:520,flex:true}]
]);
const localControlHob=model=>NEFF_TTX.has(model)||SIEMENS_HOBS.has(model)||BOSCH_PIV_HC.has(model);

function siemensHobFront(model){
  const {sku,width,depth,flex}=SIEMENS_HOBS.get(model);
  const scale=112/width, x=width/2, y=depth-48;
  const cross=(cy,r)=>`<g class="sh-cross" transform="translate(444 ${cy})">
    <path d="M-${r} 0H-12M12 0H${r}M0 -${r}V-12M0 12V${r}" stroke="#626467" stroke-width="2"/>
    <circle r="2.8" fill="#9d9ea0"/>
  </g>`;
  const bank=left=>`<g class="sh-flex" transform="translate(${left} 45)">
    <rect width="232" height="376" fill="#303032" stroke="#454548" stroke-width="1.6"/>
    ${Array.from({length:4},(_,i)=>`<circle cx="116" cy="${47+i*94}" r="2.4" fill="#77797a"/>`).join("")}
    <path d="M0 94H232M0 188H232M0 282H232" stroke="#18181a" stroke-width="3"/>
  </g>`;
  return `<defs>
    <linearGradient id="ID-sh-black" x2=".92" y2=".28">
      <stop stop-color="#151517"/><stop offset=".47" stop-color="#262628"/><stop offset="1" stop-color="#151517"/>
    </linearGradient>
    <linearGradient id="ID-sh-metal" x2="0" y2="1">
      <stop stop-color="#6d7072"/><stop offset=".56" stop-color="#d4d4d4"/><stop offset="1" stop-color="#838385"/>
    </linearGradient>
  </defs>
  <g class="siemens-hob" data-model="${sku}" data-width="${width}" data-depth="${depth}" data-view="top" role="img" aria-label="Siemens ${sku}">
    <g transform="translate(4 ${65-depth*scale/2}) scale(${scale})">
      <rect width="${width}" height="${depth}" rx="4" fill="url(#ID-sh-black)"/>
      ${flex?`
        <path d="M0 0h6v520H0zM596 0h6v520h-6z" fill="url(#ID-sh-metal)"/>
        ${bank(32)}${bank(338)}`:`
        <path d="M5 2V520M587 2V520" stroke="#353538" stroke-width="5"/>
        <path class="sh-combi" d="M43 220V40H253V220M43 240V420H253V240" stroke="#707174" stroke-width="2.4" fill="none"/>
        <circle cx="148" cy="134" r="3" fill="#959699"/><circle cx="148" cy="326" r="3" fill="#959699"/>
        ${cross(119,72.5)}${cross(326,90)}`}
      <path d="M6 ${depth-19}H${width-6}V${depth}H6Z" fill="#fff" opacity=".085"/>
      <g transform="translate(${x} ${y})" stroke="#929395" fill="none">
        <circle cx="-81" r="4" stroke-width="2"/>
        <path d="M-48 0H48" stroke-width="4" stroke-dasharray="4 5"/>
        <path d="M60 0h26" stroke-width="5" stroke-dasharray="4 7"/>
      </g>
      <text x="${x}" y="${flex?depth-5:y-24}" fill="#c2c2c4" text-anchor="middle" font-size="12" font-weight="bold">SIEMENS</text>
    </g>
    <path class="ttx-local" d="M39 ${75+depth*scale/2}h42" stroke="#319fc7" stroke-width="2" stroke-linecap="round" stroke-dasharray="6 5"/>
  </g>`;
}
const beforeSiemensHob=SVG.hob;
SVG.hob=c=>SIEMENS_HOBS.has(c?.model)?siemensHobFront(c.model):beforeSiemensHob(c);
