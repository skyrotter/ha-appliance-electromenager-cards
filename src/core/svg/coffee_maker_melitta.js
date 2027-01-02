// Melitta Barista Smart front elevation. The optional external milk container
// is omitted. Neither the screen nor the outlets simulate a drink.
const CF_BEFORE_MELITTA = SVG.coffee_maker;
SVG.coffee_maker = c => {
  if (!melittaCoffee(c)) return CF_BEFORE_MELITTA(c);
  const ts = c.style.startsWith("melitta_barista_ts_");
  const finish = c.style.endsWith("_black") ? "black" : c.style.endsWith("_silver") ? "silver" : "stainless_steel";
  const colors = {
    black: ["#19191e", "#393a42", "#111116", "#202026"],
    silver: ["#b8b9be", "#f3f3f6", "#c0c1c7", "#e7e8ec"],
    stainless_steel: ["#888480", "#d2cec8", "#a6a29e", "#dedad4"]
  }[finish];
  const icon = (x, y) => `<path d="M${x} ${y}h3l-.4 2h-2.2z m3 .3q1.6 .6-.2 1.2m-3 1.4h3.4" stroke="#dfe2e4" fill="none" stroke-width=".45"/>`;
  return `<svg viewBox="0 0 120 140" class="melitta-machine" data-model="${c.style}" data-view="front" data-finish="${finish}">
    <defs>
      <linearGradient id="ID-mel-body" x2="1" y2=".05">${colors.map((color,i)=>`<stop offset="${i/3}" stop-color="${color}"/>`).join("")}</linearGradient>
      <linearGradient id="ID-mel-trim"><stop stop-color="#7b7c80"/><stop offset=".18" stop-color="#f4f5f6"/><stop offset=".55" stop-color="#a1a3a9"/><stop offset=".87" stop-color="#f2f2f2"/><stop offset="1" stop-color="#85878c"/></linearGradient>
      <linearGradient id="ID-mel-touch" x2="1" y2=".5"><stop stop-color="#565660"/><stop offset=".38" stop-color="#292932"/><stop offset="1" stop-color="#15151a"/></linearGradient>
      <linearGradient id="ID-mel-outlet"><stop stop-color="#c8c9ca"/><stop offset=".28" stop-color="#fafafa"/><stop offset=".8" stop-color="#e9eaeb"/><stop offset="1" stop-color="#b7b9ba"/></linearGradient>
    </defs>
    <ellipse cx="60" cy="124" rx="42" ry="3" fill="#000" opacity=".18"/>
    <path d="M48 8V4H86V8" fill="#151519"/>
    <rect x="18" y="6" width="84" height="118" rx="10" fill="url(#ID-mel-trim)" stroke="#66676d" stroke-width=".5"/>
    <rect x="20" y="8" width="80" height="115" rx="9" fill="url(#ID-mel-body)"/>
    <path d="M20 58V17Q20 8 29 8H91Q100 8 100 17V58Z" fill="url(#ID-mel-touch)"/>
    <path d="M20 27H100M20 58H100M46 8V57" stroke="#989aa4" stroke-opacity=".36" stroke-width=".5"/>
    <rect x="25" y="28" width="17" height="12" rx="1" fill="#17191f" stroke="#7a808b" stroke-width=".45"/>
    <path d="M27 30H39L27 37Z" fill="#464953"/>
    ${[28,37,52,62,72,82,91].map(x=>icon(x,17)).join("")}
    <path d="M27 44h3l-1.5 2zM37 46h3l-1.5-2z" fill="#ccc"/>
    <path d="M50 32H68M77 32H95" stroke="#91939a" stroke-width=".5"/>
    ${ts ? `<g class="melitta-ts-keys">${icon(81,40)}${icon(91,40)}<path d="M80 45h5m4 0h6" stroke="#a7a7af" stroke-width=".45"/></g>` : icon(90,40)}
    <rect x="44" y="47" width="32" height="15" rx="2" fill="#101012"/>
    <path d="M50 69V38Q50 36 52 36H68Q70 36 70 38V69Z" fill="#0b0c10" opacity=".3"/>
    <rect x="51" y="36" width="18" height="31" rx="1.5" fill="url(#ID-mel-outlet)" stroke="#777a80" stroke-width=".45"/>
    <path d="M56 61H64V65L60 64.4 56 65Z" fill="#c22725"/>
    <text x="60" y="63.7" text-anchor="middle" font-size="2.35" font-style="italic" fill="#fff">Melitta</text>
    <path d="M55 67v2h2v-2m6 0v2h2v-2" fill="#16171c"/>
    <text x="24" y="84" font-size="3.1" fill="${finish==="black"?"#eee":"#333"}">SMART ${ts?"TS":"T"}</text>
    <path d="M21 87Q60 85 99 87" fill="none" stroke="#16171a" stroke-width=".7"/>
    <path d="M20 111Q60 107 100 111V115Q99 123 91 123H29Q21 123 20 115Z" fill="#18181c"/>
    <path d="M21 111Q60 106 99 111L96 116H24Z" fill="url(#ID-mel-trim)"/>
    <ellipse cx="60" cy="111" rx="4" ry="1" fill="#303238"/>
    <path class="melitta-signal" d="M39 132H81" fill="none" stroke="#848d96" stroke-width="2" stroke-linecap="round"/>
  </svg>`;
};
