/* Creality printers, drawn in SVG (no photo, no logo): K2, K2 Pro and K2 Plus with or without the CFS, Ender-3 V3, V3 Plus and V3 KE.
   Enclosed printers: the head sweeps at the top and the bed goes down. Open printers: the bed moves front to back
   (seen from the front it slides a little up and down), the head moves left and right and the gantry rises with the part.
   Shared parts (pd...): printer_3d_zz_a_parts.js. */

// CFS, four spools (.p1-sp, same classes as the P1S: colours of `ams`, active one outlined). Grid: 22 to 98 wide, 3 to 44 high
const k2Spool = (i) => {
  const x = 29.5 + i * 15.6, w = 13.4;
  return `<g class="p1-sp p1-sp${i + 1}"><path d="M${x + 1.6} 8H${x + w - 1.6}V31H${x + 1.6}Z" style="fill:var(--ams${i + 1}, ${["var(--fil)", "#2fb34a", "#c04be0", "#2f6fd6"][i]})"/>
<g clip-path="url(#ID-k2s${i})"><g class="p1-wind">${[0, 1, 2, 3, 4, 5, 6].map((k) => `<rect x="${x + 1.6}" y="${4 + k * 4}" width="${w - 3.2}" height="1.1" fill="#fff" opacity=".32"/>`).join("")}</g></g>
<rect x="${x + 1.6}" y="8" width="${w - 3.2}" height="23" fill="url(#ID-k2round)"/>
<rect x="${x}" y="5.6" width="1.9" height="26" rx=".9" fill="#3b4148"/><rect x="${x + w - 1.9}" y="5.6" width="1.9" height="26" rx=".9" fill="#3b4148"/>
<rect x="${x + .4}" y="6.4" width=".5" height="24" rx=".2" fill="#fff" opacity=".22"/>
<path class="p1-act" d="M${x - .4} 5.2H${x + w + .4}V31H${x - .4}Z"/></g>`;
};
const K2_CLIPS = `${[0, 1, 2, 3].map((i) => `<clipPath id="ID-k2s${i}"><rect x="${31.1 + i * 15.6}" y="8" width="10.2" height="23"/></clipPath>`).join("")}`;
const k2Cfs = () => `<path d="M26 32V13Q26 3 36 3H84Q94 3 94 13V32Z" fill="#1b1f23"/>
${[0, 1, 2, 3].map(k2Spool).join("")}
<path d="M26 32V13Q26 3 36 3H84Q94 3 94 13V32Z" fill="url(#ID-k2dome)" stroke="#8b929a" stroke-opacity=".7" stroke-width=".6"/>
<path d="M33 5.4H78" stroke="#fff" stroke-opacity=".5" stroke-width=".9" stroke-linecap="round"/>
<path d="M22 29.5Q22 28 23.5 28H96.5Q98 28 98 29.5V44H22Z" fill="url(#ID-k2frame)" stroke="#6b7178" stroke-width=".5"/>
<rect x="27" y="31" width="66" height="11" rx="1.8" fill="#14171a"/><rect x="27" y="31" width="66" height=".8" rx=".4" fill="#fff" opacity=".14"/>
${[0, 1, 2, 3].map((i) => `<circle cx="${36.2 + i * 15.6}" cy="33.6" r=".7" fill="#59616a"/>`).join("")}
<rect x="54.5" y="35.4" width="11" height="4.8" rx=".8" fill="#0a1a12"/><rect class="k2-cfs" x="56" y="36.9" width="4" height="1.8" rx=".4"/><rect class="k2-cfs" x="61.4" y="36.9" width="2.6" height="1.8" rx=".4"/>
`;

/* K2, K2 Pro and K2 Plus: one drawing in millimetres (front view), with or without the CFS on top.
   K2 and K2 Pro: rounded corners, screen above the top edge (a little larger than scale with the CFS, so it can be read). K2 Plus: cut corners, deeper base; its spool hangs on the right without the CFS. */
const crK2 = ({ w, h, name, plus, cfs }) => {
  const side = plus && !cfs ? 78 : 0, top = cfs ? 262 : 34, s = Math.min(128 / (h + top), 112 / (w + side)), wx = w * .04, wy = h * .1, ww = w * .88, wh = h * (plus ? .8 : .847);
  const cx = wx + ww / 2, hw = 56, hk = hw / 12, park = h * .79, nz = h * .335, k = (park - nz) / 36, hy = nz - 17.6 * hk, c = 30;
  const sw = cfs ? 22.5 / s : 118, sh = cfs ? 13.2 / s : 72, sf = cfs ? 6.4 / s : 30, right = cfs ? w - 6 : w * (plus ? .64 : .57) + 118;
  const shell = plus ? `<path d="M${c} 0H${w - c}L${w} ${c}V${h - c}L${w - c} ${h}H${c}L0 ${h - c}V${c}Z" fill="url(#ID-k2frame)" stroke="#646a71" stroke-width="3"/>`
    : `<rect width="${w}" height="${h}" rx="30" fill="url(#ID-pdcoal)"/><rect x="5" y="4" width="${w - 10}" height="${h - 8}" rx="26" fill="url(#ID-k2frame)" stroke="#646a71" stroke-width="2.5"/>`;
  return pdWrap(`cr-k2${cfs ? " cr-cfs" : ""}`, s, 60 - (w + side) * s / 2, 133 - h * s, pdVars(32 * k, 4 * k, 11 * k, -ww * .36), w * s * .53, `
${side ? `<path d="M${w - 4} 150H${w + 40}" stroke="#30353a" stroke-width="16" stroke-linecap="round"/>${pdSpool(0, w + 6, 62, 66, 200)}${pdTube(`M${w + 38} 62C${w + 36} 6 ${w - 30} -22 ${w - 90} 8`, 5)}` : ""}
${cfs ? `<g transform="translate(${w / 2 - 189.5} -271) scale(4.987 6.73) translate(-22 -3)" style="--aw:.9">${k2Cfs()}</g>` : ""}
<rect x="${w * .12}" y="${h - 4}" width="52" height="14" rx="6" fill="#24282d"/><rect x="${w * .88 - 52}" y="${h - 4}" width="52" height="14" rx="6" fill="#24282d"/>
${shell}<path d="M34 6H${w - 34}" stroke="#fff" stroke-opacity=".6" stroke-width="4" stroke-linecap="round"/>
${cfs ? "" : `<rect x="${w * .2}" y="-9" width="${w * .26}" height="10" rx="5" fill="#2a2f34"/>`}
<text x="${w * .065}" y="${h * .047}" font-size="19" font-weight="700" letter-spacing="2" fill="#3a4047">CREALITY</text><text x="${w * .065}" y="${h * .047 + 19}" font-size="16" font-weight="700" fill="#3a4047">${name}</text>
<rect x="${wx - 6}" y="${wy - 6}" width="${ww + 12}" height="${wh + 12}" rx="17" fill="#0c0e11"/><rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" rx="12" fill="url(#ID-k2glass)"/>
<g clip-path="url(#ID-pdwin)"><path d="M${wx + ww * .11} ${wy}V${wy + wh}M${wx + ww * .89} ${wy}V${wy + wh}" stroke="#4b525a" stroke-width="8"/><path d="M${cx} ${h * .42}V${wy + wh}" stroke="#2f353b" stroke-width="8"/>
<rect class="p1-lamp" x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#ID-k2lamp)"/><rect class="p1-lamp" x="${wx + ww * .28}" y="${wy + 5}" width="${ww * .44}" height="7" rx="3.5" fill="#fff"/>
<g class="pd-zbed"><rect x="${wx + ww * .07}" y="${park + 13}" width="${ww * .86}" height="15" rx="4" fill="#353b42"/><rect x="${wx + ww * .11}" y="${park}" width="${ww * .78}" height="13" rx="4" fill="url(#ID-k2pei)" stroke="#1c1a15" stroke-width="1.4"/>${pdPart(cx, park, k)}</g>
<rect x="${wx}" y="${h * .21}" width="${ww}" height="9" fill="url(#ID-k2rod)"/><rect x="${wx}" y="${h * .25}" width="${ww}" height="6.5" fill="url(#ID-k2rod)" opacity=".75"/>
<g class="pd-x">${pdTube(`M${cx} ${hy + 4}Q${cx + 40} ${hy - 34} ${cx + 92} ${hy - 26}`, 5)}
<rect x="${cx - hw / 2}" y="${hy}" width="${hw}" height="${14.6 * hk}" rx="11" fill="#b4bac1" stroke="#6b7178" stroke-width="1.8"/><rect x="${cx - hw * .37}" y="${hy + 7}" width="${hw * .74}" height="${6.4 * hk}" rx="6" fill="#2a2f35"/><circle cx="${cx}" cy="${hy + 7 + 3.2 * hk}" r="${hw * .13}" fill="#14171a" stroke="#6b7178" stroke-width="1.6"/>
<path d="M${cx - hw * .28} ${hy + 10 * hk}h${hw * .56}M${cx - hw * .28} ${hy + 11.8 * hk}h${hw * .56}" stroke="#6b7178" stroke-width="2.6"/>${pdNozzle(cx, nz, hk)}</g>
<rect class="pd-err" x="${wx}" y="${wy}" width="${ww}" height="${wh}"/></g>
${pdCam(wx + 22, wy + 22, 8)}
<path d="M${wx + ww * .09} ${wy + wh}L${wx + ww * .31} ${wy}H${wx + ww * .43}L${wx + ww * .21} ${wy + wh}Z" fill="#fff" opacity=".05"/><path d="M${wx + ww * .48} ${wy + wh}L${wx + ww * .7} ${wy}H${wx + ww * .74}L${wx + ww * .52} ${wy + wh}Z" fill="#fff" opacity=".04"/>
<rect x="${w * .875}" y="${h * .43}" width="14" height="${h * .19}" rx="6" fill="#c3c8ce" stroke="#6b7178" stroke-width="2"/>
${pdScreen(right - sw, 46 - sh, sw, sh, 9, sf)}`, pdClip("pdwin", wx, wy, ww, wh, 12) + (cfs ? K2_CLIPS : ""));
};

/* Ender-3 V3 KE: charcoal frame, spool on top, touchscreen on the right. Grid of the front view: 308 high for the whole printer. */
const crE3 = (light) => {
  const k = 2.7;
  return pdWrap(`cr-e3 cr-ke`, .4156, 60 - 704 * .4156, 133 - 412 * .4156, pdVars(32 * k, 22, 11 * k, -36), 38, `
<path d="M636 380C592 340 594 236 640 214Q664 204 682 258" fill="none" stroke="#17191c" stroke-width="4"/>
<rect x="684" y="142" width="12" height="70" rx="3" fill="url(#ID-pdpost)"/>${pdReel(690, 147, 43)}${pdTube(`M733 150C748 180 716 176 686 207`, 3)}
<g clip-path="url(#ID-pdtop)"><g class="pd-gantry"><g class="pd-x">${pdTube(`M686 330V10`, 3)}</g></g></g>
<rect x="623" y="208" width="14" height="184" fill="url(#ID-pdpost)"/><rect x="740" y="208" width="15" height="184" fill="url(#ID-pdpost)"/><path d="M630 216V386M747.5 216V386" stroke="#98a0a8" stroke-width="2.6"/>
<rect x="620" y="205" width="139" height="10" rx="2.5" fill="url(#ID-pdcoal)" stroke="#23272b" stroke-width=".6"/><path d="M624 207H755" stroke="#fff" stroke-opacity=".25" stroke-width="1"/>
<rect x="611" y="386" width="149" height="23" rx="4" fill="url(#ID-pdcoal)" stroke="#23272b" stroke-width=".7"/><path d="M615 388.5H756" stroke="#fff" stroke-opacity=".28" stroke-width="1.2"/><rect x="617" y="408" width="17" height="4.5" rx="1.8" fill="#17191c"/><rect x="737" y="408" width="17" height="4.5" rx="1.8" fill="#17191c"/>
<text x="618" y="402" font-size="8.5" font-weight="700" fill="#c9ced4">Ender-3 V3 KE</text>
${light ? pdLamp(650, 215, 78, 4, "M654 219H724L744 386H634Z") : ""}
<g class="pd-bed"><rect x="656" y="373" width="62" height="14" rx="2.5" fill="#30353a"/><path d="M644 356H730L738 364H636Z" fill="url(#ID-pdgold)" stroke="#1c1a15" stroke-width=".6"/><rect x="636" y="364" width="102" height="8" rx="2" fill="#4a5158"/>${pdPart(687, 361, k)}</g>
<g class="pd-gantry"><rect x="616" y="322" width="146" height="16" rx="2.5" fill="url(#ID-pdcoal)" stroke="#23272b" stroke-width=".7"/><path d="M640 330H738" stroke="#98a0a8" stroke-width="3"/><rect x="608" y="319" width="27" height="25" rx="4" fill="url(#ID-pddark)"/>
<g class="pd-x"><rect x="673" y="304" width="28" height="46" rx="5" fill="url(#ID-pddark)" stroke="#6b7178" stroke-width=".7"/><rect x="677" y="309" width="20" height="18" rx="3" fill="#14171a"/><circle cx="687" cy="318" r="7" fill="none" stroke="#7d858d" stroke-width="1"/><path d="M679 337h16M679 341h16" stroke="#7d858d" stroke-width="1.3"/>${pdNozzle(687, 358, 2.3)}</g></g>
<path d="M756 390L764 384V404H756Z" fill="#23272b"/>${pdScreen(760, 371, 41, 35, 3, 11)}`, pdClip("pdtop", 560, 206, 280, 200));
};

/* Ender-3 V3 and V3 Plus (CoreXZ): one-piece arch, three rods, spool on the right. The Plus has the same shape, bigger: smaller screen and spool, dark bed, two rear braces. */
const crV3 = (plus, light) => {
  const k = plus ? 3.1 : 2.8, r = plus ? 41 : 48, sw = plus ? 50 : 57, sh = plus ? 31 : 36;
  return pdWrap(`cr-v3${plus ? " cr-v3p" : ""}`, .43, 60 - 704 * .43, 133 - 399 * .43, pdVars(32 * k, 16, 11 * k, -40), 48, `
${plus ? `<path d="M584 200L560 392M722 200L746 392" stroke="#7d858d" stroke-width="5" stroke-linecap="round"/>` : ""}
<path d="M730 250L782 320" stroke="#23272b" stroke-width="13" stroke-linecap="round"/>${pdReel(787, 320, r)}${pdTube(`M${787 - r * .5} ${320 - r * .85}C748 120 672 110 653 160`, 3)}
<g clip-path="url(#ID-pdtop)"><g class="pd-gantry"><g class="pd-x">${pdTube(`M653 320V10`, 3)}</g></g></g>
<path d="M572 392V178Q572 154 596 154H710Q734 154 734 178V392H716V184Q716 171 703 171H603Q590 171 590 184V392Z" fill="url(#ID-pdgrey)" stroke="#50565d" stroke-width="1"/><path d="M575 380V180Q575 157 597 157H708" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.6"/><path d="M581 190V384M725 190V384" stroke="#3a4047" stroke-width="3"/>
<rect x="587" y="362" width="138" height="33" rx="5" fill="url(#ID-pdcoal)" stroke="#23272b" stroke-width=".8"/><rect x="568" y="374" width="32" height="22" rx="4" fill="url(#ID-pddark)"/><rect x="712" y="374" width="26" height="22" rx="4" fill="url(#ID-pddark)"/><rect x="574" y="395" width="20" height="4.5" rx="1.8" fill="#17191c"/><rect x="714" y="395" width="20" height="4.5" rx="1.8" fill="#17191c"/>
<text x="604" y="389" font-size="8.5" font-weight="700" fill="#c9ced4">Ender-3 V3${plus ? " Plus" : ""}</text>
${light ? pdLamp(612, 171, 82, 4, "M616 175H690L712 362H594Z") : ""}
<g class="pd-bed"><rect x="626" y="361" width="54" height="11" rx="2" fill="#30353a"/><path d="M606 344H700L708 354H598Z" fill="${plus ? "#30353a" : "url(#ID-pdgold)"}" stroke="#1c1a15" stroke-width=".6"/><rect x="598" y="354" width="110" height="7" rx="2" fill="#4a5158"/>${pdPart(653, 350, k)}</g>
<g class="pd-gantry"><g transform="translate(0 77)"><rect x="586" y="241" width="134" height="5" rx="2.5" fill="url(#ID-k2rod)"/><rect x="586" y="250" width="134" height="5" rx="2.5" fill="url(#ID-k2rod)"/><rect x="586" y="259" width="134" height="4" rx="2" fill="url(#ID-k2rod)" opacity=".8"/><rect x="580" y="236" width="16" height="32" rx="4" fill="url(#ID-pddark)"/><rect x="710" y="236" width="16" height="32" rx="4" fill="url(#ID-pddark)"/></g>
<g class="pd-x"><rect x="637" y="300" width="32" height="42" rx="6" fill="url(#ID-pdgrey)" stroke="#50565d" stroke-width=".8"/><circle cx="653" cy="318" r="11" fill="#14171a" stroke="#c9ced4" stroke-width="1.2"/><circle cx="653" cy="318" r="3.5" fill="#4a5158"/><path d="M644 335h18" stroke="#3a4047" stroke-width="1.6"/>${pdNozzle(653, 349, 2.4)}</g></g>
${pdScreen(725 - sw, 398 - sh, sw, sh, 3, plus ? 12.5 : 14.5)}`, pdClip("pdtop", 560, 158, 280, 240));
};

const CR_K2 = { w: 404, h: 545, name: "K2" }, CR_K2PRO = { w: 445, h: 573, name: "K2 Pro" }, CR_K2PLUS = { w: 495, h: 640, name: "K2 Plus", plus: true };
// the Ender printers have no lamp of their own: one is drawn only when `light` is set (light kit)
const CR_MODELS = {
  __proto__: null,
  k2: () => crK2({ ...CR_K2, cfs: true }), k2solo: () => crK2(CR_K2), k2pro: () => crK2({ ...CR_K2PRO, cfs: true }), k2prosolo: () => crK2(CR_K2PRO), k2plus: () => crK2({ ...CR_K2PLUS, cfs: true }), k2plussolo: () => crK2(CR_K2PLUS),
  ender3v3: (c) => crV3(false, c.light), ender3v3plus: (c) => crV3(true, c.light), ender3v3ke: (c) => crE3(c.light),
};
// "k2_svg", "Creality K2 Combo", "Creality K2 Pro", "Creality Ender-3 V3 KE"...
const crModel = (m) => CR_MODELS[String(m || "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^creality/, "").replace(/svg$/, "").replace(/combo$/, "")];
const P3D_BEFORE_CR = SVG.printer_3d;
SVG.printer_3d = (c) => { const f = crModel(c && c.model); return f ? f(c) : P3D_BEFORE_CR(c); };
