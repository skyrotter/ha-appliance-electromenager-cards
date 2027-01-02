/* Exact UK-listed Home Connect fronts. Finish belongs to the SKU. Neutral
 * glazing, no simulated drum, water, heat, display readings or load.
 * External telemetry marker is deliberately separate from the fascia. */
const SIEMENS_LAUNDRY = Object.freeze({
  siemens_wg66b2a2gb: ["washer","WG66B2A2GB","iQ700","white","700w"],
  siemens_wg66b2a3gb: ["washer","WG66B2A3GB","iQ700","silver","700w"],
  siemens_wg56h2a9gb: ["washer","WG56H2A9GB","iQ500","white","500w"],
  siemens_wg56h2axgb: ["washer","WG56H2AXGB","iQ500","silver","500w"],
  siemens_wg56b2a3gb: ["washer","WG56B2A3GB","iQ700","silver","700w"],
  siemens_wg66b2a1gb: ["washer","WG66B2A1GB","iQ700","white","700w"],
  siemens_wg66b2axgb: ["washer","WG66B2AXGB","iQ700","silver","700w"],
  siemens_wn54c2atgb: ["washer_dryer","WN54C2ATGB","iQ700","metallic grey","700c"],
  siemens_wr47b2csgb: ["dryer","WR47B2CSGB","iQ700","silver","700d"],
  siemens_wr47b2c9gb: ["dryer","WR47B2C9GB","iQ700","white","700d"],
  siemens_wq46h2d9gb: ["dryer","WQ46H2D9GB","iQ500","white","500d"],
  siemens_wq46h2dxgb: ["dryer","WQ46H2DXGB","iQ500","silver","500d"],
  siemens_wq46h2d9ie: ["dryer","WQ46H2D9IE","iQ500","white","500d"],
});
const siemensLaundryModel=(kind,c)=>{
 const m=Object.prototype.hasOwnProperty.call(SIEMENS_LAUNDRY,c?.model)?SIEMENS_LAUNDRY[c.model]:null;
 return m?.[0]===kind?m:null;
};
const siemensLaundryOptions=(kind)=>Object.entries(SIEMENS_LAUNDRY).filter(([,m])=>m[0]===kind).map(([value,m])=>({value,label:`Siemens ${m[2]} ${m[1]} (${m[3]==="silver"?"Silver inox":m[3]==="metallic grey"?"Metallic grey (OEM front)":"White"})`}));
const siemensLaundrySvg=(kind,c)=>{
 const [,sku,series,finish,front]=siemensLaundryModel(kind,c), silver=finish!=="white", iq5=series==="iQ500", combo=front==="700c", dry=kind==="dryer", vent=front==="500d";
 const body=finish==="metallic grey"?["#aaaead","#808785","#d7dad9"]:silver?["#c1c1b8","#a2a39b","#ddded7"]:["#f8f8f7","#d2d5d5","#fff"], rim=combo?"#a0a5a7":iq5?"#484d52":"#25292b", cy=vent?71:72,r=combo?35.5:iq5?34:35.5;
 const knobX=combo?97:60,knobY=17;
 return `<defs>${DEFS}
 <linearGradient id="ID-sl-case" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${body[2]}"/><stop offset=".32" stop-color="${body[0]}"/><stop offset=".9" stop-color="${body[1]}"/><stop offset="1" stop-color="${body[0]}"/></linearGradient>
 <linearGradient id="ID-sl-panel" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#3b4144"/><stop offset=".5" stop-color="#171c20"/><stop offset="1" stop-color="#101316"/></linearGradient>
 <linearGradient id="ID-sl-door" x1="0" y1=".2" x2=".7" y2="1"><stop stop-color="#4e5558"/><stop offset=".22" stop-color="#1e2428"/><stop offset=".68" stop-color="#090c0f"/><stop offset="1" stop-color="#303539"/></linearGradient>
 <radialGradient id="ID-sl-glass" cx=".36" cy=".23" r=".84"><stop stop-color="#767d80" stop-opacity=".63"/><stop offset=".45" stop-color="#3c4246" stop-opacity=".42"/><stop offset=".85" stop-color="#0d1113" stop-opacity=".85"/><stop offset="1" stop-color="#252a2d"/></radialGradient>
 <linearGradient id="ID-sl-sheen"><stop stop-color="#fff" stop-opacity=".28"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
 <linearGradient id="ID-sl-chrome" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#e2e6e5"/><stop offset=".25" stop-color="#555c60"/><stop offset=".55" stop-color="#d5dbdc"/><stop offset="1" stop-color="#454c51"/></linearGradient>
 </defs>
 <g class="siemens-laundry" data-model="${c.model}" aria-label="Siemens ${sku}">
  <ellipse cx="59" cy="135" rx="46" ry="3.2" fill="url(#ID-shadow)"/>
  <rect x="16" y="5" width="88" height="128" rx="1.6" fill="url(#ID-sl-case)" stroke="${body[1]}" stroke-width=".8"/>
  <path d="M17 6h86v1H17z" fill="${body[2]}" opacity=".7"/>
  <rect x="16.6" y="6" width="86.8" height="24" rx="1.2" fill="url(#ID-sl-panel)" stroke="#535b60" stroke-width=".55"/>
  <path d="M17 29h86" stroke="#6a7376" stroke-width=".8"/>
  <rect x="18" y="8" width="29" height="17" rx=".6" fill="#202527" stroke="#535b5e" stroke-width=".45"/>
  <text x="22" y="15" font-family="Arial,sans-serif" font-size="3.2" font-weight="bold" fill="#e1e6e5">SIEMENS</text>
  <text x="23" y="19" font-family="Arial,sans-serif" font-size="2.2" fill="#a5b1b6">${series}</text>
  <path d="M22 24h18" stroke="#717a7e" stroke-width=".6"/>
  <circle cx="${knobX}" cy="${knobY}" r="${combo?4.5:6}" fill="#252a2e" stroke="${iq5?"#929b9f":"#537f93"}" stroke-width=".85"/>
  <circle cx="${knobX}" cy="${knobY}" r="${combo?2.6:4.1}" fill="url(#ID-sl-chrome)" stroke="#30373c" stroke-width=".7"/>
  <circle cx="${knobX}" cy="${knobY}" r="${combo?1.8:2.8}" fill="#2e3539"/>
  <path d="M${knobX} ${knobY-3}v1.5" stroke="#c4cbcd" stroke-width=".65"/>
  <rect x="${combo?49:70}" y="9" width="${combo?40:30}" height="15" rx="1" fill="#141a1d" stroke="#394348" stroke-width=".45"/>
  ${Array.from({length:combo?7:5},(_,i)=>`<path d="M${(combo?53:73)+i*4.9} 20v1.2" stroke="#758189" stroke-width=".7"/><path d="M${(combo?52:72)+i*4.9} 13h2" stroke="#66737a" stroke-width=".55"/>`).join("")}
  <path d="M17 31h86" stroke="${body[2]}" stroke-width=".9"/>
  <circle cx="60" cy="${cy}" r="${r}" fill="${rim}" stroke="${combo?"url(#ID-sl-chrome)":"#858a8c"}" stroke-width="${combo?2.4:.8}"/>
  <circle cx="60" cy="${cy}" r="${r-2.3}" fill="url(#ID-sl-door)" stroke="#292e32" stroke-width=".65"/>
  <circle cx="60" cy="${cy}" r="${r-(iq5?10:7)}" fill="url(#ID-sl-glass)" stroke="#5a6266" stroke-opacity=".5" stroke-width=".7"/>
  ${vent?`<path d="M43 61q17-8 34 0v16q0 8-17 9t-17-9Z" fill="#8e989b" opacity=".28" stroke="#b2b7b6" stroke-width=".7"/><path d="M43 68h34m-34 8h34M60 61v20" stroke="#2c3337" stroke-width="1" opacity=".6"/>
   ${Array.from({length:28},(_,i)=>`<circle cx="${45+(i%7)*5}" cy="${64+Math.floor(i/7)*4.5}" r=".65" fill="#21272b" opacity=".55"/>`).join("")}`:""}
  <path d="M${60-r+9} ${cy-12}q5-16 18-19q-5 8-3 13q-9 1-15 6" fill="url(#ID-sl-sheen)"/>
  <path d="M${60+r-7} ${cy-4}q2 4 0 8" fill="none" stroke="#a1aaa9" stroke-opacity=".4" stroke-width=".9" stroke-linecap="round"/>
  ${!dry?`<circle cx="92" cy="119" r="10" fill="none" stroke="${body[1]}" stroke-width=".65"/><rect x="89.5" y="109.5" width="5" height="1.1" rx=".5" fill="#667070"/>`:vent?`<path d="M17 104h86" stroke="${body[1]}" stroke-width=".75"/><circle cx="92" cy="119" r="10" fill="${body[1]}" stroke="#a0a5a6" stroke-width=".6"/>${Array.from({length:49},(_,i)=>{const dx=(i%7-3)*2.4,dy=(Math.floor(i/7)-3)*2.4;return dx*dx+dy*dy<63?`<circle cx="${92+dx}" cy="${119+dy}" r=".52" fill="#747b7e"/>`:""}).join("")}`:""}
  <path d="M18 132h84" stroke="#696e70" stroke-width=".7" opacity=".6"/>
  <g class="sl-indicator" transform="translate(112 15)">
   <circle r="6.9" fill="#152026" stroke="#66777d" stroke-width=".6"/>
   <circle r="4.8" fill="none" stroke="#a6aeb1" stroke-width="1.4" opacity=".45"/>
   <circle class="sl-arc" r="4.8" fill="none" stroke="#60d5c7" stroke-width="1.5" stroke-linecap="round" stroke-dasharray="11 19.16" transform="rotate(-90)"/>
   <circle class="sl-point" r="2" fill="#a9b3b6"/>
  </g>
  <g class="sl-door" transform="translate(112 32)">
   <rect x="-5.5" y="-5.5" width="11" height="11" rx="2.5" fill="#152026" stroke="#66777d" stroke-width=".55"/>
   <path class="sl-door-closed" d="M-2.6 -3.2h5.2v6.4h-5.2zM.6 0h1" stroke="#b5c4c7" stroke-width=".8" fill="none"/>
   <path class="sl-door-open" d="M-3 -3.4h6v6.8h-6zM-3 -3.4 1 -2.1v4.2l-4 1.3" stroke="#ffc16d" stroke-width=".8" fill="none"/>
   <path class="sl-door-locked" d="M-2 -1v-1a2 2 0 0 1 4 0v1m-3 0h6v4h-6z" stroke="#b5c4c7" stroke-width=".8" fill="none"/>
  </g>
 </g>`;
};
