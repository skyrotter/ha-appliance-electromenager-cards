// Siemens wall hoods. Width and front silhouette follow the German product sheets.
// Chimney extension varies by installation. No simulated rotor, airflow or speed.
const SIEMENS_LC = new Map([
  ["LC67KFN60",590,"inset",360],
  ["LC87KFN60",790,"inset",360],
  ["LC91BUR50",898,"steel",62],
  ["LC91KLT60",890,"slope",471],
  ["LC97FVW60",890,"vertical",480],
  ["LC98KLV60",890,"frame",370]
].map(([sku,width,shape,face]) => ["siemens_"+sku.toLowerCase(), {sku,width,shape,face}]));
const connectedWallHood = c => SIEMENS_LC.has(c?.model) || NEFF_N90.has(c?.model) || GAGGENAU_AW.has(c?.model);
const lcFront = ({sku,width,shape,face}) => {
  const w=width*.12, h=face*.12, x=60-w/2, y=110-h;
  const steel=shape==="steel", vertical=shape==="vertical", frame=shape==="frame", inset=shape==="inset";
  const top=steel?27:10, flue=steel?36:30;
  const keys=frame?y+5:vertical?103:inset?y+8:y+16;
  const brand=steel?93:vertical?y+11:frame?y+8:inset?y+11:103;
  return `<defs>${DEFS}
   <linearGradient id="ID-lc-steel"><stop stop-color="#92969a"/><stop offset=".32" stop-color="#d2d4d6"/><stop offset=".77" stop-color="#bdc0c1"/><stop offset="1" stop-color="#85898e"/></linearGradient>
   <linearGradient id="ID-lc-glass" x2="1" y2=".18"><stop stop-color="#101113"/><stop offset=".58" stop-color="#343538"/><stop offset="1" stop-color="#1b1c1e"/></linearGradient>
   <linearGradient id="ID-lc-flue"><stop stop-color="#141516"/><stop offset=".45" stop-color="#2c2d30"/><stop offset="1" stop-color="#19191b"/></linearGradient>
   </defs>
   <g class="hood-front lc-hood" data-model="siemens_${sku.toLowerCase()}" data-width="${width}" data-view="front" data-shape="${shape}" role="img" aria-label="Siemens ${sku}">
    <rect x="${60-flue/2}" y="${top}" width="${flue}" height="${y-top+2}" fill="url(#ID-lc-${steel?'steel':'flue'})" stroke="#48494c" stroke-width=".35"/>
    ${steel?'<path d="M42 60h36" stroke="#888c90" stroke-width=".38"/>':''}
    <rect x="${x}" y="${y}" width="${w}" height="${h}" rx=".38" fill="url(#ID-lc-glass)" stroke="#101113" stroke-width=".4"/>
    ${inset?`<path d="M43 ${y}v13h34v-13" fill="#212225" stroke="#0a0b0b" stroke-width=".7"/><path d="M43 ${y+13}h34" stroke="#080909" stroke-width="1.2"/>`:''}
    ${frame?`<rect x="${x+12}" y="${y+9}" width="${w-24}" height="${h-9}" fill="#090a0c"/><rect x="${x+13}" y="${y+12}" width="${w-26}" height="${h-12}" fill="url(#ID-lc-flue)"/>`:''}
    ${vertical?`<path d="M${x} 106h${w}" stroke="#070809" stroke-width="1.8"/><path d="M${x} 108h${w}" stroke="#717275" stroke-width=".4"/>`:''}
    <g fill="#777a7d">${Array.from({length:7},(_,i)=>`<circle cx="${51+i*3}" cy="${steel?106:keys}" r=".41"/>`).join('')}</g>
    <text x="60" y="${brand}" text-anchor="middle" font-size="1.95" font-weight="bold" fill="${steel?'#373a3c':'#aaaeb1'}">SIEMENS</text>
    <path class="bh-light" d="M${x+5} 111h${w-10}" stroke="#ffd877" stroke-width="2" stroke-linecap="round"/>
    <path class="lc-report" d="M44 122h32" stroke="#39a9d2" stroke-width="2" stroke-dasharray="4 4" stroke-linecap="round"/>
   </g>`;
};
const beforeLcHood = SVG.range_hood;
SVG.range_hood = c => NEFF_N90.has(c?.model) ? neffN90Front(c.model) : SIEMENS_LC.has(c?.model) ? lcFront(SIEMENS_LC.get(c.model)) : beforeLcHood(c);
