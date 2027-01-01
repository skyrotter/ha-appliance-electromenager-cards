/* Sony Xperia display geometry from UK dimensions and diagonal/aspect; original front variants.
 * Sony notchless top/bottom bezel and left front camera, right-hand buttons per help guides.
 * Only symbolically reported Companion battery telemetry. No actual screen/camera/attachment inferred.
 */
const XPERIA_FAMILIES = [
  {
    "key": "1_iii",
    "name": "1 III",
    "w": 71,
    "h": 165,
    "display": 6.5,
    "aspect": 21,
    "r": 3.3,
    "keys": "shutter_assistant",
    "finishes": [
      "Frosted Black",
      "Frosted Purple"
    ]
  },
  {
    "key": "1_iv",
    "name": "1 IV",
    "w": 71,
    "h": 165,
    "display": 6.5,
    "aspect": 21,
    "r": 3,
    "keys": "shutter",
    "finishes": [
      "Black",
      "Ice White",
      "Purple"
    ]
  },
  {
    "key": "1_v",
    "name": "1 V",
    "w": 71,
    "h": 165,
    "display": 6.5,
    "aspect": 21,
    "r": 3,
    "keys": "shutter",
    "finishes": [
      "Black",
      "Platinum Silver",
      "Khaki Green"
    ]
  },
  {
    "key": "1_vi",
    "name": "1 VI",
    "w": 74,
    "h": 162,
    "display": 6.5,
    "aspect": 19.5,
    "r": 3.6,
    "keys": "shutter",
    "finishes": [
      "Black",
      "Platinum Silver",
      "Khaki Green",
      "Scarlet"
    ]
  },
  {
    "key": "1_vii",
    "name": "1 VII",
    "w": 74,
    "h": 162,
    "display": 6.5,
    "aspect": 19.5,
    "r": 3.6,
    "keys": "shutter",
    "finishes": [
      "Slate Black",
      "Moss Green",
      "Orchid Purple"
    ]
  },
  {
    "key": "1_viii",
    "name": "1 VIII",
    "w": 74,
    "h": 162,
    "display": 6.5,
    "aspect": 19.5,
    "r": 5.2,
    "keys": "shutter",
    "finishes": [
      "Graphite Black",
      "Iolite Silver",
      "Garnet Red",
      "Native Gold"
    ]
  },
  {
    "key": "5_iii",
    "name": "5 III",
    "w": 68,
    "h": 157,
    "display": 6.1,
    "aspect": 21,
    "r": 5.4,
    "keys": "shutter_assistant",
    "finishes": [
      "Black",
      "Green"
    ]
  },
  {
    "key": "5_iv",
    "name": "5 IV",
    "w": 67,
    "h": 156,
    "display": 6.1,
    "aspect": 21,
    "r": 4.1,
    "keys": "shutter",
    "finishes": [
      "Black",
      "Green",
      "Ecru White"
    ]
  },
  {
    "key": "5_v",
    "name": "5 V",
    "w": 68,
    "h": 154,
    "display": 6.1,
    "aspect": 21,
    "r": 4.2,
    "keys": "shutter",
    "finishes": [
      "Black",
      "Platinum Silver",
      "Blue"
    ]
  },
  {
    "key": "10_iii",
    "name": "10 III",
    "w": 68,
    "h": 154,
    "display": 6,
    "aspect": 21,
    "r": 5.2,
    "keys": "assistant",
    "finishes": [
      "Black",
      "Blue",
      "White"
    ]
  },
  {
    "key": "10_iv",
    "name": "10 IV",
    "w": 67,
    "h": 153,
    "display": 6,
    "aspect": 21,
    "r": 4.6,
    "keys": "basic",
    "finishes": [
      "Black",
      "White",
      "Mint",
      "Lavender"
    ]
  },
  {
    "key": "10_v",
    "name": "10 V",
    "w": 68,
    "h": 155,
    "display": 6.1,
    "aspect": 21,
    "r": 4.7,
    "keys": "basic",
    "finishes": [
      "Black",
      "White",
      "Sage Green",
      "Lavender"
    ]
  },
  {
    "key": "10_vi",
    "name": "10 VI",
    "w": 68,
    "h": 155,
    "display": 6.1,
    "aspect": 21,
    "r": 4.7,
    "keys": "basic",
    "finishes": [
      "Black",
      "White",
      "Blue"
    ]
  },
  {
    "key": "10_vii",
    "name": "10 VII",
    "w": 72,
    "h": 153,
    "display": 6.1,
    "aspect": 19.5,
    "r": 5.2,
    "keys": "shutter",
    "finishes": [
      "Charcoal Black",
      "Turquoise",
      "White"
    ]
  },
  {
    "key": "10_viii",
    "name": "10 VIII",
    "w": 72,
    "h": 153,
    "display": 6.1,
    "aspect": 19.5,
    "r": 5.2,
    "keys": "shutter",
    "finishes": [
      "Frozen White",
      "Frosted Grey",
      "Misty Lilac"
    ]
  },
  {
    "key": "pro",
    "name": "PRO",
    "w": 75,
    "h": 171,
    "display": 6.5,
    "aspect": 21,
    "r": 3.6,
    "keys": "shutter_assistant",
    "finishes": [
      "Black"
    ]
  },
  {
    "key": "pro_i",
    "name": "PRO-I",
    "w": 72,
    "h": 166,
    "display": 6.5,
    "aspect": 21,
    "r": 3.2,
    "keys": "shutter_assistant",
    "finishes": [
      "Frosted Black"
    ]
  }
];
const XPERIA_FINISHES = {
  "Frosted Black": "#37393d",
  "Frosted Purple": "#77718b",
  "Black": "#2e3035",
  "Ice White": "#d0d4d6",
  "Purple": "#9d91bd",
  "Platinum Silver": "#bdbfc0",
  "Khaki Green": "#737e68",
  "Scarlet": "#b22633",
  "Slate Black": "#35383c",
  "Moss Green": "#67745e",
  "Orchid Purple": "#9381ab",
  "Graphite Black": "#383a3c",
  "Iolite Silver": "#aeb3be",
  "Garnet Red": "#873848",
  "Native Gold": "#c4aa76",
  "Green": "#4d6254",
  "Ecru White": "#d4cebb",
  "Blue": "#879eae",
  "White": "#d6d9dc",
  "Mint": "#abc9b9",
  "Lavender": "#b4a9cd",
  "Sage Green": "#acb9a8",
  "Charcoal Black": "#34383b",
  "Turquoise": "#7daaa1",
  "Frozen White": "#d8dce1",
  "Frosted Grey": "#888d96",
  "Misty Lilac": "#c0b5cc"
};
const XPERIA_MODELS = Object.fromEntries(XPERIA_FAMILIES.flatMap(f=>f.finishes.map(finish=>[
  "sony_xperia_"+f.key+"_"+finish.toLowerCase().replaceAll(" ","_"),{...f,finish,frame:XPERIA_FINISHES[finish]}
])));
const xperiaModel = c=>c&&Object.prototype.hasOwnProperty.call(XPERIA_MODELS,c.model)?XPERIA_MODELS[c.model]:null;
const xperiaOptions = ()=>Object.entries(XPERIA_MODELS).map(([value,f])=>({value,label:"Sony Xperia "+f.name+" — "+f.finish}));
const xperiaState = (s,id)=>{
  if(!s||!id||domainOf(id)!=="sensor")return "unavailable";
  const t=String(s.state).trim().toLowerCase();
  return t==="charging"?"charging":t==="full"?"charged":["discharging","not_charging","not charging"].includes(t)?"standby":"unavailable";
};
const xperiaBattery = (s,id)=>{
  if(!s||!id||domainOf(id)!=="sensor"||!/^(?:\d+(?:\.\d+)?)$/.test(String(s.state).trim()))return null;
  const n=Number(s.state);return Number.isFinite(n)&&n>=0&&n<=100?n:null;
};
const xperiaOriginalPhone = SVG.phone_charger;
SVG.phone_charger = c=>{
  const f=xperiaModel(c);if(!f)return xperiaOriginalPhone(c);
  const scale=124/171,w=f.w*scale,h=f.h*scale,x=60-w/2,y=70-h/2;
  // Diagonal and screen ratio determine the physical notchless display. The minor bezel/corner details are vector approximations.
  const diag=f.display*25.4*scale,ratio=f.aspect/9,sh=diag*ratio/Math.hypot(ratio,1),sw=diag/Math.hypot(ratio,1),sx=60-sw/2,sy=70-sh/2;
  const top=(sy-y),cy=y+top*.51,CR=f.key==="pro"?1.25:1.12,camx=x+w*.23;
  const btn=(dy,len,wide=.95)=>`<rect x="${x+w-.14}" y="${y+h*dy}" width="${wide}" height="${h*len}" rx=".55" fill="${f.frame}" stroke="#11151a" stroke-width=".22"/>`;
  const rugged=f.key==="pro",rail=f.key==="pro_i"||["1_v","1_vi","1_vii"].includes(f.key);
  return `<defs>${DEFS}
  <linearGradient id="ID-xp-rail" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${f.frame}"/><stop offset=".2" stop-color="${f.frame}"/><stop offset=".54" stop-color="#252932" stop-opacity=".32"/><stop offset=".8" stop-color="${f.frame}"/><stop offset="1" stop-color="${f.frame}"/></linearGradient>
  <linearGradient id="ID-xp-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#35445a"/><stop offset=".38" stop-color="#1d2a3a"/><stop offset="1" stop-color="#0e151e"/></linearGradient>
  <linearGradient id="ID-xp-glint" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff" stop-opacity=".115"/><stop offset=".21" stop-color="#fff" stop-opacity=".025"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="ID-xp-key" x1="0" y1="0" x2="1" y2="0"><stop stop-color="#090b10"/><stop offset=".5" stop-color="#262b33"/><stop offset="1" stop-color="#090b10"/></linearGradient>
  </defs>
  <g class="xperia-front" data-model="${f.name}" data-finish="${f.finish}" data-view="front" data-keys="${f.keys}" data-camera="left-bezel">
  <ellipse cx="60" cy="${Math.min(138,y+h+3)}" rx="${w*.54}" ry="2.3" fill="url(#ID-shadow)"/>
  <rect class="xperia-shell" x="${x}" y="${y}" width="${w}" height="${h}" rx="${f.r}" fill="${f.frame}" stroke="#0c1018" stroke-width=".5"/>
  <rect x="${x+.35}" y="${y+.35}" width="${w-.7}" height="${h-.7}" rx="${f.r-.3}" fill="url(#ID-xp-rail)" stroke="#fff" stroke-opacity=".3" stroke-width=".4"/>
  ${rail?Array.from({length:3},(_,i)=>`<path d="M${x+.36+i*.15} ${y+f.r+1} V${y+h-f.r-1}" stroke="#e9eaf0" stroke-opacity=".13" stroke-width=".15"/><path d="M${x+w-.36-i*.15} ${y+f.r+1} V${y+h-f.r-1}" stroke="#141820" stroke-opacity=".4" stroke-width=".15"/>`).join(""):""}
  <rect x="${x+(rugged?1.9:.95)}" y="${y+(rugged?1.5:.75)}" width="${w-(rugged?3.8:1.9)}" height="${h-(rugged?3:1.5)}" rx="${f.r-.6}" fill="#05070a" stroke="#111820" stroke-width=".4"/>
  <rect class="xperia-display" x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="${f.key.startsWith("10_")?1.6:1.05}" fill="url(#ID-xp-glass)" stroke="#354456" stroke-width=".26"/>
  <!-- The camera is in the top bezel, not within the OLED. The horizontal speaker openings are static. -->
  <circle cx="${camx}" cy="${cy}" r="${CR}" fill="#020408" stroke="#3d4757" stroke-width=".24"/>
  <circle cx="${camx}" cy="${cy}" r=".47" fill="#22334b"/><circle cx="${camx-.16}" cy="${cy-.18}" r=".18" fill="#8297b2"/>
  <rect x="52.1" y="${y+top*.25}" width="15.8" height=".86" rx=".42" fill="url(#ID-xp-key)" stroke="#515965" stroke-width=".18"/>
  <rect x="52.1" y="${y+h-top*.38}" width="15.8" height=".85" rx=".4" fill="url(#ID-xp-key)" stroke="#515965" stroke-width=".17"/>
  <circle cx="${x+w*.78}" cy="${cy}" r=".47" fill="#242d39"/>
  <rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="1.05" fill="url(#ID-xp-glint)" pointer-events="none"/>
  ${btn(.19,.13)}${btn(.38,.087,.64)}${f.keys.includes("assistant")?btn(.57,.041,.68):""}${f.keys.includes("shutter")?btn(.76,.075,1.02):""}
  <g class="xperia-ui" text-anchor="middle" font-family="system-ui,sans-serif">
  <text class="xperia-pct" x="60" y="66.5" fill="#f4f7fb" font-size="14" font-weight="600">— %</text>
  <rect x="44" y="74" width="31" height="11" rx="2.8" stroke="#c5d1de" stroke-width=".9" fill="#0b111b"/><rect x="76" y="77.3" width="1.8" height="4.5" rx=".65" fill="#c5d1de"/>
  <rect class="xperia-batt-fill" x="46" y="76" width="0" height="7" rx="1.3" fill="#b9c4d5"/>
  <g class="xperia-bolt" opacity="0"><circle cx="60" cy="94" r="5.8" fill="#183a2b" stroke="#7bd4a9" stroke-width=".6"/><path d="M60.8 89.5l-3.6 5h3l-1 3.7 4.1-5.5h-3z" fill="#bdf8d7"/></g>
  </g>
  </g>`;
};
