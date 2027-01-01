/* Independent original front vectors following verified AEG/Electrolux regional model packshots.
   Static drum and neutral display. The state cue is outside the illustrated hardware. */
const elxLaundryDraw = (kind,c) => {
  const [,brand,model,finish,panel,trim,knob] = elxLaundry(kind,c), dryer = kind === "dryer", combo = kind === "washer_dryer";
  const dark = finish === "dark-silver-239", modern = trim === "black-textured", fullPanel = panel === "black";
  const plain = dark ? "#303438" : "#e8ecee", line = dark ? "#171d22" : "#bfc5c8";
  const body = dark ? "url(#ID-elx-darkbody)" : "url(#ID-elx-white)";
  const panelFill = panel === "silver" ? "url(#ID-elx-alloy)" : panel === "black" ? "url(#ID-elx-black)" : "url(#ID-elx-white)";
  const doorFill = trim === "white" ? "url(#ID-elx-white)" : trim === "silver" ? "url(#ID-elx-alloy)" : "url(#ID-elx-black)";
  const knobFill = knob === "silver" ? "url(#ID-elx-alloy)" : knob === "black" ? "url(#ID-elx-black)" : "url(#ID-elx-white)";
  const cx=60,cy=66,outer=36.4,window=dryer?24:25.4;
  const ribs = modern ? Array.from({length:120},(_,i)=>`<path d="M60 34v5.6" transform="rotate(${i*3} 60 66)" stroke="#777f85" stroke-width=".43" opacity=".48"/>`).join("") : "";
  const holes = Array.from({length:4},(_,j)=>Array.from({length:12+j*7},(_,i)=>{
    const a=i*2*Math.PI/(12+j*7),r=6+j*5;
    return `<circle cx="${(cx+Math.cos(a)*r).toFixed(2)}" cy="${(cy+Math.sin(a)*r).toFixed(2)}" r=".55" fill="#252f33" opacity=".6"/>`;
  }).join("")).join("");
  const paddles = Array.from({length:3},(_,j)=>`<path d="M55 44q-9 12-5 18l10 6 8-9q-1-8-6-15z" fill="url(#ID-elx-alloy)" stroke="#545f65" stroke-width=".55" transform="rotate(${j*120} 60 66)"/>`).join("");
  return `<defs>
    <linearGradient id="ID-elx-white" x1="0" y1="0" x2="1" y2=".08"><stop stop-color="#d0d6da"/><stop offset=".12" stop-color="#fdfefe"/><stop offset=".81" stop-color="#f0f2f2"/><stop offset="1" stop-color="#c8cdd0"/></linearGradient>
    <linearGradient id="ID-elx-darkbody" x1="0" y1="0" x2="1" y2=".12"><stop stop-color="#1a1f24"/><stop offset=".18" stop-color="#323a42"/><stop offset=".65" stop-color="#252c31"/><stop offset="1" stop-color="#11171d"/></linearGradient>
    <linearGradient id="ID-elx-alloy" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#7c868c"/><stop offset=".19" stop-color="#dce1e4"/><stop offset=".4" stop-color="#b0b8bd"/><stop offset=".54" stop-color="#f7f9fa"/><stop offset=".72" stop-color="#6c767d"/><stop offset="1" stop-color="#cbd2d5"/></linearGradient>
    <linearGradient id="ID-elx-black" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#14191e"/><stop offset=".18" stop-color="#424b51"/><stop offset=".42" stop-color="#10171d"/><stop offset=".68" stop-color="#454d53"/><stop offset="1" stop-color="#0d1418"/></linearGradient>
    <radialGradient id="ID-elx-inner"><stop stop-color="#c7ced1"/><stop offset=".5" stop-color="#858f95"/><stop offset=".84" stop-color="#364249"/><stop offset="1" stop-color="#141c21"/></radialGradient>
    <linearGradient id="ID-elx-glass" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#f4fbff" stop-opacity=".47"/><stop offset=".38" stop-color="#b2c7d3" stop-opacity=".08"/><stop offset=".59" stop-color="#131b23" stop-opacity=".54"/><stop offset=".82" stop-color="#b8c6d1" stop-opacity=".15"/><stop offset="1" stop-color="#020609" stop-opacity=".53"/></linearGradient>
    <clipPath id="ID-elx-window"><circle cx="${cx}" cy="${cy}" r="${window}"/></clipPath>
  </defs><g class="elx-laundry" data-view="front" data-model="${model}" data-finish="${finish}" data-panel="${panel}" data-trim="${trim}" data-kind="${kind}">
    <ellipse cx="60" cy="127" rx="44" ry="3" fill="#000" opacity=".17"/>
    <rect x="17" y="3" width="86" height="123" rx=".9" fill="${body}" stroke="${line}" stroke-width=".7"/>
    <rect x="17.7" y="3.6" width="84.6" height="17.8" rx=".5" fill="${panelFill}" stroke="${line}" stroke-width=".5"/>
    <line x1="18.5" x2="101.5" y1="21.4" y2="21.4" stroke="${line}" stroke-width=".7"/>
    <text x="24" y="9.9" font-family="Arial,sans-serif" font-size="${brand==='AEG'?4.8:3.5}" font-weight="bold" fill="${fullPanel?'#d6dce0':'#4b5358'}">${brand}</text>
    <rect x="19.5" y="12" width="30" height="7.3" rx=".45" fill="none" stroke="${fullPanel?'#465059':line}" stroke-width=".6"/>
    <path d="M23 17h23" stroke="${fullPanel?'#78828b':'#a8afb3'}" stroke-width="1.25" stroke-linecap="round"/>
    <rect x="64" y="4.6" width="36.9" height="14.7" rx=".7" fill="#141b21" stroke="#45515a" stroke-width=".45"/>
    <path d="M66 6.3h32" stroke="#b1c0c8" opacity=".2" stroke-width=".6"/>
    <circle cx="57.2" cy="12" r="6.15" fill="url(#ID-elx-black)" stroke="#717b82" stroke-width=".55"/>
    <circle cx="57.2" cy="12" r="4.95" fill="${knobFill}" stroke="#949da3" stroke-width=".6"/>
    <path d="M57.2 7.7v2.8" stroke="${knob==='black'?'#d5dde0':'#555d61'}" stroke-width=".75" stroke-linecap="round"/>
    <path d="M94 17.6h3" stroke="#81909a" stroke-width=".7" opacity=".55"/>
    <circle cx="60" cy="67" r="${outer+.7}" fill="#11161a" opacity=".23"/>
    <circle cx="60" cy="66" r="${outer}" fill="${doorFill}" stroke="${trim==='white'?'#a9b0b5':'#555e64'}" stroke-width=".75"/>
    <circle cx="60" cy="66" r="34.8" fill="none" stroke="${trim==='white'?'#fcfdfd':'#aab3b8'}" stroke-opacity=".52" stroke-width=".6"/>
    ${ribs}
    <circle cx="60" cy="66" r="${window+2}" fill="#252e33" stroke="#696f73" stroke-width=".7"/>
    <circle cx="60" cy="66" r="${window}" fill="url(#ID-elx-inner)" stroke="#b3bcc1" stroke-width=".6"/>
    <g clip-path="url(#ID-elx-window)">
      ${dryer?holes+'<circle cx="60" cy="66" r="4.8" fill="#69777e" stroke="#d6dfe2" stroke-width=".6"/>':paddles+holes}
      <circle cx="60" cy="66" r="${window}" fill="url(#ID-elx-glass)"/><path d="M37 62q12-22 33-18" fill="none" stroke="#fcfdff" stroke-opacity=".43" stroke-width="2" stroke-linecap="round"/>
    </g>
    ${modern?`<path d="M78 36l5-4 9 9-4 5z" fill="#383f44" stroke="#78828a" stroke-width=".7"/>`:`<path d="M82 41l3.2-3.5 7 8.6-3.2 3z" fill="${trim==='white'?'#f2f3f3':trim==='silver'?'#bbc3c7':'#373e42'}" stroke="#788187" stroke-width=".45"/>`}
    ${dryer?`<rect x="22" y="104" width="76" height="19" rx="1.2" fill="${plain}" stroke="${line}" stroke-width=".55"/>${Array.from({length:45},(_,i)=>`<path d="M${25+i*1.58} 117v5" stroke="#78828a" stroke-width=".6" stroke-linecap="round"/>`).join("")}`:`<circle cx="84" cy="113.5" r="9.5" fill="${plain}" stroke="${line}" stroke-width=".55"/><path d="M83 105.2h3" stroke="${line}" stroke-width=".85"/>${combo&&["L9WBA61BC","LWR9W80600","EW9W161BC"].includes(model)?`<rect x="53" y="113.5" width="14" height="8" rx=".5" fill="#909a9d"/>${Array.from({length:7},(_,i)=>`<path d="M${54.5+i*1.8} 114.5v6" stroke="#2e353a" stroke-width=".7"/>`).join("")}`:""}`}
    <path d="M18.5 125.7h83" stroke="#5e686e" stroke-width="1.1"/>
    <g class="elx-badge" transform="translate(60 133.4)">
       <circle r="5.3" fill="#39444b" stroke="#9faab2" stroke-width=".7"/>
       <circle class="elx-signal" r="3.2" fill="#9ca7ad"/>
       <circle class="elx-ring" r="5" fill="none" stroke="#45caff" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="11 20.4"/>
    </g>
  </g>`;
};
for(const kind of ["washer","dryer","washer_dryer"]){const prior=SVG[kind];SVG[kind]=c=>elxLaundry(kind,c)?elxLaundryDraw(kind,c):prior(c);}
