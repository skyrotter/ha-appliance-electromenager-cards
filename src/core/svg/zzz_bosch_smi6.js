// Exposed Serie 6 fascias. The lower panel is fitted kitchen furniture.
const BOSCH_SMI6 = new Map([
  ["SMI6ECS57E", "SilencePlus", false, "silver"],
  ["SMI6ZBS01D", "EXCLUSIV"],
  ["SMI6ZBS02D", "EXCLUSIV", true],
  ["SMI6ZCS00E", "PerfectDry", true, "grey"],
  ["SMI6ZCS13E", "PerfectDry", true],
  ["SMI6ZCS16E", "PerfectDry", false, "silver"],
  ["SMI6ZCS49E", "PerfectDry"],
  ["SMI6ZDS16E", "PerfectDry"]
].map(([sku, badge, buttons, grip]) => ["bosch_" + sku.toLowerCase(), {
  sku, badge, buttons, grip, finish: sku === "SMI6ZBS02D" ? "Edelstahl" : "Gebürsteter Stahl"
}]));
const bshDishProfile = key => freestandingBshReport(key) || BOSCH_SMI4.has(key) || BOSCH_SMI6.has(key) || SIEMENS_SN53.has(key) || BOSCH_SPI.has(key);

const smi6Front = ({sku, badge, buttons, grip, finish}) => {
  const bank = x => Array.from({length:buttons ? 6 : 4}, (_,i) => `
    <g transform="translate(${x+i*(buttons ? 2.68 : 3.45)} ${buttons ? 15.6 : 15})" stroke="#bbbfc2" stroke-width=".23">
      <path d="M0 0h1.8M.3 1.15h1.2${buttons ? "" : "M0 3h1.8M.3 4.15h1.2"}"/>
    </g>`).join("");
  const rail = buttons ? 19.3 : 20.5;
  return semiIntegratedFront("smi6-dw", "Bosch", sku, finish === "Edelstahl" ? "stainless-steel" : "brushed-steel", `
    <rect x="39.7" y="${buttons ? 14.35 : 14}" width="40.6" height="12.4" rx=".24" fill="#16171a" stroke="#65676b" stroke-width=".32"/>
    ${buttons ? '<g fill="url(#ID-ndw-inox)" stroke="#454649" stroke-width=".24"><circle cx="37" cy="17" r="1.6"/><circle cx="83" cy="17" r="1.6"/></g>' :
      '<path d="M42 14.2v6M78 14.2v6" stroke="#494a50" stroke-width=".22"/>'}
    ${bank(buttons ? 40.5 : 43)}${bank(64.2)}
    <rect x="56.8" y="14.7" width="6.4" height="${buttons ? 4 : 5.2}" rx=".45" fill="#303237"/>
    <g transform="translate(40 ${rail})">
      <rect width="40" height="2.25" fill="url(#ID-ndw-inox)"/>
      <text x="20" y="1.79" text-anchor="middle" font-size="1.85" font-weight="bold" fill="#494a4d">BOSCH</text>
      <path d="M0 2.25h40V${26.3-rail}H0Z" fill="${grip === "silver" ? "url(#ID-ndw-inox)" : grip === "grey" ? "#55595c" : "#121316"}"/>
      ${grip === "silver" ? '<path d="M0 2.25h40v3l-1.5-2h-37L0 5.25Z" fill="#696b70"/>' : ""}
    </g>
    <text x="39" y="26" text-anchor="end" font-size="1.18" fill="#353639">${badge}</text>
  `);
};
const BEFORE_SMI6 = SVG.dishwasher;
SVG.dishwasher = c => BOSCH_SMI6.has(c.model) ? smi6Front(BOSCH_SMI6.get(c.model)) : BEFORE_SMI6(c);
