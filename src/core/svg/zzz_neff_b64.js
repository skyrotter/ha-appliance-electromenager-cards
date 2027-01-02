// UK N90 graphite-grey Slide & Hide fronts. The fascia and door are static.
const NEFF_B64=new Map([
  "B64CS51G0B","B64CS71G0B","B64CT73G0B","B64FS31G0B",
  "B64FT53G0B","B64VS71G0B","B64VT73G0B"
].map(sku=>["neff_"+sku.toLowerCase(),{sku,panel:sku[4]==="T"?"6.8":"4.1"}]));

const reportedOvenModel=model=>HBG_DE.has(model)||NEFF_B64.has(model);

function neffB64Front(model){
  const {sku,panel}=NEFF_B64.get(model);
  const wide=panel==="6.8";
  return `<defs>${DEFS}
    <linearGradient id="ID-b64-glass" x2=".9" y2=".45">
      <stop stop-color="#09090b"/><stop offset=".53" stop-color="#28282b"/><stop offset="1" stop-color="#070709"/>
    </linearGradient>
    <linearGradient id="ID-b64-trim">
      <stop stop-color="#444449"/><stop offset=".43" stop-color="#77777b"/><stop offset="1" stop-color="#444447"/>
    </linearGradient>
    <linearGradient id="ID-b64-grip" x2="0" y2="1">
      <stop stop-color="#37373a"/><stop offset=".4" stop-color="#78787b"/><stop offset="1" stop-color="#38383c"/>
    </linearGradient>
    <radialGradient id="ID-b64-window">
      <stop stop-color="#262629"/><stop offset="1" stop-color="#09090b"/>
    </radialGradient>
  </defs>
  <g class="bosch-oven neff-b64" data-model="${model}" data-panel="${panel}" data-view="front" data-finish="graphite-grey" role="img" aria-label="NEFF ${sku}">
    <ellipse cx="60" cy="121" rx="51" ry="3" fill="url(#ID-shadow)"/>
    <rect x="8" y="16" width="104" height="103.83" rx=".4" fill="url(#ID-b64-glass)"/>
    <path d="M8 16h4.4v103.83H8ZM107.6 16h4.4v103.83h-4.4Z" fill="url(#ID-b64-trim)"/>
    <rect x="${wide?45.7:51.4}" y="${wide?18.2:20.5}" width="${wide?28.6:17.2}" height="${wide?12.4:7.8}" rx=".45" fill="#101013" stroke="#353539" stroke-width=".4"/>
    <g stroke="#757579" stroke-width=".45" fill="none">
      <circle cx="30" cy="24.4" r=".8"/><circle cx="90" cy="24.4" r=".8"/>
      ${wide?"":'<path d="M47 23.9l-.6.5.6.5m26-1 .6.5-.6.5"/>'}
    </g>
    <path d="M13 33.3h94M25 33h70" stroke="#040405" stroke-width="1"/>
    <rect x="15" y="36" width="90" height="4.5" rx=".6" fill="url(#ID-b64-grip)"/>
    <text x="60" y="39" font-size="2" text-anchor="middle" fill="#b9b9ba">NEFF</text>
    <rect x="25" y="45.5" width="70" height="52" rx=".5" fill="url(#ID-b64-window)"/>
    <path d="M28 81h64" stroke="#262628" stroke-width=".85"/>
    ${ovenReportSymbols}
  </g>`;
}
const beforeNeffB64=SVG.oven;
SVG.oven=c=>NEFF_B64.has(c.model)?neffB64Front(c.model):beforeNeffB64(c);
