(()=>{
 const {collect, register} = window.applianceModelFamilies();
 let hiddenCards=[];
/* Carte « Détecteur d'ouverture » — custom:appliance-door-sensor-card
 * Porte d'entrée, porte de service, porte coulissante, fenêtre ou fenêtre de toit (option model) en PVC blanc, vue de trois quarts (vitrage, panneau mouluré, poignée), avec le capteur d'ouverture
 * posé sur le cadre et son aimant sur le battant. Entité binary_sensor (door / opening / window / garage_door) :
 * fermée → le battant se referme ; ouverte → il pivote vers l'intérieur et la pièce s'éclaire ;
 * restée ouverte au-delà de open_alert_minutes → voyant rouge qui clignote, contour d'alerte, ondes et durée.
 * Batterie facultative (capteur % ou binary_sensor « pile faible ») : tuile + pictogramme qui clignote sous le seuil.
 * Capteurs d'ouverture supplémentaires (entities : poignée, deuxième vantail, volet…) : la porte est ouverte dès que l'un d'eux l'est ; une pastille par capteur.
 * Porte coulissante : side (left / right) sur chaque capteur dit quel vantail il surveille ; les deux ouverts, chacun glisse à moitié.
 * Fenêtre à deux vantaux (model: double_window, #1061) : vue presque de face ; mêmes côtés side, un seul capteur sans côté ouvre les deux.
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

  const CSS = `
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
`;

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

  // cylindre de serrure
  const cyl = (pt) => { const cp = pr(...pt); return `<ellipse cx="${cp[0].toFixed(1)}" cy="${cp[1].toFixed(1)}" rx="2.6" ry="3.2" fill="#c8ced4" stroke="#6f7881" stroke-width=".8"/><rect x="${(cp[0] - .5).toFixed(1)}" y="${(cp[1] - .5).toFixed(1)}" width="1" height="3" fill="#4a5058"/>`; };

  // Trois modèles, même style PVC blanc : porte d'entrée (vitrage haut + panneau mouluré), porte de service (grand vitrage), fenêtre (vitrage plein).
  // decor(R, dp) dessine la face avant du battant ; R(u0, v0, u1, v1) = rectangle dans le repère du battant.
  const GLINT = (dp, u0, v0, u1, v1) => { const w = u1 - u0, h = v1 - v0, q = (u, v) => dp(u0 + w * u, v0 + h * v);
    return poly([q(.12, .06), q(.36, .06), q(.18, .94), q(.12, .94)], '#fff', 'opacity=".28"') + poly([q(.46, .06), q(.56, .06), q(.32, .94), q(.22, .94)], '#fff', 'opacity=".18"'); };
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
    // porte coulissante (baie vitrée) : deux vantaux, le mobile coulisse devant le fixe
    sliding_door: { ow: 150, oh: 150, floor: true, slide: true, nameKey: 'name_sliding_door' },
    window: { ow: 90, oh: 120, floor: false, nameKey: 'name_window', decor: (R, dp) => {
      let g = poly(R(.07, .06, .93, .94), '#e3e6ea', EDGE) + poly(R(.13, .10, .87, .90), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .13, .10, .87, .90);
      g += poly(R(.465, .10, .535, .90), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"') + poly(R(.13, .465, .87, .535), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"');   // croisillon PVC : traverse horizontale et montant vertical
      g += poly(R(.855, .44, .935, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.875, .42, .915, .62), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.885, .42, .905, .50), '#e8ecf0', 'opacity=".8"');   // poignée de fenêtre
      return g; } },
    // fenêtre à deux vantaux : battants symétriques, charnières sur les côtés, poignée sur le vantail droit
    double_window: { ow: 132, oh: 122, floor: false, double: true, view: 14, nameKey: 'name_window' },
    // fenêtre de toit : cadre gris anthracite dans la pente, battant pivotant sur son axe central (le haut rentre, le bas sort)
    roof_window: { ow: 84, oh: 112, floor: false, roof: true, pitch: 28, nameKey: 'name_roof_window' },
  };

  // embrasures (4 faces intérieures de l'ouverture), visibles selon l'angle de vue
  const reveals = (OW, OH) => {
    let g = '';
    [[[[0, 0, 0], [0, 0, D], [0, OH, D], [0, OH, 0]], [1, 0, 0], '#c9ced4'], [[[OW, 0, 0], [OW, OH, 0], [OW, OH, D], [OW, 0, D]], [-1, 0, 0], '#aeb4bb'],
      [[[0, 0, 0], [OW, 0, 0], [OW, 0, D], [0, 0, D]], [0, 1, 0], '#bfc4ca'], [[[0, OH, 0], [0, OH, D], [OW, OH, D], [OW, OH, 0]], [0, -1, 0], '#d9dde2']]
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
  const doubleScene = (a, M, b, w) => {
    const OW = M.ow, OH = M.oh, W = OW / 2 - 1, H = OH - 2;
    const leaf = (o, d) => { // d : 1 = droit (charnière à droite), -1 = gauche
      const A = o * 64 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
      const X = (t) => (d > 0 ? OW - 1 - t : 1 + t);
      const dp = (u, v, e = 0) => [X(u * W * ca - e * sa), 1 + v * H, Z0 + u * W * sa + e * ca];
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      let g = '';
      [[[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0], '#dfe3e8'], [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, 1, 0], '#cfd4da'],
        [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [-d * ca, 0, sa], '#cdd2d8']].forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
      g += poly(R(0, 0, 1, 1), 'url(#dspvc)', EDGE) + poly(R(.09, .06, .91, .94), '#e3e6ea', EDGE) + poly(R(.15, .09, .85, .91), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .15, .09, .85, .91);
      if (d > 0) g += poly(R(.915, .44, .985, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.93, .47, .97, .64), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.94, .47, .955, .56), '#e8ecf0', 'opacity=".8"');
      return g + (w[d > 0 ? 'right' : 'left'] ? poly(R(.73, .004, .96, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"') : '');
    };
    return `<g clip-path="url(#dsclip)">${poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)')}${reveals(OW, OH)}${leaf(a, 1)}${leaf(b, -1)}</g>`;
  };

  // décor dynamique (dépend de l'angle a de 0 à 1) : pièce vue par l'ouverture, embrasures, battant. Charnière à droite, ouverture vers l'intérieur.
  const scene = (a, M, b = 0, both = false) => {
    if (M.slide) return slideScene(a, M, b, both);
    if (M.roof) return roofScene(a, M);
    if (M.double) return doubleScene(a, M, b, both);
    const OW = M.ow, OH = M.oh, WD = OW - 2, HD = OH - 2;
    const A = a * 70 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
    const dp = (u, v, e = 0) => [OW - (1 + u * WD * ca - e * sa), 1 + v * HD, Z0 + u * WD * sa + e * ca]; // u : 0 charnière → 1 bord libre ; e : épaisseur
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
      .forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
    const front = [dp(0, 0), dp(1, 0), dp(1, 1), dp(0, 1)];
    if (vis([-eD[0], 0, -eD[2]], front[0])) {
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      g += poly(front, 'url(#dspvc)', EDGE);
      g += M.decor(R, dp);
      g += poly(R(.90, .004, .985, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
    }
    return g;
  };

  // décor fixe : cadre PVC (cache la charnière quand le battant s'ouvre), capteur, voyant, pile, contour d'alerte, ondes
  const FR = (x0, y0, x1, y1) => [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]];
  const frame = (M, w) => {
    const OW = M.ow, OH = M.oh;
    let g = [FR(-9, -9, OW + 9, 0), FR(-9, 0, 0, OH), FR(OW, 0, OW + 9, OH), FR(-9, OH, OW + 9, OH + 8)].map((P) => poly(P, M.roof ? '#444a51' : '#f3f5f7', M.roof ? DK : EDGE)).join('');
    if (!M.roof) g += poly(FR(-9, OH + 8, OW + 9, OH + 12), '#d9dde2', 'stroke="#b4bac1" stroke-width=".6"');
    // capteur au-dessus de son aimant ; fenêtre à deux vantaux : un par vantail surveillé
    const sxs = M.double ? [...(w.left ? [['left', OW / 2 - 17]] : []), ...(w.right ? [['right', OW / 2 + 3]] : [])] : [['', M.roof ? OW - 21 : 2]], sx = sxs[sxs.length - 1][1];
    sxs.forEach(([d, x]) => {
      const lp = pr(x + 7, -4.6, 0);
      g += poly([[x, -7.5, 0], [x + 14, -7.5, 0], [x + 14, -1.8, 0], [x, -1.8, 0]], '#fff', 'stroke="#8d949b" stroke-width=".8"')
        + `<circle class="led" data-leaf="${d}" cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="1.8"/>`;
    });
    const wp = pr(sx + 14, -5, 0);
    g += `<polygon class="contour" points="${pts(FR(-13, -13, OW + 13, OH + 16))}"/>`;
    g += `<g transform="translate(${(wp[0] + 6).toFixed(1)} ${(wp[1] - 3).toFixed(1)})"><path class="wave" d="M0 0 q9 7 0 14"/><path class="wave w2" d="M7 -4 q14 11 0 22"/></g>`;
    g += `<g class="bat" transform="translate(206 6)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g>`;
    return g;
  };

  const defs = (M) => `<defs><radialGradient id="dshalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
    <linearGradient id="dsroom" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e6b8"/><stop offset="1" stop-color="#b98a4e"/></linearGradient>
    <linearGradient id="dsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4eefb"/><stop offset=".55" stop-color="#8fc3df"/><stop offset="1" stop-color="#6aa3c4"/></linearGradient>
    <linearGradient id="dspvc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f8fa"/><stop offset="1" stop-color="#e6e9ed"/></linearGradient>
    ${M.roof ? `<clipPath id="dsfclip"><polygon points="${pts([[-60, M.oh / 2, 0], [M.ow + 60, M.oh / 2, 0]])} 300,260 -60,260"/></clipPath>` : ''}
    <clipPath id="dsclip"><polygon points="${pts([[0, 0, 0], [M.ow, 0, 0], [M.ow, M.oh, 0], [0, M.oh, 0]])}"/></clipPath></defs>`;

  const RAIN_MODELS = ['window', 'double_window', 'roof_window'];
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

  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['since', 'mdi:clock-outline', 'show_since']];

  class ApplianceDoorSensorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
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
      this._c = { model: 'front_door', open_alert_minutes: 5, battery_low: 20, show_status: true, show_battery: true, show_since: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    // modèle courant : pose les dimensions de l'ouverture avant tout dessin (G est partagé par toutes les cartes de la page)
    // capteurs d'ouverture : le principal (entity), puis les supplémentaires (entities : « binary_sensor.x » ou { entity, name }), sans doublon
    _sensors() {
      const side = (v) => (/^(left|right)$/.test(v) ? v : '');
      const c = this._c, out = [{ id: c.entity, name: '', side: side(c.side) }], seen = new Set([c.entity]);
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
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    // animation coupée en cours : on oublie la cible pour que le prochain rendu reprenne le mouvement depuis l'angle atteint
    disconnectedCallback() { cancelAnimationFrame(this._raf); this._raf = null; this._tgt = null; }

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

    _build() {
      const M = this._use(), root = this.shadowRoot || this.attachShadow({ mode: 'open' }), ring = RINGS[this._c.model];
      root.innerHTML = `<style>${CSS}${ring ? RING_CSS : ''}</style><ha-card>
        <div class="head"><div class="title" id="dstitle"></div><div class="badge" id="dsbadge"></div></div>
        ${ring ? RK.svg(this._c.name || this._t('name'), ring, this._c.finish) : `<svg viewBox="0 0 240 200" role="img" aria-label="${(this._c.name || this._t(M.nameKey)).replace(/"/g, '')}">${defs(M)}
          <ellipse class="halo" cx="120" cy="96" rx="116" ry="100"/>${M.floor ? '<ellipse cx="120" cy="184" rx="86" ry="6" fill="#000" fill-opacity=".28"/>' : ''}
          ${M.roof ? `<g>${roofTiles(M)}</g>` : ''}<g id="dsscene"></g><g>${frame(M, this._watched())}</g>${M.roof ? '<g id="dsfront" clip-path="url(#dsfclip)" opacity=".999"></g>' : ''}${RAIN_MODELS.includes(this._c.model) ? `<g class="rain" id="dsrain">${RAIN}</g>` : ''}</svg>`}
        <div class="chips" id="dschips"></div>
        <div class="alert" id="dsalert"><ha-icon icon="mdi:clock-alert-outline"></ha-icon><span></span></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ battery: this._c.entity_battery, since: this._sinceId || this._c.entity }[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._scene = root.getElementById('dsscene'); this._built = true; this._a = null; this._tgt = null;
    }

    // anime le battant vers l'angle cible (0 fermé → 1 ouvert) ; sans animation il saute directement.
    // tb : cible du vantail gauche d'une porte coulissante, both : ce vantail est surveillé
    _swing(target, tb = 0, both = false) {
      if (!this._scene) return; // Ring: moved by the CSS
      // même cible (atteinte ou en cours d'animation) : rien à refaire, la scène n'est pas reconstruite à chaque rendu
      const key = `${target}|${tb}|${both}`;
      if (this._tgt === key && this._a != null) return;
      this._tgt = key;
      const draw = () => { const M = this._use(), f = this._root.getElementById('dsfront'); this._scene.innerHTML = scene(this._a, M, this._b, M.double ? this._watched() : both); if (f) f.innerHTML = roofSash(this._a, M); };
      cancelAnimationFrame(this._raf);
      if (this._a == null || this._c.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches) { this._a = target; this._b = tb; draw(); return; }
      const from = this._a, fb = this._b || 0, t0 = performance.now(), dur = 900, ease = (x) => (x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), a = from + (target - from) * ease(k), b = fb + (tb - fb) * ease(k);
        if (a !== this._a || b !== this._b || k === 1) { this._a = a; this._b = b; draw(); } // angle inchangé : pas de redessin
        if (k < 1) this._raf = requestAnimationFrame(step); else this._raf = null;
      };
      this._raf = requestAnimationFrame(step);
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, sensors = this._sensors().map((x) => ({ ...x, st: this._st(x.id) }));
      const openOf = (x) => this._ok(x.st) && /^(on|open|opened|true)$/.test(String(x.st.state).toLowerCase());
      const aliveL = sensors.filter((x) => this._ok(x.st)), openL = sensors.filter(openOf);
      const alive = aliveL.length > 0, isOpen = openL.length > 0;
      // ouverte dès qu'un capteur l'est : la durée est celle du capteur ouvert depuis le plus longtemps ; fermée : celle du dernier changement
      const when = (x) => Date.parse(x.st && x.st.last_changed) || 0;
      const pick = isOpen ? openL.reduce((a, x) => (when(x) < when(a) ? x : a)) : (aliveL.length ? aliveL.reduce((a, x) => (when(x) > when(a) ? x : a)) : sensors[0]);
      const s = pick.st, raw = alive ? '' : String((sensors[0].st && sensors[0].st.state) || 'unavailable').toLowerCase();
      this._sinceId = pick.id;
      const mins = isOpen ? (Date.now() - when(pick)) / 60000 : 0;
      const left = isOpen && Number(c.open_alert_minutes) > 0 && mins >= Number(c.open_alert_minutes);
      const st = !alive ? (raw === 'unknown' ? 'unknown' : 'unavailable') : left ? 'left_open' : isOpen ? 'open' : 'closed';
      // batterie : % (sensor) ou binary_sensor « pile faible »
      const bS = this._st(c.entity_battery), bin = !!bS && /^binary_sensor\./.test(c.entity_battery), bat = !bin && this._ok(bS) ? parseFloat(String(bS.state).replace(',', '.')) : NaN;
      const low = bin ? this._ok(bS) && /^(on|true|low)$/i.test(bS.state) : isFinite(bat) && bat < Number(c.battery_low);
      // pluie : binary_sensor, capteur (> 0) ou météo ; fenêtre ouverte sous la pluie : alerte sans attendre
      const rS = RAIN_MODELS.includes(c.model) ? this._st(c.entity_rain) : null, rv = rS ? String(rS.state).toLowerCase() : '';
      const rain = !!rS && (/^(on|true|wet)$/.test(rv) || /rain|pour|hail/.test(rv) || parseFloat(rv) > 0), wet = rain && isOpen;
      card.className = `${st}${rain ? ' raining' : ''}${wet ? ' rain_open' : ''}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('dstitle').textContent = c.name || this._t((MODELS[c.model] || MODELS.front_door).nameKey);
      const badge = r.getElementById('dsbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('dsalert'); al.classList.toggle('on', left || wet); al.classList.toggle('off', !(Number(c.open_alert_minutes) > 0) && !rS); // hauteur réservée : la tuile ne change plus de taille à l'alerte
      al.querySelector('ha-icon').setAttribute('icon', wet ? 'mdi:weather-pouring' : 'mdi:clock-alert-outline');
      al.querySelector('span').textContent = wet ? this._t('rain_open') : left ? this._t('open_for').replace('{time}', this._dur(s)) : '';
      // porte coulissante avec côtés : chaque capteur fait glisser son vantail (le principal sans côté : le droit) ; les capteurs sans côté ne bougent rien.
      // sans aucun côté : le vantail droit s'ouvre dès qu'un capteur est ouvert
      // fenêtre à deux vantaux : pareil, mais sans aucun côté les deux s'ouvrent ensemble
      const sided = this._sided(sensors), sideOf = this._sideOf, double = !!(MODELS[c.model] || {}).double;
      const leaf = (d) => sensors.some((x, i) => sideOf(x, i) === d && openOf(x));
      r.querySelectorAll('.led').forEach((el) => el.classList.toggle('shut', sided && double && isOpen && !leaf(el.dataset.leaf))); // voyant vert sur le vantail resté fermé
      if (sided) this._swing(leaf('right') ? 1 : 0, leaf('left') ? 1 : 0, sensors.some((x, i) => sideOf(x, i) === 'left'));
      else this._swing(isOpen ? 1 : 0, double && isOpen ? 1 : 0);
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
        battery: [c.entity_battery, isFinite(bat) ? String(Math.round(bat)) : this._ok(bS) ? this._t(low ? 'low' : 'ok') : '--', isFinite(bat) ? '%' : '', low ? 'bad' : ''],
        since: [pick.id, this._dur(s), '', ''],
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
  collect(TAG, ApplianceDoorSensorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceDoorSensorCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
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
          this._c = v;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      const extra = this._extra(), double = this._c.model === 'double_window', slide = double || this._c.model === 'sliding_door';
      const leafSel = { select: { mode: 'dropdown', options: [{ value: 'left', label: tr.leaf_left }, { value: 'right', label: tr.leaf_right }] } };
      this._form.data = { ...this._c, ...(this._c.entities ? { entities: extra.map((x) => x.entity) } : {}), ...(slide ? Object.fromEntries(extra.map((x) => [`side:${x.entity}`, x.side])) : {}) };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'front_door', label: tr.model_front_door }, { value: 'service_door', label: tr.model_service_door }, { value: 'sliding_door', label: tr.model_sliding_door }, { value: 'window', label: tr.model_window }, { value: 'double_window', label: tr.model_double_window }, { value: 'roof_window', label: tr.model_roof_window }, ...RK.models(RINGS)] } } },
        ...RK.finish(RINGS, this._c),
        { name: 'entity', required: true, selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entities', selector: { entity: { domain: 'binary_sensor', multiple: true } } },
        // porte coulissante à plusieurs capteurs, fenêtre à deux vantaux : le vantail que surveille chacun
        ...(slide && (extra.length || double) ? [{ name: 'side', selector: leafSel }, ...extra.map((x) => ({ name: `side:${x.entity}`, selector: leafSel }))] : []),
        { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        ...(RINGS[this._c.model] ? RK.fields('tamper bypass chirp info') : []),
        { name: 'open_alert_minutes', default: 5, selector: { number: { min: 0, max: 1440, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
        ...(RAIN_MODELS.includes(this._c.model) ? [{ name: 'entity_rain', selector: { entity: { domain: ['binary_sensor', 'sensor', 'weather', 'input_boolean'] } } }] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_battery'), bool('show_since'), bool('animations')] },
      ];
      const nm = (id) => { const s = this._hass && this._hass.states && this._hass.states[id]; return (s && s.attributes && s.attributes.friendly_name) || id || ''; };
      this._form.computeLabel = (s) => (s.name === 'side' ? `${tr.leaf} – ${nm(this._c.entity)}` : s.name.startsWith('side:') ? `${tr.leaf} – ${nm(s.name.slice(5))}` : null) || window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name === 'entities' ? 'door_entities' : RK.label(s.name), this._hass);
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
    }
  }
  collect(TAG + '-editor', ApplianceDoorSensorCardEditor);

  hiddenCards = hiddenCards || [];
  hiddenCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur d\'ouverture animé (porte d\'entrée, porte de service, fenêtre ou fenêtre de toit) : fermée, ouverte, restée ouverte, batterie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-sensor.md',
  });
})();

/* Carte « Détecteur d'ouverture » — custom:appliance-door-sensor-card
 * Porte d'entrée, porte de service, porte coulissante, fenêtre ou fenêtre de toit (option model) en PVC blanc, vue de trois quarts (vitrage, panneau mouluré, poignée), avec le capteur d'ouverture
 * posé sur le cadre et son aimant sur le battant. Entité binary_sensor (door / opening / window / garage_door) :
 * fermée → le battant se referme ; ouverte → il pivote vers l'intérieur et la pièce s'éclaire ;
 * restée ouverte au-delà de open_alert_minutes → voyant rouge qui clignote, contour d'alerte, ondes et durée.
 * Batterie facultative (capteur % ou binary_sensor « pile faible ») : tuile + pictogramme qui clignote sous le seuil.
 * Capteurs d'ouverture supplémentaires (entities : poignée, deuxième vantail, volet…) : la porte est ouverte dès que l'un d'eux l'est ; une pastille par capteur.
 * Porte coulissante : side (left / right) sur chaque capteur dit quel vantail il surveille ; les deux ouverts, chacun glisse à moitié.
 * Fenêtre à deux vantaux (model: double_window, #1061) : vue presque de face ; mêmes côtés side, un seul capteur sans côté ouvre les deux.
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

  const CSS = `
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

  // cylindre de serrure
  const cyl = (pt) => { const cp = pr(...pt); return `<ellipse cx="${cp[0].toFixed(1)}" cy="${cp[1].toFixed(1)}" rx="2.6" ry="3.2" fill="#c8ced4" stroke="#6f7881" stroke-width=".8"/><rect x="${(cp[0] - .5).toFixed(1)}" y="${(cp[1] - .5).toFixed(1)}" width="1" height="3" fill="#4a5058"/>`; };

  // Trois modèles, même style PVC blanc : porte d'entrée (vitrage haut + panneau mouluré), porte de service (grand vitrage), fenêtre (vitrage plein).
  // decor(R, dp) dessine la face avant du battant ; R(u0, v0, u1, v1) = rectangle dans le repère du battant.
  const GLINT = (dp, u0, v0, u1, v1) => { const w = u1 - u0, h = v1 - v0, q = (u, v) => dp(u0 + w * u, v0 + h * v);
    return poly([q(.12, .06), q(.36, .06), q(.18, .94), q(.12, .94)], '#fff', 'opacity=".28"') + poly([q(.46, .06), q(.56, .06), q(.32, .94), q(.22, .94)], '#fff', 'opacity=".18"'); };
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
    // porte coulissante (baie vitrée) : deux vantaux, le mobile coulisse devant le fixe
    sliding_door: { ow: 150, oh: 150, floor: true, slide: true, nameKey: 'name_sliding_door' },
    window: { ow: 90, oh: 120, floor: false, nameKey: 'name_window', decor: (R, dp) => {
      let g = poly(R(.07, .06, .93, .94), '#e3e6ea', EDGE) + poly(R(.13, .10, .87, .90), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .13, .10, .87, .90);
      g += poly(R(.465, .10, .535, .90), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"') + poly(R(.13, .465, .87, .535), '#eef0f3', 'stroke="#b4bac1" stroke-width=".7"');   // croisillon PVC : traverse horizontale et montant vertical
      g += poly(R(.855, .44, .935, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.875, .42, .915, .62), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.885, .42, .905, .50), '#e8ecf0', 'opacity=".8"');   // poignée de fenêtre
      return g; } },
    // fenêtre à deux vantaux : battants symétriques, charnières sur les côtés, poignée sur le vantail droit
    double_window: { ow: 132, oh: 122, floor: false, double: true, view: 14, nameKey: 'name_window' },
    // fenêtre de toit : cadre gris anthracite dans la pente, battant pivotant sur son axe central (le haut rentre, le bas sort)
    roof_window: { ow: 84, oh: 112, floor: false, roof: true, pitch: 28, nameKey: 'name_roof_window' },
  };

  // embrasures (4 faces intérieures de l'ouverture), visibles selon l'angle de vue
  const reveals = (OW, OH) => {
    let g = '';
    [[[[0, 0, 0], [0, 0, D], [0, OH, D], [0, OH, 0]], [1, 0, 0], '#c9ced4'], [[[OW, 0, 0], [OW, OH, 0], [OW, OH, D], [OW, 0, D]], [-1, 0, 0], '#aeb4bb'],
      [[[0, 0, 0], [OW, 0, 0], [OW, 0, D], [0, 0, D]], [0, 1, 0], '#bfc4ca'], [[[0, OH, 0], [0, OH, D], [OW, OH, D], [OW, OH, 0]], [0, -1, 0], '#d9dde2']]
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
  const doubleScene = (a, M, b, w) => {
    const OW = M.ow, OH = M.oh, W = OW / 2 - 1, H = OH - 2;
    const leaf = (o, d) => { // d : 1 = droit (charnière à droite), -1 = gauche
      const A = o * 64 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
      const X = (t) => (d > 0 ? OW - 1 - t : 1 + t);
      const dp = (u, v, e = 0) => [X(u * W * ca - e * sa), 1 + v * H, Z0 + u * W * sa + e * ca];
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      let g = '';
      [[[dp(0, 0), dp(1, 0), dp(1, 0, TK), dp(0, 0, TK)], [0, -1, 0], '#dfe3e8'], [[dp(0, 1), dp(0, 1, TK), dp(1, 1, TK), dp(1, 1)], [0, 1, 0], '#cfd4da'],
        [[dp(1, 0), dp(1, 1), dp(1, 1, TK), dp(1, 0, TK)], [-d * ca, 0, sa], '#cdd2d8']].forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
      g += poly(R(0, 0, 1, 1), 'url(#dspvc)', EDGE) + poly(R(.09, .06, .91, .94), '#e3e6ea', EDGE) + poly(R(.15, .09, .85, .91), 'url(#dsglass)', 'stroke="#8d949b" stroke-width=".7"') + GLINT(dp, .15, .09, .85, .91);
      if (d > 0) g += poly(R(.915, .44, .985, .56), '#dfe2e6', 'stroke="#9aa3ad" stroke-width=".7"') + poly(R(.93, .47, .97, .64), '#c9ced4', 'stroke="#7d858d" stroke-width=".8"') + poly(R(.94, .47, .955, .56), '#e8ecf0', 'opacity=".8"');
      return g + (w[d > 0 ? 'right' : 'left'] ? poly(R(.73, .004, .96, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"') : '');
    };
    return `<g clip-path="url(#dsclip)">${poly([[0, 0, D], [OW, 0, D], [OW, OH, D], [0, OH, D]], 'url(#dsroom)')}${reveals(OW, OH)}${leaf(a, 1)}${leaf(b, -1)}</g>`;
  };

  // décor dynamique (dépend de l'angle a de 0 à 1) : pièce vue par l'ouverture, embrasures, battant. Charnière à droite, ouverture vers l'intérieur.
  const scene = (a, M, b = 0, both = false) => {
    if (M.slide) return slideScene(a, M, b, both);
    if (M.roof) return roofScene(a, M);
    if (M.double) return doubleScene(a, M, b, both);
    const OW = M.ow, OH = M.oh, WD = OW - 2, HD = OH - 2;
    const A = a * 70 * Math.PI / 180, ca = Math.cos(A), sa = Math.sin(A);
    const dp = (u, v, e = 0) => [OW - (1 + u * WD * ca - e * sa), 1 + v * HD, Z0 + u * WD * sa + e * ca]; // u : 0 charnière → 1 bord libre ; e : épaisseur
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
      .forEach(([P, n, f]) => { if (vis(n, P[0])) g += poly(P, f, 'stroke="#b4bac1" stroke-width=".6"'); });
    const front = [dp(0, 0), dp(1, 0), dp(1, 1), dp(0, 1)];
    if (vis([-eD[0], 0, -eD[2]], front[0])) {
      const R = (u0, v0, u1, v1) => [dp(u0, v0), dp(u1, v0), dp(u1, v1), dp(u0, v1)];
      g += poly(front, 'url(#dspvc)', EDGE);
      g += M.decor(R, dp);
      g += poly(R(.90, .004, .985, .026), '#cfd4da', 'stroke="#7d858d" stroke-width=".6"'); // aimant du capteur
    }
    return g;
  };

  // décor fixe : cadre PVC (cache la charnière quand le battant s'ouvre), capteur, voyant, pile, contour d'alerte, ondes
  const FR = (x0, y0, x1, y1) => [[x0, y0, 0], [x1, y0, 0], [x1, y1, 0], [x0, y1, 0]];
  const frame = (M, w) => {
    const OW = M.ow, OH = M.oh;
    let g = [FR(-9, -9, OW + 9, 0), FR(-9, 0, 0, OH), FR(OW, 0, OW + 9, OH), FR(-9, OH, OW + 9, OH + 8)].map((P) => poly(P, M.roof ? '#444a51' : '#f3f5f7', M.roof ? DK : EDGE)).join('');
    if (!M.roof) g += poly(FR(-9, OH + 8, OW + 9, OH + 12), '#d9dde2', 'stroke="#b4bac1" stroke-width=".6"');
    // capteur au-dessus de son aimant ; fenêtre à deux vantaux : un par vantail surveillé
    const sxs = M.double ? [...(w.left ? [['left', OW / 2 - 17]] : []), ...(w.right ? [['right', OW / 2 + 3]] : [])] : [['', M.roof ? OW - 21 : 2]], sx = sxs[sxs.length - 1][1];
    sxs.forEach(([d, x]) => {
      const lp = pr(x + 7, -4.6, 0);
      g += poly([[x, -7.5, 0], [x + 14, -7.5, 0], [x + 14, -1.8, 0], [x, -1.8, 0]], '#fff', 'stroke="#8d949b" stroke-width=".8"')
        + `<circle class="led" data-leaf="${d}" cx="${lp[0].toFixed(1)}" cy="${lp[1].toFixed(1)}" r="1.8"/>`;
    });
    const wp = pr(sx + 14, -5, 0);
    g += `<polygon class="contour" points="${pts(FR(-13, -13, OW + 13, OH + 16))}"/>`;
    g += `<g transform="translate(${(wp[0] + 6).toFixed(1)} ${(wp[1] - 3).toFixed(1)})"><path class="wave" d="M0 0 q9 7 0 14"/><path class="wave w2" d="M7 -4 q14 11 0 22"/></g>`;
    g += `<g class="bat" transform="translate(206 6)"><rect x="0" y="0" width="22" height="12" rx="2" fill="none" stroke="#ffa000" stroke-width="2"/><rect x="22" y="3" width="3" height="6" fill="#ffa000"/><path d="M3 3h4v6H3z" fill="#ffa000"/></g>`;
    return g;
  };

  const defs = (M) => `<defs><radialGradient id="dshalo" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient>
    <linearGradient id="dsroom" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f7e6b8"/><stop offset="1" stop-color="#b98a4e"/></linearGradient>
    <linearGradient id="dsglass" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d4eefb"/><stop offset=".55" stop-color="#8fc3df"/><stop offset="1" stop-color="#6aa3c4"/></linearGradient>
    <linearGradient id="dspvc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7f8fa"/><stop offset="1" stop-color="#e6e9ed"/></linearGradient>
    ${M.roof ? `<clipPath id="dsfclip"><polygon points="${pts([[-60, M.oh / 2, 0], [M.ow + 60, M.oh / 2, 0]])} 300,260 -60,260"/></clipPath>` : ''}
    <clipPath id="dsclip"><polygon points="${pts([[0, 0, 0], [M.ow, 0, 0], [M.ow, M.oh, 0], [0, M.oh, 0]])}"/></clipPath></defs>`;

  const RAIN_MODELS = ['window', 'double_window', 'roof_window'];
  const RAIN = [[28, 30], [58, 84], [84, 22], [104, 122], [132, 56], [150, 150], [172, 30], [196, 98], [214, 48], [40, 140], [76, 168], [186, 160], [18, 88], [120, 14]]
    .map(([x, y], i) => `<line x1="${x}" y1="${y}" x2="${x - 3}" y2="${y + 12}" style="animation-delay:-${(i * 0.37 % 0.9).toFixed(2)}s"/>`).join('');

  const TILES = [['battery', 'mdi:battery', 'show_battery'], ['since', 'mdi:clock-outline', 'show_since']];

  class ApplianceDoorSensorCard extends HTMLElement {
    // option `device` (see core/device.js)
    static get deviceRules() {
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
      this._c = { model: 'front_door', open_alert_minutes: 5, battery_low: 20, show_status: true, show_battery: true, show_since: true, ...c };
      this._built = false;
      if (this._hass) this._render();
    }
    // modèle courant : pose les dimensions de l'ouverture avant tout dessin (G est partagé par toutes les cartes de la page)
    // capteurs d'ouverture : le principal (entity), puis les supplémentaires (entities : « binary_sensor.x » ou { entity, name }), sans doublon
    _sensors() {
      const side = (v) => (/^(left|right)$/.test(v) ? v : '');
      const c = this._c, out = [{ id: c.entity, name: '', side: side(c.side) }], seen = new Set([c.entity]);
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
    set hass(h) { const ch = this._c && window.applianceChanged(this, h, this._c); this._hass = h; if (ch) this._render(); }
    getCardSize() { return 5; }
    getGridOptions() { return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 }; }
    // animation coupée en cours : on oublie la cible pour que le prochain rendu reprenne le mouvement depuis l'angle atteint
    disconnectedCallback() { cancelAnimationFrame(this._raf); this._raf = null; this._tgt = null; }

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

    _title() { const m = this._c.model; return this._c.name || (USP.has(m) ? USP.title(m) : this._t((MODELS[m] || MODELS.front_door).nameKey)); }

    _build() {
      const M = this._use(), root = this.shadowRoot || this.attachShadow({ mode: 'open' });
      root.innerHTML = `<style>${CSS}</style><ha-card>
        <div class="head"><div class="title" id="dstitle"></div><div class="badge" id="dsbadge"></div></div>
        ${USP.has(this._c.model) ? USP.svg(this._title()) : `<svg viewBox="0 0 240 200" role="img" aria-label="${this._title().replace(/"/g, '')}">${defs(M)}
          <ellipse class="halo" cx="120" cy="96" rx="116" ry="100"/>${M.floor ? '<ellipse cx="120" cy="184" rx="86" ry="6" fill="#000" fill-opacity=".28"/>' : ''}
          ${M.roof ? `<g>${roofTiles(M)}</g>` : ''}<g id="dsscene"></g><g>${frame(M, this._watched())}</g>${M.roof ? '<g id="dsfront" clip-path="url(#dsfclip)" opacity=".999"></g>' : ''}${RAIN_MODELS.includes(this._c.model) ? `<g class="rain" id="dsrain">${RAIN}</g>` : ''}</svg>`}
        <div class="chips" id="dschips"></div>
        <div class="alert" id="dsalert"><ha-icon icon="mdi:clock-alert-outline"></ha-icon><span></span></div>
        <div class="tiles">${TILES.map(([k, ic]) => `<div class="tile hide" data-k="${k}"><div class="l"><ha-icon icon="${ic}"></ha-icon><span class="lbl"></span></div><div class="v"></div></div>`).join('')}</div>
      </ha-card>`;
      window.applianceBindIllus(this, root.querySelector('svg'), () => this._more(this._c.entity));
      root.querySelectorAll('.tile').forEach((el) => el.addEventListener('click', () => this._more({ battery: this._c.entity_battery, since: this._sinceId || this._c.entity }[el.dataset.k])));
      this._root = root; this._card = root.querySelector('ha-card'); this._scene = root.getElementById('dsscene'); this._built = true; this._a = null; this._tgt = null;
    }

    // anime le battant vers l'angle cible (0 fermé → 1 ouvert) ; sans animation il saute directement.
    // tb : cible du vantail gauche d'une porte coulissante, both : ce vantail est surveillé
    _swing(target, tb = 0, both = false) {
      // même cible (atteinte ou en cours d'animation) : rien à refaire, la scène n'est pas reconstruite à chaque rendu
      const key = `${target}|${tb}|${both}`;
      if (this._tgt === key && this._a != null) return;
      this._tgt = key;
      const draw = () => { const M = this._use(), f = this._root.getElementById('dsfront'); this._scene.innerHTML = scene(this._a, M, this._b, M.double ? this._watched() : both); if (f) f.innerHTML = roofSash(this._a, M); };
      cancelAnimationFrame(this._raf);
      if (this._a == null || this._c.animations === false || matchMedia('(prefers-reduced-motion: reduce)').matches) { this._a = target; this._b = tb; draw(); return; }
      const from = this._a, fb = this._b || 0, t0 = performance.now(), dur = 900, ease = (x) => (x < .5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur), a = from + (target - from) * ease(k), b = fb + (tb - fb) * ease(k);
        if (a !== this._a || b !== this._b || k === 1) { this._a = a; this._b = b; draw(); } // angle inchangé : pas de redessin
        if (k < 1) this._raf = requestAnimationFrame(step); else this._raf = null;
      };
      this._raf = requestAnimationFrame(step);
    }

    _render() {
      if (!this._built) this._build();
      const c = this._c, r = this._root, card = this._card, sensors = this._sensors().map((x) => ({ ...x, st: this._st(x.id) }));
      const openOf = (x) => this._ok(x.st) && /^(on|open|opened|true)$/.test(String(x.st.state).toLowerCase());
      const aliveL = sensors.filter((x) => this._ok(x.st)), openL = sensors.filter(openOf);
      const alive = aliveL.length > 0, isOpen = openL.length > 0;
      // ouverte dès qu'un capteur l'est : la durée est celle du capteur ouvert depuis le plus longtemps ; fermée : celle du dernier changement
      const when = (x) => Date.parse(x.st && x.st.last_changed) || 0;
      const pick = isOpen ? openL.reduce((a, x) => (when(x) < when(a) ? x : a)) : (aliveL.length ? aliveL.reduce((a, x) => (when(x) > when(a) ? x : a)) : sensors[0]);
      const s = pick.st, raw = alive ? '' : String((sensors[0].st && sensors[0].st.state) || 'unavailable').toLowerCase();
      this._sinceId = pick.id;
      const mins = isOpen ? (Date.now() - when(pick)) / 60000 : 0;
      const left = isOpen && Number(c.open_alert_minutes) > 0 && mins >= Number(c.open_alert_minutes);
      const st = !alive ? (raw === 'unknown' ? 'unknown' : 'unavailable') : left ? 'left_open' : isOpen ? 'open' : 'closed';
      // batterie : % (sensor) ou binary_sensor « pile faible »
      const bS = this._st(c.entity_battery), bin = !!bS && /^binary_sensor\./.test(c.entity_battery), bat = !bin && this._ok(bS) ? parseFloat(String(bS.state).replace(',', '.')) : NaN;
      const low = bin ? this._ok(bS) && /^(on|true|low)$/i.test(bS.state) : isFinite(bat) && bat < Number(c.battery_low);
      // pluie : binary_sensor, capteur (> 0) ou météo ; fenêtre ouverte sous la pluie : alerte sans attendre
      const rS = RAIN_MODELS.includes(c.model) ? this._st(c.entity_rain) : null, rv = rS ? String(rS.state).toLowerCase() : '';
      const rain = !!rS && (/^(on|true|wet)$/.test(rv) || /rain|pour|hail/.test(rv) || parseFloat(rv) > 0), wet = rain && isOpen;
      card.className = `${st}${rain ? ' raining' : ''}${wet ? ' rain_open' : ''}${low ? ' lowbat' : ''}${c.animations === false ? ' noanim' : ''}`;
      r.getElementById('dstitle').textContent = this._title();
      const badge = r.getElementById('dsbadge'); badge.textContent = this._t(st); badge.style.display = c.show_status === false ? 'none' : '';
      const al = r.getElementById('dsalert'); al.classList.toggle('on', left || wet); al.classList.toggle('off', !(Number(c.open_alert_minutes) > 0) && !rS); // hauteur réservée : la tuile ne change plus de taille à l'alerte
      al.querySelector('ha-icon').setAttribute('icon', wet ? 'mdi:weather-pouring' : 'mdi:clock-alert-outline');
      al.querySelector('span').textContent = wet ? this._t('rain_open') : left ? this._t('open_for').replace('{time}', this._dur(s)) : '';
      // porte coulissante avec côtés : chaque capteur fait glisser son vantail (le principal sans côté : le droit) ; les capteurs sans côté ne bougent rien.
      // sans aucun côté : le vantail droit s'ouvre dès qu'un capteur est ouvert
      // fenêtre à deux vantaux : pareil, mais sans aucun côté les deux s'ouvrent ensemble
      const sided = this._sided(sensors), sideOf = this._sideOf, double = !!(MODELS[c.model] || {}).double;
      const leaf = (d) => sensors.some((x, i) => sideOf(x, i) === d && openOf(x));
      r.querySelectorAll('.led').forEach((el) => el.classList.toggle('shut', sided && double && isOpen && !leaf(el.dataset.leaf))); // voyant vert sur le vantail resté fermé
      if (USP.has(c.model)) USP.draw(this, [...sensors.map((x) => [x.id, 'contact']), [c.entity_battery, 'battery'], ...(Array.isArray(c.indicators) ? c.indicators : []).map((id) => [id])]);
      else if (sided) this._swing(leaf('right') ? 1 : 0, leaf('left') ? 1 : 0, sensors.some((x, i) => sideOf(x, i) === 'left'));
      else this._swing(isOpen ? 1 : 0, double && isOpen ? 1 : 0);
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
        battery: [c.entity_battery, isFinite(bat) ? String(Math.round(bat)) : this._ok(bS) ? this._t(low ? 'low' : 'ok') : '--', isFinite(bat) ? '%' : '', low ? 'bad' : ''],
        since: [pick.id, this._dur(s), '', ''],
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
  register(TAG, ApplianceDoorSensorCard);

  /* ---- éditeur visuel ---- */
  class ApplianceDoorSensorCardEditor extends HTMLElement {
    setConfig(c) { this._c = c; this._draw(); }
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
          this._c = v;
          this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._c }, bubbles: true, composed: true }));
        });
        this.appendChild(this._form);
      }
      const bool = (name) => ({ name, selector: { boolean: {} }, default: true });
      const tr = { ...T.en, ...T[window.applianceLang(T, null, this._hass)] }; // repli par clé sur l'anglais
      this._form.hass = this._hass;
      const extra = this._extra(), double = this._c.model === 'double_window', slide = double || this._c.model === 'sliding_door';
      const leafSel = { select: { mode: 'dropdown', options: [{ value: 'left', label: tr.leaf_left }, { value: 'right', label: tr.leaf_right }] } };
      this._form.data = { ...this._c, ...(this._c.entities ? { entities: extra.map((x) => x.entity) } : {}), ...(slide ? Object.fromEntries(extra.map((x) => [`side:${x.entity}`, x.side])) : {}) };
      this._form.schema = [
        { name: 'device', selector: { device: { multiple: true } } },
        { name: 'name', selector: { text: {} } },
        { name: 'model', selector: { select: { mode: 'dropdown', options: [{ value: 'front_door', label: tr.model_front_door }, { value: 'service_door', label: tr.model_service_door }, { value: 'sliding_door', label: tr.model_sliding_door }, { value: 'window', label: tr.model_window }, { value: 'double_window', label: tr.model_double_window }, { value: 'roof_window', label: tr.model_roof_window }, ...USP.options('unifi_entry', 'unifi_entry_recessed', 'unifi_sense')] } } },
        { name: 'entity', required: true, selector: { entity: { domain: 'binary_sensor' } } },
        { name: 'entities', selector: { entity: { domain: 'binary_sensor', multiple: true } } },
        // porte coulissante à plusieurs capteurs, fenêtre à deux vantaux : le vantail que surveille chacun
        ...(slide && (extra.length || double) ? [{ name: 'side', selector: leafSel }, ...extra.map((x) => ({ name: `side:${x.entity}`, selector: leafSel }))] : []),
        { name: 'entity_battery', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
        ...(USP.has(this._c.model) ? [{ name: 'indicators', selector: { entity: { multiple: true } } }] : []),
        { name: 'battery_low', default: 20, selector: { number: { min: 1, max: 100, step: 1, mode: 'box', unit_of_measurement: '%' } } },
        { name: 'open_alert_minutes', default: 5, selector: { number: { min: 0, max: 1440, step: 1, mode: 'box', unit_of_measurement: 'min' } } },
        ...(RAIN_MODELS.includes(this._c.model) ? [{ name: 'entity_rain', selector: { entity: { domain: ['binary_sensor', 'sensor', 'weather', 'input_boolean'] } } }] : []),
        { name: 'labels', selector: { object: {} } },
        { name: 'illustration_size', selector: { number: { min: 30, max: 300, step: 5, mode: 'slider', unit_of_measurement: '%' } } },
        { name: 'transparent', selector: { boolean: {} } },
        ...window.applianceTileFields(this._hass),
        { name: 'extra_tiles', selector: { object: {} } },
        ...(window.applianceControlFields || []), // extra_controls (#1027)
        ...window.applianceActionFields,
        window.applianceLanguageField(T),
        { type: 'grid', name: '', schema: [bool('show_status'), bool('show_battery'), bool('show_since'), bool('animations')] },
      ];
      const nm = (id) => { const s = this._hass && this._hass.states && this._hass.states[id]; return (s && s.attributes && s.attributes.friendly_name) || id || ''; };
      this._form.computeHelper = (s) => (s.name === 'device' ? window.applianceEditorLabel('device_help', this._hass) : undefined);
      this._form.computeLabel = (s) => (s.name === 'side' ? `${tr.leaf} – ${nm(this._c.entity)}` : s.name.startsWith('side:') ? `${tr.leaf} – ${nm(s.name.slice(5))}` : null) || window.applianceEditorLabel(s.name === 'model' ? 'door_model' : s.name === 'entities' ? 'door_entities' : s.name, this._hass);
    }
  }
  register(TAG + '-editor', ApplianceDoorSensorCardEditor);

  window.customCards = window.customCards || [];
  window.customCards.push({
    type: TAG, name: `Appliance – ${T.en.name} / ${T.fr.name}`, names: Object.fromEntries(Object.keys(T).map((l) => [l, T[l].name])),
    description: 'Détecteur d\'ouverture animé (porte d\'entrée, porte de service, fenêtre ou fenêtre de toit) : fermée, ouverte, restée ouverte, batterie.', preview: true,
    documentationURL: 'https://github.com/skyrotter/ha-appliance-electromenager-cards/blob/main/docs/cards/door-sensor.md',
  });
})();

})();
