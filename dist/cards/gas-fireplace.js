/* Carte « Cheminée à gaz » — custom:appliance-gas-fireplace-card
 * Cheminée au gaz (propane ou gaz naturel) avec manteau et bûches céramiques. `model: ventless` (sans conduit, par défaut :
 * l'air chaud sort dans la pièce), `vented` (conduit d'évacuation, fumées) ou `duluth_fdi32r` (photo, sans conduit).
 * `finish` : couleur du manteau des modèles dessinés. Tout est facultatif.
 * États : off, ignition (entity_power ≥ ignition_power : l'allumeur consomme), burning, overheat (overheat_temp), unavailable ;
 * l'alerte CO (entity_co) passe devant tout. Sans `entity`, la marche se déduit de la température (burning_temp).
 * Bouton Allumer / Éteindre : entity_switch, sinon entity si elle est pilotable ; l'allumage demande confirmation.
 */
(() => {
  const TAG = 'appliance-gas-fireplace-card';
  if ((window.__acHasReal||customElements.get.bind(customElements))(TAG)) return;

  const T = {"en":{"name":"Gas fireplace","off":"Off","ignition":"Ignition","burning":"On","overheat":"Overheat","unavailable":"Unavailable","temp":"Outlet air","flue":"Flue","room":"Room","power":"Power","co":"CO","co_yes":"Detected","start":"Light","stop":"Turn off","start_confirm":"Light the fireplace?","co_alert":"CO alert","overheat_alert":"Overheating"},"cs":{"name":"Plynový krb","off":"Vypnuto","ignition":"Zapalování","burning":"Zapnuto","overheat":"Přehřátí","unavailable":"Nedostupné","temp":"Výstupní vzduch","flue":"Kouřovod","room":"Místnost","power":"Příkon","co":"CO","co_yes":"Zjištěno","start":"Zapálit","stop":"Vypnout","start_confirm":"Zapálit krb?","co_alert":"Poplach CO","overheat_alert":"Přehřátí"},"da":{"name":"Gaspejs","off":"Slukket","ignition":"Optænding","burning":"Tændt","overheat":"Overophedning","unavailable":"Utilgængelig","temp":"Udblæsningsluft","flue":"Aftræk","room":"Rum","power":"Effekt","co":"CO","co_yes":"Registreret","start":"Tænd","stop":"Sluk","start_confirm":"Tænde pejsen?","co_alert":"CO-alarm","overheat_alert":"Overophedning"},"de":{"name":"Gaskamin","off":"Aus","ignition":"Zündung","burning":"Ein","overheat":"Überhitzung","unavailable":"Nicht verfügbar","temp":"Austrittsluft","flue":"Abgasrohr","room":"Raum","power":"Leistung","co":"CO","co_yes":"Erkannt","start":"Anzünden","stop":"Ausschalten","start_confirm":"Kamin anzünden?","co_alert":"CO-Alarm","overheat_alert":"Überhitzung"},"es":{"name":"Chimenea de gas","off":"Apagada","ignition":"Encendido","burning":"Encendida","overheat":"Sobrecalentamiento","unavailable":"No disponible","temp":"Aire de salida","flue":"Conducto","room":"Estancia","power":"Potencia","co":"CO","co_yes":"Detectado","start":"Encender","stop":"Apagar","start_confirm":"¿Encender la chimenea?","co_alert":"Alerta de CO","overheat_alert":"Sobrecalentamiento"},"fr":{"name":"Cheminée à gaz","off":"Arrêt","ignition":"Allumage","burning":"En marche","overheat":"Surchauffe","unavailable":"Indisponible","temp":"Air sortant","flue":"Conduit","room":"Pièce","power":"Puissance","co":"CO","co_yes":"Détecté","start":"Allumer","stop":"Éteindre","start_confirm":"Allumer la cheminée ?","co_alert":"Alerte CO","overheat_alert":"Surchauffe"},"hu":{"name":"Gázkandalló","off":"Ki","ignition":"Gyújtás","burning":"Be","overheat":"Túlmelegedés","unavailable":"Nem elérhető","temp":"Kilépő levegő","flue":"Füstcső","room":"Szoba","power":"Teljesítmény","co":"CO","co_yes":"Észlelve","start":"Begyújtás","stop":"Kikapcsolás","start_confirm":"Begyújtod a kandallót?","co_alert":"CO-riasztás","overheat_alert":"Túlmelegedés"},"it":{"name":"Camino a gas","off":"Spento","ignition":"Accensione","burning":"Acceso","overheat":"Surriscaldamento","unavailable":"Non disponibile","temp":"Aria in uscita","flue":"Canna fumaria","room":"Stanza","power":"Potenza","co":"CO","co_yes":"Rilevato","start":"Accendi","stop":"Spegni","start_confirm":"Accendere il camino?","co_alert":"Allarme CO","overheat_alert":"Surriscaldamento"},"nb":{"name":"Gasspeis","off":"Av","ignition":"Tenning","burning":"På","overheat":"Overoppheting","unavailable":"Utilgjengelig","temp":"Utluft","flue":"Avtrekk","room":"Rom","power":"Effekt","co":"CO","co_yes":"Oppdaget","start":"Tenn","stop":"Slå av","start_confirm":"Tenne peisen?","co_alert":"CO-alarm","overheat_alert":"Overoppheting"},"nl":{"name":"Gashaard","off":"Uit","ignition":"Ontsteking","burning":"Aan","overheat":"Oververhit","unavailable":"Niet beschikbaar","temp":"Uitblaaslucht","flue":"Rookkanaal","room":"Kamer","power":"Vermogen","co":"CO","co_yes":"Gedetecteerd","start":"Aansteken","stop":"Uitzetten","start_confirm":"Haard aansteken?","co_alert":"CO-alarm","overheat_alert":"Oververhitting"},"pl":{"name":"Kominek gazowy","off":"Wyłączony","ignition":"Rozpałka","burning":"Włączony","overheat":"Przegrzanie","unavailable":"Niedostępny","temp":"Powietrze wylotowe","flue":"Przewód spalinowy","room":"Pokój","power":"Moc","co":"CO","co_yes":"Wykryto","start":"Rozpal","stop":"Wyłącz","start_confirm":"Rozpalić kominek?","co_alert":"Alarm CO","overheat_alert":"Przegrzanie"},"pt-BR":{"name":"Lareira a gás","off":"Desligada","ignition":"Ignição","burning":"Ligada","overheat":"Superaquecimento","unavailable":"Indisponível","temp":"Ar de saída","flue":"Duto","room":"Ambiente","power":"Potência","co":"CO","co_yes":"Detectado","start":"Acender","stop":"Desligar","start_confirm":"Acender a lareira?","co_alert":"Alerta de CO","overheat_alert":"Superaquecimento"},"pt-PT":{"name":"Lareira a gás","off":"Desligada","ignition":"Ignição","burning":"Ligada","overheat":"Sobreaquecimento","unavailable":"Indisponível","temp":"Ar de saída","flue":"Conduta","room":"Divisão","power":"Potência","co":"CO","co_yes":"Detetado","start":"Acender","stop":"Desligar","start_confirm":"Acender a lareira?","co_alert":"Alerta de CO","overheat_alert":"Sobreaquecimento"},"ro":{"name":"Șemineu pe gaz","off":"Oprit","ignition":"Aprindere","burning":"Pornit","overheat":"Supraîncălzire","unavailable":"Indisponibil","temp":"Aer evacuat","flue":"Coș","room":"Cameră","power":"Putere","co":"CO","co_yes":"Detectat","start":"Aprinde","stop":"Oprește","start_confirm":"Aprinzi șemineul?","co_alert":"Alertă CO","overheat_alert":"Supraîncălzire"},"ru":{"name":"Газовый камин","off":"Выкл","ignition":"Розжиг","burning":"Вкл","overheat":"Перегрев","unavailable":"Недоступно","temp":"Выходящий воздух","flue":"Дымоход","room":"Комната","power":"Мощность","co":"CO","co_yes":"Обнаружен","start":"Зажечь","stop":"Выключить","start_confirm":"Зажечь камин?","co_alert":"Тревога CO","overheat_alert":"Перегрев"},"sr":{"name":"Гасни камин","off":"Искључено","ignition":"Паљење","burning":"Укључено","overheat":"Прегревање","unavailable":"Недоступно","temp":"Излазни ваздух","flue":"Димњак","room":"Просторија","power":"Снага","co":"CO","co_yes":"Откривено","start":"Упали","stop":"Искључи","start_confirm":"Упалити камин?","co_alert":"CO упозорење","overheat_alert":"Прегревање"},"sr-Latn":{"name":"Gasni kamin","off":"Isključeno","ignition":"Paljenje","burning":"Uključeno","overheat":"Pregrevanje","unavailable":"Nedostupno","temp":"Izlazni vazduh","flue":"Dimnjak","room":"Prostorija","power":"Snaga","co":"CO","co_yes":"Otkriveno","start":"Upali","stop":"Isključi","start_confirm":"Upaliti kamin?","co_alert":"CO upozorenje","overheat_alert":"Pregrevanje"},"sv":{"name":"Gaskamin","off":"Av","ignition":"Tändning","burning":"På","overheat":"Överhettning","unavailable":"Ej tillgänglig","temp":"Utblåsluft","flue":"Rökkanal","room":"Rum","power":"Effekt","co":"CO","co_yes":"Upptäckt","start":"Tänd","stop":"Stäng av","start_confirm":"Tända kaminen?","co_alert":"CO-larm","overheat_alert":"Överhettning"},"tr":{"name":"Doğalgaz şöminesi","off":"Kapalı","ignition":"Ateşleniyor","burning":"Açık","overheat":"Aşırı ısınma","unavailable":"Kullanılamıyor","temp":"Çıkış havası","flue":"Baca","room":"Oda","power":"Güç","co":"CO","co_yes":"Algılandı","start":"Yak","stop":"Kapat","start_confirm":"Şömine yakılsın mı?","co_alert":"CO uyarısı","overheat_alert":"Aşırı ısınıyor"},"uk":{"name":"Газовий камін","off":"Вимк","ignition":"Розпалювання","burning":"Увімк","overheat":"Перегрів","unavailable":"Недоступно","temp":"Вихідне повітря","flue":"Димохід","room":"Кімната","power":"Потужність","co":"CO","co_yes":"Виявлено","start":"Запалити","stop":"Вимкнути","start_confirm":"Запалити камін?","co_alert":"Тривога CO","overheat_alert":"Перегрів"}};
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); // texte → HTML sûr
  const ON = /^(on|true|open|problem|detected|1|yes|active|running|heat|heating|auto|burning)$/i;
  const MODELS = ['ventless', 'vented', 'duluth_fdi32r'];
  const PHOTO = {"off": window.__acImg("gas-fireplace",0), "lit": window.__acImg("gas-fireplace",1), "f0": window.__acImg("gas-fireplace",2), "f1": window.__acImg("gas-fireplace",3), "f2": window.__acImg("gas-fireplace",4), "f3": window.__acImg("gas-fireplace",5)}; // off : cheminée éteinte ; lit : foyer allumé sans ses flammes ; f0-f3 : flammes
  // finitions du manteau dessiné : bois (haut, bas), tablette (haut, bas), filets
  const FINISHES = {
    white: ['#fbf8f2', '#ddd6ca', '#ffffff', '#cfc7b9', '#bdb4a5'],
    walnut: ['#7a4a2e', '#4e2c1a', '#8b5636', '#4a2917', '#35190c'],
    oak: ['#d3a56c', '#ab7b45', '#e0b57e', '#a27340', '#8a5f32'],
    gray: ['#a9aeb2', '#7f858a', '#bcc1c5', '#787e83', '#666c71'],
    black: ['#3b3d40', '#232527', '#4a4d50', '#1f2123', '#5a5d61'],
  };
  const finishKey = (f) => { const k = String(f || '').toLowerCase(); return k === 'grey' ? 'gray' : Object.prototype.hasOwnProperty.call(FINISHES, k) ? k : 'white'; };
  const modelKey = (m) => MODELS.find((k) => k === String(m || '').toLowerCase()) || 'ventless';
  const ACT = /^(switch|input_boolean|light|fan|climate|button|input_button|script)\./; // domaines pilotables

  const CSS = `
:host{display:block}:host{height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{display:block;padding:10px 12px 12px;overflow:hidden;--gf-heat:var(--appliance-heat-color,#ff8a3d);--gf-alert:var(--appliance-alert-color,#db4437)}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;background:var(--secondary-background-color);color:var(--secondary-text-color);white-space:nowrap}
.burning .badge,.ignition .badge{background:color-mix(in srgb,var(--gf-heat) 22%,transparent);color:var(--gf-heat)}
.overheat .badge,.co .badge{background:color-mix(in srgb,var(--gf-alert) 22%,transparent);color:var(--gf-alert)}
.alert{display:none;margin-top:4px;font-size:11px;color:var(--gf-alert);font-weight:500;text-align:center}
.alert.on{display:block}
svg{display:block;width:100%;max-width:calc(250px * var(--illus-scale,1));height:var(--appliance-illustration-height,auto);margin:2px auto 0;overflow:visible;cursor:pointer}
.ctl{display:flex;justify-content:center;align-items:center;gap:6px;margin-top:6px;flex-wrap:wrap}.ctl.hide,.ctl .hide{display:none}
.ctl button{display:flex;align-items:center;justify-content:center;gap:4px;border:0;border-radius:16px;min-width:30px;height:28px;padding:0 10px;font:600 12px/16px var(--paper-font-body1_-_font-family,Roboto,sans-serif);cursor:pointer;
  background:var(--ac-tile-bg,rgba(127,127,127,.12));color:var(--primary-text-color)}.ctl button ha-icon{--mdc-icon-size:16px}
.ctl button:disabled{opacity:.4;cursor:default}
.ctl .run{background:color-mix(in srgb,var(--gf-heat) 22%,transparent);color:var(--gf-heat)}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:6px;margin-top:6px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;overflow:hidden;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}:host([tile-order="value"]) .tile .v{margin:0 0 2px}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.hide{display:none}
.tile.bad .v{color:var(--gf-alert)}
/* ---- illustration ---- */
.flames{opacity:0;transform-box:fill-box;transform-origin:50% 100%;transform:scaleY(.1);transition:opacity .5s,transform .7s}
.burning .flames,.overheat .flames{opacity:1;transform:none}
.ignition .flames{opacity:.9;transform:scaleY(.3)}
.fl{transform-box:fill-box;transform-origin:50% 100%}
.burning .fl,.ignition .fl,.overheat .fl{animation:gfflick .7s ease-in-out infinite alternate}
.fl.f2{animation-duration:.52s!important;animation-delay:-.2s!important}.fl.f3{animation-duration:.43s!important;animation-delay:-.3s!important}
@keyframes gfflick{0%{transform:scale(1,1)}100%{transform:scale(.92,.86) translate(1px,0)}}
/* flammes bleues du brûleur, à la base */
.blue{opacity:0;transition:opacity .4s}
.burning .blue,.overheat .blue{opacity:.9}.ignition .blue{opacity:1}
.burning .blue path,.overheat .blue path,.ignition .blue path{transform-box:fill-box;transform-origin:50% 100%;animation:gfflick .35s ease-in-out infinite alternate}
.glow{opacity:0;transition:opacity .6s}
.burning .glow,.overheat .glow{opacity:.85;animation:gfpulse 1.9s ease-in-out infinite alternate}
.ignition .glow{opacity:.25}
@keyframes gfpulse{to{opacity:.6}}
.lglow{opacity:0;transition:opacity 1.2s}.burning .lglow,.overheat .lglow{opacity:.75}
/* étincelles de l'allumeur */
.spark{opacity:0;stroke:#dff1ff;stroke-width:1.5;stroke-linecap:round;fill:none;filter:drop-shadow(0 0 2px #6cc4ff)}
.ignition .spark{animation:gfspark .5s steps(2) infinite}
@keyframes gfspark{0%{opacity:1}50%{opacity:0}}
.shim{fill:none;stroke:#ffb36b;stroke-width:1.6;stroke-linecap:round;opacity:0}
.burning .shim,.overheat .shim{animation:gfshim 2.6s ease-in-out infinite}
.shim:nth-child(2){animation-delay:-.9s!important}.shim:nth-child(3){animation-delay:-1.7s!important}.shim:nth-child(4){animation-delay:-.4s!important}
@keyframes gfshim{0%{opacity:0;transform:translateY(4px)}40%{opacity:.8}100%{opacity:0;transform:translateY(-9px)}}
.puff{opacity:0;transform-box:fill-box;transform-origin:center;filter:blur(1.2px)}
.burning .puff,.overheat .puff{animation:gfrise 3.8s ease-out infinite}
.puff:nth-child(2){animation-delay:-1.3s!important}.puff:nth-child(3){animation-delay:-2.5s!important}
@keyframes gfrise{0%{opacity:0;transform:translate(0,5px) scale(.4)}25%{opacity:.5}100%{opacity:0;transform:translate(9px,-13px) scale(1.6)}}
.hot{opacity:0}.overheat .hot,.co .hot{opacity:.55;animation:gfblink .9s ease-in-out infinite alternate}
@keyframes gfblink{to{opacity:.15}}
/* modèle photo : foyer allumé en fondu, vraies flammes de la photo animées par-dessus */
.lit{opacity:0;transition:opacity 1s}.burning .lit,.overheat .lit{opacity:1;animation:gflit 1.3s ease-in-out infinite alternate}.ignition .lit{opacity:.35}
@keyframes gflit{0%{opacity:1}35%{opacity:.88}70%{opacity:.97}100%{opacity:.84}}
.pf{mix-blend-mode:screen;transform-box:fill-box;transform-origin:50% 100%}
.burning .pf,.overheat .pf,.ignition .pf{animation:gfpf .62s ease-in-out infinite alternate}
.pf.b{animation-duration:.47s!important;animation-delay:-.21s!important}.pf.c{animation-duration:.8s!important;animation-delay:-.5s!important}
@keyframes gfpf{0%{transform:scale(1,.82) skewX(3deg)}40%{transform:scale(.97,1.12) skewX(-2deg)}70%{transform:scale(1.02,.94) skewX(2deg)}100%{transform:scale(.96,1.24) skewX(-4deg)}}
.unavailable .body{opacity:.55}
.noanim *{animation:none!important}
`;

  // une flamme : base bleue à part, corps orange puis cœur jaune ; x = centre, h = hauteur, w = demi-largeur
  const flame = (x, y, w, h, k) => {
    const p = (W, H) => `M${x} ${y}C${x - W * 1.3} ${y} ${x - W} ${y - H * .42} ${x - W * .35} ${y - H * .6}C${x - W * .3} ${y - H * .48} ${x} ${y - H * .6} ${x + W * .1} ${y - H}C${x + W * .4} ${y - H * .62} ${x + W * .6} ${y - H * .55} ${x + W * .62} ${y - H * .46}C${x + W * 1.25} ${y - H * .25} ${x + W * 1.1} ${y} ${x} ${y}Z`;
    return `<g class="fl f${k}"><path d="${p(w, h)}" fill="url(#gfo)"/><path d="${p(w * .58, h * .62)}" fill="url(#gfm)"/></g>`;
  };
  const brick = () => { // fond du foyer en briques
    let s = '';
    for (let r = 0; r < 7; r++) for (let i = -1; i < 7; i++) s += `<rect x="${(82 + i * 17 + (r % 2 ? 8.5 : 0)).toFixed(1)}" y="${88 + r * 9}" width="16" height="8" rx=".8" fill="${(i + r) % 3 ? '#4a3a33' : '#54423a'}"/>`;
    return s;
  };
  // modèle photo : image() place un cadre exprimé en pixels de la photo redressée
  const PSVG = (label) => {
    const K = 248 / 1274, box = (x, y, X, Y) => `x="${(6 + (x - 90) * K).toFixed(2)}" y="${(8 + (y - 212) * K).toFixed(2)}" width="${((X - x) * K).toFixed(2)}" height="${((Y - y) * K).toFixed(2)}"`;
    const im = (src, b, cls) => `<image class="${cls}" href="${src}" ${box(...b)} preserveAspectRatio="none"/>`;
    const F = [[682, 750, 893, 846], [682, 697, 788, 768], [882, 664, 928, 750], [592, 764, 653, 850]];
    return `
<svg viewBox="0 -14 260 222" role="img" aria-label="${esc(label)}">
 <defs>
  <radialGradient id="gfpg"><stop offset="0" stop-color="#ffb04a" stop-opacity=".7"/><stop offset=".5" stop-color="#ff7a2a" stop-opacity=".25"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="gfhot"><stop offset="0" stop-color="#ff3b1f" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b1f" stop-opacity="0"/></radialGradient>
 </defs>
 <ellipse cx="131" cy="203" rx="122" ry="4" fill="#000" opacity=".2"/>
 <image class="photo body" href="${PHOTO.off}" x="6" y="8" width="248" height="197.38"/>
 ${im(PHOTO.lit, [364, 474, 1136, 1056], 'lit')}
 <ellipse class="glow" cx="139" cy="122" rx="52" ry="30" fill="url(#gfpg)"/>
 <g class="flames">
  ${im(PHOTO.f1, F[1], 'pf c')}${im(PHOTO.f2, F[2], 'pf b')}
  <g transform="translate(283.6 0) scale(-1 1)" opacity=".55">${im(PHOTO.f0, F[0], 'pf c')}</g>
  ${im(PHOTO.f0, F[0], 'pf')}
 </g>
 <g class="blue">${im(PHOTO.f3, F[3], 'pf b')}</g>
 <path class="spark" d="M136 131l3 -4l-1.500 -1l3.500 -4M133 127l-3 -2M141 130l4 -1"/>
 <g class="warm" transform="translate(0 -37)"><path class="shim" d="M76 44q3.500 -4 0 -9q-3.500 -4 0 -9"/><path class="shim" d="M112 44q3.500 -4 0 -9q-3.500 -4 0 -9"/><path class="shim" d="M148 44q3.500 -4 0 -9q-3.500 -4 0 -9"/><path class="shim" d="M184 44q3.500 -4 0 -9q-3.500 -4 0 -9"/></g>
 <ellipse class="hot" cx="131" cy="114" rx="100" ry="76" fill="url(#gfhot)"/>
</svg>`;
  };
  const SVG = (label, model, finish) => { const W = FINISHES[finish]; return `
<svg viewBox="0 0 260 204" role="img" aria-label="${esc(label)}">
 <defs>
  <linearGradient id="gfwood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W[0]}"/><stop offset="1" stop-color="${W[1]}"/></linearGradient>
  <linearGradient id="gfshelf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${W[2]}"/><stop offset="1" stop-color="${W[3]}"/></linearGradient>
  <linearGradient id="gfmet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3c4146"/><stop offset="1" stop-color="#1b1e21"/></linearGradient>
  <linearGradient id="gfpipe" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7d858d"/><stop offset=".4" stop-color="#dfe4e8"/><stop offset="1" stop-color="#6b737b"/></linearGradient>
  <linearGradient id="gflog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9b8069"/><stop offset=".55" stop-color="#6d543f"/><stop offset="1" stop-color="#3d2d21"/></linearGradient>
  <linearGradient id="gfo" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#3f8cff" stop-opacity=".75"/><stop offset=".18" stop-color="#ff7a1f"/><stop offset=".65" stop-color="#ffa336"/><stop offset="1" stop-color="#ffd27a" stop-opacity=".85"/></linearGradient>
  <linearGradient id="gfm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffc14a" stop-opacity=".5"/><stop offset=".4" stop-color="#ffe07a"/><stop offset="1" stop-color="#fff6c8"/></linearGradient>
  <linearGradient id="gfb" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#2d6bff"/><stop offset="1" stop-color="#8fd0ff" stop-opacity=".2"/></linearGradient>
  <radialGradient id="gfgl" cx=".5" cy=".95" r=".85"><stop offset="0" stop-color="#ffb04a" stop-opacity=".9"/><stop offset=".55" stop-color="#ff7a2a" stop-opacity=".35"/><stop offset="1" stop-color="#ff6a1f" stop-opacity="0"/></radialGradient>
  <radialGradient id="gfhot"><stop offset="0" stop-color="#ff3b1f" stop-opacity=".9"/><stop offset="1" stop-color="#ff3b1f" stop-opacity="0"/></radialGradient>
  <clipPath id="gfbox"><rect x="80" y="86" width="100" height="70"/></clipPath>
 </defs>
 <ellipse cx="130" cy="197" rx="118" ry="5" fill="#000" opacity=".18"/>
 ${model === 'vented' ? `<!-- conduit d'évacuation et fumées -->
 <g class="vent"><rect x="117" y="14" width="26" height="36" fill="url(#gfpipe)"/><rect x="114" y="29" width="32" height="4" rx="1.5" fill="url(#gfpipe)"/><ellipse cx="130" cy="14" rx="13" ry="3.2" fill="#33383d"/>
 <g fill="#c9ced4"><circle class="puff" cx="130" cy="10" r="4.5"/><circle class="puff" cx="126" cy="10" r="3.8"/><circle class="puff" cx="135" cy="10" r="4"/></g></g>` : ''}
 <!-- manteau : tablette, fronton, piliers, socle -->
 <rect x="38" y="58" width="184" height="134" fill="url(#gfwood)" stroke="${W[4]}" stroke-width=".8"/>
 <path d="M22 46H238V52Q230 54 226 60H34Q30 54 22 52Z" fill="url(#gfshelf)" stroke="${W[4]}" stroke-width=".8"/>
 <rect x="68" y="63" width="124" height="9" rx="1.5" fill="none" stroke="${W[4]}" stroke-width="1.2"/>
 <g fill="url(#gfwood)" stroke="${W[4]}" stroke-width=".8"><rect x="40" y="60" width="24" height="128"/><rect x="196" y="60" width="24" height="128"/></g>
 <g fill="none" stroke="${W[4]}" stroke-width="1.2"><rect x="45" y="72" width="14" height="104" rx="1.5"/><rect x="201" y="72" width="14" height="104" rx="1.5"/></g>
 <rect x="30" y="186" width="200" height="9" rx="1.5" fill="url(#gfshelf)" stroke="${W[4]}" stroke-width=".8"/>
 <!-- insert métallique, grilles haute et basse -->
 <rect x="70" y="75" width="120" height="111" fill="url(#gfmet)"/>
 <g stroke="#0c0e10" stroke-width="1.6" stroke-linecap="round"><path d="M78 79H182M78 82.5H182M78 164H182M78 168H182M78 172H182"/></g>
 <!-- foyer -->
 <rect x="80" y="86" width="100" height="70" fill="#2c221e"/>
 <g clip-path="url(#gfbox)">
  ${brick()}
  <path d="M80 86L94 96V146L80 156ZM180 86L166 96V146L180 156Z" fill="#000" opacity=".38"/>
  <rect x="80" y="86" width="100" height="70" fill="#000" opacity=".28"/>
  <rect class="glow" x="80" y="86" width="100" height="70" fill="url(#gfgl)"/>
  <path d="M80 156L94 145H166L180 156Z" fill="#1a1512"/>
  <!-- bûche du fond, flammes, bûches de devant -->
  <rect x="92" y="133" width="76" height="10" rx="5" fill="url(#gflog)"/>
  <g class="flames">${flame(106, 144, 8, 30, 1)}${flame(121, 144, 10, 42, 2)}${flame(137, 144, 11, 48, 3)}${flame(153, 144, 8, 32, 1)}</g>
  <g transform="rotate(-9 113 146)"><rect x="90" y="141" width="46" height="9" rx="4.5" fill="url(#gflog)"/><ellipse cx="91.5" cy="145.5" rx="2.6" ry="4.4" fill="#c2a88c"/></g>
  <g transform="rotate(8 148 146)"><rect x="126" y="141" width="44" height="9" rx="4.5" fill="url(#gflog)"/><ellipse cx="168.5" cy="145.5" rx="2.6" ry="4.4" fill="#c2a88c"/></g>
  <g transform="rotate(24 131 137)"><rect x="112" y="134" width="36" height="7.5" rx="3.7" fill="url(#gflog)"/></g>
  <g class="lglow" stroke="#ff7a2a" stroke-width="1.3" stroke-linecap="round" fill="none"><path d="M100 146l9 -1.5M116 143.500l8 -1.500M136 144l9 1.200M152 146.500l8 1.200M121 134l9 4"/></g>
  <g class="flames">${flame(114, 151, 5, 17, 3)}${flame(146, 151, 5.5, 19, 2)}</g>
  <!-- brûleur et flammes bleues -->
  <rect x="96" y="151.500" width="68" height="3" rx="1.500" fill="#565d64"/>
  <g class="blue">${Array.from({ length: 11 }, (_, i) => `<path d="M${98.5 + i * 6.3} 151.500q-2.600 -2.500 0 -6.500q2.600 4 0 6.500z" fill="url(#gfb)" style="animation-delay:${-(i * 0.13).toFixed(2)}s"/>`).join('')}</g>
  <path class="spark" d="M96 149l3 -4l-1.500 -1l3.500 -4M93 145l-3 -2M101 148l4 -1"/>
 </g>
 <rect x="80" y="86" width="100" height="70" fill="none" stroke="#0c0e10" stroke-width="1.6"/>
 <!-- commande : bouton rotatif -->
 <circle cx="180" cy="179" r="3" fill="#80878e" stroke="#0c0e10" stroke-width=".8"/>
 ${model === 'ventless' ? `<!-- sans conduit : l'air chaud sort par la grille du haut dans la pièce -->
 <g class="warm"><path class="shim" d="M92 44q3.500 -4 0 -9q-3.500 -4 0 -9"/><path class="shim" d="M117 44q3.500 -4 0 -9q-3.500 -4 0 -9"/><path class="shim" d="M143 44q3.500 -4 0 -9q-3.500 -4 0 -9"/><path class="shim" d="M168 44q3.500 -4 0 -9q-3.500 -4 0 -9"/></g>` : ''}
 <ellipse class="hot" cx="130" cy="120" rx="96" ry="72" fill="url(#gfhot)"/>
</svg>`; };

  const TILES = [
    ['temp', 'mdi:thermometer-high', 'show_temp', 'entity_temp'],
    ['room', 'mdi:home-thermometer-outline', 'show_room', 'entity_room_temp'],
    ['power', 'mdi:flash', 'show_power', 'entity_power'],
    ['co', 'mdi:molecule-co', 'show_co', 'entity_co'],
  ];

  class ApplianceGasFireplaceCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
      return {
        _: 'power', entity: 'binary_sensor:flame;climate;fan+one', entity_room_temp: 'sensor@temperature!target|set|flue+one', entity_co: 'binary_sensor@carbon_monoxide;sensor@carbon_monoxide',
      };
    }
    // config exposée sous le nom standard : card-mod (findConfig) lit node.config / node._config
    get _config() { return this._c; }
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const S = (hass && hass.states) || {}, ids = Object.keys(S);
      const fire = /fireplace|chemin[ée]e|kamin|camino|chimenea|lareira|haard|kominek/i;
      const f = (doms, re, dc) => ids.find((i) => doms.includes(i.split('.')[0]) && fire.test(i) && (!re || re.test(i) || (dc && (S[i].attributes || {}).device_class === dc))) || '';
      const act = f(['switch', 'input_boolean', 'climate', 'light']), bin = f(['binary_sensor']);
      const o = {
        entity: bin || act, entity_switch: bin ? act : '',
        entity_power: f(['sensor'], /power|puissance|leistung|watt/i, 'power'),
        entity_temp: f(['sensor'], /temp|flue/i, 'temperature'),
      };
      return { model: 'ventless', ...Object.fromEntries(Object.entries(o).filter(([, v]) => v)) };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object') throw new Error('Invalid configuration');
      this._c = { ...Object.fromEntries(TILES.map(([, , o]) => [o, true])), show_status: true, show_controls: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 6; }
    getGridOptions() { return { columns: 12, min_columns: 3, rows: 'auto', min_rows: 1 }; }

    _t(k) { return T[this._lang()][k] ?? T.en[k] ?? k; }
    // libellé perso (option labels) sinon traduction
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _num(id) { return window.applianceNum(this._st(id)); }
    _fmt(v, d = 0) { return isNaN(v) ? '--' : v.toLocaleString(window.applianceLocale(this._c, this._hass), { maximumFractionDigits: d, minimumFractionDigits: 0 }); }
    // entité commandée par le bouton : entity_switch, sinon entity si son domaine est pilotable
    _target() { const c = this._c, id = c.entity_switch || c.entity || ''; return ACT.test(id) ? id : ''; }

    _compute() {
      const c = this._c, tc = window.applianceTemp(this._hass, c);
      const temp = tc.conv(this._num(c.entity_temp), this._st(c.entity_temp));
      const room = tc.conv(this._num(c.entity_room_temp), this._st(c.entity_room_temp));
      const limit = (v, d) => (v !== '' && v != null && isFinite(Number(v)) ? Number(v) : d);
      const ps = this._st(c.entity_power), kw = /^kw$/i.test(String(((ps && ps.attributes) || {}).unit_of_measurement || ''));
      const watts = this._num(c.entity_power) * (kw ? 1000 : 1);
      const main = this._st(c.entity) || (c.entity ? null : this._st(/^(button|input_button|script)\./.test(c.entity_switch || '') ? '' : c.entity_switch));
      const raw = this._ok(main) ? String(main.state).trim() : '';
      let st;
      if (raw) st = ON.test(raw) ? 'burning' : 'off';
      else if (!main && !c.entity && !isNaN(temp)) st = temp >= limit(c.burning_temp, tc.c(50)) ? 'burning' : 'off'; // sans entité de marche : température
      else if (!c.entity && !isNaN(watts)) st = 'off';
      else st = 'unavailable';
      // l'allumeur consomme : allumage en cours
      if (st !== 'unavailable' && watts >= limit(c.ignition_power, 5)) st = 'ignition';
      if (temp >= limit(c.overheat_temp, Infinity)) st = 'overheat';
      // CO : binary_sensor, ou capteur en ppm au-dessus de co_alert
      const cs = this._st(c.entity_co), ppm = this._num(c.entity_co);
      const co = this._ok(cs) && (isNaN(ppm) ? ON.test(String(cs.state).trim()) : ppm >= limit(c.co_alert, 50));
      return { st, temp, room, tc, watts, co, ppm, cs };
    }

    _build() {
      const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      const c = this._c; this._model = modelKey(c.model);
      root.innerHTML = `<style>${CSS}</style><ha-card><div class="wrap">
        <div class="head"><div class="title" id="gftitle"></div><div class="badge" id="gfbadge"></div></div>
        ${this._model === 'duluth_fdi32r' ? PSVG(c.name || this._t('name')) : SVG(c.name || this._t('name'), this._model, finishKey(c.finish))}
        <div class="alert" id="gfalert"></div>
        <div class="ctl" id="gfctl"><button type="button" id="gfrun"><ha-icon></ha-icon><span></span></button></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </div></ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => { const c = this._c; window.applianceMore(this, c.entity || c.entity_switch || c.entity_temp); });
      root.getElementById('gfrun').addEventListener('click', () => this._run());
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => {
        const id = this._c[TILES.find(([k]) => k === el.dataset.k)[3]];
        if (id) window.applianceMore(this, id);
      }));
      this._root = root; this._card = root.querySelector('ha-card'); this._built = true;
    }

    // Allumer (avec confirmation) / Éteindre (immédiat)
    _run() {
      const id = this._target(); if (!id) return;
      const dom = id.split('.')[0], off = /^(off|unavailable)$/.test(this._compute().st);
      const go = () => {
        if (dom === 'button' || dom === 'input_button') this._hass.callService(dom, 'press', { entity_id: id });
        else if (dom === 'script') this._hass.callService('script', 'turn_on', { entity_id: id });
        else this._hass.callService('homeassistant', off ? 'turn_on' : 'turn_off', { entity_id: id });
      };
      if (off && this._c.start_confirmation !== false) window.applianceConfirm(this, { action: 'toggle', confirmation: { text: this._t('start_confirm') } }, go);
      else go();
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root;
      const { st, temp, room, tc, watts, co, ppm, cs } = this._compute();
      this._card.className = `${st} ${this._model}${co ? ' co' : ''}${c.animations === false ? ' noanim' : ''}`;

      r.getElementById('gftitle').textContent = c.name || this._t('name');
      const badge = r.getElementById('gfbadge'); badge.textContent = this._t(co ? 'co_alert' : st); badge.style.display = c.show_status === false ? 'none' : '';

      const al = [];
      if (co) al.push(this._t('co_alert') + (isNaN(ppm) ? '' : ` (${this._fmt(ppm)} ppm)`));
      if (st === 'overheat') al.push(this._t('overheat_alert') + ` (${this._fmt(temp)} ${tc.unit})`);
      const ae = r.getElementById('gfalert'); ae.textContent = al.join(' · '); ae.classList.toggle('on', al.length > 0);

      const id = this._target(), ts = this._st(id), off = st === 'off' || st === 'unavailable';
      const show = c.show_controls !== false && !!ts && ts.state !== 'unavailable';
      r.getElementById('gfctl').classList.toggle('hide', !show);
      const b = r.getElementById('gfrun'); b.className = off ? 'run' : '';
      b.querySelector('ha-icon').setAttribute('icon', off ? 'mdi:fire' : 'mdi:fire-off');
      b.querySelector('span').textContent = this._t(off ? 'start' : 'stop');

      const V = {
        temp: [this._fmt(temp), tc.unit],
        room: [this._fmt(room, 1), tc.unit],
        power: [this._fmt(watts, watts < 10 ? 1 : 0), 'W'],
        co: isNaN(ppm) ? [!this._ok(cs) ? '--' : co ? this._t('co_yes') : 'OK', ''] : [this._fmt(ppm), 'ppm'],
      };
      TILES.forEach(([k, , opt, ent]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [val, unit] = V[k];
        el.classList.toggle('hide', !c[ent] || c[opt] === false);
        el.classList.toggle('bad', (k === 'temp' && st === 'overheat') || (k === 'co' && co));
        // la température est celle de l'air sortant (sans conduit) ou du conduit
        el.querySelector('.lbl').textContent = k === 'temp' && this._model === 'vented' && !(c.labels && c.labels.temp) ? this._l('flue') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit;
        el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG, ApplianceGasFireplaceCard);

  /* ---- éditeur visuel ---- */
  class ApplianceGasFireplaceCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          this._c = e.detail.value;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const L = (k) => window.applianceEditorLabel(k, this._hass);
      const ent = (name, domain) => ({ name, selector: { entity: domain ? { domain } : {} } });
      const num = (name, min, max, step) => ({ name, selector: { number: { min, max, step, mode: 'box' } } });
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      this._form.hass = this._hass;
      this._form.data = this._c;
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: MODELS.map((value) => ({ value, label: L(`fireplace_${value}`) })) } } },
        // finition : modèles dessinés seulement
        ...(modelKey(this._c.model) === 'duluth_fdi32r' ? [] : [{ name: 'finish', selector: { select: { mode: 'dropdown', options: Object.keys(FINISHES).map((value) => ({ value, label: L(`finish_${value}`) })) } } }]),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ent('entity', ['binary_sensor', 'switch', 'input_boolean', 'climate', 'light', 'fan', 'sensor']),
        ent('entity_switch', ['switch', 'input_boolean', 'climate', 'light', 'fan', 'button', 'input_button', 'script']),
        ent('entity_power', 'sensor'), ent('entity_temp', 'sensor'), ent('entity_room_temp', 'sensor'), ent('entity_co', ['binary_sensor', 'sensor']),
        { type: 'grid', name: '', schema: [num('ignition_power', 0, 2000, 1), num('burning_temp', 0, 1000, 1), num('overheat_temp', 0, 1500, 1), num('co_alert', 0, 1000, 1)] },
        { name: 'start_confirmation', selector: { boolean: {} }, default: true },
        window.applianceTempField,
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_controls'), ...TILES.map(([, , o]) => bool(o)), bool('animations')] },
      ];
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => L(s.name === 'model' ? 'gas_fireplace_model' : s.name === 'finish' ? 'mantel_finish' : s.name);
    }
  }
  (window.__acDefine||customElements.define.bind(customElements))(TAG + '-editor', ApplianceGasFireplaceCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Cheminée à gaz (propane, gaz naturel) animée, avec ou sans conduit : allumage, flammes, températures, alerte CO, bouton Allumer / Éteindre.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/gas-fireplace.md',
  });
})();
