// Bosch Serie 4, semi-integrated. The centre display stays unlit.
const BOSCH_SMI4 = new Map([
  ["SMI4HBS00D", "EXCLUSIV", true],
  ["SMI4HBS02D", "EXCLUSIV"],
  ["SMI4HBS19E", "SilencePlus"],
  ["SMI4HUS00D", "EXCLUSIV"],
  ["SMI4HVS32E", "Silence"]
].map(([sku, badge, chrome]) => ["bosch_" + sku.toLowerCase(), {
  sku, badge, chrome, finish: sku === "SMI4HVS32E" ? "Edelstahl" : "Gebürsteter Stahl"
}]));

const smi4Front = ({sku, badge, chrome, finish}) => {
  const buttons = x => Array.from({length:6}, (_,i) => `
    <g transform="translate(${x+i*2.85} 15.35)">
      <rect width="2.7" height="1.2" rx=".18" fill="#414346"/>
      <path d="M.75 2.45h1.2" stroke="#ced0d4" stroke-width=".26"/>
    </g>`).join("");
  return semiIntegratedFront("smi4-dw", "Bosch", sku, finish === "Edelstahl" ? "stainless-steel" : "brushed-steel", `
    <rect x="39.7" y="14.85" width="40.6" height="11.55" rx=".32" fill="#141619" stroke="#616468" stroke-width=".35"/>
    ${buttons(40.15)}${buttons(62.9)}
    <rect x="40" y="18.45" width="40" height="2.45" fill="url(#ID-ndw-inox)"/>
    <text x="60" y="20.38" text-anchor="middle" font-size="1.95" font-weight="bold" fill="#494a4d">BOSCH</text>
    <rect x="40" y="20.9" width="40" height="5.2" fill="url(#ID-ndw-grip)"/>
    ${chrome ? '<path d="M40 21.1Q60 23 80 21.1" stroke="#ccc" fill="none" stroke-width=".65"/>' : ""}
    <g fill="url(#ID-ndw-inox)" stroke="#545558" stroke-width=".22">
      <circle cx="36.9" cy="17" r="1.72"/><circle cx="83.1" cy="17" r="1.72"/>
    </g>
    <text x="38.9" y="26" text-anchor="end" font-size="1.15" fill="#383a3d">${badge}</text>
    ${sku === "SMI4HUS00D" ? '<text x="81.5" y="26" font-size="1.2" fill="#383a3d">Silence</text>' : ""}
  `);
};
const BEFORE_SMI4 = SVG.dishwasher;
SVG.dishwasher = c => BOSCH_SMI4.has(c.model) ? smi4Front(BOSCH_SMI4.get(c.model)) : BEFORE_SMI4(c);
