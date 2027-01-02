// German E-Nrs. The circular fascia stays dark. Reported states appear below the door.
const HBG_DE = new Map(["HBG7341B1","HBG7721B1","HBG7741B1","HBG7742B1","HBG7764B1"].map(sku =>
  ["bosch_"+sku.toLowerCase(), {sku, panel:sku==="HBG7764B1"?"plus":"tft"}]));

// German Serie 8 steam-assisted ovens share the cabinet, with Plus or wide Pro fascia.
HBG_DE.set("bosch_hrg7764b1",{sku:"HRG7764B1",panel:"plus"});
HBG_DE.set("bosch_hrg7784b1",{sku:"HRG7784B1",panel:"pro"});

const ovenReportSymbols=`<path class="bo-cycle" d="M33 129H82" stroke="#45afe4" stroke-width="1.9" stroke-linecap="round" stroke-dasharray="4 3"/>
    <g class="bo-lock" transform="translate(92 129)" stroke="#58b6e2" stroke-width="1.2" fill="none">
      <rect x="-3" width="6" height="5" rx=".7"/><path d="M-2 0V-2a2 2 0 0 1 4 0V0"/>
    </g>
    <path class="hbg-open" d="M89 125h6v8h-6zm0 0 5 2v7l-5-1z" stroke="#e5a244" stroke-width="1.2" fill="none"/>`;

const hbgFront = model => {
  const {sku,panel} = HBG_DE.get(model);
  const radius = panel==="plus"?5.9:5.2;
  return `<defs>${DEFS}
    <linearGradient id="ID-hbg-black" x2="1" y2=".45">
      <stop stop-color="#070809"/><stop offset=".52" stop-color="#303134"/><stop offset="1" stop-color="#0c0d0e"/>
    </linearGradient>
    <linearGradient id="ID-hbg-handle" x2="0" y2="1">
      <stop stop-color="#ebeae3"/><stop offset=".45" stop-color="#a7a49f"/><stop offset="1" stop-color="#535251"/>
    </linearGradient>
    <pattern id="ID-hbg-mesh" width="1.4" height="1.4" patternUnits="userSpaceOnUse">
      <circle cx=".7" cy=".7" r=".32" fill="#595959"/>
    </pattern>
  </defs>
  <g class="bosch-oven hbg-de" data-model="${model}" data-panel="${panel}" data-view="front" data-finish="black" role="img" aria-label="Bosch ${sku}">
    <ellipse cx="60" cy="121" rx="51" ry="3" fill="url(#ID-shadow)"/>
    <rect x="8" y="16" width="104" height="104.18" rx=".6" fill="url(#ID-hbg-black)" stroke="#131416" stroke-width=".55"/>
    <path d="M8 34H112" stroke="#050507" stroke-width="1.1"/>
    ${sku.startsWith("HRG")?`
    <path d="M25 33.2h70" stroke="#030304" stroke-width="1.15"/>
    <g stroke="#68696c" stroke-width=".4" fill="none">
      <circle cx="30" cy="25" r=".7"/><circle cx="42" cy="25" r=".55"/>
      <path d="M79 24.3v1.4l1-.7zM90 24.4v1.2"/>
    </g>
    ${panel==="pro"?'<rect class="hrg-wide" x="46" y="18.8" width="28" height="12.4" rx=".55" fill="#0c0d10" stroke="#292a2c" stroke-width=".45"/>':''}
    <circle cx="60" cy="25" r="5.9" fill="#101114" stroke="#46484b" stroke-width=".5"/>
    <circle cx="60" cy="25" r="5.1" fill="#17191b" stroke="#262729" stroke-width=".4"/>`:`
    <circle cx="60" cy="25" r="${radius}" fill="#111214" stroke="#656669" stroke-width=".8"/>
    <circle cx="60" cy="25" r="${radius-1.3}" fill="#18191c" stroke="#383a3c" stroke-width=".4"/>
    <path d="M41 25h1m5 0h1m3 0h1m16 0h1m3 0h1m5 0h1" stroke="#828388" stroke-width=".85"/>`}
    <rect x="15" y="41" width="90" height="4.1" rx=".65" fill="#0c0d0e"/>
    <rect x="15" y="40" width="90" height="2.9" rx=".45" fill="url(#ID-hbg-handle)"/>
    <text x="60" y="42.1" text-anchor="middle" font-weight="bold" font-size="1.95" fill="#444441">BOSCH</text>
    <rect x="22.5" y="51" width="75" height="46" rx=".5" fill="#08090b" opacity=".48"/>
    <circle cx="60" cy="76" r="11" fill="url(#ID-hbg-mesh)" opacity=".45"/>
    <path d="M26 88H94" stroke="#303031" stroke-width=".55"/>
    ${ovenReportSymbols}
  </g>`;
};
const beforeHbg = SVG.oven;
SVG.oven = c => HBG_DE.has(c.model) ? hbgFront(c.model) : beforeHbg(c);
