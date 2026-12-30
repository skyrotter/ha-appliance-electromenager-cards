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

/* Ender-3 V3, V3 Plus and V3 KE, in millimetres, every part where a front photo of the maker has it.
   Heights from the data sheets: 498 (V3), 577 (V3 Plus), 490 without the spool (V3 KE). */
const crGrad = (id, dir, stops) => `<linearGradient id="ID-${id}" x1="0" y1="0" x2="${dir === "h" ? 1 : 0}" y2="${dir === "h" ? 0 : 1}">${stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("")}</linearGradient>`;
const CR_E3DEFS = [
  crGrad("crm", "v", [[0, "#a5a6a8"], [.05, "#8b8c8f"], [.55, "#7e7f82"], [1, "#696a6d"]]), crGrad("crmh", "h", [[0, "#000", .26], [.05, "#fff", .2], [.14, "#fff", .03], [.4, "#fff", 0], [.88, "#000", 0], [1, "#000", .2]]),
  crGrad("crbase", "v", [[0, "#b3b4b6"], [.07, "#949598"], [.7, "#7e7f82"], [1, "#545558"]]), crGrad("crdeck", "v", [[0, "#3a3b3c"], [.3, "#2a2b2c"], [1, "#161718"]]), crGrad("crrod", "v", [[0, "#6d6e70"], [.3, "#f2f3f4"], [.6, "#a7a9ab"], [1, "#3f4143"]]),
  crGrad("crhead", "h", [[0, "#6e6f71"], [.1, "#c6c7c9"], [.24, "#aaabae"], [.7, "#97989b"], [.92, "#7b7c7f"], [1, "#535456"]]), crGrad("crlow", "v", [[0, "#000", 0], [1, "#000", .42]]),
  crGrad("crblk", "h", [[0, "#1d1e1f"], [.08, "#5e6062"], [.2, "#444648"], [.8, "#36383a"], [1, "#1a1b1c"]]), crGrad("crblv", "v", [[0, "#66686a"], [.1, "#4b4d4f"], [.6, "#3a3c3e"], [1, "#212223"]]), crGrad("crarm", "v", [[0, "#4a4b4c"], [1, "#262728"]]),
  crGrad("crgold", "v", [[0, "#8f7d4b"], [.55, "#b09a5e"], [1, "#97824c"]]), crGrad("crplate", "v", [[0, "#2f3132"], [1, "#4b4d4e"]]), crGrad("crglass", "v", [[0, "#1b1d1f"], [1, "#0a0b0c"]]),
  `<radialGradient id="ID-crclear" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".6" stop-color="#e2e6e8" stop-opacity=".16"/><stop offset="1" stop-color="#b9c0c4" stop-opacity=".42"/></radialGradient>`,
  `<radialGradient id="ID-crcoil"><stop offset=".3" stop-color="#000" stop-opacity=".5"/><stop offset=".42" stop-color="#000" stop-opacity=".12"/><stop offset=".8" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#000" stop-opacity=".34"/></radialGradient>`,
  `<radialGradient id="ID-crfall" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fffdf4" stop-opacity=".62"/><stop offset=".45" stop-color="#fff6e0" stop-opacity=".2"/><stop offset=".95" stop-color="#fff6e0" stop-opacity="0"/></radialGradient>`,
  `<radialGradient id="ID-crlit"><stop offset="0" stop-color="#fffdf4" stop-opacity=".8"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient>`,
].join("");
/* the printer's own touchscreen: dark glass in a thin metal edge, state in words and a progress bar */
const crLcd = (x, y, w, h, r, f, edge = "#b4b5b7") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#0a0b0c" stroke="${edge}" stroke-width="${h * .035}"/><rect class="pd-scr" x="${x + h * .06}" y="${y + h * .06}" width="${w - h * .12}" height="${h * .88}" rx="${r * .7}" stroke-width="${h * .032}"/>
<g style="--lf:${f}px"><text class="lcd pd-lcd" x="${x + w / 2}" y="${y + h * .43}" text-anchor="middle" dominant-baseline="central" fill="#7ec8e3">OFF</text></g>
<g class="p3-bar"><rect x="${x + w * .14}" y="${y + h * .74}" width="${w * .72}" height="${h * .09}" rx="${h * .045}" fill="#3a3f47"/><rect class="p3-bar-fill" x="${x + w * .14}" y="${y + h * .74}" width="${w * .72}" height="${h * .09}" rx="${h * .045}" fill="#3ddc84"/></g>
<path d="M${x + w * .54} ${y + h * .03}H${x + w - r}Q${x + w - h * .03} ${y + h * .03} ${x + w - h * .03} ${y + r}V${y + h * .56}Z" fill="#fff" fill-opacity=".06"/>`;
/* spool: clear flange with windows (it turns), filament behind it, rear flange (dx, dy) further back */
const crReel = (x, y, r, dx, dy) => `<circle cx="${x + dx}" cy="${y + dy}" r="${r}" fill="#8b9194" stroke="#5f6568" stroke-width="2"/><circle cx="${x + dx * .55}" cy="${y + dy * .55}" r="${r * .92}" style="fill:color-mix(in srgb, var(--fil) 62%, #000)"/><circle cx="${x}" cy="${y}" r="${r * .92}" style="fill:var(--fil)"/><circle cx="${x}" cy="${y}" r="${r * .92}" fill="url(#ID-crcoil)"/>
${[.86, .79, .72, .65, .58, .51].map((k) => `<circle cx="${x}" cy="${y}" r="${r * k}" fill="none" stroke="#000" stroke-opacity=".17" stroke-width="${r * .018}"/>`).join("")}
<circle cx="${x}" cy="${y}" r="${r}" fill="url(#ID-crclear)" stroke="#8d9497" stroke-width="2.4"/><circle cx="${x}" cy="${y}" r="${r * .955}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/>
<g class="pd-reel"><circle cx="${x}" cy="${y}" r="${r * .94}" fill="none"/>${[0, 60, 120, 180, 240, 300].map((a) => `<g transform="rotate(${a} ${x} ${y})"><path d="M${x - r * .045} ${y - r * .4}L${x - r * .03} ${y - r * .9}H${x + r * .03}L${x + r * .045} ${y - r * .4}Z" fill="#eef1f2" fill-opacity=".42" stroke="#7f878b" stroke-opacity=".6" stroke-width=".8"/></g>`).join("")}<circle cx="${x}" cy="${y}" r="${r * .42}" fill="#d9dddf" fill-opacity=".55" stroke="#878e92" stroke-width="1.6"/><path d="M${x} ${y - r * .4}V${y - r * .3}M${x + r * .35} ${y + r * .2}L${x + r * .26} ${y + r * .15}M${x - r * .35} ${y + r * .2}L${x - r * .26} ${y + r * .15}" stroke="#6f777b" stroke-width="3"/></g><circle cx="${x}" cy="${y}" r="${r * .29}" fill="#1a1b1c"/>
<path d="M${x - r * .8} ${y - r * .42}A${r * .9} ${r * .9} 0 0 1 ${x - r * .3} ${y - r * .85}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="4" stroke-linecap="round"/>`;
/* cable and clear tube from the head (0, 0) to the right post (x, y): they stretch with the head around their fixed end; w: half sweep, p: parked head */
const crCable = (x, y, w, p) => `<g class="cr-reach" style="transform-origin:${x}px ${y}px;--ta:${(1 + w / x).toFixed(3)};--tb:${(1 - w / x).toFixed(3)};--tp:${(1 - p / x).toFixed(3)};--tc:${(1 + w * 1.6 / x).toFixed(3)};--td:${(1 - w * 1.6 / x).toFixed(3)}"><path d="M-2 -108C-2 -124 8 -130 28 -130C${x * .6} -132 ${x - 18} -126 ${x} ${y}" fill="none" stroke="#2b2c2e" stroke-width="6.4"/><path d="M-2 -110C-1 -126 8 -132 28 -132C${x * .6} -134 ${x - 18} -128 ${x} ${y - 2}" fill="none" stroke="#7b7d80" stroke-width="1.3"/><path d="M3 -108C2 -128 10 -136 30 -136.6C${x * .6} -138 ${x - 16} -134 ${x} ${y - 12}" fill="none" stroke="#7f878b" stroke-width="4.4"/><path d="M3 -108C2 -128 10 -136 30 -136.6C${x * .6} -138 ${x - 16} -134 ${x} ${y - 12}" fill="none" stroke="#f3f5f6" stroke-width="2.6"/><path d="M${x * .42} -139V-126M${x * .74} -138V-124" stroke="#17181a" stroke-width="4.4"/></g>`;
/* print head of the V3 and V3 Plus, nozzle tip at (0, 0): silver shroud with cut corners, round fan */
const crShroud = () => `<path d="M-14 -96L-11 -112H-2L0 -116H8L11 -96Z" fill="#1c1d1e"/><path d="M-9 -108H3M-10 -102H7" stroke="#4e5052" stroke-width="1.6"/><path d="M-24 -88V-16L-16 -6V-3H17V-6L24 -16V-88Z" fill="#232425"/>${pdNozzle(0, 0, 2.8)}
<path d="M-20 -96H20L24 -86V-20L17 -5H-17L-24 -20V-86Z" fill="url(#ID-crhead)" stroke="#494a4c" stroke-width=".9"/><path d="M-24 -30H24V-20L17 -5H-17L-24 -20Z" fill="url(#ID-crlow)"/><path d="M-20 -96H20L23 -88H-23Z" fill="#fff" fill-opacity=".26"/><path d="M-19 -86V-22L-13.6 -9" fill="none" stroke="#fff" stroke-opacity=".34" stroke-width="1.3"/>
<text x="-13" y="-74" font-size="6" font-weight="700" textLength="27" lengthAdjust="spacingAndGlyphs" fill="#f3f3f2">CREALITY</text><circle cx="1" cy="-43" r="17.4" fill="#68696c" stroke="#d2d1d0" stroke-opacity=".65" stroke-width="1.2"/><circle cx="1" cy="-43" r="14.6" fill="#0e0f10"/>${Array.from({ length: 12 }, (_, i) => `<path d="M1 -51.4q3.4 -1.4 4.2 -5.2" fill="none" stroke="#505254" stroke-width="1.5" transform="rotate(${i * 30} 1 -43)"/>`).join("")}<circle cx="1" cy="-43" r="7.6" fill="#2a2b2d" stroke="#050506" stroke-width="1"/><path d="M-4 -47.4A6.6 6.6 0 0 1 3.4 -49.2" fill="none" stroke="#8b8d8f" stroke-width="1.3" stroke-linecap="round"/>`;
/* frame cut out of one plate: w x h, posts p wide, top bar t high, corner radius r, brackets with two screws at the foot */
const crFrame = (w, h, p, t, r, name) => `<path d="M0 ${h}V${r}Q0 0 ${r} 0H${w - r}Q${w} 0 ${w} ${r}V${h}H${w - p}V${t + 3}Q${w - p} ${t} ${w - p - 3} ${t}H${p + 3}Q${p} ${t} ${p} ${t + 3}V${h}Z" fill="url(#ID-crm)" stroke="#4b4c4f" stroke-width="1.2"/>
<path d="M0 ${h}V${r}Q0 0 ${r} 0L${p} ${t}V${h}Z" fill="url(#ID-crmh)"/><path d="M${w - p} ${h}V${t}L${w - r} 0Q${w} 0 ${w} ${r}V${h}Z" fill="url(#ID-crmh)"/><path d="M1.6 ${h - 44}V${r}Q1.6 1.6 ${r} 1.6H${w - r}Q${w - 2.4} 2 ${w - 1.8} ${r}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8"/><path d="M${p - 1.4} ${h}V${t}M${p} ${t + 1.2}H${w - p}M${w - p + 1.4} ${h}V${t}" fill="none" stroke="#38393b" stroke-width="2.4"/>
<text x="${w / 2 - w * .137}" y="${t * .5 + 5.4}" font-size="16" font-weight="700" textLength="${w * .274}" lengthAdjust="spacingAndGlyphs" fill="#fbfbfa">${name}</text>
${[0, w - p].map((x) => `<path d="M${x} ${h - 41}H${x + p - 3}V${h}H${x + 8}L${x} ${h - 9}Z" fill="#fff" fill-opacity=".1" stroke="#4b4c4f" stroke-opacity=".8" stroke-width="1.2"/>${[[.36, 31], [.42, 9]].map(([a, b]) => `<circle cx="${x + p * a}" cy="${h - b}" r="3.3" fill="#d0cfce" stroke="#38393b" stroke-width="1"/><circle cx="${x + p * a}" cy="${h - b}" r="1.2" fill="#2b2b2b"/>`).join("")}`).join("")}`;
/* low base from x to x + w, ground on y = g: dark deck, metal front with the name tag, feet */
const crBase = (x, w, g) => `<path d="M${x + 6} ${g - 50}V${g - 88}Q${x + 6} ${g - 94} ${x + 12} ${g - 94}H${x + 30}L${x + 40} ${g - 84}H${x + w - 40}L${x + w - 30} ${g - 94}H${x + w - 12}Q${x + w - 6} ${g - 94} ${x + w - 6} ${g - 88}V${g - 50}Z" fill="url(#ID-crdeck)"/><path d="M${x + 9} ${g - 91}H${x + 29}L${x + 39} ${g - 81}H${x + w - 39}" fill="none" stroke="#7b7d7f" stroke-opacity=".6" stroke-width="1.2"/>
<path d="M${x + 26} ${g - 92}H${x + w - 26}V${g - 60}H${x + 26}Z" fill="#1b1c1d"/><ellipse cx="${x + 18}" cy="${g - 90}" rx="6" ry="3.4" fill="#17181a"/><ellipse cx="${x + w - 18}" cy="${g - 90}" rx="6" ry="3.4" fill="#17181a"/>`;
const crFront = (x, w, g, name, nw) => `<rect x="${x + 5}" y="${g - 11}" width="26" height="11" rx="3" fill="#141516"/><rect x="${x + w - 33}" y="${g - 11}" width="26" height="11" rx="3" fill="#141516"/><rect x="${x}" y="${g - 54}" width="${w}" height="46" rx="6" fill="url(#ID-crbase)" stroke="#4b4c4f" stroke-width="1"/><path d="M${x} ${g - 49}Q${x} ${g - 54} ${x + 6} ${g - 54}H${x + 16}V${g - 8}H${x + 6}Q${x} ${g - 8} ${x} ${g - 14}Z" fill="url(#ID-crmh)"/><path d="M${x + 4} ${g - 52.4}H${x + w - 6}" stroke="#fff" stroke-opacity=".62" stroke-width="1.6"/>
<rect x="${x + 24}" y="${g - 43}" width="25" height="9" rx="1.4" fill="#f4f4f3"/><text x="${x + 25.6}" y="${g - 35.8}" font-size="8" font-weight="700" textLength="21.6" lengthAdjust="spacingAndGlyphs" fill="#4a4b4d">Ender</text><text x="${x + 51}" y="${g - 35.6}" font-size="8.6" font-weight="700" textLength="${nw}" lengthAdjust="spacingAndGlyphs" fill="#f4f4f3">${name}</text><path d="M${x + 24} ${g - 31.6}h${27 + nw}" stroke="#f4f4f3" stroke-opacity=".8" stroke-width=".9"/><text x="${x + 24}" y="${g - 24}" font-size="6" textLength="46" lengthAdjust="spacingAndGlyphs" fill="#efefee">Creality 3D Printer</text>`;
/* spool holder: ribbed black arm from the bracket (bx, by) to the hub (hx, hy), leg down to the table */
const crHolder = (hx, hy, bx, by, fx, fy) => {
  const L = Math.hypot(hx - bx, by - hy), a = Math.atan2(hy - by, hx - bx) * 180 / Math.PI;
  return `<path d="M${hx - 2} ${hy + 6}L${hx + 24} ${hy + 2}L${fx + 11} ${fy - 30}V${fy - 10}L${fx + 4} ${fy}L${fx - 3} ${fy - 12}Z" fill="url(#ID-crarm)" stroke="#141516" stroke-width="1"/><path d="M${hx + 22} ${hy + 6}L${fx + 9.6} ${fy - 29}" stroke="#7d7f80" stroke-opacity=".7" stroke-width="1.4"/>
<rect x="${bx - 12}" y="${by - 21}" width="25" height="42" rx="2.4" fill="#2b2c2d" stroke="#141516" stroke-width="1"/><circle cx="${bx - 5}" cy="${by - 14}" r="2" fill="#8b8d8e"/><circle cx="${bx - 5}" cy="${by + 14}" r="2" fill="#8b8d8e"/>
<g transform="translate(${bx} ${by}) rotate(${a.toFixed(2)})"><path d="M-6 -19Q-2 -21 6 -20L${L - 6} -25A25 25 0 1 1 ${L - 6} 25L6 21Q-2 21 -6 17Z" fill="url(#ID-crarm)" stroke="#141516" stroke-width="1.2"/><path d="M-2 -18.6L${L - 6} -23.4" stroke="#88898b" stroke-opacity=".8" stroke-width="1.6"/>
<path d="M6 -12L${L * .28} -13.6L${L * .24} -1L6 -2ZM${L * .34} -14L${L - 30} -16.4L${L - 31} -3L${L * .3} -1ZM6 4L${L * .22} 5L${L * .28} 14.6L6 14ZM${L * .28} 5L${L - 31} 3L${L - 30} 16.4L${L * .34} 14.8Z" fill="#17181a" stroke="#5b5d5f" stroke-opacity=".7" stroke-width="1"/></g>
<circle cx="${hx}" cy="${hy}" r="25" fill="#3b3c3e" stroke="#141516" stroke-width="1"/><circle cx="${hx}" cy="${hy}" r="18.6" fill="#232425" stroke="#77797b" stroke-opacity=".7" stroke-width="1.2"/><circle cx="${hx}" cy="${hy}" r="11.6" fill="#0b0c0d"/><path d="M${hx - 8} ${hy - 6}A10 10 0 0 1 ${hx + 6} ${hy - 7.6}" fill="none" stroke="#8d8f91" stroke-width="1.8" stroke-linecap="round"/>`;
};
const crRods = (x, w, y) => `<rect x="${x}" y="${y}" width="${w}" height="9.4" fill="url(#ID-crrod)"/><rect x="${x}" y="${y + 21.6}" width="${w}" height="2.6" fill="#5b5d5f"/><rect x="${x}" y="${y + 35}" width="${w}" height="9.4" fill="url(#ID-crrod)"/>`;
// light kit: strip under the top bar and a soft glow below it and on the plate (no lamp of its own on these printers)
const crLight = (x, y, w, cy) => `<rect x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#dfe3e6"/><rect class="p1-lamp" x="${x}" y="${y}" width="${w}" height="5" rx="2.5" fill="#fff"/><rect class="p1-lamp" x="${x - 14}" y="${y + 2}" width="${w + 28}" height="${w * .9}" fill="url(#ID-crfall)"/><ellipse class="p1-lamp" cx="${x + w / 2}" cy="${cy}" rx="${w * .5}" ry="${w * .13}" fill="url(#ID-crlit)"/>`;

/* Ender-3 V3: frame 336 wide, gold plate, spool on its arm at the right, screen on the right corner of the base */
const crV3 = (light) => {
  const s = 114 / 544, k = 5, by = 392;
  return pdWrap("cr-v3 cr-fine", s, 60 - 271 * s, 133 - 500 * s, pdVars(32 * k, 26, 11 * k, -90), 47, `
<ellipse cx="178" cy="499" rx="168" ry="6" fill="#000" fill-opacity=".34"/><ellipse cx="478" cy="462" rx="34" ry="5" fill="#000" fill-opacity=".22"/>
<path d="M330 316Q344 336 354 356" fill="none" style="stroke:var(--fil)" stroke-width="3"/><path d="M330 440C360 470 420 470 404 452C392 440 360 446 330 420" fill="none" stroke="#303234" stroke-width="6"/>
${crBase(33, 285, 500)}
<g class="pd-gantry"><g transform="translate(0 ${by - 245})">${crRods(20, 296, 186)}</g></g>
${crReel(448, 346, 94.6, -6, -5)}${crHolder(454, 341, 352, 430, 492, 462)}
${crFrame(336, 463, 35, 23, 20, "CREALITY")}
${light ? crLight(50, 25, 236, 392) : ""}
<g class="pd-bed"><rect x="86" y="412" width="172" height="16" rx="3" fill="#1b1c1d"/><path d="M100 416h22l-6 14h-10zM222 416h22l-6 14h-10z" fill="#3d3f41"/><circle cx="172" cy="420" r="5" fill="#55585a"/><path d="M60 374H276L288 405H56Z" fill="url(#ID-crgold)" stroke="#5e5230" stroke-width=".8"/><path d="M61 375H275" stroke="#e8d9a6" stroke-opacity=".7" stroke-width="1.2"/><path d="M62 398l9 -7h12l5 7zM282 398l-9 -7h-12l-5 7z" fill="#cdbd88" fill-opacity=".55"/><rect x="56" y="404.6" width="232" height="3.6" rx="1" fill="#6d5e37"/><rect x="58" y="408" width="228" height="5" rx="1.4" fill="#1f2021"/><path d="M58 408.6H286" stroke="#8d8f90" stroke-width=".9"/>${pdPart(173, by, k)}</g>
<rect x="88" y="426" width="170" height="17" rx="5" fill="#36383a" stroke="#141516" stroke-width="1"/><path d="M93 428.6H253" stroke="#8b8d8f" stroke-opacity=".6" stroke-width="1.3"/>
${crFront(33, 285, 500, "-3 V3", 19)}
<g class="pd-gantry"><g class="pd-x"><rect x="150" y="${by - 88}" width="6" height="66" fill="#17181a"/><rect x="198" y="${by - 88}" width="5" height="66" fill="#17181a"/></g><g transform="translate(176 ${by})">${crCable(126, -110, 11 * k, -90)}</g><g class="pd-x"><g transform="translate(176 ${by})">${crShroud()}</g></g></g>
<path d="M190 436H200V500L190 494Z" fill="#000" fill-opacity=".3"/><path d="M200 430H315L319 497Q319 500 316 500H199Q196 500 196 497Z" fill="#a3a4a6" stroke="#545558" stroke-width="1"/>${crLcd(199, 430, 117, 65, 4.6, 28)}`, CR_E3DEFS);
};

/* Ender-3 V3 Plus: frame 416 x 545 on a wider base, two stays behind the posts, dark plate seen from the edge */
const crV3Plus = (light) => {
  const s = 114 / 632, k = 6, by = 482;
  const stay = (a, b) => `<path d="M${a} 40L${b} 500" stroke="#3d3e40" stroke-width="15"/><path d="M${a} 40L${b} 500" stroke="#8e8f92" stroke-width="12"/><path d="M${a - 4} 40L${b - 4} 500" stroke="#c8c9cb" stroke-opacity=".7" stroke-width="1.6"/>`;
  return pdWrap("cr-v3 cr-v3p cr-fine", s, 60 - 315 * s, 133 - 577 * s, pdVars(32 * k, 30, 11 * k, -118), 48, `
<ellipse cx="212" cy="576" rx="204" ry="6.6" fill="#000" fill-opacity=".34"/><ellipse cx="556" cy="542" rx="34" ry="5" fill="#000" fill-opacity=".22"/>
<path d="M404 380Q428 404 440 426" fill="none" style="stroke:var(--fil)" stroke-width="3.2"/><path d="M410 516C440 552 506 550 512 500" fill="none" stroke="#303234" stroke-width="6.4"/>
${stay(34, 47)}${stay(382, 369)}
${crBase(26, 367, 577)}
<g class="pd-gantry"><g transform="translate(0 ${by - 245})">${crRods(22, 372, 186)}</g></g>
${crReel(526, 424, 94.6, 9, -3)}${crHolder(531, 419, 432, 508, 566, 540)}
${crFrame(416, 545, 38, 26, 22, "CREALITY")}
${light ? crLight(60, 28, 296, 480) : ""}
<g class="pd-bed"><rect x="96" y="492" width="232" height="16" rx="3" fill="#1b1c1d"/><path d="M116 496h26l-7 13h-12zM282 496h26l-7 13h-12z" fill="#85888a"/><circle cx="212" cy="500" r="5" fill="#55585a"/><path d="M62 474H362L372 487H52Z" fill="url(#ID-crplate)" stroke="#17181a" stroke-width=".8"/><path d="M63 474.8H361" stroke="#a3a6a8" stroke-opacity=".6" stroke-width="1.2"/><rect x="52" y="486.4" width="320" height="3.4" rx="1" fill="#8a8d8f"/><rect x="55" y="489.6" width="314" height="5" rx="1.4" fill="#17181a"/>${pdPart(212, by, k)}</g>
<rect x="88" y="506" width="240" height="17" rx="5" fill="#36383a" stroke="#141516" stroke-width="1"/><path d="M93 508.6H323" stroke="#8b8d8f" stroke-opacity=".6" stroke-width="1.3"/>
${crFront(26, 367, 577, "-3 V3 Plus", 40)}
<g class="pd-gantry"><g class="pd-x"><rect x="186" y="${by - 88}" width="6" height="66" fill="#17181a"/><rect x="234" y="${by - 88}" width="5" height="66" fill="#17181a"/></g><g transform="translate(212 ${by})">${crCable(168, -112, 11 * k, -118)}</g><g class="pd-x"><g transform="translate(212 ${by})">${crShroud()}</g></g></g>
<path d="M264 512H274V577L264 571Z" fill="#000" fill-opacity=".3"/><path d="M274 507H390L395 574Q395 577 392 577H273Q270 577 270 574Z" fill="#a3a4a6" stroke="#545558" stroke-width="1"/>${crLcd(273, 507, 119, 65, 4.6, 28)}`, CR_E3DEFS);
};

/* Ender-3 V3 KE: black, spool on top of the frame, the arm runs in front of the posts, wide base with a raised middle, screen on its own stand */
const crKe = (light) => {
  const s = 127 / 716, k = 5.4, by = 365, L = 75 + by - 174 + 3, w = 11 * k, wheel = (x, y) => `<circle cx="${x}" cy="${y}" r="8.6" fill="#1a1b1c" stroke="#6d6f71" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="3.4" fill="#9b9da0"/>`;
  return pdWrap("cr-ke cr-fine", s, 60 - 208 * s, 133 - 481 * s, `${pdVars(32 * k, 26, w, -84)};--zn:${32 * k};--zq:26;--gl:${L}`, 42, `
<ellipse cx="174" cy="480" rx="172" ry="6.4" fill="#000" fill-opacity=".36"/><ellipse cx="392" cy="470" rx="46" ry="4.6" fill="#000" fill-opacity=".28"/>
<path d="M30 206C16 262 -14 312 -15 360Q-15 396 14 410" fill="none" stroke="#303234" stroke-width="7.4"/><path d="M28.4 206C14.4 262 -15.6 312 -16.6 360Q-16.6 396 12 408" fill="none" stroke="#7b7d80" stroke-width="1.5"/>
<path d="M164 6V-46H203V6Z" fill="url(#ID-crblk)" stroke="#141516" stroke-width="1"/><path d="M171.6 -40V-10M180 -40V-10M188.4 -40V-10M196 -40V-10" stroke="#c9cccd" stroke-opacity=".85" stroke-width="3.4" stroke-linecap="round"/>
${crReel(179, -138, 95.6, 7, 3)}<circle cx="179" cy="-138" r="27" fill="#0d0e0f"/><path d="M179 -138m-25 0h50M179 -138m0 -25v50" stroke="#2f3133" stroke-width="4"/><circle cx="175" cy="-158" r="16.4" fill="#46484a" stroke="#141516" stroke-width="1"/><circle cx="176.6" cy="-155.4" r="10" fill="#0a0b0c"/><path d="M164 -165A13 13 0 0 1 180 -170.6" fill="none" stroke="#a3a5a7" stroke-width="2" stroke-linecap="round"/>
<path d="M27 410V10Q27 0 37 0H333Q343 0 343 10V410H305V20H64V410Z" fill="url(#ID-crblv)" stroke="#17181a" stroke-width="1.2"/><rect x="27" y="19" width="37" height="391" fill="url(#ID-crblk)"/><rect x="305" y="19" width="38" height="391" fill="url(#ID-crblk)"/><path d="M29 10Q29 1.8 38 1.8H332" fill="none" stroke="#a5a7a9" stroke-opacity=".75" stroke-width="1.8"/><path d="M27 19H343" stroke="#17181a" stroke-width="1.2"/><path d="M64 21.2H305" stroke="#0f1011" stroke-width="2.6"/>${[35, 55, 313, 334].map((x) => `<circle cx="${x}" cy="${x > 200 ? 398 : 354}" r="2" fill="#0f1011"/>`).join("")}
${light ? crLight(76, 23, 216, 364) : ""}
<g class="cr-feed" style="transform-origin:209px -3px"><g class="cr-lean" style="transform-origin:209px -3px;--ta:${(-w / L).toFixed(4)};--tb:${(w / L).toFixed(4)};--tp:${(-84 / L).toFixed(4)};--tc:${(-w * 1.6 / L).toFixed(4)};--td:${(w * 1.6 / L).toFixed(4)}"><path d="M209 -3C208 60 184 130 178 ${L - 3}" fill="none" stroke="#6b7174" stroke-width="4.4"/><path d="M209 -3C208 60 184 130 178 ${L - 3}" fill="none" style="stroke:var(--fil)" stroke-width="2.8"/></g></g>
<g transform="rotate(8 218 -20)"><rect x="203" y="-39" width="31" height="38" rx="3" fill="url(#ID-crblv)" stroke="#17181a" stroke-width="1"/><circle cx="208" cy="-34" r="2.2" fill="#a3a5a7"/><circle cx="229" cy="-34" r="2.2" fill="#a3a5a7"/><circle cx="208" cy="-6" r="2.2" fill="#a3a5a7"/><path d="M212 -26h14M212 -20h14" stroke="#5f6163" stroke-width="1.4"/></g>
<path d="M22 420L32 398H314L326 420Z" fill="url(#ID-crdeck)"/><path d="M33 399H313" stroke="#77797b" stroke-opacity=".7" stroke-width="1.2"/><rect x="78" y="396" width="180" height="12" rx="3" fill="#101112"/>
<g class="pd-bed"><rect x="80" y="384" width="194" height="7" rx="2" fill="#2a2c2e"/><path d="M92 388h30v12H92zM228 388h30v12h-30z" fill="#1b1c1d"/><path d="M84 376v12M268 376v12M144 377v10M210 377v10" stroke="#8b8d8f" stroke-width="4.4"/><path d="M76 355H290L298 371H56Z" fill="url(#ID-crplate)" stroke="#141516" stroke-width=".8"/><path d="M77 355.8H289" stroke="#b5b7b9" stroke-opacity=".7" stroke-width="1.2"/><path d="M66 368l5 -4h14l3 4zM287 368l-5 -4h-14l-3 4z" fill="#b5b8ba" fill-opacity=".5"/><rect x="56" y="370.4" width="242" height="4" rx="1" fill="#9da0a2"/><rect x="59" y="374" width="236" height="4.6" rx="1.4" fill="#17181a"/>${pdPart(176, by, k)}</g>
<path d="M12 474H56V481H12ZM258 474H304V481H258Z" fill="#0e0f10"/><path class="cr-foot" d="M0 432Q0 425 7 424L24 420H94L102 405H238L248 420H322L340 424Q347 425 347 432V464Q347 474 337 474H10Q0 474 0 464Z" fill="url(#ID-crblv)" stroke="#141516" stroke-width="1.2"/><path d="M4 429Q5 426 9 425.6L25 422H95L103.4 407H237L247 422H321L338 425.6" fill="none" stroke="#b5b7b9" stroke-opacity=".6" stroke-width="1.5"/><path d="M164 406H238L248 420H322L340 424Q346 425 346 432V464Q346 473 337 473H232Z" fill="#000" fill-opacity=".14"/><path d="M8 470.4H339" stroke="#0e0f10" stroke-width="2"/>
<text x="112" y="446" font-size="17" font-weight="700" textLength="106" lengthAdjust="spacingAndGlyphs" fill="#fafafa">CREALITY</text>
<g class="pd-gantry"><g transform="translate(0 ${by - 174})"><g class="pd-x"><path d="M190 66C188 34 158 14 146 44Q138 64 136 122" fill="none" stroke="#55575a" stroke-width="14"/><path d="M190 66C188 34 158 14 146 44Q138 64 136 122" fill="none" stroke="#1d1e20" stroke-width="12"/><path d="M193 60C188 28 156 8 143 42Q135 62 133 122" fill="none" stroke="#8b8d90" stroke-opacity=".7" stroke-width="1.5"/></g>
${wheel(67, 88)}${wheel(302, 86)}${wheel(67, 142)}${wheel(302, 142)}<path d="M94 124Q112 134 136 126V132Q110 142 92 130Z" fill="#17181a"/><rect x="74" y="78" width="43" height="22" fill="#26282a"/><rect x="74" y="68" width="43" height="12" rx="1.4" fill="#d9dbdc" stroke="#8b8d8f" stroke-width=".8"/><path d="M75 70H116" stroke="#fff" stroke-width="1.4"/>
<rect x="24" y="97" width="296" height="27" rx="1.6" fill="url(#ID-crblv)" stroke="#121314" stroke-width="1"/><path d="M34 99.4H312" stroke="#a9abad" stroke-opacity=".7" stroke-width="1.5"/><path d="M34 106H312M34 116.6H312" stroke="#0e0f10" stroke-width="2.6"/><path d="M34 108.2H312M34 118.8H312" stroke="#6d6f71" stroke-opacity=".7" stroke-width="1"/>
<rect x="18" y="93" width="13" height="46" rx="2.4" fill="#2b2c2e" stroke="#0e0f10" stroke-width="1"/><path d="M16 105h15M16 113h15M16 121h15" stroke="#b9bbbd" stroke-width="2"/><rect x="311" y="98" width="40" height="27" rx="2" fill="#434547" stroke="#121314" stroke-width="1"/><path d="M313 100H349" stroke="#a9abad" stroke-opacity=".7" stroke-width="1.4"/><path d="M351 95L357 104V120L351 134H346V95Z" fill="#26282a" stroke="#0e0f10" stroke-width="1"/>
<g class="pd-x"><rect x="153" y="58" width="42" height="17" rx="3" fill="#37393b" stroke="#121314" stroke-width="1"/><circle cx="160" cy="64" r="2.4" fill="#a3a5a7"/><circle cx="189" cy="64" r="2.4" fill="#a3a5a7"/><path d="M168 58h14v8h-14Z" fill="#121314"/>
<path d="M146 140H208V168H200L194 160H182V167H172L166 158H158L154 168H146Z" fill="#17181a"/><rect x="172" y="150" width="13" height="17" rx="2" fill="#8e2a1d"/>${pdNozzle(178, 174, 2.8)}
<path d="M154 74H203L208 84V166L198 170L192 161H184L183 154H171L169 161H164L158 170L146 166V84Z" fill="url(#ID-crblk)" stroke="#0e0f10" stroke-width="1.2"/><path d="M155 76H202" stroke="#a9abad" stroke-opacity=".8" stroke-width="1.6"/><path d="M155 84V150L160 158M199 84V150L194 158" fill="none" stroke="#0e0f10" stroke-width="1.6"/><path d="M156.4 84V149" stroke="#86888a" stroke-opacity=".7" stroke-width="1"/>
<text x="164" y="82.6" font-size="5.6" font-weight="700" textLength="26" lengthAdjust="spacingAndGlyphs" fill="#e3e4e5">CREALITY</text><path d="M164.6 89V102M170.8 89V102M177 89V102M183.2 89V102M189.4 89V102" stroke="#08090a" stroke-width="3.2" stroke-linecap="round"/><path d="M150.6 92V120M203.6 92V120" stroke="#08090a" stroke-width="2.2"/>
<circle cx="177" cy="129" r="15.6" fill="#17181a" stroke="#7d7f81" stroke-width="1.6"/><circle cx="177" cy="129" r="11.6" fill="#050606"/><path d="M177 129V117.6M177 129L186.8 134.6M177 129L167.2 134.6" stroke="#8b8d8f" stroke-width="2.6"/><circle cx="177" cy="129" r="3" fill="#8b8d8f"/><path d="M171 147v4M177 147v4M183 147v4" stroke="#6d6f71" stroke-width="2.2" stroke-linecap="round"/></g></g></g>
<path d="M350 459H431Q435 460 435 465V470Q435 473 431 473H352Q347 473 347 469Z" fill="#141516"/><path d="M356 384H424Q430 384 431 390L437 458Q437 463 432 463H352Q347 463 347 458L350 390Q351 384 356 384Z" fill="url(#ID-crblv)" stroke="#121314" stroke-width="1.2"/><path d="M354 387H426" stroke="#a9abad" stroke-opacity=".75" stroke-width="1.6"/><path d="M352 453H432L434 460H350Z" fill="#17181a"/>${crLcd(357, 390.5, 70, 58, 3.6, 18, "#67696b")}`, CR_E3DEFS);
};

const CR_K2 = { w: 404, h: 545, name: "K2" }, CR_K2PRO = { w: 445, h: 573, name: "K2 Pro" }, CR_K2PLUS = { w: 495, h: 640, name: "K2 Plus", plus: true };
// the Ender printers have no lamp of their own: one is drawn only when `light` is set (light kit)
const CR_MODELS = {
  __proto__: null,
  k2: () => crK2({ ...CR_K2, cfs: true }), k2solo: () => crK2(CR_K2), k2pro: () => crK2({ ...CR_K2PRO, cfs: true }), k2prosolo: () => crK2(CR_K2PRO), k2plus: () => crK2({ ...CR_K2PLUS, cfs: true }), k2plussolo: () => crK2(CR_K2PLUS),
  ender3v3: (c) => crV3(c.light), ender3v3plus: (c) => crV3Plus(c.light), ender3v3ke: (c) => crKe(c.light),
};
// "k2_svg", "Creality K2 Combo", "Creality K2 Pro", "Creality Ender-3 V3 KE"...
const crModel = (m) => CR_MODELS[String(m || "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^creality/, "").replace(/svg$/, "").replace(/combo$/, "")];
const P3D_BEFORE_CR = SVG.printer_3d;
SVG.printer_3d = (c) => { const f = crModel(c && c.model); return f ? f(c) : P3D_BEFORE_CR(c); };
