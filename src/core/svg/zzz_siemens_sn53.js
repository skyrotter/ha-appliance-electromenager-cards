// Siemens iQ300 SN53. Brushed steel below black glass, with a neutral fitted door.
// The two legend treatments follow the German specification-sheet front images.
const SIEMENS_SN53 = new Map([
  "SN53ES02AE", "SN53ES06VE", "SN53ES14VE", "SN53ES22CE", "SN53HS00BD",
  "SN53HS01AE", "SN53HS10TE", "SN53HS41TE", "SN53HS60AE", "SN53HS60CE"
].map(sku => ["siemens_" + sku.toLowerCase(), sku]));

const sn53Front = sku => {
  const extra = sku === "SN53HS00BD";
  const keys = start => Array.from({length:7}, (_, i) => `
    <g transform="translate(${start+i*2.95} 18.9)" stroke="#c4c6c8" stroke-width=".17" fill="none">
      ${extra ? '<path d="M-.9 0H.9M-.6.48H.6"/>' : i%2
        ? '<path d="M-.6-.4V.45H.6V-.4M-.35-.65h.7"/>'
        : '<circle r=".57"/>'}
      <path d="M-1 1.1H1"/>
    </g>`).join("");
  return semiIntegratedFront("sn53-dw", "Siemens", sku, "brushed-steel", `
    <defs>
      <linearGradient id="ID-sn53-glass">
        <stop stop-color="#17191a"/><stop offset=".5" stop-color="#5e6063"/><stop offset="1" stop-color="#141617"/>
      </linearGradient>
    </defs>
    <rect x="17.44" y="12" width="85.12" height="9.9" fill="url(#ID-sn53-glass)"/>
    <path d="M17.5 21.9h85" stroke="#16171a" stroke-width=".28"/>
    ${keys(29.6)}${keys(72.7)}
    <rect x="49.3" y="13.65" width="21.4" height="13.25" rx=".26" fill="#1c1e20" stroke="#56595b" stroke-width=".24"/>
    <rect x="49.6" y="14" width="20.8" height="7.7" fill="#303235"/>
    <rect x="54.9" y="15.8" width="10.2" height="3.25" rx=".34" fill="#17191b"/>
    <text x="60" y="21.15" font-family="sans-serif" text-anchor="middle" fill="#e2e5e6" font-size="1.55" font-weight="bold">SIEMENS</text>
    <rect x="49.65" y="22.25" width="20.7" height="4.3" fill="url(#ID-ndw-grip)"/>
    ${extra ? '<text x="101" y="26.1" text-anchor="end" font-size=".95" fill="#272829">extraKlasse</text>' : ""}
  `);
};
const BEFORE_SN53 = SVG.dishwasher;
SVG.dishwasher = c => SIEMENS_SN53.has(c.model) ? sn53Front(SIEMENS_SN53.get(c.model)) : BEFORE_SN53(c);
