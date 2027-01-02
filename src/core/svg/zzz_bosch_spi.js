// 448 mm Bosch semi-integrated dishwashers. The furniture below the fascia is illustrative.
const BOSCH_SPI = new Map([
  "SPI2HKS42E", "SPI2IKS10E", "SPI4HKS49E", "SPI4HMS49E",
  "SPI6YMS14E", "SPI6ZMS29E", "SPI6ZMS35E"
].map(sku => ["bosch_" + sku.toLowerCase(), sku]));

const spiFront = sku => {
  const touch = sku.startsWith("SPI6"), series4 = sku.startsWith("SPI4");
  const buttonCount = series4 ? 6 : 4;
  const bank = x => Array.from({length:buttonCount}, (_, i) => {
    const step = 15.2 / buttonCount;
    return `<g transform="translate(${x+i*step} 0)">
      <rect width="${step-.14}" height="1.4" rx=".16" fill="url(#ID-ndw-grip)"/>
      <path d="M.32 2.2h${step-.78}m${.78-step} .65h${step-1}" stroke="#b6b7b8" stroke-width=".18"/>
    </g>`;
  }).join("");
  const keys = x => Array.from({length:8}, (_, i) => `
    <g transform="translate(${x+(i%4)*3.48} ${Math.floor(i/4)*2.35})">
      <circle r=".43" fill="none" stroke="#afafb3" stroke-width=".17"/>
      <path d="M-1 .92H1" stroke="#a9aaad" stroke-width=".17"/>
    </g>`).join("");
  const y = touch ? 14 : 15.35, rail = touch ? 21.1 : 20.1;
  return semiIntegratedFront("spi-dw", "Bosch", sku, "brushed-steel", `
    <g transform="translate(60 0)">
      <rect x="-20.3" y="${y}" width="40.6" height="${26.2-y}" rx=".25" fill="#18191b" stroke="#545557" stroke-width=".25"/>
      <rect x="-20" y="${rail}" width="40" height="1.95" fill="url(#ID-ndw-inox)"/>
      <text y="${rail+1.55}" text-anchor="middle" font-size="1.65" font-weight="bold" fill="#515153">BOSCH</text>
      <rect x="-20" y="${rail+2}" width="40" height="${24.1-rail}" fill="${sku==='SPI6ZMS35E'?'url(#ID-ndw-inox)':'url(#ID-ndw-grip)'}"/>
      <rect x="-3.55" y="${y+.5}" width="7.1" height="${rail-y-1}" rx=".34" fill="#2b2c2f"/>
      ${touch ? `<g transform="translate(0 15.7)">${keys(-16)}${keys(5.6)}</g>
        <path d="M-17.9 14.2v6.6M17.9 14.2v6.6" stroke="#65656a" stroke-width=".2"/>` :
        `<g transform="translate(0 16)">${bank(-19.5)}${bank(4.3)}</g>
        <g fill="url(#ID-ndw-inox)" stroke="#53565b" stroke-width=".28">
          <circle cx="-23.1" cy="17.7" r="1.58"/><circle cx="23.1" cy="17.7" r="1.58"/>
        </g>`}
      <text x="-21.05" y="26" text-anchor="end" font-size=".97" fill="#323439">${touch?"PerfectDry":series4?"SilencePlus":"Silence"}</text>
    </g>`, 448);
};
const BEFORE_SPI = SVG.dishwasher;
SVG.dishwasher = c => BOSCH_SPI.has(c.model) ? spiFront(BOSCH_SPI.get(c.model)) : BEFORE_SPI(c);
