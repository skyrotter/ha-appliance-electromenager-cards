/* Carte « Détecteur d'ouverture » — custom:appliance-door-sensor-card
 * Porte d'entrée, porte de service, porte coulissante, fenêtre ou fenêtre de toit (option model) en PVC blanc, vue de trois quarts (vitrage, panneau mouluré, poignée), avec le capteur d'ouverture
 * posé sur le cadre et son aimant sur le battant. Entité binary_sensor (door / opening / window / garage_door) :
 * fermée → le battant se referme ; ouverte → il pivote vers l'intérieur et la pièce s'éclaire ;
 * restée ouverte au-delà de open_alert_minutes → voyant rouge qui clignote, contour d'alerte, ondes et durée.
 * Batterie facultative (capteur % ou binary_sensor « pile faible ») : tuile + pictogramme qui clignote sous le seuil.
 * Capteurs d'ouverture supplémentaires (entities : poignée, deuxième vantail, volet…) : la porte est ouverte dès que l'un d'eux l'est ; une pastille par capteur.
 * Porte coulissante : side (left / right) sur chaque capteur dit quel vantail il surveille ; les deux ouverts, chacun glisse à moitié.
 * Fenêtre à deux vantaux (model: double_window, #1061) : vue presque de face ; mêmes côtés side, un seul capteur sans côté ouvre les deux.
 * Modèles en image (#1223) : porte intérieure (interior_door), porte en bois (wooden_door), fenêtre en bois à deux vantaux (wooden_double_window).
 * L'image est coupée en deux : le cadre, fixe, et le battant redressé à plat, que photoScene remet en perspective par bandes verticales.
 * Fenêtre oscillo-battante (entity_tilt, #1249 : window, double_window, wooden_double_window) : contact ouvert et angle au-dessus de tilt_threshold,
 * le battant (le droit s'il y en a deux) penche vers l'intérieur par le haut. Contact fermé : toujours fermée, comme la carte window.
 * Fenêtre de toit (model: roof_window, #1061) : posée dans la pente (G.p), vue de l'extérieur, battant pivotant sur son axe central.
 * entity_rain (fenêtre et fenêtre de toit) : gouttes, et alerte immédiate si la fenêtre est ouverte sous la pluie.
 * Tuiles : batterie, durée depuis le dernier changement.
 * La scène est en vraie 3D (rotation de 30° puis perspective douce) : les points sont projetés en JavaScript, le battant est animé
 * par interpolation (requestAnimationFrame) ; clignotements et ondes sont en CSS.
 */
(() => {
  const TAG = 'appliance-door-sensor-card';
  if (customElements.get(TAG)) return;

  const T = /*@i18n door_sensor*/{};

  /*@part unifi-sense*/
  /*@part abode-readonly*/
  /*@part simplisafe-front*/
  /*@part hue-detection*/

  const CSS = `
ha-card.native-contact.shelly-compact>svg{flex:0 0 auto;height:auto;min-height:80px;max-height:130px;width:100%;max-width:160px}
.native-contact .title{-webkit-line-clamp:unset;display:block;overflow-wrap:anywhere;white-space:normal}
ha-card.shelly-compact{display:flex;flex-direction:column;padding:6px;min-height:0}ha-card.shelly-compact>.head,ha-card.shelly-compact>.tiles,ha-card.shelly-compact>.alert,ha-card.shelly-compact>.chips,ha-card.shelly-compact>.ctl,ha-card.shelly-compact>.line,ha-card.shelly-compact>.wave-door-extra{flex:none}ha-card.shelly-compact>svg{flex:1 1 0;min-height:0;height:0;width:100%;max-width:100%;margin:2px auto 0}ha-card.shelly-compact>.tiles{gap:2px;margin-top:2px}ha-card.shelly-compact .tile{padding:2px 3px}ha-card.shelly-compact .tile .v{font-size:12px;line-height:14px;margin-top:0}
.shelly-compact{padding:6px}.shelly-compact svg.shelly-art{max-width:160px;margin-top:2px}.shelly-compact .tiles{gap:3px;margin-top:3px}.shelly-compact .tile{padding:3px}.unknown svg.shelly-art,.unavailable svg.shelly-art{opacity:.5}.noanim svg.shelly-art *{transition:none!important;animation:none!important}@media(prefers-reduced-motion:reduce){svg.shelly-art *{transition:none!important;animation:none!important}}

.shelly-mag{transition:transform .45s ease-in-out}.open .shelly-mag,.left_open .shelly-mag{transform:translateX(16px)}.shelly-contact-cue{opacity:0}.closed .shelly-contact-cue{opacity:1}.open .shelly-contact-cue,.left_open .shelly-contact-cue{opacity:1;stroke:var(--ds-warn)}.left_open .shelly-contact-cue{stroke:var(--ds-alert)}

:host{display:block;height:100%} ha-card{height:100%;box-sizing:border-box}
ha-card{position:relative;display:block;padding:10px 12px 12px;overflow:hidden;--ds-ok:var(--appliance-ok-color,#43a047);--ds-warn:var(--appliance-warn-color,#ffa000);--ds-alert:var(--appliance-alert-color,#e53935);--ds-c:var(--ds-ok)}
ha-card.open{--ds-c:var(--ds-warn)}ha-card.left_open,ha-card.rain_open{--ds-c:var(--ds-alert)}ha-card.unavailable,ha-card.unknown{--ds-c:#8a929a}
.head{display:flex;flex-wrap:wrap;align-items:center;align-content:flex-start;justify-content:space-between;gap:4px 8px;min-height:var(--ac-head-min,0)}
.title{flex:1 1 0;min-width:min(100%,8em);font-size:14px;line-height:1.3;font-weight:500;color:var(--primary-text-color);overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow-wrap:break-word}
.badge{font-size:11px;font-weight:600;padding:2px 8px;border-radius:12px;white-space:nowrap;background:color-mix(in srgb,var(--ds-c) 22%,transparent);color:var(--ds-c)}
svg{display:block;width:100%;max-width:calc(240px * var(--illus-scale,1));height:auto;margin:10px auto 0;cursor:pointer;overflow:visible;color:var(--ds-c)}
.alert{display:flex;visibility:hidden;min-height:16px;align-items:center;justify-content:center;gap:5px;margin-top:2px;font-size:12px;font-weight:600;color:var(--ds-alert)}
.alert.on{visibility:visible}.alert.off{display:none}.alert ha-icon{--mdc-icon-size:16px}
.tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(86px,1fr));gap:6px;margin-top:8px}
.tile{box-sizing:border-box;display:flex;flex-direction:column;background:var(--ac-tile-bg,rgba(127,127,127,.09));border-radius:10px;padding:5px 7px;min-width:0;text-align:center;cursor:pointer}
:host([tile-order="value"]) .tile{flex-direction:column-reverse}
.tile.hide{display:none}
.tile .l{display:flex;align-items:center;justify-content:center;gap:3px;font-size:10px;line-height:14px;color:var(--secondary-text-color);min-width:0}
.tile .l span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tile .l ha-icon{--mdc-icon-size:13px;flex:none}
.tile .v{font-size:14px;line-height:18px;font-weight:600;color:var(--primary-text-color);margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.tile .v small{font-size:10px;font-weight:400;color:var(--secondary-text-color);margin-left:2px}
.tile.warn .v{color:var(--ds-warn)}.tile.bad .v{color:var(--ds-alert)}
.chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;margin-top:6px}.chips:empty{display:none}
.chip{display:inline-flex;align-items:center;gap:5px;max-width:100%;padding:3px 9px;border-radius:12px;font-size:11px;background:var(--ac-tile-bg,rgba(127,127,127,.09));color:var(--primary-text-color);cursor:pointer}
.chip i{flex:none;width:8px;height:8px;border-radius:50%;background:var(--ds-ok)}.chip.open i{background:var(--ds-warn)}.chip.na i{background:#8a929a}.chip span{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
/* ---- illustration : halo, voyant, contour d'alerte, ondes ---- */
.halo{fill:url(#dshalo);opacity:.3;transition:opacity .5s}.open .halo{opacity:.4}.left_open .halo{animation:dspulse 1.1s ease-in-out infinite}
.unavailable .halo,.unknown .halo{opacity:0}
.led{fill:var(--ds-c);filter:drop-shadow(0 0 3px var(--ds-c))}.led.shut{fill:var(--ds-ok);filter:drop-shadow(0 0 3px var(--ds-ok));animation:none!important}.left_open .led{animation:dsblink .7s steps(2,jump-none) infinite}
.contour{fill:none;stroke:var(--ds-alert);stroke-width:2;opacity:0}.left_open .contour,.rain_open .contour{animation:dspulse 1.1s ease-in-out infinite}
.wave{fill:none;stroke:var(--ds-alert);stroke-width:2;stroke-linecap:round;opacity:0}
.left_open .wave,.rain_open .wave{animation:dswave 1.1s ease-in-out infinite}.wave.w2{animation-delay:.25s!important}
.bat{opacity:0}.lowbat .bat{opacity:1;animation:dsblink 1.6s infinite}
.unavailable svg{filter:grayscale(.8) opacity(.6)}
.noanim *{animation:none!important;transition:none!important}.noanim.left_open .contour,.noanim.rain_open .contour{opacity:.6}
.rain{opacity:0;transition:opacity .8s}.raining .rain{opacity:.85}.rain line{stroke:#7fb9e6;stroke-width:1.5;stroke-linecap:round}
.raining .rain line{animation:dsrain .9s linear infinite}@keyframes dsrain{0%{transform:translate(8px,-34px);opacity:0}25%,75%{opacity:1}100%{transform:translate(-8px,34px);opacity:0}}
@keyframes dspulse{50%{opacity:.8}}
@keyframes dsblink{50%{opacity:.2}}
@keyframes dswave{0%,100%{opacity:.15}50%{opacity:1}}
` + USP.css;

  // ---- scène 3D : rotation de 30° autour de l'axe vertical de la porte, puis perspective douce ----
  const TH = 30, F = 420, OX = 118, OY = 94;
  const D = 16, TK = 5, Z0 = 3; // profondeur de l'embrasure, épaisseur du battant, retrait
  const G = { ow: 100, oh: 160, cp: 1, sp: 0, ct: 1, st: 0 }; // ct / st : angle de vue (30°, ou view du modèle) ; cp / sp : cosinus et sinus de la pente du toit (0 pour un mur) ; dimensions de l'ouverture du modèle affiché (posées par _use avant tout dessin)
  const turn = (x, y, z) => { const Y = y * G.cp + z * G.sp, Z = z * G.cp - y * G.sp; return [x * G.ct - Z * G.st, Y, x * G.st + Z * G.ct]; }; // pente, puis rotation
  const rot = (x, y, z) => turn(x - G.ow / 2, y - G.oh / 2, z);
  const pr = (x, y, z) => { const [a, b, c] = rot(x, y, z), s = F / (F + c); return [OX + a * s, OY + b * s]; };
  const vis = (n, p) => { const r = rot(...p), nr = turn(...n); return nr[0] * -r[0] + nr[1] * -r[1] + nr[2] * (-F - r[2]) > 0; };
  const pts = (arr) => arr.map((p) => pr(...p).map((v) => v.toFixed(1)).join(',')).join(' ');
  const poly = (P, fill, extra = '') => `<polygon points="${pts(P)}" fill="${fill}" ${extra}/>`;
  const EDGE = 'stroke="#b4bac1" stroke-width=".8"';

  // battant basculé (t de 0 à 1) : tourne autour de son bord bas (y = yb), le haut rentre ; p : point, n : normale
  const tip = (t, yb) => {
    const A = t * 17 * Math.PI / 180, c = Math.cos(A), s = Math.sin(A);
    return { p: ([x, y, z]) => (t ? [x, yb - (yb - y) * c + (z - Z0) * s, Z0 + (yb - y) * s + (z - Z0) * c] : [x, y, z]), n: ([x, y, z]) => (t ? [x, y * c + z * s, z * c - y * s] : [x, y, z]) };
  };

  // cylindre de serrure
  const cyl = (pt) => { const cp = pr(...pt); return `<ellipse cx="${cp[0].toFixed(1)}" cy="${cp[1].toFixed(1)}" rx="2.6" ry="3.2" fill="#c8ced4" stroke="#6f7881" stroke-width=".8"/><rect x="${(cp[0] - .5).toFixed(1)}" y="${(cp[1] - .5).toFixed(1)}" width="1" height="3" fill="#4a5058"/>`; };

  // Trois modèles, même style PVC blanc : porte d'entrée (vitrage haut + panneau mouluré), porte de service (grand vitrage), fenêtre (vitrage plein).
  // decor(R, dp) dessine la face avant du battant ; R(u0, v0, u1, v1) = rectangle dans le repère du battant.
  const GLINT = (dp, u0, v0, u1, v1) => { const w = u1 - u0, h = v1 - v0, q = (u, v) => dp(u0 + w * u, v0 + h * v);
    return poly([q(.12, .06), q(.36, .06), q(.18, .94), q(.12, .94)], '#fff', 'opacity=".28"') + poly([q(.46, .06), q(.56, .06), q(.32, .94), q(.22, .94)], '#fff', 'opacity=".18"'); };
  // images fournies dans #1223. box : place du cadre dans le dessin ; split : limite des deux vantaux ; m : marges du cadre autour du battant ; sy : hauteur du capteur
  const WHITE = { edge: 'stroke="#b4bac1" stroke-width=".6"', sides: ['#dfe3e8', '#cfd4da', '#cdd2d8'], rev: ['#c9ced4', '#aeb4bb', '#bfc4ca', '#d9dde2'] };
  const WOOD = { edge: 'stroke="#4f2c12" stroke-width=".6"', sides: ['#b87c48', '#7d4a24', '#8f5a30'], rev: ['#8a5630', '#6b3f1f', '#7a4926', '#a06a3c'] };
  const PHOTO = {
    interior_door: { box: [71.52, 2.97, 86.6, 173.72], split: 0, tone: WHITE, m: [15, 14, 14, 8], sy: -1.5,
      frame: 'data:image/webp;base64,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',
      right: 'data:image/webp;base64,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' },
    wooden_door: { box: [74.38, 7.4, 84.11, 169.16], split: 0, tone: WOOD, m: [15, 14, 18, 12], sy: -2.5,
      frame: 'data:image/webp;base64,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',
      right: 'data:image/webp;base64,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' },
    wooden_double_window: { box: [37.73, 7.43, 156.13, 172.83], split: 59.25, tone: WOOD, m: [22, 19, 27, 23], sy: -6,
      frame: 'data:image/webp;base64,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',
      left: 'data:image/webp;base64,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',
      right: 'data:image/webp;base64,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' },
  };
  const WAVE_DOOR=Object.freeze({"shelly_wave_door_window":{"label":"Wave Door/Window","type":"door","shape":"sensor","case":"#e8eaec","n":0,"channels":0,"codes":["QNDW-002CEU","QLDW-002CUS","QLDW-002CEU"]}});
  const waveDoor=c=>{const k=String(c?.model||"").toLowerCase();return Object.hasOwn(WAVE_DOOR,k)?WAVE_DOOR[k]:Object.values(WAVE_DOOR).find(m=>m.codes.some(x=>x.toLowerCase()===k))||null;};
  const waveDoorBinary=s=>s&&String(s.entity_id||'').startsWith('binary_sensor.')&&(!s.attributes?.device_class||['door', 'opening', 'window'].includes(s.attributes.device_class))&&['on','off'].includes(s.state)?s.state:null;
  const waveDoorMeasure=(s,cls,unit,lo,hi)=>{const a=s?.attributes||{},raw=String(s?.state??'');if(!s||!String(s.entity_id||'').startsWith('sensor.')||(a.device_class&&a.device_class!==cls)||!unit.includes(a.unit_of_measurement)||!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw))return NaN;const v=Number(raw);return Number.isFinite(v)&&v>=lo&&v<=hi?v:NaN;};

  const WAVE_DOOR_CSS=`
.wave-door-overlay{opacity:0;fill:none;stroke:var(--ds-open,#e9a23d);stroke-width:3;transition:opacity .3s}
.open .wave-door-overlay,.left_open .wave-door-overlay{opacity:1}
.wave-door-bg{fill:#737d87;opacity:.45}.closed .wave-door-bg{fill:#6fbf78}
.wave-door-extra{display:flex;justify-content:center;gap:12px;font-size:12px;color:var(--secondary-text-color)}
.noanim .wave-door *, .unavailable .wave-door *, .unknown .wave-door *{animation:none!important;transition:none!important}
@media(prefers-reduced-motion:reduce){.wave-door *{animation:none!important;transition:none!important}}
`;
  const waveDoorArt=(m,label)=>'<svg class="wave-door" viewBox="0 0 240 200" data-view="front" data-model="'+m.label+'" data-order-codes="'+m.codes.join(' ')+'" role="img" aria-label="'+String(label).replace(/[&<>"]/g,'')+'"><rect x="51" y="42" width="110" height="110" rx="7" fill="#e5e8eb" stroke="#b1b7be"/><rect x="54" y="45" width="104" height="104" rx="6" fill="none" stroke="#f6f7f8"/><circle cx="70" cy="62" r="5" fill="#2c3136"/><rect x="137" y="55" width="13" height="13" rx="1.7" fill="#d9dce1" stroke="#a8b0b7"/><circle cx="144" cy="74" r="1.2" fill="#8d939b"/><rect x="167" y="42" width="36" height="110" rx="6" fill="#e1e4e8" stroke="#b1b7be"/><rect class="wave-door-bg" x="104" y="168" width="36" height="4" rx="2"/><path class="wave-door-overlay" d="M114 170h16m-13 -5 -5 5 5 5m9 -10 5 5 -5 5"/></svg>';

  const MODELS = {
    front_door: { ow: 100, oh: 160, floor: true, nameKey: 'name', decor: (R, dp) => {
      let g = poly(R(.16, .07, .84, .52), '#e3e6ea', EDGE) + poly(R(.21, .105, .79, .485), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .21, .105, .79, .485);
      g += poly(R(.16, .58, .84, .94), '#eceef1', EDGE) + poly(R(.23, .64, .77, .88), '#f6f7f9', 'stroke="#c4c9cf" stroke-width=".8"');
      g += poly(R(.855, .36, .935, .72), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.885, .40, .905, .60), '#aeb6bf', 'stroke="#6f7881" stroke-width=".8"') + poly(R(.884, .40, .896, .60), '#e8ecf0', 'opacity=".8"');
      return g + cyl(dp(.895, .665)); } },
    // porte de service type baie vitrée : vitrage du haut jusqu'en bas, seule une fine traverse PVC reste sous la vitre
    service_door: { ow: 90, oh: 160, floor: true, nameKey: 'name_service_door', decor: (R, dp) => {
      let g = poly(R(.07, .035, .93, .975), '#e3e6ea', EDGE) + poly(R(.125, .07, .875, .905), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .125, .07, .875, .905);
      g += poly(R(.07, .905, .93, .975), '#eceef1', 'stroke="#c4c9cf" stroke-width=".8"');
      g += poly(R(.855, .46, .935, .62), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.875, .44, .915, .56), '#aeb6bf', 'stroke="#6f7881" stroke-width=".8"') + poly(R(.885, .44, .905, .52), '#e8ecf0', 'opacity=".8"');
      return g + cyl(dp(.895, .595)); } },
    interior_door: { ow: 83.11, oh: 151.05, view: 34.6, floor: true, nameKey: 'name', photo: PHOTO.interior_door },
    wooden_door: { ow: 76.07, oh: 141.36, view: 34.25, floor: true, nameKey: 'name', photo: PHOTO.wooden_door },
    // porte coulissante (baie vitrée) : deux vantaux, le mobile coulisse devant le fixe
    sliding_door: { ow: 150, oh: 150, floor: true, slide: true, nameKey: 'name_sliding_door' },
    window: { ow: 90, oh: 120, floor: false, nameKey: 'name_window', decor: (R, dp) => {
      let g = poly(R(.07, .06, .93, .94), '#e3e6ea', EDGE) + poly(R(.13, .10, .87, .90), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .13, .10, .87, .90);
      g += poly(R(.465, .10, .535, .90), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"') + poly(R(.13, .465, .87, .535), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"');   // croisillon PVC : traverse horizontale et montant vertical
      g += poly(R(.855, .44, .935, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.875, .42, .915, .62), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.885, .42, .905, .50), '#e8ecf0', 'opacity=".8"');   // poignée de fenêtre
      return g; } },
    // fenêtre à deux vantaux : battants symétriques, charnières sur les côtés, poignée sur le vantail droit
    double_window: { ow: 132, oh: 122, floor: false, double: true, view: 14, nameKey: 'name_window' },
    wooden_double_window: { ow: 124.5, oh: 131.77, view: 22.36, floor: false, double: true, nameKey: 'name_window', photo: PHOTO.wooden_double_window },
    // fenêtre de toit : cadre gris anthracite dans la pente, battant pivotant sur son axe central (le haut rentre, le bas sort)
    roof_window: { ow: 84, oh: 112, floor: false, roof: true, pitch: 28, nameKey: 'name_roof_window' },
  };

  // embrasures (4 faces intérieures de l'ouverture), visibles selon l'angle de vue
  const reveals = (OW, OH, C = ['#c9ced4', '#aeb4bb', '#bfc4ca', '#d9dde2']) => {
    let g = '';
    [[[[0, 0, 0], [0, 0, D], [0, OH, D], [0, OH, 0]], [1, 0, 0], C[0]], [[[OW, 0, 0], [OW, OH, 0], [OW, OH, D], [OW, 0, D]], [-1, 0, 0], C[1]],
      [[[0, 0, 0], [OW, 0, 0], [OW, 0, D], [0, 0, D]], [0, 1, 0], C[2]], [[[0, OH, 0], [0, OH, D], [OW, OH, D], [OW, OH, 0]], [0, -1, 0], C[3]]]
      .forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f); });
    return g;
  };
  // porte coulissante : un vantail à gauche (derrière) et un vantail à droite (devant) ; a et b de 0 (fermé) à 1 (ouvert) pour le droit et le gauche.
  // both : le vantail gauche est surveillé lui aussi (poignée et aimant). Les deux ouverts : chacun ne glisse qu'à moitié, avec un passage de chaque côté.
  const slideScene = (a, M, b = 0, both = false) => {
    const OW = M.ow, OH = M.oh, PW = (OW - 2) / 2 + 4, run = OW - 2 - PW, sh = a * (1 - b / 2) * run, shl = b * (1 - a / 2) * run, zb = Z0 + TK + 2;
    let g = poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)');
    const open = sh;
    g += `<g clip-path="url(#dsclip)">${poly([[0, OH, D], [OW, OH, D], [OW, OH, 70], [0, OH, 70]], '#9c7440', 'opacity=".6"')}`
      + poly([[OW - 1, OH, Z0], [OW - 1 - open, OH, Z0], [OW - 1 - open - 10, OH, 70], [OW - 1, OH, 70]], '#fff3c8', `opacity="${(.3 * Math.min(1, a * 1.4)).toFixed(2)}"`)
      + (shl ? poly([[1, OH, zb], [1 + shl, OH, zb], [1 + shl - 10, OH, 70], [-9, OH, 70]], '#fff3c8', `opacity="${(.3 * Math.min(1, b * 1.4)).toFixed(2)}"`) : '') + '</g>';
    g += reveals(OW, OH);
    // vantail : cadre PVC, vitrage, reflets, rail du bas, tranches ; poignée verticale sur le bord d'attaque du vantail mobile
    const panel = (x0, x1, z, handle) => {
      const Q = (xa, ya, xb, yb) => [[xa, ya, z], [xb, ya, z], [xb, yb, z], [xa, yb, z]], w = x1 - x0;
      let h = '';
      [[[[x0, 1, z], [x0, OH - 1, z], [x0, OH - 1, z + TK], [x0, 1, z + TK]], [-1, 0, 0], '#c4c9cf'], [[[x1, 1, z], [x1, 1, z + TK], [x1, OH - 1, z + TK], [x1, OH - 1, z]], [1, 0, 0], '#cdd2d8'],
        [[[x0, 1, z], [x1, 1, z], [x1, 1, z + TK], [x0, 1, z + TK]], [0, -1, 0], '#dfe3e8']].forEach(([P, n, f]) => { if (vis(n, P[0])) h += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
      h += poly(Q(x0, 1, x1, OH - 1), 'url(#dspvc)', EDGE);
      h += poly(Q(x0 + 4, 5, x1 - 4, OH - 9), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"');
      h += poly([[x0 + 4 + w * .1, 5, z], [x0 + 4 + w * .3, 5, z], [x0 + 4 + w * .12, OH - 9, z], [x0 + 4 + w * .02, OH - 9, z]], '#fff', 'opacity=".26"');
      h += poly([[x0 + 4 + w * .4, 5, z], [x0 + 4 + w * .48, 5, z], [x0 + 4 + w * .3, OH - 9, z], [x0 + 4 + w * .22, OH - 9, z]], '#fff', 'opacity=".16"');
      h += poly(Q(x0 + 3, OH - 9, x1 - 3, OH - 2), '#eceef1', 'stroke="#c4c9cf" stroke-width=".7"');
      if (handle) h += poly(Q(x0 + 6, OH * .38, x0 + 10, OH * .64), '#aeb6bf', 'stroke="#6f7881" stroke-width=".8"') + poly(Q(x0 + 7, OH * .38, x0 + 8.4, OH * .62), '#e8ecf0', 'opacity=".8"');
      return h;
    };
    g += panel(1 + shl, 1 + shl + PW, zb, both);
    if (both) g += poly([[shl + 5, 1.2, zb], [shl + 17, 1.2, zb], [shl + 17, 4.2, zb], [shl + 5, 4.2, zb]], '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du vantail gauche
    const sx0 = OW - 1 - PW - sh;
    g += panel(sx0, sx0 + PW, Z0, true);
    g += poly([[sx0 + PW - 16, 1.2, Z0], [sx0 + PW - 4, 1.2, Z0], [sx0 + PW - 4, 4.2, Z0], [sx0 + PW - 16, 4.2, Z0]], '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
    return g;
  };

  // ---- fenêtre de toit ----
  const DK = 'stroke="#23272b" stroke-width=".8"';
  // pan de toit : rangs de tuiles décalés d'une demi-tuile, posés du bas vers le haut (chaque rang recouvre le suivant), puis l'abergement
  const roofTiles = (M) => {
    const X0 = -36, X1 = M.ow + 36, Y0 = -28, Y1 = M.oh + 30, RH = 17, CW = 13, C = ['#b4533a', '#a94a33', '#bd5d42', '#a24430'];
    let g = poly([[X0, Y0, 0], [X1, Y0, 0], [X1, Y1, 0], [X0, Y1, 0]], '#7c3323');
    for (let y = Y1 - RH, i = 0; y > Y0 - RH; y -= RH, i++) {
      for (let x = X0 - (i % 2 ? CW / 2 : 0), j = 0; x < X1 - 1; x += CW, j++) {
        const a = Math.max(X0, x), b = Math.min(X1, x + CW), t = Math.max(Y0, y), e = y + RH;
        if (b - a > 1) g += poly([[a, t, 0], [b, t, 0], [b, e - 2.5, 0], [a + (b - a) * .75, e, 0], [a + (b - a) * .25, e, 0], [a, e - 2.5, 0]], C[(i * 3 + j * 5 + (i * j) % 3) % 4], 'stroke="#7c3323" stroke-width=".7"');
      }
    }
    return g + poly([[-14, -14, 0], [M.ow + 14, -14, 0], [M.ow + 14, M.oh + 17, 0], [-14, M.oh + 17, 0]], '#5d646c', DK);
  };
  // (opacity .999 sur dsfront : le groupe est découpé d'un bloc, sans trait au milieu de la vitre)
  // battant entier à l'angle a ; dessiné deux fois : sous le cadre (moitié haute, qui rentre) et devant (moitié basse, découpée par dsfclip)
  const roofSash = (a, M) => {
    const OW = M.ow, HD = M.oh - 2, A = a * 34 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
    const dp = (u, v, e = 0) => { const k = (v - .5) * HD; return [.4 + u * (OW - .8), M.oh / 2 + k * ca + e * sa, -k * sa + e * ca]; };
    const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)], q = 'stroke="#23272b" stroke-width=".6"';
    let g = '';
    [[[dp(0, 0), dp(0, 0, TK), dp(0, 1, TK), dp(0, 1)], [-1, 0, 0], '#3a3f45'], [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [1, 0, 0], '#42474e'],
      [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, ca, -sa], '#33383d'], [[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -ca, sa], '#4b5158']]
      .forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f, q); });
    g += poly(R(0, 0, 1, 1), '#565d65', DK) + poly(R(.09, .075, .91, .915), 'url(#dsglass)', 'stroke="#23272b" stroke-width="1"') + GLINT(dp, .09, .075, .91, .915);
    return g + poly(R(.77, .012, .92, .045), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
  };
  const roofScene = (a, M) => {
    const OW = M.ow, OH = M.oh;
    let g = poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)') + reveals(OW, OH);
    return `<g clip-path="url(#dsclip)">${g}${roofSash(a, M)}</g>`;
  };

  // ---- fenêtre à deux vantaux ---- a : ouverture du vantail droit, b : du gauche (0 à 1) ; w : vantaux surveillés { left, right }, chacun avec son aimant
  const doubleScene = (a, M, b, w, t = 0) => {
    const OW = M.ow, OH = M.oh, W = OW / 2 - 1, H = OH - 2;
    const leaf = (o, d) => { // d : 1 = droit (charnière à droite), -1 = gauche
      const A = o * 64 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
      const X = (q) => (d > 0 ? OW - 1 - q : 1 + q), K = tip(d > 0 ? t : 0, 1 + H);
      const dp = (u, v, e = 0) => K.p([X(u * W * ca - e * sa), 1 + v * H, Z0 + u * W * sa + e * ca]);
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      let g = '';
      [[[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0], '#dfe3e8'], [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, 1, 0], '#cfd4da'],
        [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [-d * ca, 0, sa], '#cdd2d8']].forEach(([P, n, f]) => { if (vis(K.n(n), P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
      g += poly(R(0, 0, 1, 1), 'url(#dspvc)', EDGE) + poly(R(.09, .06, .91, .94), '#e3e6ea', EDGE) + poly(R(.15, .09, .85, .91), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .15, .09, .85, .91);
      if (d > 0) g += poly(R(.915, .44, .985, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.93, .47, .97, .64), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.94, .47, .955, .56), '#e8ecf0', 'opacity=".8"');
      return g + (w[d > 0 ? 'right' : 'left'] ? poly(R(.73, .004, .96, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"') : '');
    };
    return `<g clip-path="url(#dsclip)">${poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)')}${reveals(OW, OH)}${leaf(a, 1)}${leaf(b, -1)}</g>`;
  };

  // ---- modèles en image ---- a : ouverture du battant (ou du vantail droit), b : du vantail gauche ; w : vantaux surveillés
  const photoScene = (a, M, b, w, t = 0) => {
    const OW = M.ow, OH = M.oh, { split, tone } = M.photo, N = 32;
    let g = poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)');
    if (M.floor) g += poly([[0, OH, D], [OW, OH, D], [OW, OH, 70], [0, OH, 70]], '#9c7440', 'opacity=".6"');
    g += reveals(OW, OH, tone.rev);
    const leaf = (o, d) => { // d : 1 = charnière à droite, -1 = à gauche
      const W = d > 0 ? OW - split : split, A = o * (M.double ? (d > 0 ? 78 : 46) : 92) * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A), tl = d > 0 ? t : 0, K = tip(tl, OH);
      const dp = (u, v, e = 0) => { const q = u * W * ca - e * sa; return K.p([d > 0 ? OW - q : q, v * OH, u * W * sa + e * ca]); }; // u : 0 charnière → 1 bord libre
      let h = '';
      if (o || tl) [[[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0]], [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, 1, 0]], [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [-d * ca, 0, sa]]]
        .forEach(([P, n], i) => { if (vis(K.n(n), P[0])) h += poly(P, tone.sides[i], tone.edge); });
      // bandes verticales de l'image, chacune posée par une transformation affine ; elles se chevauchent un peu pour ne pas laisser de joint
      for (let i = 0; i < N; i++) {
        const t0 = i / N, t1 = Math.min(1, (i + 1.15) / N), at = (t) => { const u = d > 0 ? 1 - t : t; return [pr(...dp(u, 0)), pr(...dp(u, 1))]; }, [p, q] = at(t0), [r, s] = at(t1);
        const k = (r[1] - p[1] + s[1] - q[1]) / 2, H = (q[1] - p[1] + s[1] - r[1]) / 2, y = (p[1] + r[1] - k) / 2;
        const w2 = (r[0] - p[0] + s[0] - q[0]) / 2, sx = (q[0] - p[0] + s[0] - r[0]) / 2, x = (p[0] + q[0] + r[0] + s[0]) / 4 - (w2 + sx) / 2; // sx : battant basculé, ses montants penchent
        h += `<g transform="matrix(${[w2, k, sx, H, x, y].map((v) => v.toFixed(3)).join(' ')})"><svg width="1" height="1" viewBox="${(t0 * 100).toFixed(3)} 0 ${((t1 - t0) * 100).toFixed(3)} 100" preserveAspectRatio="none"><use href="#dsleaf${d}"/></svg></g>`;
      }
      if (o || tl) h += poly([dp(0, 0), dp(1, 0), dp(1, 1), dp(0, 1)], 'none', tone.edge);
      if (!M.double || w[d > 0 ? 'right' : 'left']) h += poly([dp(1 - 15 / W, .004), dp(1 - 3 / W, .004), dp(1 - 3 / W, .026), dp(1 - 15 / W, .026)], '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
      return h;
    };
    return `<g clip-path="url(#dsclip)">${g}${leaf(a, 1)}${M.double ? leaf(b, -1) : ''}</g>`;
  };
  const photoDefs = (M) => [['right', 1], ['left', -1]].map(([k, d]) => (M.photo[k] ? `<image id="dsleaf${d}" width="100" height="100" preserveAspectRatio="none" href="${M.photo[k]}"/>` : '')).join('');

  // décor dynamique (dépend de l'angle a de 0 à 1) : pièce vue par l'ouverture, embrasures, battant. Charnière à droite, ouverture vers l'intérieur.
  // t : battant basculé, de 0 à 1 (fenêtres seulement)
  const scene = (a, M, b = 0, both = false, t = 0) => {
    if (M.photo) return photoScene(a, M, b, both, t);
    if (M.slide) return slideScene(a, M, b, both);
    if (M.roof) return roofScene(a, M);
    if (M.double) return doubleScene(a, M, b, both, t);
    const OW = M.ow, OH = M.oh, WD = OW - 2, HD = OH - 2;
    const A = a * 70 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
    const K = tip(t, 1 + HD), dp = (u, v, e = 0) => K.p([OW - (1 + u * WD * ca - e * sa), 1 + v * HD, Z0 + u * WD * sa + e * ca]); // u : 0 charnière → 1 bord libre ; e : épaisseur
    const eU = [-ca, 0, sa], eD = [sa, 0, ca];
    let g = '';
    g += poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)');
    if (M.floor) g += `<g clip-path="url(#dsclip)">${poly([[0, OH, D], [OW, OH, D], [OW, OH, 70], [0, OH, 70]], '#9c7440', 'opacity=".6"')}`
      + poly([[OW - 1, OH, Z0], [OW - (1 + WD * ca), OH, Z0 + WD * sa], [OW - (1 + WD * ca) - 10, OH, 70], [OW - 1, OH, 70]], '#fff3c8', `opacity="${(.28 * Math.sin(A)).toFixed(2)}"`) + '</g>';
    g += reveals(OW, OH);
    // tranches du battant (visibles selon l'angle), puis face avant avec ses décors
    [[[dp(0, 0, 0), dp(1, 0, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0], '#dfe3e8'], [[dp(0, 1, 0), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1, 0)], [0, 1, 0], '#cfd4da'],
      [[dp(0, 0, 0), dp(0, 0, TK), dp(0, 1, TK), dp(0, 1, 0)], [-eU[0], 0, -eU[2]], '#c4c9cf'], [[dp(1, 0, 0), dp(1, 1, 0), dp(1, 1, TK), dp(1, 0, TK)], eU, '#cdd2d8'],
      [[dp(0, 0, TK), dp(1, 0, TK), dp(1, 1, TK), dp(0, 1, TK)], eD, '#d3d7dc']]
      .forEach(([P, n, f]) => { if (vis(K.n(n), P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
    const front = [dp(0, 0), dp(1, 0), dp(1, 1), dp(0, 1)];
    if (vis(K.n([-eD[0], 0, -eD[2]]), front[0])) {
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      g += poly(front, 'url(#dspvc)', EDGE);
      g += M.decor(R, dp);
      g += poly(R(.90, .004, .985, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
    }
    return t ? `<g clip-path="url(#dsclip)">${g}</g>` : g; // basculé : le haut passe derrière le cadre
  };

  // décor fixe : cadre PVC (cache la charnière quand le battant s'ouvre), capteur, voyant, pile, contour d'alerte, ondes
  const FR = (x0, y0, x1, y1) => [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]];
  const frame = (M, w) => {
    const OW = M.ow, OH = M.oh, ph = M.photo, mid = ph && ph.split ? ph.split : OW / 2, sy = ph ? ph.sy : 0;
    let g = ph ? `<image class="dsphoto" href="${ph.frame}" x="${ph.box[0]}" y="${ph.box[1]}" width="${ph.box[2]}" height="${ph.box[3]}" preserveAspectRatio="none"/>` : [FR(-9, -9, OW + 9, 0), FR(-9, 0, 0, OH), FR(OW, 0, OW + 9, OH), FR(-9, OH, OW + 9, OH + 8)].map((P) => poly(P, M.roof ? '#444a51' : '#f3f5f7', M.roof ? DK : EDGE)).join('');
    if (!M.roof && !ph) g += poly(FR(-9, OH + 8, OW + 9, OH + 12), '#d9dde2', 'stroke="#b4bac1" stroke-width=".6"');
    // capteur au-dessus de son aimant ; fenêtre à deux vantaux : un par vantail surveillé
    const sxs = M.double ? [...(w.left ? [['left', mid - 17]] : []), ...(w.right ? [['right', mid + 3]] : [])] : [['', M.roof ? OW - 21 : 2]], sx = sxs[sxs.length - 1][1];
    sxs.forEach(([d, x]) => {
      const lp = pr(x + 7, sy - 4.6, 0);
      g += poly([[x, sy - 7.5, 0], [x + 14, sy - 7.5, 0], [x + 14, sy - 1.8, 0], [x, sy - 1.8, 0]], '#fff', 'stroke="#8d949b" stroke-width=".8"')
        + `<circle class="led" data-leaf="${d}" cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="1.8"/>`;
    });
    const wp = pr(sx + 14, sy - 5, 0);
    g += `<polygon class="contour" points="${pts(ph ? FR(-ph.m[0], -ph.m[1], OW + ph.m[2], OH + ph.m[3]) : FR(-13, -13, OW + 13, OH + 16))}"/>`;
    g += `<g transform="translate(${(wp[0] + 6).toFixed(1)} ${(wp[1] - 3).toFixed(1)})"><path class="wave" d="M0 0 q9 7 0 14"/><path class="wave w2" d="M7 -4 q14 11 0 22"/></g>`;
    g += `<g class="bat" transform="translate(206 6)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g>`;
    return g;
  };

  const defs = (M) => `<defs><radialGradient id="dshalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
    <linearGradient id="dsroom" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e6b8"/><stop offset="1" stop-color="#b98a4e"/></linearGradient>
    <linearGradient id="dsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4eefb"/><stop offset=".55" stop-color="#8fc3df"/><stop offset="1" stop-color="#6aa3c4"/></linearGradient>
    <linearGradient id="dspvc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f8fa"/><stop offset="1" stop-color="#e6e9ed"/></linearGradient>
    ${M.photo ? photoDefs(M) : ''}
    ${M.roof ? `<clipPath id="dsfclip"><polygon points="${pts([[-60, M.oh / 2, 0], [M.ow + 60, M.oh / 2, 0]])} 300,260 -60,260"/></clipPath>` : ''}
    <clipPath id="dsclip"><polygon points="${pts([[0, 0, 0], [M.ow, 0, 0], [M.ow, M.oh, 0], [0, M.oh, 0]])}"/></clipPath></defs>`;

  const RAIN_MODELS = ['window', 'double_window', 'wooden_double_window', 'roof_window'];
  const TILT_MODELS = ['window', 'double_window', 'wooden_double_window'];
  const RAIN = [[28, 30], [58, 84], [84, 22], [104, 122], [132, 56], [150, 150], [172, 30], [196, 98], [214, 48], [40, 140], [76, 168], [186, 160], [18, 88], [120, 14]]
    .map(([x, y], i) => `<line x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + 12}" style="animation-delay:-${(i * 0.37 % 0.9).toFixed(2)}s"/>`).join('');

  /* Ring opening sensors (model: ring_…), seen from close up: the sensor on the frame does not move, its magnet leaves with the door.
   * d: body and magnet, dx: way of the magnet when it is open */
  const RK = window.applianceRing || { css: '', models: () => [], finish: () => [], fields: () => [], label: (n) => n }; // card-helpers périmé (cache)
  const wall = (x) => `<rect x="20" y="8" width="${x - 20}" height="180" fill="url(#rkdw)"/><path d="M${x} 8V188" stroke="#8a929a" stroke-width="1.4" opacity=".5"/>`;
  const leaf = (x) => `<rect x="${x}" y="8" width="${192 - x}" height="180" fill="url(#rkdv)"/><path d="M${x} 8V188" stroke="#8a929a" stroke-width="1.4" opacity=".75"/>`;
  const field = (x) => `<g class="rk-tie"><path d="M${x - 9} 62Q${x} 54 ${x + 9} 62M${x - 9} 138Q${x} 146 ${x + 9} 138"/></g>`;
  // what shows between frame and leaf while the door stands open
  const gap = (x) => `<g class="rk-gap"><rect x="${x}" y="8" width="24" height="180"/><path d="M${x + 4.4} 98H${x + 19.6}M${x + 8.6} 93.4L${x + 4} 98L${x + 8.6} 102.6M${x + 15.4} 93.4L${x + 20} 98L${x + 15.4} 102.6"/></g>`;
  const RKG = (id, x1, y1, x2, y2, ...st) => `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st.map(([p, k]) => `<stop offset="${p}" stop-color="${k}"/>`).join('')}</linearGradient>`;
  const SHADE = '<linearGradient id="rkdw"><stop offset="0" stop-color="#8a929a" stop-opacity="0"/><stop offset=".5" stop-color="#8a929a" stop-opacity=".16"/><stop offset="1" stop-color="#8a929a" stop-opacity=".2"/></linearGradient><linearGradient id="rkdv"><stop offset="0" stop-color="#8a929a" stop-opacity=".4"/><stop offset=".5" stop-color="#8a929a" stop-opacity=".32"/><stop offset="1" stop-color="#8a929a" stop-opacity="0"/></linearGradient><filter id="rkds" x="-30%" y="-20%" width="160%" height="140%"><feGaussianBlur stdDeviation="3.4"/></filter><filter id="rkdt" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1"/></filter>';
  // Contact Sensor (2nd Gen), 40 x 53 mm: one rounded block cut at .723 of its width, the slim part with the magnet sits on the leaf
  const GEN2 = (F, S) => {
    const L = 'M136 14H74C56 14 45 25 45 43V153C45 171 56 182 74 182H136Z', M = 'M136.6 14H142C160 14 171 25 171 43V153C171 171 160 182 142 182H136.6Z';
    const sh = (d) => `<path d="${d}" transform="translate(1.5 4)" fill="#000" opacity=".34" filter="url(#rkds)"/>`, part = (d) => `<path d="${d}" transform="translate(0 1.4)" fill="#aab1b7"/><path d="${d}" fill="url(#rkdf)" stroke="#c3c9ce" stroke-width=".6"/>`;
    return `<defs>${SHADE}${RKG('rkdf', 60, 14, 150, 182, [0, '#fbfcfc'], [.4, '#f6f7f8'], [.75, '#eceef0'], [1, '#e1e4e7'])}${RKG('rkdg', 60, 28, 88, 58, [0, '#c2c7cc'], [.5, '#e6e8ea'], [1, '#fff'])}${RKG('rkdb', 64, 32, 84, 54, [0, '#f1f3f4'], [1, '#fdfdfd'])}</defs>${wall(136.3)}${gap(136.3)}${sh(L)}<g class="rk-mag">${leaf(136.3)}${sh(M)}${part(M)}<path d="M138 15.4H142C159 15.4 169.6 26 169.6 43V120" fill="none" stroke="#fff" stroke-width="1.3" opacity=".95"/><path d="M137.1 14.4V181.6" stroke="#fff" stroke-width=".9"/></g>
      ${part(L)}<path d="M46.4 140V43C46.4 26 57 15.4 74 15.4H135" fill="none" stroke="#fff" stroke-width="1.3" opacity=".95"/><path d="M135.7 14.4V181.6" stroke="#8d959c" stroke-width=".9" opacity=".8"/>
      <circle cx="73.6" cy="42.7" r="17" fill="url(#rkdg)" stroke="#c6cbd0" stroke-width=".5"/><circle cx="73.6" cy="43.5" r="13" fill="#99a1a8" opacity=".55" filter="url(#rkdt)"/><circle cx="73.6" cy="42.7" r="12.9" fill="url(#rkdb)" stroke="#aeb5bb" stroke-width=".8"/>${S.logo('#8b9299', 'translate(63.2 163.4) rotate(-90) scale(1.42)', 1.15)}${field(136.3)}${S.waves(148.3, 98, 26, '', 50)}`;
  };
  // Outdoor Contact Sensor, 80 x 58 mm: larger, dark grey, with a chamfer all round, cut at .786 of its width, no button on the front
  const OUTDOOR = (F, S) => {
    const o = 'M71.4 14H144.6C160 14 169 23 169 38.4V157.6C169 173 160 182 144.6 182H71.4C56 182 47 173 47 157.6V38.4C47 23 56 14 71.4 14Z', i = 'M71.4 19.6H144.6C156.6 19.6 163.4 26.4 163.4 38.4V157.6C163.4 169.6 156.6 176.4 144.6 176.4H71.4C59.4 176.4 52.6 169.6 52.6 157.6V38.4C52.6 26.4 59.4 19.6 71.4 19.6Z';
    const part = (c) => `<g clip-path="url(#${c})"><path d="${o}" fill="url(#rkde)"/><path d="M71.4 14H144.6C160 14 169 23 169 38.4V60H47V38.4C47 23 56 14 71.4 14Z" fill="url(#rkdu)"/><path d="M71.4 182H144.6C160 182 169 173 169 157.6V136H47V157.6C47 173 56 182 71.4 182Z" fill="url(#rkdl)"/><path d="${i}" fill="url(#rkdf)"/><path d="${i}" fill="none" stroke="#8d949a" stroke-width=".6" opacity=".55"/></g>`;
    const sh = (c) => `<g clip-path="url(#${c})"><path d="${o}" transform="translate(1.5 4)" fill="#000" opacity=".42" filter="url(#rkds)"/></g>`;
    return `<defs>${SHADE}${RKG('rkdf', 60, 20, 130, 176, [0, '#5c6164'], [.4, '#575c60'], [.7, '#565a62'], [1, '#5e5f64'])}${RKG('rkde', 47, 0, 169, 0, [0, '#42484c'], [.1, '#4a5054'], [.9, '#565c62'], [1, '#5b6168'])}<linearGradient id="rkdu" gradientUnits="userSpaceOnUse" x1="0" y1="14" x2="0" y2="46"><stop offset="0" stop-color="#747b82"/><stop offset=".3" stop-color="#6a7178" stop-opacity=".9"/><stop offset="1" stop-color="#6a7178" stop-opacity="0"/></linearGradient><linearGradient id="rkdl" gradientUnits="userSpaceOnUse" x1="0" y1="182" x2="0" y2="150"><stop offset="0" stop-color="#323639"/><stop offset=".3" stop-color="#383d40" stop-opacity=".92"/><stop offset="1" stop-color="#383d40" stop-opacity="0"/></linearGradient><clipPath id="rkdp"><path d="M20 0H142.9V200H20Z"/></clipPath><clipPath id="rkdq"><path d="M142.9 0H200V200H142.9Z"/></clipPath></defs>${wall(142.9)}${gap(142.9)}${sh('rkdp')}<g class="rk-mag">${leaf(142.9)}${sh('rkdq')}${part('rkdq')}<path d="M143.6 14.4V181.6" stroke="#7d848a" stroke-width=".7" opacity=".8"/></g>
      ${part('rkdp')}<path d="M142.3 14.4V181.6" stroke="#0c0e0f" stroke-width="1.1"/>${S.logo('#c9ccce', 'translate(64.7 162.4) rotate(-90) scale(1.153)', 1.15)}${field(142.9)}${S.waves(154.9, 98, 26, '', 50)}`;
  };
  // Contact Sensor (1st Gen): two bars, 82 x 25 and 81 x 13 mm, both ends curve back to the wall, a seam below the top end of the wide one
  const GEN1 = (F, S) => {
    const sh = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" transform="translate(1.8 4)" fill="#000" opacity=".36" filter="url(#rkds)"/>`, bar = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="url(#rkdf)" stroke="#bcc3c8" stroke-width=".6"/><path d="M${x + .9} ${y + 6}V${y + h - 8}" stroke="#fff" stroke-width="1.2" opacity=".9"/><path d="M${x + w - .8} ${y + 3}V${y + h - 3}" stroke="#a9b0b6" stroke-width=".9" opacity=".6"/>`;
    return `<defs>${SHADE}${RKG('rkdf', 0, 14, 0, 182, [0, '#cfd4d8'], [.02, '#e9ebed'], [.055, '#fdfdfd'], [.117, '#f1f2f4'], [.5, '#f3f4f5'], [.88, '#eff1f2'], [.93, '#dfe2e5'], [.975, '#c4cacf'], [1, '#aab1b7'])}</defs>${wall(120)}${gap(120)}${sh(66, 14, 51, 168)}<g class="rk-mag">${leaf(120)}${sh(123, 15, 26.6, 166)}${bar(123, 15, 26.6, 166)}<path d="M123.6 34.6H149M123.6 161.6H149" stroke="#cdd2d6" stroke-width=".5" opacity=".7"/></g>${bar(66, 14, 51, 168)}<path d="M66.4 33.4H116.6" stroke="#aab1b7" stroke-width=".9"/><path d="M66.4 34.3H116.6" stroke="#fff" stroke-width=".8"/><path d="M66.4 162.2H116.6" stroke="#cdd2d6" stroke-width=".6"/>${S.logo('#a2a9af', 'translate(86.9 112.6) rotate(-90) scale(1.15)', 1.15)}${field(120)}${S.waves(132, 98, 26, '', 50)}`;
  };
  const RINGS = {
    ring_contact_2: { n: 'Alarm Contact Sensor (2nd Gen)', f: ['white'], cls: 'rkr', dx: 24, draw: GEN2 },
    ring_contact_1: { n: 'Alarm Contact Sensor (1st Gen)', f: ['white'], cls: 'rkr', dx: 24, draw: GEN1 },
    ring_outdoor_contact: { n: 'Alarm Outdoor Contact Sensor', f: ['dark_grey'], cls: 'rkr', dx: 24, draw: OUTDOOR },
  };
  const RING_CSS = RK.css + `.rk-mag{transition:transform .8s ease-in-out}.open .rk-mag,.left_open .rk-mag{transform:translateX(24px)}
.rk-tie{fill:none;stroke:var(--ds-ok);stroke-width:2.6;stroke-linecap:round;opacity:0;transition:opacity .4s}.closed .rk-tie{opacity:.9}.rk-gap{fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;opacity:0;transition:opacity .4s}.rk-gap rect{fill:var(--ds-warn);fill-opacity:.78;stroke:none}.left_open .rk-gap rect{fill:var(--ds-alert);fill-opacity:.85}.open .rk-gap{opacity:.95}.left_open .rk-gap{opacity:1;animation:rkblink .9s infinite}
.left_open .rk-w{stroke:var(--ds-alert);opacity:.6;animation:rkwave 1.5s ease-out infinite}`;

  const EUFY_ENTRY = 'eufy_entry_t8900';
  const EUFY_ENTRY_E20='eufy_entry_e20_t90e0';
  const efEntry=m=>m===EUFY_ENTRY||m===EUFY_ENTRY_E20;
  // Native front: main 73×28 mm shape and shorter contact magnet; the
  // separation is schematic binary opening feedback, not measured distance.
  const EF_ENTRY = `<svg class="ef-entry" viewBox="0 0 240 200" role="img" aria-label="eufy Entry Sensor T8900"><defs><linearGradient id="ef-entry-white"><stop stop-color="#d7dde0"/><stop offset=".2" stop-color="#f8faf9"/><stop offset=".68" stop-color="#f0f2f1"/><stop offset="1" stop-color="#bcc5c9"/></linearGradient></defs><rect x="72" y="23" width="61" height="158" rx="8" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M78 26V176" stroke="#fff" stroke-width="1.4"/><text x="102" y="65" text-anchor="middle" font-size="14" fill="#9da5a8">eufy</text><text x="102" y="75" text-anchor="middle" font-size="5.5" fill="#9da5a8">SECURITY</text><circle cx="102" cy="137" r="6" fill="#d0d7d7" stroke="#9aa9ae" stroke-width="1.4"/><g class="ef-mag"><rect x="139" y="105" width="31" height="76" rx="5" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M143 109V177" stroke="#fff" stroke-width="1"/></g><path class="ef-closed" d="M133 143h6" stroke-width="2.5" stroke-linecap="round"/><g class="ef-open" fill="none" stroke-width="2.5" stroke-linecap="round"><path d="M136 143h10m5 0h10m5 0h10"/><circle class="ef-wave" cx="156" cy="143" r="9" style="transform-origin:156px 143px"/></g><g class="ef-low" transform="translate(199 170)"><rect x="-10" y="-6" width="18" height="12" rx="2" fill="none" stroke="#e95353" stroke-width="2"/><path d="M9-2h3v4H9M-7-3h3v6h-3z" fill="#e95353"/></g><g class="ef-unknown" transform="translate(200 28)"><circle r="10" fill="#353d43" stroke="#eeb64e" stroke-width="2"/><text text-anchor="middle" y="4" font-size="13" fill="#eeb64e">?</text></g><g class="ef-offline" transform="translate(200 28)"><circle r="10" fill="#353d43" stroke="#ec6664" stroke-width="2"/><path d="M-4-4l8 8m0-8-8 8" stroke="#ec6664" stroke-width="2"/></g></svg>`;
  // E20 has an equal-height magnet, upper circular bypass button and small
  // physical LED. All marks are read-only dashboard indicators; bypass is decorative.
  const EF_E20=`<svg class="ef-entry ef-entry-e20" viewBox="0 0 240 200" role="img" aria-label="eufy Entry Sensor E20 T90E0"><defs><linearGradient id="ef-entry-white"><stop stop-color="#d7dde0"/><stop offset=".2" stop-color="#f8faf9"/><stop offset=".68" stop-color="#f0f2f1"/><stop offset="1" stop-color="#bcc5c9"/></linearGradient></defs><rect class="ef-e20-main" x="58" y="23" width="61" height="158" rx="11" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M64 28V174" stroke="#fff" stroke-width="1.3"/><circle cx="88.5" cy="39" r="4.5" fill="#e5eaeb" stroke="#9aabb2" stroke-width="1.5"/><circle class="ef-e20-bypass" cx="88.5" cy="69" r="12" fill="#f0f3f2" stroke="#aab4b7" stroke-width="1"/><text x="88.5" y="160" text-anchor="middle" font-size="14" fill="#9da5a8">eufy</text><g class="ef-mag"><rect x="124" y="23" width="34" height="158" rx="9" fill="url(#ef-entry-white)" stroke="#a3adb2"/><path d="M129 29V174" stroke="#fff" stroke-width="1"/></g><path class="ef-closed" d="M119 101h5" stroke-width="2.5" stroke-linecap="round"/><g class="ef-open" fill="none" stroke-width="2.5" stroke-linecap="round"><path d="M121 101h10m5 0h10m5 0h10"/><circle class="ef-wave" cx="141" cy="101" r="9" style="transform-origin:141px 101px"/></g><g class="ef-low" transform="translate(205 170)"><rect x="-10" y="-6" width="18" height="12" rx="2" fill="none" stroke="#e95353" stroke-width="2"/><path d="M9-2h3v4H9M-7-3h3v6h-3z" fill="#e95353"/></g><g class="ef-unknown" transform="translate(205 28)"><circle r="10" fill="#353d43" stroke="#eeb64e" stroke-width="2"/><text text-anchor="middle" y="4" font-size="13" fill="#eeb64e">?</text></g><g class="ef-offline" transform="translate(205 28)"><circle r="10" fill="#353d43" stroke="#ec6664" stroke-width="2"/><path d="M-4-4l8 8m0-8-8 8" stroke="#ec6664" stroke-width="2"/></g><g class="ef-tamper-sign" transform="translate(205 65)" role="img"><title>Tamper</title><path d="M0-12L11 8H-11Z" fill="#353d43" stroke="currentColor" stroke-width="2"/><path class="ef-tamper-active" d="M0-5V1m0 3v1" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><text class="ef-tamper-unknown" text-anchor="middle" y="5" fill="currentColor" font-size="12">?</text><path class="ef-tamper-unavailable" d="M-4-2l8 8m0-8-8 8" stroke="currentColor" stroke-width="2"/></g></svg>`;
  const EF_E20_CSS=`.ef-tamper-sign,.ef-tamper-active,.ef-tamper-unknown,.ef-tamper-unavailable{opacity:0}.ef-tampered .ef-tamper-sign,.ef-tamper-missing .ef-tamper-sign,.ef-tamper-offline .ef-tamper-sign{opacity:1;color:#eeb64e}.ef-tampered .ef-tamper-sign{color:#ec6664}.ef-tampered .ef-tamper-active,.ef-tamper-missing .ef-tamper-unknown,.ef-tamper-offline .ef-tamper-unavailable{opacity:1}.ef-tamper-offline .ef-tamper-sign{color:#ec6664}.unknown .ef-entry-e20,.unavailable .ef-entry-e20{filter:none}.unknown .ef-e20-main,.unavailable .ef-e20-main{filter:grayscale(.7);opacity:.65}`;
  const EF_ENTRY_CSS = `.ef-mag{transition:transform .6s ease}.open .ef-mag,.left_open .ef-mag{transform:translateX(30px)}.ef-closed,.ef-open,.ef-low,.ef-unknown,.ef-offline{opacity:0}.closed .ef-closed{opacity:.9;stroke:var(--ds-ok)}.open .ef-open,.left_open .ef-open{opacity:1;stroke:var(--ds-c)}.open .ef-wave,.left_open .ef-wave{animation:efContact .9s ease-out infinite}.lowbat .ef-low{opacity:1}.unknown .ef-unknown,.unavailable .ef-offline{opacity:1}.unknown .ef-mag,.unavailable .ef-mag{opacity:.45;transform:translateX(15px)}.unknown .ef-entry,.unavailable .ef-entry{filter:grayscale(.7)}@keyframes efContact{from{transform:scale(1);opacity:.9}to{transform:scale(1.6);opacity:0}}.noanim .ef-entry *, .noanim .ef-entry{animation:none!important;transition:none!important}@media(prefers-reduced-motion:reduce){.ef-entry *,.ef-entry{animation:none!important;transition:none!important}}`;
  const SHELLY_CONTACT = {
  "shelly_door_window_1": ["Shelly Door/Window 1","legacy1","white"],
  "shelly_door_window_2": [
    "Shelly Door/Window 2",
    "legacy",
    "white"
  ],
  "shelly_blu_door_window_white": [
    "Shelly BLU Door/Window White",
    "basic",
    "white"
  ],
  "shelly_blu_door_window_black": [
    "Shelly BLU Door/Window Black",
    "basic",
    "black"
  ],
  "shelly_blu_door_window_brown": [
    "Shelly BLU Door/Window Brown",
    "basic",
    "brown"
  ],
  "shelly_blu_door_window_zb_white": [
    "Shelly BLU Door/Window ZB White",
    "zb",
    "white"
  ],
  "shelly_blu_door_window_zb_black": [
    "Shelly BLU Door/Window ZB Black",
    "zb",
    "black"
  ],
  "shelly_blu_door_window_zb_brown": [
    "Shelly BLU Door/Window ZB Brown",
    "zb",
    "brown"
  ],
  "shelly_blu_door_window_mini_zb_white": [
    "Shelly BLU Door/Window Mini ZB White",
    "mini",
    "white"
  ],
  "shelly_blu_door_window_mini_zb_black": [
    "Shelly BLU Door/Window Mini ZB Black",
    "mini",
    "black"
  ],
  "shelly_blu_door_window_outdoor_zb_ivory": [
    "Shelly BLU Door/Window Outdoor ZB Ivory",
    "outdoor",
    "ivory"
  ],
  "shelly_blu_door_window_outdoor_zb_black": [
    "Shelly BLU Door/Window Outdoor ZB Black",
    "outdoor",
    "black"
  ],
  "shelly_blu_door_window_outdoor_zb_mocha": [
    "Shelly BLU Door/Window Outdoor ZB Mocha",
    "outdoor",
    "mocha"
  ]
};

  const shellyContactArt=(model,view)=>{
    const [name,kind,finish]=SHELLY_CONTACT[model],side=view==='side';
    const colors={white:['#f3f4f5','#b9bec5','#a2a9b2'],black:['#292b30','#15171a','#454950'],brown:['#9c633b','#71401e','#b98657'],ivory:['#e4d9c2','#bdb097','#eee5d3'],mocha:['#c4a17b','#977957','#d6ba98']};
    const [body,edge,ink]=colors[finish],legacy=kind==='legacy'||kind==='legacy1',original=kind==='legacy1',mini=kind==='mini',outdoor=kind==='outdoor';
    const w=original?42:legacy?40:mini?91:outdoor?105:122,h=legacy?151:mini?105:outdoor?148:122,x=legacy?86:47,y=(190-h)/2;
    const magW=original?29:legacy?19:mini?23:outdoor?20:30,magH=original?96:legacy?95:mini?104:outdoor?111:122,mx=x+w+7,my=y+(h-magH)/2;
    const outline=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${outdoor?9:legacy?8:mini?9:5}" fill="${body}" stroke="${edge}"/><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="${outdoor?8:legacy?7:mini?8:4}" fill="none" stroke="#fff2"/>`;
    const texture=finish==='brown'?Array.from({length:14},(_,i)=>`<path d="M${x+5+i*(w-10)/14} ${y+5}q${i%2?4:-3} 35 0 ${h-10}" stroke="${edge}" opacity=".22" fill="none"/>`).join(''):outdoor?Array.from({length:22},(_,i)=>`<path d="M${x+5} ${y+8+i*(h-17)/22}h${w-10}" stroke="${edge}" opacity=".3"/>`).join(''):'';
    return `<svg class="shelly-art" data-view="${side?'side':'front'}" data-finish="${finish}" viewBox="0 0 240 200" role="img" aria-label="${name}"><ellipse cx="120" cy="184" rx="86" ry="7" fill="#0002"/>
     <g transform="${side?'matrix(.86 .045 0 .94 0 4)':'translate(0 0)'}">
      ${side?`<rect x="${x+13}" y="${y-4}" width="${w}" height="${h}" rx="8" fill="${edge}"/>`:''}
      ${outline(x,y,w,h)}${texture}
      ${legacy?`<circle cx="${x+w/2}" cy="${y+(original?h*.25:19)}" r="${original?2.6:2.2}" fill="${original?'#555b64':ink}"/>`:mini?`<circle cx="${x+18}" cy="${y+23}" r="4.5" fill="${edge}"/><circle cx="${x+w-18}" cy="${y+23}" r="4.5" fill="${edge}"/><rect x="${x+7}" y="${y+7}" width="${w-14}" height="${h-14}" rx="15" fill="none" stroke="${ink}" opacity=".4"/>`:outdoor?`<rect x="${x+18}" y="${y+29}" width="${w-36}" height="36" rx="12" fill="${body}" stroke="${edge}"/><circle cx="${x+w/2}" cy="${y+47}" r="9" fill="none" stroke="${edge}"/><path d="M${x+42} ${y+h-8}h21" stroke="${edge}" stroke-width="3" stroke-linecap="round"/>`:`<circle cx="${x+18}" cy="${y+21}" r="5.8" fill="#282b30"/><rect x="${x+w-30}" y="${y+11}" width="14" height="15" rx="2" fill="none" stroke="${ink}"/>`}
      <g class="shelly-mag">${side?`<rect x="${mx+12}" y="${my-4}" width="${magW}" height="${magH}" rx="4" fill="${edge}"/>`:''}${outline(mx,my,magW,magH)}</g>
     </g><path class="shelly-contact-cue" d="M104 188h32" stroke="var(--ds-ok)" stroke-width="3" stroke-linecap="round"/>
    </svg>`;
  };
  const sonoffStyle = `
    ha-card.compact:has(svg.sonoff){display:flex;flex-direction:column;padding:6px;box-sizing:border-box}
    ha-card.compact svg.sonoff{flex:1 1 125px;min-height:0;max-height:140px;width:100%;margin:3px auto}
    ha-card.compact:has(svg.sonoff) .head{flex:none;gap:3px}
    ha-card.compact:has(svg.sonoff) .title{font-size:12px;line-height:15px}
    ha-card.compact:has(svg.sonoff) .badge{font-size:10px;padding:1px 5px}
    ha-card.compact:has(svg.sonoff) .tiles{grid-template-columns:repeat(auto-fit,minmax(86px,1fr));margin-top:2px;gap:3px}
    ha-card.compact:has(svg.sonoff) .tile{padding:2px}
    ha-card.compact:has(svg.sonoff) .line{margin-top:1px}

    .sonoff .signal{opacity:0;transition:opacity .32s ease}
    .motion .sonoff .signal,.online .sonoff .signal{opacity:1}
    .sonoff .magnet{transition:transform .32s ease}
    .open .sonoff .magnet,.left_open .sonoff .magnet{transform:translateX(31px)}
    .unknown .sonoff .magnet,.unavailable .sonoff .magnet{visibility:hidden}
    .unknown .sonoff *,.unavailable .sonoff *,.noanim .sonoff *{transition:none}
    @media(prefers-reduced-motion:reduce){.sonoff *{transition:none!important}}
  `;
  const sonoffArt = (label, body) => `<svg class="sonoff" data-view="front" viewBox="0 0 240 200" role="img" aria-label="SONOFF ${label}">
    <defs>
      <linearGradient id="shell"><stop stop-color="#c6c7cb"/><stop offset=".04" stop-color="#e9e9ed"/><stop offset=".22" stop-color="#fcfcfe"/><stop offset=".62" stop-color="#f1f0f4"/><stop offset=".95" stop-color="#d6d6db"/><stop offset="1" stop-color="#babcc2"/></linearGradient>
      <linearGradient id="lip" x2="0" y2="1"><stop stop-color="#fff" stop-opacity=".9"/><stop offset=".15" stop-color="#fff" stop-opacity="0"/><stop offset=".7" stop-opacity="0"/><stop offset="1" stop-color="#424054" stop-opacity=".22"/></linearGradient>
      <radialGradient id="shade"><stop stop-color="#182231" stop-opacity=".31"/><stop offset="1" stop-color="#182231" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse cx="120" cy="178" rx="82" ry="9" fill="url(#shade)"/>${body}</svg>`;
  const contacts = {sonoff_snzb_04p:'SNZB-04P', sonoff_snzb_04pr2:'SNZB-04PR2', sonoff_snzt_04p:'SNZT-04P', sonoff_dw2_wi_fi:'DW2-Wi-Fi'};
  function contactFace(id) {
    const slim = id === 'SNZB-04PR2' || id === 'SNZT-04P';
    const block = (x,y,w,h,r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="url(#shell)" stroke="#bbbcc4" stroke-width=".65"/><rect x="${x+1}" y="${y+1}" width="${w-2}" height="${h-2}" rx="${r}" fill="url(#lip)"/>`;
    if (id === 'DW2-Wi-Fi') {
      return sonoffArt(id, block(48,17,71,161,6) + `
        <path d="M53 21v151m61-151v151" stroke="#fff" opacity=".56"/>
        <path d="M110 96h5" stroke="#bfc0c5"/>
        <circle cx="83.5" cy="145" r="1.8" fill="#bbbcc0"/><circle cx="83.5" cy="145" r="1" fill="#494a4f"/>
        <g class="magnet">${block(127,50,34,95,5)}
          <path d="M131 54v87m26-87v87" stroke="#fff" opacity=".5"/>
          <path d="M130 96h4" stroke="#bfc0c5"/>
        </g>`);
    }
    return sonoffArt(id, slim
      ? block(74,18,47,159,4) + `<path d="M75 27h45m-45 142h45" stroke="#cfcfd4"/><text x="97" y="142" font-size="6" fill="#bbbcc3" text-anchor="middle">SONOFF</text><g class="magnet">${block(132,18,23,51,3)}<path d="M133 23h21m-21 41h21" stroke="#c9c9cd"/></g>`
      : block(44,26,93,151,9) + `<path d="M49 30h83M49 173h83" stroke="#fff"/><path d="M114 100h7" stroke="#b5b6bb" stroke-linecap="round"/><g class="magnet">${block(147,62,34,79,4)}<path d="M150 100h6" stroke="#cbccd1"/></g>`);
  }
  function observation(c,id,state) {
    if (!contacts[c.model] || !state) return state;
    if (!/^binary_sensor[.][a-z0-9_]+$/.test(id)) return null;
    return ['unknown','unavailable','on','off'].includes(state.state) ? state : {...state, state:'unknown'};
  }
  // Storefront pack codes from the prototype share one model option.
  const packIds = {
    sonoff_6920075740646: 'sonoff_snzb_04p',
    sonoff_6920075743654: 'sonoff_snzb_04p',
    sonoff_6979033600140: 'sonoff_snzb_04pr2',
    sonoff_6979033600225: 'sonoff_snzb_04pr2',
    sonoff_6979033601260: 'sonoff_snzt_04p',
    sonoff_6920075775891: 'sonoff_dw2_wi_fi'
  };
  const normalizeModel = c => c && Object.prototype.hasOwnProperty.call(packIds, c.model)
    ? { ...c, model: packIds[c.model] } : c;

  const isSS=m=>SS.has(m,'entry'),isHue=m=>HD.has(m,'contact'),isAbode=m=>ABODE.opts('door').some(x=>x.value===m);
  const aqContacts={
    aqara_mccgq11lm_white:{label:'Aqara MCCGQ11LM',platform:'mqtt'},
    aqara_p2_white:{label:'Aqara P2',platform:'matter'}
  };
  const tapoContact={label:'Tapo T110',platform:'tplink'};
  const manualContact=m=>m==='tapo_t110_white'?tapoContact:Object.hasOwn(aqContacts,m)?aqContacts[m]:null;
  const contactVisibility=typeof IntersectionObserver==='undefined'?null:new IntersectionObserver(entries=>{
    for(const e of entries)e.target.toggleAttribute('contact-offscreen',!e.isIntersecting);
  });
  const contactFront=m=>{
    const p2=m.platform==='matter';
    return `<svg class="aq-contact" viewBox="0 0 240 190" role="img" aria-label="${m.label}" data-view="front">
      <defs>
        <linearGradient id="aq-shell"><stop stop-color="#c4c8cc"/><stop offset=".18" stop-color="#f4f5f6"/><stop offset=".5" stop-color="#fff"/><stop offset=".82" stop-color="#f5f5f6"/><stop offset="1" stop-color="#c5c8cc"/></linearGradient>
        <linearGradient id="aq-cap" x2="0" y2="1"><stop stop-color="#90949b" stop-opacity=".35"/><stop offset=".18" stop-color="#fff" stop-opacity=".05"/><stop offset=".85" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#90949b" stop-opacity=".3"/></linearGradient>
      </defs>
      <g fill="url(#aq-shell)" stroke="#b5b8bd" stroke-width=".8">
      ${m===tapoContact?`
        <g class="t110-shell">
          <path d="M70 17Q85 11 101 11V161Q85 161 70 155Z"/>
          <path d="M106 11Q140 10 170 17V155Q139 162 106 161Z"/>
          <path d="M70 17Q120 4 170 17V155Q120 168 70 155Z" fill="url(#aq-cap)" stroke="none"/>
          <path d="M101 30l-3 3v106l3 3m5 -112l3 3v106l-3 3" fill="none" stroke="#c7cacf"/>
          <text transform="translate(134 86) rotate(90)" text-anchor="middle" fill="#999ea4" stroke="none" font-size="18">tapo</text>
          <circle cx="138" cy="132" r="1.2" fill="#70747a" stroke="none"/>
        </g>`:p2?`
        <rect x="76" y="10" width="44" height="154" rx="22"/>
        <rect x="76" y="10" width="44" height="154" rx="22" fill="url(#aq-cap)"/>
        <rect x="149" y="81" width="23" height="72" rx="11.5"/>
        <rect x="149" y="81" width="23" height="72" rx="11.5" fill="url(#aq-cap)"/>
        <circle cx="89" cy="137" r="9.5" fill="#f5f5f5"/><circle cx="89" cy="118" r="1" fill="#aaa"/>`:`
        <rect x="55" y="20" width="77" height="144" rx="20"/>
        <rect x="58" y="21" width="71" height="140" rx="18" fill="#fafafb"/>
        <rect x="153" y="47" width="38" height="90" rx="13"/>
        <rect x="155" y="48" width="34" height="86" rx="11" fill="#fafafb"/>
        <circle cx="94" cy="121" r="1.15" fill="#aaa"/>
        <path d="M129 92h3m21 0h2" stroke="#999"/>`}
      </g>
      <path class="aq-report" d="M96 178h48" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
    </svg>`;
  };
  const contactCss=`
    :host([contact-offscreen]) .aq-report{animation-play-state:paused!important}
    .unknown .aq-report,.unavailable .aq-report{display:none}
    .open .aq-report{stroke-dasharray:18 12}
    @keyframes aq-report-pulse{50%{opacity:.35}}
    @media(prefers-reduced-motion:no-preference){.open:not(.noanim) .aq-report{animation:aq-report-pulse 2.4s ease-in-out infinite}}
  `;
  const namedContact=c=>!!manualContact(c.model)||efEntry(c.model)||Object.hasOwn(SHELLY_CONTACT,c.model)||!!waveDoor(c)||Object.hasOwn(contacts,c.model)||isSS(c.model)||isHue(c.model)||isAbode(c.model);
  const nativeOptions=()=>[
    ...Object.entries(aqContacts).map(([value,m])=>({value,label:m.label+" · White"})),
    {value:EUFY_ENTRY,label:'eufy Entry Sensor T8900 (white)'},{value:EUFY_ENTRY_E20,label:'eufy Entry Sensor E20 T90E0 (white)'},
    ...Object.entries(SHELLY_CONTACT).map(([value,p])=>({value,label:p[0]})),
    ...Object.entries(WAVE_DOOR).map(([value,p])=>({value,label:'Shelly '+p.label})),
    ...Object.entries(contacts).map(([value,label])=>({value,label:'SONOFF '+label})),...SS.options('entry'),...HD.options('contact'),...ABODE.opts('door'),
    {value:'tapo_t110_white',label:'Tapo T110 · White'}
  ];
  const contactConfig=input=>{
    const c=normalizeModel(input);
    if(!namedContact(c))return ABODE.m(c)?{...c,model:'front_door'}:c;
    if(isAbode(c.model)){const out=ABODE.config(c);if(selectedDevices(c).length>1)out.entity=false;return out;}
    const out=Object.fromEntries(Object.entries(c).filter(([k])=>['type','model','name','device','entity','entity_battery','entity_tamper','entity_illuminance','entity_tilt','view','compact','language','locale','animations','illustration_size','transparent','tile_background','tile_order','labels','show_status','show_battery','show_since','open_alert_minutes','battery_low'].includes(k)));
    if(manualContact(c.model)){
      for(const k of ['layout','grid_options','title_layout'])if(Object.hasOwn(c,k))out[k]=c[k];
      delete out.entity_battery;
      out.show_battery=false;
      out.open_alert_minutes=0;
    }
    if(!waveDoor(c)){delete out.entity_illuminance;delete out.entity_tilt;}if(c.model!==EUFY_ENTRY_E20)delete out.entity_tamper;return out;
  };
  const selectedDevices=c=>Array.isArray(c.device)?c.device:c.device?[c.device]:[];
  const nativeRead=(self,id,domain)=>{
    if(typeof id!=='string'||!domain.some(d=>id.startsWith(d+'.')))return null;
    const c=self._c,ids=selectedDevices(c),entry=self._hass?.entities?.[id];
    if(ids.length>1||entry&&ids.length===1&&entry.device_id!==ids[0])return null;
    const profile=manualContact(c.model);
    if(profile){
      const s=self._st(id);
      if(profile===tapoContact&&(typeof s?.state!=="string"||s?.restored||s?.attributes?.restored||s?.assumed_state||s?.attributes?.unit_of_measurement||
        (entry?.translation_key&&entry.translation_key!=='is_open')||
        (ids.length&&!entry)||(entry?.device_id&&self._hass?.devices?.[entry.device_id]?.model&&
          !/^T110(?:\s*\(EU\))?$/i.test(self._hass.devices[entry.device_id].model))))return null;
      if(!/^binary_sensor\.[a-z0-9_]+$/.test(id)||s?.entity_id!==id||s.attributes?.assumed_state||
        s.attributes?.device_class!=='door'||(entry?.platform&&entry.platform!==profile.platform))return null;
    }
    if(entry&&isSS(c.model)&&entry.platform&&entry.platform!=='simplisafe')return null;
    if(entry&&isHue(c.model)&&entry.platform&&entry.platform!=='hue')return null;
    return self._st(id);
  };
  const validNativeContact=(c,s)=>{
    if(!s)return false;
    if(isSS(c.model))return !!SS.binary(s,'door');
    if(isHue(c.model))return !!HD.binary(s,'door','window','opening','garage_door');
    const dc=s.attributes?.device_class;
    if(dc&&!['door','window','opening','garage_door'].includes(dc))return false;
    return /^(on|off)$/.test(String(s.state))||(efEntry(c.model)&&/^(open|opened|closed|true|false)$/i.test(String(s.state)));
  };
  const strictBattery=(c,s,id)=>{
    if(!s)return {bat:NaN,bin:false,low:false};
    if(isSS(c.model))s=SS.battery(s);
    else if(isHue(c.model))s=HD.battery(s);
    if(!s)return {bat:NaN,bin:false,low:false};
    const dc=s.attributes?.device_class,raw=String(s.state??'').trim();
    if(dc&&dc!=='battery')return {bat:NaN,bin:false,low:false};
    if(/^binary_sensor\./.test(id)&&/^(on|off|true|false|low|normal)$/i.test(raw))return {bat:NaN,bin:true,low:/^(on|true|low)$/i.test(raw)};
    const v=/^\d+(?:[.,]\d+)?$/.test(raw)?Number(raw.replace(',','.')):NaN,bat=/^sensor\./.test(id)&&s.attributes?.unit_of_measurement==='%'&&v>=0&&v<=100?v:NaN;
    return {bat,bin:false,low:Number.isFinite(bat)&&bat<Number(c.battery_low)};
  };
  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['since', 'mdi:clock-outline', 'show_since']];

  class ApplianceDoorSensorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static deviceRules(c={}) {
      if (manualContact(c.model)) return {};
      if (isAbode(c.model)) return ABODE.rules(c);
      if (namedContact(c)) return selectedDevices(c).length>1?{}:{entity:'binary_sensor@door+one;binary_sensor@window+one;binary_sensor@opening+one;binary_sensor@garage_door+one',entity_battery:'binary_sensor@battery+one;sensor@battery+one'};
      return {
        _: 'battery', entity: 'binary_sensor@door;binary_sensor@window;binary_sensor@garage_door;binary_sensor@opening;binary_sensor:contact',
      };
    }
    get _config() { return this._c; } // nom standard lu par card-mod
    static getConfigElement() { return document.createElement(TAG + '-editor'); }
    static getStubConfig(hass) {
      const ids = Object.keys((hass && hass.states) || {}), dc = (i) => (hass.states[i].attributes || {}).device_class;
      const door = ids.find((i) => i.startsWith('binary_sensor.') && ['door', 'opening', 'window', 'garage_door'].includes(dc(i))) || '';
      const dev = door.split('.')[1]?.replace(/_(door|contact|opening|window)$/, '') || '\u0000';
      return { entity: door, entity_battery: ids.find((i) => i.startsWith('sensor.') && dc(i) === 'battery' && i.includes(dev)) || '' };
    }
    setConfig(c) {
      if (window.applianceSize) window.applianceSize(this, c);
      if (!c || typeof c !== 'object' || (!c.entity && !(c.device && c.device.length))) throw new Error('entity is required');
      this._c = contactConfig({ model: 'front_door', open_alert_minutes: 5, battery_low: 20, show_status: true, show_battery: true, show_since: true, ...c });
      this._watchContact();
      this._built = false;
      if (this._hass) this._render();
    }
    // modèle courant : pose les dimensions de l'ouverture avant tout dessin (G est partagé par toutes les cartes de la page)
    // capteurs d'ouverture : le principal (entity), puis les supplémentaires (entities : « binary_sensor.x » ou { entity, name }), sans doublon
    _sensors() {
      const side = (v) => (/^(left|right)$/.test(v) ? v : '');
      const c = this._c, out = [{ id: c.entity, name: '', side: side(c.side) }], seen = new Set([c.entity]);
      if(namedContact(c))return out;
      (Array.isArray(c.entities) ? c.entities : []).forEach((x) => {
        const id = typeof x === 'string' ? x : x && x.entity;
        if (id && typeof id === 'string' && !seen.has(id)) { seen.add(id); out.push({ id, name: (x && x.name) || '', side: side(x && x.side) }); }
      });
      return out;
    }
    // vantaux surveillés d'un modèle à deux vantaux : le capteur principal sans côté compte pour le droit dès qu'un autre a un côté
    _sided(sensors) { const M = MODELS[this._c.model] || {}; return !!(M.slide || M.double) && sensors.some((x) => x.side); }
    _sideOf(x, i) { return x.side || (i ? '' : 'right'); }
    _watched() { const l = this._sensors(), s = this._sided(l), has = (d) => l.some((x, i) => this._sideOf(x, i) === d); return { left: s && has('left'), right: !s || has('right') }; }
    _use() { const M = MODELS[this._c.model] || MODELS.front_door; const p = (M.pitch || 0) * Math.PI / 180; G.ow = M.ow; G.oh = M.oh; G.cp = Math.cos(p); G.sp = Math.sin(p); const v = (M.view || TH) * Math.PI / 180; G.ct = Math.cos(v); G.st = Math.sin(v); return M; }
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch || namedContact(this._c||{})) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    // animation coupée en cours : on oublie la cible pour que le prochain rendu reprenne le mouvement depuis l'angle atteint
    connectedCallback() { this._watchContact(); }
    _watchContact() {
      if(this.isConnected&&manualContact(this._c?.model))contactVisibility?.observe(this);
      else { contactVisibility?.unobserve(this);this.removeAttribute('contact-offscreen'); }
    }
    disconnectedCallback() { contactVisibility?.unobserve(this); cancelAnimationFrame(this._raf); this._raf = null; this._tgt = null; }

    _lang() { return window.applianceLang(T, this._c, this._hass); }
    _t(k) { return (T[this._lang()] || {})[k] ?? T.en[k] ?? k; }
    _l(k) { const L = this._c && this._c.labels; return L && L[k] != null && L[k] !== '' ? String(L[k]) : this._t(k); }
    _st(id) { return id && this._hass.states[id]; }
    _ok(s) { return !!s && !/^(unavailable|unknown)$/i.test(String(s.state)); }
    _more(id) { if (id) this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId: id }, bubbles: true, composed: true })); }
    _dur(s) {
      const t = s && Date.parse(s.last_changed); if (!t) return '--';
      const sec = Math.max(0, (Date.now() - t) / 1000);
      const [n, u] = sec < 60 ? [sec, 'second'] : sec < 3600 ? [sec / 60, 'minute'] : sec < 86400 ? [sec / 3600, 'hour'] : [sec / 86400, 'day'];
      try { return new Intl.NumberFormat(window.applianceLocale(this._c, this._hass, true), { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 }).format(Math.floor(n)); }
      catch (e) { return `${Math.floor(n)} ${u[0]}`; }
    }

    _title() { const m = this._c.model; return this._c.name || manualContact(m)?.label || (Object.hasOwn(SHELLY_CONTACT,m)?SHELLY_CONTACT[m][0]:waveDoor(this._c)?'Shelly '+waveDoor(this._c).label:Object.hasOwn(contacts,m)?'SONOFF '+contacts[m]:isSS(m)?SS.name(m):isHue(m)?HD.name(m):m === EUFY_ENTRY ? 'eufy Entry Sensor T8900' : m===EUFY_ENTRY_E20 ? 'eufy Entry Sensor E20 T90E0' : USP.has(m) ? USP.title(m) : this._t((MODELS[m] || MODELS.front_door).nameKey)); }

    _build() {
      const M = this._use(), root = this.shadowRoot || this.attachShadow({ mode: 'open' }), ring = RINGS[this._c.model], eufy = efEntry(this._c.model), e20=this._c.model===EUFY_ENTRY_E20,wd=waveDoor(this._c);
      root.innerHTML = `<style>${CSS}${manualContact(this._c.model)?contactCss:""}${ring ? RING_CSS : ''}${eufy ? EF_ENTRY_CSS : ''}${e20?EF_E20_CSS:''}${wd?WAVE_DOOR_CSS:''}${Object.hasOwn(contacts,this._c.model)?sonoffStyle:''}${isSS(this._c.model)?SS.css:''}${isHue(this._c.model)?HD.css:''}</style><ha-card>
        <div class="head"><div class="title" id="dstitle"></div><div class="badge" id="dsbadge"></div></div>
        ${manualContact(this._c.model)?contactFront(manualContact(this._c.model)):eufy ? (e20?EF_E20:EF_ENTRY) : Object.hasOwn(SHELLY_CONTACT,this._c.model)?shellyContactArt(this._c.model,this._c.view):wd?waveDoorArt(wd,this._title()):Object.hasOwn(contacts,this._c.model)?contactFace(contacts[this._c.model]):isSS(this._c.model)?SS.svg(this._c.model):isHue(this._c.model)?HD.svg(this._c.model):USP.has(this._c.model) ? USP.svg(this._title()) : ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : `<svg viewBox="0 0 240 200" role="img" aria-label="${(this._c.name || this._t(M.nameKey)).replace(/"/g, '')}">${defs(M)}
          <ellipse class="halo" cx="120" cy="96" rx="116" ry="100"/>${M.floor ? '<ellipse cx="120" cy="184" rx="86" ry="6" fill="#000" fill-opacity=".28"/>' : ''}
          ${M.roof ? `<g>${roofTiles(M)}</g>` : ''}<g id="dsscene"></g><g>${frame(M, this._watched())}</g>${M.roof ? '<g id="dsfront" clip-path="url(#dsfclip)" opacity=".999"></g>' : ''}${RAIN_MODELS.includes(this._c.model) ? `<g class="rain" id="dsrain">${RAIN}</g>` : ''}</svg>`}
        <div class="chips" id="dschips"></div>${wd?'<div class="wave-door-extra"><span id="wdlux"></span><span id="wdtilt"></span></div>':''}
        <div class="alert" id="dsalert"><ha-icon icon="mdi:clock-alert-outline"></ha-icon><span></span></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      if(namedContact(this._c))root.querySelector('svg').addEventListener('click',()=>this._more(this._c.entity));else window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ battery: this._c.entity_battery, since: this._sinceId || this._c.entity }[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._scene = root.getElementById('dsscene'); this._built = true; this._a = null; this._tgt = null;
    }

    // anime le battant vers l'angle cible (0 fermé → 1 ouvert) ; sans animation il saute directement.
    // tb : cible du vantail gauche d'une porte coulissante, both : ce vantail est surveillé ; tt : battant basculé (0 ou 1)
    _swing(target, tb = 0, both = false, tt = 0) {
      if (!this._scene) return; // Ring: moved by the CSS
      // même cible (atteinte ou en cours d'animation) : rien à refaire, la scène n'est pas reconstruite à chaque rendu
      const key = `${target}|${tb}|${both}|${tt}`;
      if (this._tgt === key && this._a != null) return;
      this._tgt = key;
      const draw = () => { const M = this._use(), f = this._root.getElementById('dsfront'); this._scene.innerHTML = scene(this._a, M, this._b, M.double ? this._watched() : both, this._tip); if (f) f.innerHTML = roofSash(this._a, M); };
      cancelAnimationFrame(this._raf);
      if (this._a == null || this._c.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches) { this._a = target; this._b = tb; this._tip = tt; draw(); return; }
      const from = this._a, fb = this._b || 0, ft = this._tip || 0, t0 = performance.now(), dur = 900, ease = (x) => (x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), a = from + (target - from) * ease(k), b = fb + (tb - fb) * ease(k), t = ft + (tt - ft) * ease(k);
        if (a !== this._a || b !== this._b || t !== this._tip || k === 1) { this._a = a; this._b = b; this._tip = t; draw(); } // angle inchangé : pas de redessin
        if (k < 1) this._raf = requestAnimationFrame(step); else this._raf = null;
      };
      this._raf = requestAnimationFrame(step);
    }

    // entity_tilt (#1249) : angle en degrés (au-dessus de tilt_threshold, 2 par défaut, signe ignoré), binary_sensor ou état texte ; mêmes règles que la carte window
    _tilted() {
      const c = this._c, s = TILT_MODELS.includes(c.model) ? this._st(c.entity_tilt) : null;
      if (!this._ok(s)) return false;
      if (/^(tilted|tilt|gekippt|on|true)$/i.test(s.state)) return true;
      const n = window.applianceNum(s), th = c.tilt_threshold == null || c.tilt_threshold === '' ? NaN : Number(c.tilt_threshold);
      return !isNaN(n) && Math.abs(n) > (th >= 0 ? th : 2);
    }

    _render() {
      if(isAbode(this._c.model))return ABODE.render(this,k=>this._t(k));
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card,native=namedContact(c),wd=waveDoor(c),sensors=this._sensors().map(x=>({...x,st:native?nativeRead(this,x.id,['binary_sensor']):this._st(x.id)})),e20=c.model===EUFY_ENTRY_E20;
      const validContact=x=>native?validNativeContact(c,x.st):this._ok(x.st);
      const openOf = (x) => validContact(x) && /^(on|open|opened|true)$/.test(String(x.st.state).toLowerCase());
      const aliveL = sensors.filter(validContact), openL = sensors.filter(openOf);
      const alive = aliveL.length > 0, isOpen = openL.length > 0;
      // ouverte dès qu'un capteur l'est : la durée est celle du capteur ouvert depuis le plus longtemps ; fermée : celle du dernier changement
      const when = (x) => Date.parse(x.st && x.st.last_changed) || 0;
      const pick = isOpen ? openL.reduce((a, x) => (when(x) < when(a) ? x : a)) : (aliveL.length ? aliveL.reduce((a, x) => (when(x) > when(a) ? x : a)) : sensors[0]);
      const s = pick.st, raw = alive ? '' : String((sensors[0].st && sensors[0].st.state) || 'unavailable').toLowerCase();
      this._sinceId = pick.id;
      const mins = isOpen&&(!native||when(pick)>0) ? (Date.now() - when(pick)) / 60000 : 0;
      const left = isOpen && Number(c.open_alert_minutes) > 0 && mins >= Number(c.open_alert_minutes);
      const st = !alive ? (raw === 'unknown' || (efEntry(c.model)||Object.hasOwn(contacts,c.model))&&raw!=='unavailable' ? 'unknown' : 'unavailable') : left ? 'left_open' : isOpen ? 'open' : 'closed';
      // basculée : le contact doit être ouvert (celui du vantail droit quand chaque vantail a le sien) ; les alertes de durée et de pluie restent
      const sided = this._sided(sensors), sideOf = this._sideOf, leaf = (d) => sensors.some((x, i) => sideOf(x, i) === d && openOf(x));
      const tip = this._tilted() && (sided ? leaf('right') : isOpen), tilted = tip && !(sided && leaf('left'));
      // batterie : % (sensor) ou binary_sensor « pile faible »
      const bS=native?nativeRead(this,c.entity_battery,['sensor','binary_sensor']):this._st(c.entity_battery);
      const B=native?strictBattery(c,bS,c.entity_battery):null,bin=native?B.bin:!!bS&&/^binary_sensor\./.test(c.entity_battery),checkedBat=native?B.bat:!bin&&this._ok(bS)?parseFloat(String(bS.state).replace(',','.')):NaN,binKnown=native?B.bin:bin&&this._ok(bS);
      const low=native?B.low:bin?this._ok(bS)&&/^(on|true|low)$/i.test(bS.state):isFinite(checkedBat)&&checkedBat<Number(c.battery_low);
      // pluie : binary_sensor, capteur (> 0) ou météo ; fenêtre ouverte sous la pluie : alerte sans attendre
      const rS = RAIN_MODELS.includes(c.model) ? this._st(c.entity_rain) : null, rv = rS ? String(rS.state).toLowerCase() : '';
      const rain = !!rS && (/^(on|true|wet)$/.test(rv) || /rain|pour|hail/.test(rv) || parseFloat(rv) > 0), wet = rain && isOpen;
      const ts=e20?nativeRead(this,c.entity_tamper,['binary_sensor']):null,tamper=ts&&(!ts.attributes?.device_class||ts.attributes.device_class==='tamper')?ts:null;
      const tamperClass=e20&&c.entity_tamper?(tamper?.state==='on'?' ef-tampered':!tamper||tamper.state==='unavailable'?' ef-tamper-offline':tamper.state!=='off'?' ef-tamper-missing':''):'';
      if(e20){const title=r.querySelector('.ef-tamper-sign title');if(title)title.textContent=window.applianceEditorLabel(RK.label('entity_tamper'),this._hass);}
      card.className = `${st}${tilted ? ' tilted' : ''}${tamperClass}${native?' native-contact':''}${(manualContact(c.model)||Object.hasOwn(SHELLY_CONTACT,c.model)||wd)&&c.compact?' shelly-compact':''}${Object.hasOwn(contacts,c.model)&&c.compact?' compact':''}${rain ? ' raining' : ''}${wet ? ' rain_open' : ''}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      if(wd){const lux=waveDoorMeasure(nativeRead(this,c.entity_illuminance,['sensor']),'illuminance',['lx'],0,1000000),tilt=waveDoorMeasure(nativeRead(this,c.entity_tilt,['sensor']),'angle',['°'],0,180);r.getElementById('wdlux').textContent=Number.isFinite(lux)?Math.round(lux)+' lx':'';r.getElementById('wdtilt').textContent=Number.isFinite(tilt)?Math.round(tilt)+'°':'';}
      r.getElementById('dstitle').textContent = this._title();
      const badge = r.getElementById('dsbadge'); badge.textContent = this._t(tilted ? 'tilted' : st==='unknown'&&(manualContact(c.model)||Object.hasOwn(contacts,c.model))?'reported_unknown':st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('dsalert'); al.classList.toggle('on', left || wet); al.classList.toggle('off', !(Number(c.open_alert_minutes) > 0) && !rS); // hauteur réservée : la tuile ne change plus de taille à l'alerte
      al.querySelector('ha-icon').setAttribute('icon', wet ? 'mdi:weather-pouring' : 'mdi:clock-alert-outline');
      al.querySelector('span').textContent = wet ? this._t('rain_open') : left ? this._t('open_for').replace('{time}', this._dur(s)) : '';
      // porte coulissante avec côtés : chaque capteur fait glisser son vantail (le principal sans côté : le droit) ; les capteurs sans côté ne bougent rien.
      // sans aucun côté : le vantail droit s'ouvre dès qu'un capteur est ouvert
      // fenêtre à deux vantaux : pareil, mais sans aucun côté les deux s'ouvrent ensemble
      const double = !!(MODELS[c.model] || {}).double;
      r.querySelectorAll('.led').forEach((el) => el.classList.toggle('shut', sided && double && isOpen && !leaf(el.dataset.leaf))); // voyant vert sur le vantail resté fermé
      if (native) { /* Native CSS follows the mapped contact. */ }
      else if (USP.has(c.model)) USP.draw(this, [...sensors.map((x) => [x.id, 'contact']), [c.entity_battery, 'battery'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])]);
      else if (sided) this._swing(leaf('right') && !tip ? 1 : 0, leaf('left') ? 1 : 0, sensors.some((x, i) => sideOf(x, i) === 'left'), tip ? 1 : 0);
      else this._swing(isOpen && !tip ? 1 : 0, double && isOpen && !tip ? 1 : 0, false, tip ? 1 : 0);
      if (RINGS[c.model]) window.applianceMarks(r.querySelector('.marks'), this._hass, [['link', c.entity], ['battery', c.entity_battery, RK.battery(this._hass, c)], ['tamper', c.entity_tamper], ['bypass', c.entity_bypass], ['tone', c.entity_chirp], ['comm', c.entity_info]]);
      // pastilles : une par capteur dès qu'il y en a plusieurs
      const chips = r.getElementById('dschips'), many = sensors.length > 1;
      const key = many ? sensors.map((x) => `${x.id}|${openOf(x) ? 1 : this._ok(x.st) ? 0 : 2}|${x.name || (x.st && x.st.attributes && x.st.attributes.friendly_name) || x.id}`).join(';') : '';
      if (chips.dataset.k !== key) {
        chips.dataset.k = key;
        chips.replaceChildren(...(many ? sensors.map((x) => {
          const el = document.createElement('div'), nm = x.name || (x.st && x.st.attributes && x.st.attributes.friendly_name) || x.id;
          el.className = `chip${openOf(x) ? ' open' : this._ok(x.st) ? '' : ' na'}`; el.title = nm;
          el.appendChild(document.createElement('i')); const sp = document.createElement('span'); sp.textContent = nm; el.appendChild(sp);
          el.addEventListener('click', () => this._more(x.id)); return el;
        }) : []));
      }

      const V = {
        battery: [c.entity_battery, isFinite(checkedBat) ? String(Math.round(checkedBat)) : (native ? binKnown : this._ok(bS)) ? this._t(low ? 'low' : 'ok') : '--', isFinite(checkedBat) ? '%' : '', low ? 'bad' : ''],
        since: [native && !alive ? '' : pick.id, this._dur(s), '', ''],
      };
      r.querySelector('.tile[data-k="battery"] ha-icon').setAttribute('icon', low ? 'mdi:battery-alert' : 'mdi:battery');
      TILES.forEach(([k, , opt]) => {
        const el = r.querySelector(`.tile[data-k="${k}"]`), [show, val, unit, cls] = V[k];
        el.classList.toggle('hide', !show || c[opt] === false); el.classList.toggle('bad', cls === 'bad');
        el.querySelector('.lbl').textContent = k === 'since' ? this._l(isOpen ? 'open_since' : 'closed_since') : this._l(k);
        const small = document.createElement('small'); small.textContent = unit; el.querySelector('.v').replaceChildren(String(val), small);
      });
    }
  }
  customElements.define(TAG, ApplianceDoorSensorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceDoorSensorCardEditor extends HTMLElement {
    setConfig(c) { this._c = contactConfig(c); this._draw(); }
    set hass(h) { this._hass = h; if (this._form) this._form.hass = h; }
    // capteurs supplémentaires, toujours sous la forme { entity, … }
    _extra() { return (Array.isArray(this._c.entities) ? this._c.entities : []).map((x) => (typeof x === 'string' ? { entity: x } : x)).filter((x) => x && x.entity); }
    _draw() {
      if (!this._form) {
        this._form = document.createElement('ha-form');
        this._form.addEventListener('value-changed', (e) => {
          // les champs « vantail » (side:<entité>) et la liste d'ids redeviennent entities : « binary_sensor.x » ou { entity, name, side }
          const v = { ...e.detail.value }, old = new Map(this._extra().map((x) => [x.entity, x])), sides = {};
          Object.keys(v).filter((k) => k.startsWith('side:')).forEach((k) => { sides[k.slice(5)] = v[k]; delete v[k]; });
          if (Array.isArray(v.entities)) v.entities = v.entities.map((id) => {
            const o = { ...old.get(id), entity: id };
            if (id in sides) { if (sides[id]) o.side = sides[id]; else delete o.side; }
            return Object.keys(o).length > 1 ? o : id;
          });
          if (!v.side) delete v.side;
          const previous=this._c.model;this._c=contactConfig(v);if(previous!==this._c.model)this._draw();
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      const extra = this._extra(), double = !!(MODELS[this._c.model] || {}).double, slide = double || this._c.model === 'sliding_door';
      const leafSel = { select: { mode: 'dropdown', options: [{ value: 'left', label: tr.leaf_left }, { value: 'right', label: tr.leaf_right }] } };
      this._form.data = { ...this._c, ...(this._c.entities ? { entities: extra.map((x) => x.entity) } : {}), ...(slide ? Object.fromEntries(extra.map((x) => [`side:${x.entity}`, x.side])) : {}) };
      this._form.schema = [
        ...(manualContact(this._c.model)?[]:[{ name: 'device', selector: { device: { multiple: !namedContact(this._c) } } }]),
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'front_door', label: tr.model_front_door }, { value: 'service_door', label: tr.model_service_door }, { value: 'interior_door', label: tr.model_interior_door }, { value: 'wooden_door', label: tr.model_wooden_door }, { value: 'sliding_door', label: tr.model_sliding_door }, { value: 'window', label: tr.model_window }, { value: 'double_window', label: tr.model_double_window }, { value: 'wooden_double_window', label: tr.model_wooden_double_window }, { value: 'roof_window', label: tr.model_roof_window }, ...USP.options('unifi_entry', 'unifi_entry_recessed', 'unifi_sense'), ...RK.models(RINGS), ...nativeOptions()] } } },
        ...(namedContact(this._c)?[
          ...(Object.hasOwn(SHELLY_CONTACT,this._c.model)?[{name:'view',selector:{select:{mode:'dropdown',options:['front','side'].map(value=>({value,label:tr['v_'+value]}))}}}]:[]),
          ...(manualContact(this._c.model)||Object.hasOwn(SHELLY_CONTACT,this._c.model)||waveDoor(this._c)||Object.hasOwn(contacts,this._c.model)?[{name:'compact',selector:{boolean:{}}}]:[]),
          {name:'entity',required:true,selector:{entity:{domain:'binary_sensor'}}},
          ...(!manualContact(this._c.model)&&!isAbode(this._c.model)?[{name:'entity_battery',selector:{entity:{domain:['sensor','binary_sensor']}}},{name:'battery_low',selector:{number:{min:1,max:100,step:1,mode:'box',unit_of_measurement:'%'}}},{name:'open_alert_minutes',selector:{number:{min:0,max:1440,step:1,mode:'box',unit_of_measurement:'min'}}}]:[]),
          ...(this._c.model===EUFY_ENTRY_E20?RK.fields('tamper'):[]),
          ...(waveDoor(this._c)?[{name:'entity_illuminance',selector:{entity:{domain:'sensor',device_class:'illuminance'}}},{name:'entity_tilt',selector:{entity:{domain:'sensor'}}}]:[]),
          {name:'labels',selector:{object:{}}},{name:'illustration_size',selector:{number:{min:30,max:300,step:5,mode:'slider',unit_of_measurement:'%'}}},{name:'transparent',selector:{boolean:{}}},window.applianceLanguageField(T),
          {type:'grid',name:'',schema:[bool('show_status'),...(manualContact(this._c.model)?[]:[bool('show_battery')]),bool('show_since'),bool('animations')]},
        ]:[
        ...RK.finish(RINGS, this._c),
        { name: 'entity', required: true, selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entities', selector: { entity: { domain: 'binary_sensor', multiple: true } } },
        // porte coulissante à plusieurs capteurs, fenêtre à deux vantaux : le vantail que surveille chacun
        ...(slide && (extra.length || double) ? [{ name: 'side', selector: leafSel }, ...extra.map((x) => ({ name: `side:${x.entity}`, selector: leafSel }))] : []),
        { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ...(RINGS[this._c.model] ? RK.fields('tamper bypass chirp info') : this._c.model===EUFY_ENTRY_E20?RK.fields('tamper'):[]),
        { name: 'open_alert_minutes', default: 5, selector: { number: { min: 0, max: 1440, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
        ...(RAIN_MODELS.includes(this._c.model) ? [{ name: 'entity_rain', selector: { entity: { domain: ['binary_sensor', 'sensor', 'weather', 'input_boolean'] } } }] : []),
        ...(TILT_MODELS.includes(this._c.model) ? [{ name: 'entity_tilt', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
          ...(this._c.entity_tilt ? [{ name: 'tilt_threshold', selector: { number: { min: 0, max: 90, step: .5, mode: 'box', unit_of_measurement: '°' } } }] : [])] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_battery'), bool('show_since'), bool('animations')] },
        ]),
      ];
      const nm = (id) => { const s = this._hass && this._hass.states && this._hass.states[id]; return (s && s.attributes && s.attributes.friendly_name) || id || ''; };
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => s.name==='view'?tr.view:(s.name === 'side' ? `${tr.leaf} – ${nm(this._c.entity)}` : s.name.startsWith('side:') ? `${tr.leaf} – ${nm(s.name.slice(5))}` : null) || window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name === 'entities' ? 'door_entities' : RK.label(s.name), this._hass);
    }
  }
  customElements.define(TAG + '-editor', ApplianceDoorSensorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur d\'ouverture animé (porte d\'entrée, porte de service, fenêtre ou fenêtre de toit) : fermée, ouverte, restée ouverte, batterie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-sensor.md',
  });
})();
