/* Original front vectors of the UK W1/T1/WT1 cabinet profiles. Door trims,
   panel, access flaps and dryer grilles follow exact product front photographs.
   No invented actual display, drum rotation, water, laundry or heat.
   A detached status badge shows explicitly reported activity. */
const mieleLaundryDraw = (kind, c) => {
  const p = mieleLaundry(kind,c), [,model,sku,trim,panel,tilted,twindos,knob] = p, dryer = kind === "dryer", combo = kind === "washer_dryer";
  const finish = trim === "chrome" ? "url(#ID-ml-chrome)" : trim === "white_chrome" ? "url(#ID-ml-white)" : trim === "graphite" ? "url(#ID-ml-graphite)" : "url(#ID-ml-obsidian)";
  const rim = trim === "white_ring" ? "#eef1f2" : trim === "graphite" ? "#595d61" : "url(#ID-ml-chrome)";
  const handle = trim === "white_chrome" ? "#dfe3e5" : "#9c9fa1";
  const right = 103, left = 17, bottom = 125, cx = 60, cy = 67, outer = 36, window = dryer ? 20.5 : combo ? 22 : 23;
  const hatch = (x,w) => `<rect x="${x}" y="101" width="${w}" height="22" rx="1.8" fill="#f2f3f3" stroke="#c5c9cc" stroke-width=".65"/><path d="M${x+4} 104h${w-8}" stroke="#fff" opacity=".8" stroke-width=".75"/>`;
  const dots = Array.from({length:3},(_,j)=>Array.from({length:16+j*4},(_,i)=>{
    const a=i*2*Math.PI/(16+j*4),r=8+j*4.2;
    return `<circle cx="${(cx+Math.cos(a)*r).toFixed(2)}" cy="${(cy+Math.sin(a)*r).toFixed(2)}" r=".42" fill="#30393e" opacity=".56"/>`;
  }).join("")).join("");
  const paddles = Array.from({length:3},(_,j)=>`<path d="M58 49q-6 9-5 15l5 3 5-3q1-6-3-15z" fill="url(#ID-ml-chrome)" stroke="#666e73" stroke-width=".45" transform="rotate(${j*120} ${cx} ${cy})"/>`).join("");
  return `<defs>
    <linearGradient id="ID-ml-white" x1="0" y1="0" x2="1" y2=".05"><stop stop-color="#d8dcdf"/><stop offset=".13" stop-color="#fefefe"/><stop offset=".83" stop-color="#f3f4f4"/><stop offset="1" stop-color="#c6cacf"/></linearGradient>
    <linearGradient id="ID-ml-chrome" x1="0" y1="0" x2=".8" y2="1"><stop stop-color="#8b9299"/><stop offset=".17" stop-color="#f9fafb"/><stop offset=".35" stop-color="#b4bcc2"/><stop offset=".48" stop-color="#fff"/><stop offset=".62" stop-color="#4b5258"/><stop offset=".78" stop-color="#adb4ba"/><stop offset="1" stop-color="#f4f6f8"/></linearGradient>
    <linearGradient id="ID-ml-obsidian" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#13191c"/><stop offset=".22" stop-color="#474c50"/><stop offset=".43" stop-color="#101517"/><stop offset=".69" stop-color="#52585b"/><stop offset=".81" stop-color="#171d20"/><stop offset="1" stop-color="#3f474b"/></linearGradient>
    <linearGradient id="ID-ml-graphite" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#353c40"/><stop offset=".22" stop-color="#72797d"/><stop offset=".49" stop-color="#4a5155"/><stop offset=".82" stop-color="#83898d"/><stop offset="1" stop-color="#333a3e"/></linearGradient>
    <radialGradient id="ID-ml-drum"><stop stop-color="#cad0d3"/><stop offset=".52" stop-color="#6a747a"/><stop offset=".8" stop-color="#303a41"/><stop offset="1" stop-color="#10191e"/></radialGradient>
    <linearGradient id="ID-ml-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0f9ff" stop-opacity=".56"/><stop offset=".35" stop-color="#bcd3df" stop-opacity=".04"/><stop offset=".57" stop-color="#101820" stop-opacity=".47"/><stop offset=".84" stop-color="#b7cbd3" stop-opacity=".13"/><stop offset="1" stop-color="#030708" stop-opacity=".55"/></linearGradient>
    <linearGradient id="ID-ml-panel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#42494c"/><stop offset=".23" stop-color="#1a2228"/><stop offset="1" stop-color="#0b1013"/></linearGradient>
    <clipPath id="ID-ml-window"><circle cx="${cx}" cy="${cy}" r="${window}"/></clipPath>
  </defs><g class="miele-laundry" data-view="front" data-model="${model}" data-sku="${sku}" data-finish="lotus-white" data-trim="${trim}" data-panel="${panel}" data-kind="${kind}" data-profile="${p.slice(3).join('-')}">
    <ellipse cx="60" cy="126" rx="43" ry="3" fill="#000" opacity=".16"/>
    <rect x="${left}" y="3" width="${right-left}" height="${bottom-3}" rx="1.8" fill="url(#ID-ml-white)" stroke="#a8b1b7" stroke-width=".7"/>
    <rect x="17.8" y="3.4" width="84.4" height="${tilted?20:26}" rx="1" fill="#f4f5f5" stroke="#ccd0d1" stroke-width=".45"/>
    <path d="M19 ${tilted?23.8:29.3}h82" stroke="#b9c1c4" stroke-width=".65"/>
    <text x="23" y="9.8" font-size="4.6" fill="#555f63" font-family="Arial,sans-serif" font-weight="bold">Miele</text>
    <rect x="21.5" y="${tilted?11.5:15}" width="23" height="8.1" rx="1.1" fill="#f8f8f8" stroke="#d4d8da" stroke-width=".45"/>
    <rect x="24" y="${tilted?15.4:19}" width="17.5" height="3.1" rx="1.55" fill="#939c9f" stroke="#bbc0c3" stroke-width=".4"/>
    <rect x="48" y="${tilted?6.8:8.4}" width="${panel==='touch'?28:27}" height="${panel==='touch'?12:11}" rx="1" fill="url(#ID-ml-panel)" stroke="#343b3e" stroke-width=".6"/>
    <path d="M49.5 ${tilted?8:9.6}h24" stroke="#aab8bd" stroke-width=".55" opacity=".22"/>
    ${panel==='touch'? `<circle cx="87" cy="${tilted?12.8:15.1}" r="3.5" fill="#e7e9e9" stroke="#a7adb1" stroke-width=".6"/><path d="M87 ${tilted?10.7:13}v2.4" stroke="#848d92" stroke-width=".65"/>`: `<circle cx="87" cy="${tilted?12.8:15.1}" r="5.2" fill="${knob==='chrome'?'url(#ID-ml-chrome)':'#dfe3e5'}" stroke="#aeb4b6" stroke-width=".65"/><circle cx="87" cy="${tilted?12.8:15.1}" r="3.8" fill="#f6f7f7" stroke="#bdc2c4" stroke-width=".45"/><path d="M87 ${tilted?9.1:11.4}v2" stroke="#5f686c" stroke-width=".8"/><g stroke="#b6bdc1" stroke-width=".5">${[0,1,2,3].map(i=>`<path d="M94 ${(tilted?9:10)+i*2.6}h5"/>`).join("")}</g>`}
    <circle cx="${cx}" cy="${cy+.8}" r="${outer+.3}" fill="#32383c" opacity=".23"/>
    <circle cx="${cx}" cy="${cy}" r="${outer}" fill="${rim}" stroke="#7e858a" stroke-width=".7"/>
    <circle cx="${cx}" cy="${cy}" r="${outer-2.2}" fill="${finish}" stroke="#777f84" stroke-width=".6"/>
    <circle cx="${cx}" cy="${cy}" r="${window+2.8}" fill="#1b2226" stroke="#555e63" stroke-width=".75"/>
    <circle cx="${cx}" cy="${cy}" r="${window}" fill="url(#ID-ml-drum)" stroke="#d3d9dc" stroke-width=".65"/>
    <g clip-path="url(#ID-ml-window)">
      ${dryer?`<circle cx="60" cy="67" r="16" fill="#8f999e" stroke="#c2c9cc" stroke-width=".8"/>${Array.from({length:16},(_,i)=>`<path d="M60 51v15" transform="rotate(${i*22.5} 60 67)" stroke="#39464d" opacity=".75" stroke-width=".65"/>`).join("")}<circle cx="60" cy="67" r="5.5" fill="#aab5b9" stroke="#323b40" stroke-width=".8"/><circle cx="60" cy="67" r="2" fill="#303a3f"/>`:`${dots}${paddles}<circle cx="60" cy="67" r="3.3" fill="#515c62" stroke="#afb9bf" stroke-width=".75"/>`}
      ${combo?`<path d="M39 58q18 12 42 0v15q-20 8-42 0z" fill="#c9d2d5" opacity=".24"/><path d="M47 76h26" stroke="#e3ebef" stroke-width="1.3" opacity=".35"/>`:""}
      <circle cx="60" cy="67" r="${window}" fill="url(#ID-ml-glass)"/>
      <path d="M${cx-window+3} ${cy-6} q9 -14 26 -13" stroke="#fff" stroke-opacity=".34" stroke-width="1.9" stroke-linecap="round" fill="none"/>
    </g>
    <path d="M${cx+outer-6} 60q2 7 0 14" fill="none" stroke="${handle}" stroke-width="1.5" stroke-linecap="round"/>
    ${dryer? hatch(20,42)+`<rect x="63" y="101" width="37" height="22" rx="1" fill="#e1e4e4" stroke="#bfc5c7" stroke-width=".6"/>${Array.from({length:10},(_,i)=>`<path d="M66 ${104+i*1.7}h31" stroke="#a8b0b3" stroke-width=".54"/>`).join("")}`:hatch(20,27)+(twindos?hatch(57,43):"")}
    <path d="M19 125h82" stroke="#5e676b" stroke-width="1.15"/>
    <g class="ml-badge" transform="translate(60 133.5)">
      <circle r="5.4" fill="#39444b" stroke="#a5b0b6" stroke-width=".7"/>
      <circle class="ml-signal" r="3.3" fill="#9ca7ad"/>
      <circle class="ml-activity-ring" r="5" fill="none" stroke="#45caff" stroke-width="1.25" stroke-linecap="round" stroke-dasharray="11 20.4"/>
    </g>
  </g>`;
};
for (const kind of ["washer","dryer","washer_dryer"]) {
  const previous = SVG[kind];
  SVG[kind] = c => mieleLaundry(kind,c) ? mieleLaundryDraw(kind,c) : previous(c);
}
