/* LG ceiling ventilation unit with heat exchanger (150 m³/h): 550 x 640 x 340 mm, four ducts of 125 mm. The cover as the photo of LG shows it, straight on; the exchanger behind it is drawn as thin lines, because the operating mode says which way the air takes. */
Object.assign(LG_SY, { co2: "M-5.2-3.4A3.6 4.6 0 1 0-5.2 3.4M1.4-4.6A3 4.6 0 1 0 1.41-4.6M5.6 2.4Q7.4.6 8.8 2.4Q9.2 4 5.6 6.8H9.2", exchange: "M-9-5L-3-5L3 5H9M9-5H3L-3 5H-9M-6-8L-9-5L-6-2M6 2L9 5L6 8", bypass: "M-9 5H-5Q-5-5 0-5T5 5H9M6 2L9 5L6 8M-2.6 5H2.6" });
const LGH_VENT = { vent_auto: ["auto", "#8f8cf5"], vent_heat_exchange: ["exchange", "#ff9a3d"], vent_nature: ["bypass", "#35c4d8"] };
LG_OWN.heat_recovery = {
  svg: () => {
    const x = 79.3, w = 89.4, y = 8, h = 104, R = x + w, b = y + h, ys = [27, 94.5], cx = x + w / 2, cy = y + h / 2;
    const duct = (s, q) => { const a = s < 0 ? x - 13 : R, e = s < 0 ? a : a + 9.6; return `<rect x="${f1(a)}" y="${q - 10.2}" width="13" height="20.4" fill="url(#ID-lghduct)"/><rect x="${f1(e)}" y="${q - 11}" width="3.4" height="22" rx="1" fill="url(#ID-lghduct)"/><path d="M${f1(e)} ${q - 11}v22M${f1(e + 3.4)} ${q - 11}v22" stroke="#4d5358" stroke-width=".35"/>`; };
    const way = (k, d) => `<path class="lghv ${k}" d="${d}"/>`, D = 25, dia = `M${cx} ${cy - D}L${cx + D} ${cy}L${cx} ${cy + D}L${cx - D} ${cy}Z`;
    return lghAll(lgpGrads(`<pattern id="ID-lghfin" width="1.62" height="8" patternUnits="userSpaceOnUse"><rect width="1.62" height="8" fill="#f1f2f2"/><rect width=".5" height="8" fill="#fdfdfd"/><rect x="1.2" width=".42" height="8" fill="#cfd3d5"/></pattern>${lgGrad("lghduct", [[0, "#5e6469"], [.2, "#b9bfc3"], [.42, "#d9dddf"], [.75, "#8d9398"], [1, "#4f555a"]])}${lgGrad("lghcover", [[0, "#fff", .5], [.35, "#fff", 0], [1, "#48515a", .22]], 0, 0, .7, 1)}<clipPath id="ID-lghcore"><path d="${dia}"/></clipPath>`),
    `${ys.map((q) => duct(-1, q) + duct(1, q)).join("")}<rect x="${x - 1.6}" y="39.6" width="3" height="42" fill="#a3a9ad"/><rect x="${f1(R - 1.4)}" y="39.6" width="3" height="42" fill="#8f959a"/>
<rect x="${x + 1.2}" y="${y + 2}" width="${w}" height="${h}" rx="4" fill="#0c1116" opacity=".2"/><rect class="lgbox" x="${x}" y="${y}" width="${w}" height="${h}" rx="3.6" fill="url(#ID-lghfin)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3.6" fill="url(#ID-lghcover)"/><rect x="${x + .2}" y="${y + .2}" width="${w - .4}" height="${h - .4}" rx="3.4" fill="none" stroke="#aab0b4" stroke-width=".45"/><path d="M${x + 4} ${y + .7}H${R - 4}" stroke="#fff" stroke-width=".7"/><rect x="${x + 3.4}" y="${y + 3.6}" width="13" height="5" rx="1" fill="#f3f4f4"/>${lgaLogo(x + 9.8, y + 6.2, 2.6, "#8b9196", "#f3f4f4")}
<g class="lghv-core"><path d="${dia}" fill="#fff" fill-opacity=".55" stroke="#8a9298" stroke-width=".7"/><g clip-path="url(#ID-lghcore)"><path d="${Array.from({ length: 11 }, (_, i) => `M${f1(cx - 26 + i * 2.6)} ${f1(cy - 1 + i * 2.6)}l26-26`).join("")}" stroke="#a9b0b5" stroke-width=".35" fill="none"/></g></g>
${way("fresh vin", `M244 ${ys[0]}H${R - 8}`)}${way("stale vin", `M4 ${ys[1]}H${x + 8}`)}${way("fresh vex", `M${R - 8} ${ys[0]}L${cx + 14} ${cy - 13}L${cx - 2} ${cy + 2}Q${cx - 4} ${cy + 26} ${cx + 16} ${cy + 27}L${R - 8} ${ys[1]}`)}${way("stale vex", `M${x + 8} ${ys[1]}L${cx - 14} ${cy + 13}L${cx + 2} ${cy - 2}Q${cx + 4} ${cy - 26} ${cx - 16} ${cy - 27}L${x + 8} ${ys[0]}`)}${way("fresh vby", `M${R - 8} ${ys[0]}Q${R - 15} ${cy} ${R - 8} ${ys[1]}`)}${way("stale vby", `M${x + 8} ${ys[1]}Q${x + 15} ${cy} ${x + 8} ${ys[0]}`)}
${way("fresh vout", `M${R - 8} ${ys[1]}H240`)}${way("stale vout", `M${x + 8} ${ys[0]}H8`)}<path class="lghv-tip fresh" d="M238 ${ys[1] - 4}l6 4-6 4z"/><path class="lghv-tip stale" d="M10 ${ys[0] - 4}l-6 4 6 4z"/><g transform="translate(${cx} ${cy}) scale(.62)"><circle class="lghv-disc" r="13"/><path class="lgsy lgsy-s"/></g>`, [[3, 42, 74, 37], [172, 42, 74, 37]], [cx, cy, 1.2]);
  },
  draw: (g, { hass, c, badge, m }) => {
    const fan = hass.states[c.entity], sel = hass.states[c.entity_mode], a = (fan && fan.attributes) || {}, bad = m.st === "unavailable", ids = [c.entity, c.entity_mode].filter(Boolean), unk = bad && lghUnknown(hass, ids), on = !bad && m.st !== "off", mode = lgWordOf(sel && sel.state), known = LGH_VENT[mode], air = [], rest = [];
    const [sy, col] = known || (m.bypass ? LGH_VENT.vent_nature : LGH_VENT.vent_heat_exchange), pct = Number(a.percentage), p = pct > 0 ? pct / 100 : null;
    if (!bad) {
      if (on) air.push(a.preset_mode === "auto" ? { sy: "fan", b: "A", t: tr(hass, "auto") } : { sy: "fan", p, b: p ? String(Math.round(pct)) : "", t: tr(hass, "fan_speed") });
      if (known && !on) air.push({ sy, t: stateText(hass, sel) });
      const l = [], of = [].concat(c.lamps || []), time = (i) => /start|stop|sleep|timer|turn_o/.test(`${((hass.entities || {})[i] || {}).translation_key || ""} ${i}`);
      lgLampList(hass, { ...c, lamps: [...(c.entity_co2 ? [c.entity_co2] : []), ...of.filter((i) => !time(i))] }, air, [], [[/carbon_dioxide|co2/, "co2"], ...LGH_LAMPS]); lgLampList(hass, { ...c, lamps: of.filter(time) }, rest, []);
    }
    const said = on && known ? sel : null; badge.textContent = bad ? tr(hass, unk ? "unknown" : "unavailable") : said ? stateText(hass, said) : badge.textContent; lghBadge(badge, on ? col : "");
    lghShow(g, bad, unk, [air, rest], { "lgh-on": on, "lgh-run": on, "lghv-ex": on && sy === "exchange", "lghv-by": on && sy === "bypass", "lghv-auto": on && sy === "auto" });
    g.querySelector(".lgsy-s").setAttribute("d", bad ? "" : LG_SY[on ? sy : "standby"]); g.style.setProperty("--lga", on ? col : "#7c858d"); g.style.setProperty("--lgv", `${(2 - 1.4 * (p ?? .5)).toFixed(2)}s`);
  },
};
