/* LG water heaters, THERMA V heat pump, water purifier, ceiling fan and tiiun plant cultivators. All drawn in SVG, no photo, straight from the front (the ceiling fan straight from below), in the proportions of LG's data sheets (docs/cards/lg-home.md).
   As in 4b_care.js: one .lgbox (the body, never changed by a state), lamps (.lgbd) beside it, the sign for unknown or no connection (.lgsy-b). 6_home.css moves the rest. */
Object.assign(LG_SY, {
  flower: "M-2.3 -6.7a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M1.22 -4.14a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M-0.13 -0.01a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M-4.47 -0.01a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M-5.82 -4.14a2.3 2.3 0 1 0 4.6 0a2.3 2.3 0 1 0-4.6 0M0 2.6V9.4M0 8Q3.6 7.6 4.8 5", herb: "M0 9V-8M0-4Q3.6-4.4 4.8-8M0-4Q-3.6-4.4-4.8-8M0 1Q4.6.6 6 -3M0 1Q-4.6.6-6-3M0 6Q4.6 5.6 6 2M0 6Q-4.6 5.6-6 2",
  waterheat: "M-8 5.4A8 3 0 0 0 8 5.4V-5.4A8 3 0 0 0-8-5.4ZM-8-5.4A8 3 0 0 0 8-5.4M-3 6q-2-2.4 0-4.4t0-4M3 6q-2-2.4 0-4.4t0-4", inlet: "M-9 0H5M0-5L5 0L0 5M9-7V7", outlet: "M-5 0H9M4-5L9 0L4 5M-9-7V7",
  hotdrop: "M-2-9Q4-2 3 2.6A5 5 0 0 1-7 2.6Q-8-2-2-9M6-8q2 2 0 4t0 4M9.4-8q2 2 0 4t0 4", colddrop: "M-3-9Q3-2 2 2.6A5 5 0 0 1-8 2.6Q-9-2-3-9M7-7.4V.4M3.6-5.6L10.4-1.4M3.6-1.4L10.4-5.6", drop: "M0-9Q6.4-1.6 5.4 3.2A5.5 5.5 0 0 1-5.4 3.2Q-6.4-1.6 0-9", mineral: "M0-9Q6.4-1.6 5.4 3.2A5.5 5.5 0 0 1-5.4 3.2Q-6.4-1.6 0-9M-2 3.4H2M0 1.4V5.4", soda: "M0-9Q6.4-1.6 5.4 3.2A5.5 5.5 0 0 1-5.4 3.2Q-6.4-1.6 0-9M-1.8 3.6h.01M1.6 4.6h.01M.6 1h.01",
});
const lghAll = (defs, body, lamps, [mx, my, mk = .9], cls = "") => `${defs}<g class="lga lgp lgh${cls}">${body}${(Array.isArray(lamps[0]) ? lamps : [lamps]).map((l) => lgLamps(...l)).join("")}${lgaMark(mx, my, mk)}</g>`;
const lghText = (x, y, s, cls = "", more = "") => `<text class="lgh-n ${cls}" x="${x}" y="${y}" font-size="${s}" text-anchor="middle"${more}></text>`;
const lghDeg = (v) => (Number.isNaN(v) || v == null ? "" : `${Math.round(v)}°`);
// what is the same for all of them: signs beside the body, the sign for no value, the classes
const lghShow = (g, bad, unknown, list, on = {}) => {
  g.querySelectorAll(".lgbd").forEach((b, i) => lgLampsIn(b, ((Array.isArray(list[0]) ? list[i] : i ? [] : list) || []).map(lgModeLamp), 0, 4));
  g.querySelector(".lgsy-b").setAttribute("d", bad ? LG_SY[unknown ? "unknown" : "nolink"] : ""); g.querySelector(".lgback").setAttribute("r", bad ? "14.5" : "0");
  Object.entries({ ...on, "lgp-gone": bad }).forEach(([k, v]) => g.classList.toggle(k, !!v));
};
// the badge in the colour of the drawing; "" = grey, as when the card is at rest; null = as the card has it
const lghBadge = (b, col) => { b.style.background = col == null ? "" : col ? `color-mix(in srgb,${col} 22%,transparent)` : "var(--secondary-background-color)"; b.style.color = col == null ? "" : col ? `color-mix(in srgb,${col} 80%,var(--primary-text-color))` : "var(--secondary-text-color)"; };
const lghUnknown = (hass, ids) => ids.filter((i) => hass.states[i]).some((i) => hass.states[i].state === "unknown") && !ids.some((i) => (hass.states[i] || {}).state === "unavailable");
// entities of the option lamps that the lists of the air models do not know
const LGH_LAMPS = [[/silent|quiet/, "quiet"], [/hot_water_mode|heating_water/, "waterheat"], [/hot_?water.*temp/, "waterheat"], [/in_water|inlet/, "inlet"], [/out_water|outlet/, "outlet"], ...LG_CLAMPS];

/* ---- heat pump water heaters: 580 x 2008 x 582 mm (270 L) and 580 x 1625 x 582 mm (200 L) ---- */
const LGH_WATER = { heat_pump: ["heat", "#35c4d8", .5], eco: ["leaf", "#4cc36a", .35], auto: ["leaf", "#4cc36a", .35], performance: ["turbo", "#ff7a33", 1], turbo: ["turbo", "#ff7a33", 1], high_demand: ["turbo", "#ff7a33", 1], electric: ["bolt", "#ff7a33", 1], vacation: ["calendar", "#9b9dff", 0], standby: ["standby", "#8d9cab", 0] };
const lghTank = (h) => {
  const x = 6, w = 37.5, R = x + w, b = 135, t = f1(b - h), seam = f1(t + 25.2), sx = 20.7, sw = 8.6, c = sx + sw / 2, d = `M${x} ${f1(t + 4)}Q${x} ${t} ${x + 3} ${t}H${R - 3}Q${R} ${t} ${R} ${f1(t + 4)}V${b - 1.6}Q${R} ${b} ${R - 2} ${b}H${x + 2}Q${x} ${b} ${x} ${b - 1.6}Z`;
  const pipe = (y, col) => `<path d="M${R - .4} ${f1(y)}h3.6" stroke="${col}" stroke-width="2.6"/><path d="M${R - .4} ${f1(y - .6)}h3.6" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/><path d="M${R + 2} ${f1(y - 1.8)}v3.6" stroke="${col}" stroke-width="1.3"/>`;
  return lghAll(lgpGrads(`${lgGrad("lghsilver", [[0, "#7f8487"], [.05, "#a5aaad"], [.13, "#d9dcde"], [.24, "#eceeef"], [.38, "#c9cdcf"], [.6, "#bfc3c6"], [.78, "#d6d9db"], [.9, "#b0b5b8"], [.97, "#8b9094"], [1, "#6d7276"]], 0, 0, 1, 0)}<pattern id="ID-lghbrush" width="1.7" height="160" patternUnits="userSpaceOnUse"><path d="M.2 0V160M.9 0V160M1.35 0V160" stroke="#59605f" stroke-width=".13" opacity=".34"/><path d="M.55 0V160" stroke="#fff" stroke-width=".16" opacity=".4"/></pattern>${lgGrad("lghgloss", [[0, "#2c3034"], [.16, "#0a0b0d"], [.7, "#050607"], [1, "#24282b"]], 0, 0, 1, 0)}<clipPath id="ID-lghtank"><path d="${d}"/></clipPath>`), `${lgpFloor(25, 23)}
<g class="lgh-air"><path class="in" d="M11 ${f1(t - 12)}V${f1(t - 1.5)}M15 ${f1(t - 10)}V${f1(t - 1.5)}"/><path class="out" d="M34.6 ${f1(t - 1.5)}V${f1(t - 10)}M38.6 ${f1(t - 1.5)}V${f1(t - 12)}"/></g>
${pipe(t + 33, "#b9773f")}${pipe(t + 38.4, "#b9773f")}${pipe(b - 13, "#c9b26a")}<path class="lgbox" d="${d}" fill="url(#ID-lghsilver)"/><path d="${d}" fill="url(#ID-lghbrush)"/>
<g clip-path="url(#ID-lghtank)"><path d="M${x} ${t}H${R}V${f1(t + 4.2)}H${x}Z" fill="#17191b"/><path d="M${x} ${t}H${R}" stroke="#6b7176" stroke-width="1.2"/><path d="M${x} ${f1(t + 4.5)}H${R}" stroke="#fff" stroke-opacity=".65" stroke-width=".4"/><path d="M${x} ${b - 5}H${R}V${b}H${x}Z" fill="#141618"/><path d="M${x} ${b - 5.2}H${R}" stroke="#4d5357" stroke-width=".5"/></g>
<rect x="${sx}" y="${f1(t + 4.2)}" width="${sw}" height="${f1(h - 9.2)}" fill="url(#ID-lghgloss)"/><path d="M${sx + 1.1} ${f1(t + 5)}V${b - 5.4}" stroke="#fff" stroke-opacity=".2" stroke-width=".5"/><path class="lgh-edge" d="M${sx + .15} ${f1(t + 4.6)}V${b - 5.4}M${f1(sx + sw - .15)} ${f1(t + 4.6)}V${b - 5.4}"/>
<path d="M${x} ${seam}H${R}" stroke="#2a2e31" stroke-width=".55"/><path d="M${x} ${f1(+seam + .5)}H${sx}M${f1(sx + sw)} ${f1(+seam + .5)}H${R}" stroke="#fff" stroke-opacity=".6" stroke-width=".35"/>
${lgaLogo(c + .5, f1(t + 7.4), 2, "#e8ebed", "#0a0b0d")}${lghText(c + .4, f1(t + 13.6), 4.5, "lgh-lcd")}<path class="lgh-lit" d="M${f1(c - 2.6)} ${f1(t + 15.8)}h2M${f1(c + .6)} ${f1(t + 15.8)}h2"/>
<g class="lgh-keys">${[[-1.7, 18.2], [1.7, 18.2], [-1.7, 21], [1.7, 21]].map(([a, y]) => `<rect x="${f1(c + a - 1.15)}" y="${f1(t + y - 1)}" width="2.3" height="2" rx=".7"/>`).join("")}</g>${lgaWord(c, f1(t + 24.2), 1.2, "ThinQ", "#aeb5ba")}
<g transform="translate(${c} ${f1(+seam + 8)}) scale(.34)"><path class="lgsy lgsy-s"/></g>`, [50, f1(t + 1), 36, f1(Math.min(h - 6, 96))], [x + w / 2, f1((t + b) / 2 + 6)]);
};
LG_OWN.thermo_heater = {
  svg: ([model]) => lghTank(model === "wh27s" ? 129.8 : 105.1),
  draw: (g, { hass, c, badge, mode, temp, target, power }) => {
    const main = hass.states[c.entity], sel = hass.states[c.entity_mode], ids = [c.entity, c.entity_mode, c.entity_temp].filter(Boolean), bad = mode === "unavailable" || (main || sel) && [main, sel].filter(Boolean).every((s) => /^(unavailable|unknown)$/.test(s.state)), said = [sel, main].find((s) => s && !/^(unavailable|unknown)$/.test(s.state)), off = mode === "off", word = off ? "off" : lgWordOf(said && said.state);
    const [sy, col, pace] = LGH_WATER[word] || (mode === "boost" ? LGH_WATER.performance : mode === "pause" ? LGH_WATER.standby : LGH_WATER.heat_pump), list = [];
    // it heats: a power sensor says so, otherwise the water is colder than the target
    const run = !bad && !off && pace > 0 && (Number.isNaN(power) ? !(temp >= target) : power >= Number(c.green_above));
    if (!bad) {
      if (!off) list.push({ sy, c: col, t: badge.textContent });
      if (!Number.isNaN(temp)) list.push({ sy: "temper", b: String(Math.round(temp)), p: target > 15 ? Math.max(0, Math.min(1, (temp - 15) / (target - 15))) : null, t: tr(hass, "temperature") });
      if (!Number.isNaN(target)) list.push({ sy: "goal", b: String(Math.round(target)), t: tr(hass, "target") });
      if (run && !Number.isNaN(power)) list.push({ sy: "bolt", t: `${Math.round(power)} W` });
      lgLampList(hass, c, list, [], LGH_LAMPS);
    }
    const unk = lghUnknown(hass, [c.entity || c.entity_mode]); if (bad) badge.textContent = tr(hass, unk ? "unknown" : "unavailable"); else if (said && !off) badge.textContent = stateText(hass, said);
    lghShow(g, bad, unk, list, { "lgh-on": !bad && !off, "lgh-run": run });
    lghBadge(badge, bad || off ? "" : col);
    g.querySelector(".lgh-lcd").textContent = bad || off ? "" : lghDeg(c.lcd_value === "target" || Number.isNaN(temp) ? target : temp); g.querySelector(".lgsy-s").setAttribute("d", bad ? "" : LG_SY[off ? "standby" : sy]);
    g.style.setProperty("--lga", off || bad ? "#7c858d" : col); g.style.setProperty("--lgv", `${(1.8 - pace).toFixed(2)}s`);
  },
};

/* ---- THERMA V R290 Monobloc: outdoor unit 1560 x 1019 x 520 mm, control unit 420 x 490 x 141 mm, both to one scale ---- */
const LGH_CLIMATE = { heat: ["wake", "#ff7a33", "#ef5a34", "#4a90e2"], cool: ["frost", "#2ea8f5", "#3b9df0", "#f0905a"], auto: ["auto", "#8f8cf5", "#c86fd8", "#6f8fe8"], heat_cool: ["auto", "#8f8cf5", "#c86fd8", "#6f8fe8"], dry: ["humid", "#2fbf9f", "#2fbf9f", "#4a90e2"] };
const lghTherma = () => {
  const x = 6, y = 24, w = 156, h = 97.6, R = x + w, b = y + h, p = 3.05, n = 32, fx = 49, fy = 71, fr = 38, hot = "#ff7a33", screw = (a, q) => `<circle cx="${a}" cy="${q}" r=".75" fill="#1b1c1f"/><circle cx="${a - .2}" cy="${q - .2}" r=".3" fill="#777b81"/>`;
  const blade = (a) => `<path transform="rotate(${a})" d="M4-5Q14-26-3-34.4Q-20-34-27-22Q-17-24-9.6-15Q-6-10-5-3Z" fill="url(#ID-lghblade)" stroke="#8b9198" stroke-width=".35" stroke-opacity=".55"/>`;
  return lghAll(lgpGrads(`<pattern id="ID-lghrib" x="${x}" y="${y}" width="8" height="${p}" patternUnits="userSpaceOnUse"><rect width="8" height="${p}" fill="#393b40"/><rect width="8" height=".45" fill="#5c5f65"/><rect y=".45" width="8" height=".6" fill="#45484d"/><rect y="2.3" width="8" height=".75" fill="#1a1b1e"/></pattern>
<pattern id="ID-lghbrick" x="${x}" y="${y}" width="11.6" height="${p * 2}" patternUnits="userSpaceOnUse">${[[0, 0], [5.8, p], [-5.8, p]].map(([a, q]) => `<rect x="${a + .3}" y="${q}" width="11" height="1.35" fill="#44474c"/><rect x="${a + .3}" y="${q}" width="11" height=".42" fill="#70747a"/><path d="M${a + .3} ${q + 1.35}h11" stroke="#0c0d0e" stroke-width=".25"/>`).join("")}<path d="M.15 0V${p}M5.95 ${p}V${p * 2}" stroke="#383b3f" stroke-width=".5"/></pattern>
${lgGrad("lghdusk", [[0, "#fff", .1], [.18, "#fff", .02], [.6, "#000", 0], [1, "#000", .34]])}${lgGrad("lghsides", [[0, "#000", .4], [.02, "#fff", .1], [.06, "#fff", 0], [.94, "#000", 0], [.985, "#000", .2], [1, "#000", .5]], 0, 0, 1, 0)}${lgRad("lghhole", [[0, "#2b2e32"], [.5, "#17181b"], [1, "#060607"]], fr, fx, fy)}${lgGrad("lghblade", [[0, "#5a5f66"], [1, "#26292d"]], 0, 0, 1, 1)}${lgGrad("lghwhite", [[0, "#ffffff"], [.5, "#f3f4f4"], [1, "#dfe2e4"]], 0, 0, .6, 1)}`),
  `<ellipse cx="${x + w / 2}" cy="${b + 6}" rx="80" ry="2.4" fill="url(#ID-shadow)"/>${[.15, .61, .85].map((k) => `<path d="M${f1(x + w * k - 4.4)} ${b - .4}h8.8v2.6h1.4v2h-11.6v-2h1.4z" fill="#111214"/><path d="M${f1(x + w * k - 5.6)} ${b + 2.4}h11.2" stroke="#5b5f65" stroke-width=".7"/>`).join("")}
<path class="lgh-pipe" d="M${R} 104H188V55"/><path class="lgh-pipe" d="M${R} 112.4H196V55"/><path class="lgh-water lgh-sup" d="M${R + 1} 104H188V55"/><path class="lgh-water lgh-ret" d="M196 55V112.4H${R + 1}"/>
${lghText(175, 101, 5.6, "lgh-tsup")}${lghText(175, 120.4, 5.6, "lgh-tret")}
<rect class="lgbox" x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="url(#ID-lghrib)"/>
<circle cx="${fx}" cy="${fy}" r="${fr}" fill="url(#ID-lghhole)"/><g transform="translate(${fx} ${fy})"><g class="lgh-fan">${[0, 120, 240].map(blade).join("")}</g><circle r="6.4" fill="#202226"/><circle r="6.4" fill="none" stroke="#5c6167" stroke-width=".5"/><circle r="2" fill="#4a4e54"/></g><circle class="lgh-heat" cx="${fx}" cy="${fy}" r="${fr}"/>
<circle cx="${fx}" cy="${fy}" r="${fr}" fill="url(#ID-lghbrick)"/><circle cx="${fx}" cy="${fy}" r="${fr}" fill="none" stroke="#000" stroke-opacity=".55" stroke-width=".9"/><path d="M${fx - fr} ${fy}A${fr} ${fr} 0 0 0 ${fx + fr} ${fy}" fill="none" stroke="#8a8e94" stroke-opacity=".35" stroke-width=".5"/>
<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="url(#ID-lghdusk)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.6" fill="url(#ID-lghsides)"/><path d="M${x + 1} ${y + .4}H${R - 1}" stroke="#8d9197" stroke-width=".8"/><path d="M${x + .4} ${b - .7}H${R - .4}" stroke="#0b0c0d" stroke-width="1.2"/>
<path d="M87.1 ${y + 1}V${b - 1}" stroke="#0f1011" stroke-width=".45"/><path d="M87.5 ${y + 1}V${b - 1}" stroke="#75797f" stroke-opacity=".45" stroke-width=".3"/>${[.045, .3, .505, .75, .955].map((k) => screw(f1(x + w * k), y + 3.4) + screw(f1(x + w * k), b - 3.2)).join("")}
<g>${lgaLogo(146.6, 34.8, 10, "#24262a", "#4a4d52")}<g transform="translate(-.35 -.35)">${lgaLogo(146.6, 34.8, 10, "#777b82", "#3b3d42")}</g></g>
<rect x="183.4" y="7.4" width="42" height="49" rx="1.6" fill="#0c1116" opacity=".22"/><rect x="182" y="6" width="42" height="49" rx="1.4" fill="url(#ID-lghwhite)"/><rect x="182.2" y="6.2" width="41.6" height="48.6" rx="1.3" fill="none" stroke="#b9bfc4" stroke-width=".4"/>${lgaLogo(188.4, 10.6, 2.6, "#8a9197", "#f8f9f9")}${lgaWord(203, 29.4, 2, "THERMA V", "#7d848a", "middle", 11)}
<rect x="194.6" y="31.4" width="16.8" height="13.2" rx="1.2" fill="#a6abb0"/><rect x="195.4" y="32.2" width="15.2" height="9.2" rx=".7" fill="#08090b"/><path d="M196 32.8h6l-4 8h-2z" fill="#fff" opacity=".07"/>${lghText(205.6, 38.6, 5, "lgh-lcd")}<g transform="translate(198.9 36.8) scale(.235)"><path class="lgsy lgsy-s"/></g><g fill="#5d646a">${[0, 1, 2, 3].map((i) => `<circle cx="${f1(198.2 + i * 3.2)}" cy="43" r=".55"/>`).join("")}</g><circle class="lgh-led" cx="209.4" cy="43" r=".6"/>`, [200, 60, 32, 70], [x + w / 2, y + h / 2, 1.25]);
};
LG_OWN.air_water_heat_pump = {
  svg: lghTherma,
  draw: (g, { hass, c, badge, st, flow, ret, dhw, dhwSet, run }) => {
    const main = hass.states[c.entity_status], a = (main && main.attributes) || {}, raw = lgWordOf(main && main.state), bad = !main || /^(unavailable|unknown|)$/.test(raw), off = st === "off", dom = String(c.entity_status || "").split(".")[0], tank = dom === "water_heater";
    const [sy, col, sup, back] = tank || st === "dhw" ? ["waterheat", "#ff9a3d", "#ef5a34", "#4a90e2"] : LGH_CLIMATE[raw] || LGH_CLIMATE[{ heating: "heat", cooling: "cool" }[st] || "auto"], cur = parseFloat(a.current_temperature), goal = parseFloat(a.temperature), list = [];
    // it works: a sensor of the compressor says so, otherwise the target is not reached yet
    const works = !bad && !off && st !== "alarm" && (run != null ? run : a.hvac_action ? !/idle|off/.test(a.hvac_action) : !(raw === "cool" ? cur <= goal : cur >= goal && raw !== "auto"));
    if (!bad) {
      if (!off) list.push({ sy: st === "alarm" ? "warn" : sy, c: col, w: st === "alarm", t: stateText(hass, main) });
      if (!Number.isNaN(cur)) list.push({ sy: tank ? "waterheat" : "room", b: String(Math.round(cur)), t: tr(hass, "temperature") });
      if (!Number.isNaN(goal)) list.push({ sy: "goal", b: String(Math.round(goal)), t: tr(hass, "target") });
      // hot water: a water_heater entity can be off while the house is being heated
      const wh = hass.states[c.entity_dhw_temp]; if (!tank && !Number.isNaN(dhw) && !(wh && wh.state === "off")) list.push({ sy: "waterheat", b: String(Math.round(dhw)), p: dhwSet > 15 ? Math.max(0, Math.min(1, (dhw - 15) / (dhwSet - 15))) : null, t: `${wh && wh.attributes.friendly_name || c.entity_dhw_temp}: ${Math.round(dhw)}°` });
      lgLampList(hass, c, list, [], LGH_LAMPS);
    }
    const unk = bad && lghUnknown(hass, [c.entity_status]);
    badge.textContent = bad ? tr(hass, unk ? "unknown" : "unavailable") : st === "alarm" ? badge.textContent : stateText(hass, main);
    lghShow(g, bad, unk, list, { "lgh-on": !bad && !off, "lgh-run": works, "lgh-err": st === "alarm" });
    lghBadge(badge, bad || off ? "" : st === "alarm" ? "#ff4a3d" : col);
    g.querySelector(".lgh-lcd").textContent = bad || off ? "" : st === "alarm" ? "CH" : lghDeg(Number.isNaN(cur) ? flow : cur); g.querySelector(".lgsy-s").setAttribute("d", bad || off ? "" : LG_SY[st === "alarm" ? "warn" : sy]);
    g.querySelector(".lgh-tsup").textContent = bad ? "" : lghDeg(flow); g.querySelector(".lgh-tret").textContent = bad ? "" : lghDeg(ret);
    Object.entries({ "--lga": col, "--lgsup": sup, "--lgret": back }).forEach(([k, v]) => g.style.setProperty(k, bad || off ? "#7c858d" : v)); g.style.setProperty("--lgv", raw === "auto" ? "1.3s" : "1s");
  },
};

/* ---- PuriCare Objet Collection water purifier WD518: 168 x 398 x 400 mm; panel with the moving tap at the top ---- */
const LGH_PURE = { green: ["#55767e", "#3f5a61"], pink: ["#e9cdc7", "#cfaea7"], white: ["#f1f0eb", "#d3d1ca"], grey: ["#c6c6c5", "#a5a5a4"], beige: ["#e4ddd4", "#c5bcb1"] };
const LGH_TYPES = [["hot", "hotdrop", "#ff7a5c"], ["normal", "drop", "#e9eef1"], ["cold", "colddrop", "#5cc4ff"], ["mineral", "mineral", "#7fe0c4"], ["soda", "soda", "#b8d8ff"]];
const lghPure = (finish) => {
  const [w, line] = LGH_PURE[finish], x = 24, W = 51.6, R = x + W, t = 4, b = 126, c = 49.8, H = b - t, split = f1(t + H * .384), px = f1(x + W * .206), pw = f1(W * .591), pb = f1(t + H * .428), dark = finish === "green", ink = dark ? "#eef5f5" : "#4d4a45";
  return lghAll(lgpGrads(`${lgGrad("lghcol", [[0, "#000", .3], [.035, "#000", .08], [.1, "#fff", .2], [.3, "#fff", .1], [.7, "#fff", 0], [.93, "#000", .06], [.975, "#000", .16], [1, "#000", .34]], 0, 0, 1, 0)}${lgGrad("lghpan", [[0, "#fff", .2], [.3, "#fff", .06], [1, "#000", .1]])}${lgGrad("lghbar", [[0, "#70767a"], [.2, "#e9ecee"], [.5, "#aab0b4"], [.8, "#f4f6f7"], [1, "#757b7f"]], 0, 0, 1, 0)}${lgRad("lghuv", [[0, "#d9b8ff", 1], [.25, "#a45cff", .85], [1, "#7a3cff", 0]], 17, 49.8, 63)}${lgRad("lghhot", [[0, "#ffd0a8", 1], [.25, "#ff5a3d", .8], [1, "#ff5a3d", 0]], 17, 49.8, 63)}`), `${lgpFloor(c, 31, 127)}
<path d="M${x + 1.6} ${b - 7}H${R - 1.6}V${b - 1.4}Q${R - 1.6} ${b} ${R - 3} ${b}H${x + 3}Q${x + 1.6} ${b} ${x + 1.6} ${b - 1.4}Z" fill="${line}"/><path d="M${x + 1.6} ${b - 7}H${R - 1.6}V${b - 4.6}H${x + 1.6}Z" fill="#000" opacity=".28"/>
<path class="lgbox" d="M${x} ${t + 1}Q${x} ${t} ${x + 1} ${t}H${R - 1}Q${R} ${t} ${R} ${t + 1}V${b - 7}H${x}Z" fill="${w}"/><path d="M${x} ${t + 1}Q${x} ${t} ${x + 1} ${t}H${R - 1}Q${R} ${t} ${R} ${t + 1}V${b - 7}H${x}Z" fill="url(#ID-lghcol)"/><path d="M${x + 2} ${t + .5}H${R - 2}" stroke="#fff" stroke-opacity=".5" stroke-width=".5"/>
<path d="M${x} ${split}H${R}" stroke="#121617" stroke-opacity=".7" stroke-width=".6"/><path d="M${x} ${f1(+split + .55)}H${R}" stroke="#fff" stroke-opacity=".3" stroke-width=".35"/>
<circle class="lgh-uv" cx="${c}" cy="63" r="17" fill="url(#ID-lghuv)"/><circle class="lgh-ster" cx="${c}" cy="63" r="17" fill="url(#ID-lghhot)"/><g class="lgh-steam">${[-5, 0, 5].map((a, i) => `<path style="animation-delay:-${i * .5}s" d="M${c + a} 86q-3-4 0-8t0-8"/>`).join("")}</g>
<path d="M${f1(+px + .7)} ${t + 1}H${f1(+px + +pw + .9)}V${pb}q0 1.6-1.6 1.6H${f1(+px + 2.3)}q-1.6 0-1.6-1.6Z" fill="#000" opacity=".2"/><path d="M${px} ${t}h${pw}V${f1(pb - 1)}q0 1-1 1H${f1(+px + 1)}q-1 0-1-1Z" fill="${w}"/><path d="M${px} ${t}h${pw}V${f1(pb - 1)}q0 1-1 1H${f1(+px + 1)}q-1 0-1-1Z" fill="url(#ID-lghpan)"/><path d="M${px} ${t + .4}V${f1(pb - 2.6)}M${f1(+px + +pw)} ${t + .4}V${f1(pb - 2.6)}" stroke="#fff" stroke-opacity=".35" stroke-width=".35"/>
<rect x="${f1(x + W * .278)}" y="${pb}" width="${f1(W * .46)}" height="2.5" rx=".5" fill="url(#ID-lghbar)"/><path d="M46.9 ${f1(+pb + 2.5)}h5.8v3.2q0 1-1 1h-3.8q-1 0-1-1z" fill="url(#ID-lghbar)"/><ellipse cx="${c}" cy="${f1(+pb + 6.7)}" rx="1.9" ry=".6" fill="#25292b"/><circle class="lgh-uvled" cx="${c}" cy="${f1(+pb + 1.25)}" r=".8"/>
${lgaLogo(c + .6, 8.4, 2.5, ink, w)}<g class="lgh-ghost" style="--ink:${ink}">${lgaWord(c + 5.4, 18.4, 5, "250", "currentColor")}${lgaWord(c + 11.6, 18.4, 1.8, "ml", "currentColor")}<path d="M${c - 9.4} 16.8l1.6-1.8 1.6 1.8M${c - 4.4} 15l1.6 1.8 1.6-1.8" fill="none" stroke="currentColor" stroke-width=".6"/></g>
<g class="lgh-types">${LGH_TYPES.slice(0, 3).map(([k, sy, col], i) => `<g class="lgh-ty ${k}" style="--t:${k === "normal" ? ink : col};--ink:${ink}" transform="translate(${f1(c - 9.4 + i * 9.4)} 26)"><path transform="scale(.29)" class="lgsy" d="${LG_SY[sy]}"/>${lgaWord(0, 6, 1.9, ["Hot", "Ambient", "Cold"][i], "currentColor")}</g>`).join("")}</g>
<g class="lgh-ghost" style="--ink:${ink}">${lgaWord(c - 9.4, 37.6, 1.5, "Favourite", "currentColor")}${lgaWord(c + 9.4, 37.6, 1.5, "Volume", "currentColor")}</g><g class="lgh-key" style="--ink:${ink}">${lgaWord(c, 37.6, 1.5, "Sterilise", "currentColor")}<path d="M${c - 2.8} 38.7h5.6" stroke="currentColor" stroke-width=".4"/></g>
<g class="lgh-big" transform="translate(${c} 46.4) scale(.42)"><path d="M0-10Q7.4-1.8 6.2 3.8A6.3 6.3 0 0 1-6.2 3.8Q-7.4-1.8 0-10Z"/><circle cx="-1.6" cy="3.6" r="1.7"/><circle cx="2.2" cy=".6" r="1.2"/></g>${lgaWord(f1(+px + +pw - 4.4), 54, 1.4, "ThinQ", ink)}`, [84, 6, 62, 116], [c, 84]);
};
/* PuriCare Self-Service tankless water purifier WD516: 170 x 419 x 550 mm; black tap head with a sloped panel, barrel, brushed body, drip tray. LG shows it from slightly above; here the panel and the tray are as low as they are from the front */
const LGH_516 = { blue: ["#2c4a67", "#3d6187", "#1a2f45"], silver: ["#a9aaad", "#c3c4c7", "#7d7e82"], white: ["#e6e9ec", "#f6f7f8", "#c3c8cc"] };
const lghPure516 = (finish) => {
  const [w, lit, low] = LGH_516[finish], c = 49.8, k = .3035, X = (mm) => f1(c + (mm - 85) * k), Y = (mm) => f1(3 + mm * k), S = (mm) => f1(mm * k), ink = finish === "blue" ? "#c9d3dc" : "#5d6368", white = finish === "white";
  const box = (x, y, W, H, col, r = 0, brushed = !white) => `<rect x="${X(x)}" y="${Y(y)}" width="${S(W)}" height="${S(H)}" rx="${r}" fill="${col}"/>${brushed ? `<rect x="${X(x)}" y="${Y(y)}" width="${S(W)}" height="${S(H)}" rx="${r}" fill="url(#ID-lghhair)"/>` : ""}<rect x="${X(x)}" y="${Y(y)}" width="${S(W)}" height="${S(H)}" rx="${r}" fill="url(#ID-lghcyl)"/>`;
  const head = `M${X(53)} ${Y(74)}V${Y(24)}C${X(53)} ${Y(6)} ${X(66)} ${Y(0)} ${X(85)} ${Y(0)}S${X(117)} ${Y(6)} ${X(117)} ${Y(24)}V${Y(74)}Z`, keyAt = (x, y, body) => `<g transform="translate(${X(x)} ${Y(y)}) scale(1 .62)">${body}</g>`;
  return lghAll(lgpGrads(`<pattern id="ID-lghhair" width="8.7" height="150" patternUnits="userSpaceOnUse">${[[.3, .1, 0], [.7, .07, 1], [1.5, .06, 0], [1.9, .1, 1], [2.8, .08, 0], [3.1, .06, 1], [3.9, .1, 0], [4.7, .09, 1], [5.2, .06, 0], [5.6, .08, 1], [6.7, .1, 0], [7, .06, 1], [7.9, .07, 0], [8.3, .09, 1]].map(([a, o, l]) => `<path d="M${a} 0V150" stroke="${l ? "#fff" : "#000"}" stroke-width=".2" opacity="${o}"/>`).join("")}</pattern>${lgGrad("lghcyl", white ? [[0, "#68737c", .34], [.06, "#68737c", .1], [.22, "#fff", .7], [.5, "#fff", .1], [.85, "#68737c", .1], [1, "#68737c", .36]] : [[0, "#05090d", .55], [.07, "#05090d", .14], [.17, "#fff", .3], [.32, "#fff", .14], [.55, "#05090d", 0], [.86, "#05090d", .22], [1, "#05090d", .58]], 0, 0, 1, 0)}${lgGrad("lghcap", [[0, "#2f3235"], [.25, "#0b0c0d"], [.8, "#111315"], [1, "#050606"]])}${lgGrad("lghslope", [[0, "#1c1e20"], [.5, "#26282b"], [1, "#151719"]])}${lgGrad("lghnoz", [[0, "#6b7176"], [.3, "#fafbfb"], [.55, "#8d9397"], [.8, "#eef0f1"], [1, "#5d6367"]], 0, 0, 1, 0)}${lgRad("lghuv", [[0, "#d9b8ff", 1], [.25, "#a45cff", .85], [1, "#7a3cff", 0]], 16, c, +Y(204))}${lgRad("lghhot", [[0, "#ffd0a8", 1], [.25, "#ff5a3d", .8], [1, "#ff5a3d", 0]], 16, c, +Y(204))}`), `${lgpFloor(c, 31, 130.4)}
${box(-1, 398, 172, 21, w, 1.4, false)}<path d="M${X(1)} ${Y(399.6)}H${X(169)}" stroke="#fff" stroke-opacity=".5" stroke-width=".45"/><rect x="${X(4)}" y="${Y(415)}" width="${S(162)}" height="${S(5)}" rx=".5" fill="${low}"/>
<rect class="lgbox" x="${X(3)}" y="${Y(56)}" width="${S(164)}" height="${S(342)}" fill="${low}"/>${box(4, 102, 162, 38, lit, 0, false)}<path d="M${X(0)} ${Y(109)}h${S(5)}V${Y(136)}h-${S(5)}ZM${X(165)} ${Y(109)}h${S(5)}V${Y(136)}h-${S(5)}Z" fill="${w}"/>${box(1, 70, 168, 35, w)}${box(0, 138, 170, 261, w)}<path d="M${X(0)} ${Y(138.6)}H${X(170)}" stroke="#fff" stroke-opacity=".55" stroke-width=".4"/><path d="M${X(1)} ${Y(105)}H${X(169)}M${X(0)} ${Y(137.4)}H${X(170)}M${X(0)} ${Y(398)}H${X(170)}" stroke="#05090d" stroke-opacity=".6" stroke-width=".5"/>
<path d="M${X(0)} ${Y(71)}V${Y(56)}Q${X(0)} ${Y(49)} ${X(8)} ${Y(49)}H${X(162)}Q${X(170)} ${Y(49)} ${X(170)} ${Y(56)}V${Y(71)}Z" fill="url(#ID-lghcap)"/><path d="M${X(6)} ${Y(51)}H${X(164)}" stroke="#fff" stroke-opacity=".3" stroke-width=".5"/><path d="M${X(6)} ${Y(56)}V${Y(70)}M${X(160)} ${Y(56)}V${Y(70)}" stroke="#fff" stroke-opacity=".28" stroke-width=".7"/>
<g transform="translate(${X(20)} ${Y(329)})"><rect width="8" height="15.4" fill="${white ? "#f4f5f6" : "#d9dcde"}" stroke="#33383c" stroke-width=".3"/>${lgaWord(4, 2.6, 2, "SMART", "#23272a", "middle", 6.4)}${lgaWord(4, 4.6, 1.1, "INVERTER", "#23272a", "middle", 6)}${lgaWord(2.9, 11.2, 5.8, "10", "#111", "middle", 4.3)}<circle cx="6.3" cy="9.2" r="1.2" fill="#111"/>${lgaWord(4, 14.4, 1.1, "WARRANTY", "#23272a", "middle", 6.4)}</g>${lgaWord(X(163), Y(379), 2, "Smart Inverter", ink, "end", 11)}
<circle class="lgh-uv" cx="${c}" cy="${Y(204)}" r="16" fill="url(#ID-lghuv)"/><circle class="lgh-ster" cx="${c}" cy="${Y(204)}" r="16" fill="url(#ID-lghhot)"/><g class="lgh-steam">${[-5, 0, 5].map((a, i) => `<path style="animation-delay:-${i * .5}s" d="M${c + a} 90q-3-4 0-8t0-8"/>`).join("")}</g>
<rect x="${X(56)}" y="${Y(72)}" width="${S(66)}" height="${S(122)}" rx="1" fill="#000" opacity=".28"/><rect x="${X(77)}" y="${Y(189)}" width="${S(16)}" height="${S(14)}" rx=".5" fill="url(#ID-lghnoz)"/><path d="M${X(85)} ${Y(191)}V${Y(203)}" stroke="#5d6367" stroke-width=".4"/><path d="M${X(77)} ${Y(203)}H${X(93)}" stroke="#23272a" stroke-width=".6"/>${box(53, 72, 64, 118, lit, .9, false)}<path d="M${X(54)} ${Y(188.4)}H${X(116)}" stroke="#05090d" stroke-opacity=".45" stroke-width=".5"/><circle class="lgh-uvled" cx="${X(100)}" cy="${Y(191)}" r=".8"/>
<path d="${head}" fill="url(#ID-lghcap)"/><path d="M${X(55)} ${Y(56)}V${Y(24)}C${X(55)} ${Y(8)} ${X(67)} ${Y(2)} ${X(85)} ${Y(2)}S${X(115)} ${Y(8)} ${X(115)} ${Y(24)}V${Y(56)}Z" fill="url(#ID-lghslope)"/><path d="M${X(54.4)} ${Y(57)}H${X(115.6)}" stroke="#fff" stroke-opacity=".32" stroke-width=".4"/><path d="M${X(57)} ${Y(60)}V${Y(72)}M${X(110)} ${Y(60)}V${Y(72)}" stroke="#fff" stroke-opacity=".22" stroke-width=".7"/>
${lgaWord(X(84), Y(10.6), 1.9, "PuriCare", "#e4e8ea", "middle", 8)}<g class="lgh-types">${LGH_TYPES.slice(0, 3).map(([t, sy, col], i) => `<g class="lgh-ty ${t}" style="--t:${col};--ink:#e4e8ea" transform="translate(${X(71)} ${Y(17.5 + i * 10)})"><path transform="scale(.17 .13)" class="lgsy" d="${LG_SY[sy]}"/></g>`).join("")}</g><g class="lgh-ghost" style="--ink:#e4e8ea">${[17.5, 27.5].map((y) => keyAt(99, y, '<circle r="2.1" fill="none" stroke="currentColor" stroke-width=".4"/><path d="M-.9-.6L-.7 1.1H.7L.9-.6" fill="none" stroke="currentColor" stroke-width=".4"/>')).join("")}</g><g class="lgh-key" style="--ink:#e4e8ea">${keyAt(99, 37.5, '<circle r="2.1" fill="none" stroke="currentColor" stroke-width=".5"/><path d="M-1.2 0h2.4" stroke="currentColor" stroke-width=".5"/>')}</g>
<g class="lgh-big" transform="translate(${X(85)} ${Y(49.4)}) scale(.3 .2)"><circle r="13.4" style="stroke:#dfe4e7;filter:none" stroke-width="1.6"/><path d="M-2-8Q5.4-.8 4.2 3.8A6 6 0 0 1-8 3.8Q-9-.8-2-8Z" stroke-width="2.6"/><circle cx="5.4" cy="-3.4" r="1.9" stroke-width="2"/></g>`, [84, 6, 62, 116], [c, 88]);
};
LG_OWN.water_filter = {
  svg: ([model, finish]) => (model === "wd516" ? lghPure516 : lghPure)(finish),
  draw: (g, { hass, c, badge, known, level, pct }) => {
    const ids = [].concat(c.lamps || []), find = (re) => { const id = ids.find((i) => re.test(String(((hass.entities || {})[i] || {}).translation_key || "")) || re.test(i)); return id ? hass.states[id] : null; }, say = (s) => `${(s.attributes || {}).friendly_name || s.entity_id || ""}: ${stateText(hass, s)}`;
    // "On" alone does not say what is on: the name of the entity goes before it, without that of the appliance where Home Assistant can give it
    const named = (s) => { let n = ""; try { n = hass.formatEntityName(s, { type: "entity" }); } catch (e) { /* older Home Assistant */ } return n ? `${n}: ${stateText(hass, s)}` : say(s); };
    const uv = find(/cock|uv_?nano/), st = find(/steril/), ty = find(/water_type|_type$/), v = lgWordOf(uv && uv.state), s = lgWordOf(st && st.state), types = LGH_TYPES.filter(([k]) => known && ty && new RegExp(`\\b${k}`, "i").test(String(ty.state).replace(/_/g, " "))), list = [], hot = known && s === "on", clean = known && v === "cleaning";
    if (known) {
      if (hot || s === "cancel") list.push({ sy: s === "cancel" ? "stop" : "hightemp", c: s === "cancel" ? "#ffb020" : "#ff5a3d", t: say(st) });
      if (clean) list.push({ sy: "uv", c: "#b884ff", t: say(uv) });
      if (!hot && !clean && s !== "cancel" && (uv || st)) list.push({ sy: "standby", t: say(uv || st) });
      types.forEach(([, sy, col]) => list.push({ sy, c: col, t: say(ty) }));
      if (Number.isFinite(pct)) list.push({ sy: "wfilter", p: pct / 100, b: String(Math.round(pct)), w: level > 0, t: tr(hass, "filter") });
      lgLampList(hass, { ...c, lamps: ids.filter((i) => ![uv, st, ty].includes(hass.states[i])) }, list, [], LGH_LAMPS);
    }
    const unk = !known && lghUnknown(hass, [c.entity_filter, ...ids].filter(Boolean)), said = hot || s === "cancel" ? st : uv && known && level === 0 ? uv : null;
    if (!known) badge.textContent = tr(hass, unk ? "unknown" : "unavailable"); else if (said) { badge.textContent = said === st ? named(st) : stateText(hass, said); Object.assign(badge.style, { maxWidth: "calc(100% - 9em)", overflow: "hidden", textOverflow: "ellipsis" }); }
    lghBadge(badge, known && !said ? null : hot ? "#ff5a3d" : said && said === st ? "#ffb020" : clean ? "#a66bff" : "");
    lghShow(g, !known, unk, list, { "lgh-on": known, "lgh-run": hot || clean, "lgh-clean": clean, "lgh-hot": hot, "lgh-stop": known && s === "cancel" });
    g.querySelectorAll(".lgh-ty").forEach((e) => e.classList.toggle("on", types.some(([k]) => e.classList.contains(k))));
  },
};

/* ---- Dual Wing ceiling fan, straight from below: 1200 mm across; three white blades with an open wing at the hub, metal disc with the display ---- */
const LGH_HUB = { silver: ["#c4c8cc", "#eef0f2", "#8c9196", "#a9aeb3", "#6b7075"], pink: ["#c79da2", "#ecd5d6", "#93676d", "#b9868d", "#7a5157"] };
const FAN_BEFORE_LG = SVG.ceiling_fan;
const lghFan = (finish) => {
  const [m, hi, lo, rim, deep] = LGH_HUB[finish], cx = 60, cy = 59, hole = "M-5.2 3.6C-4.8 7-3.4 10.6-2.8 13Q-2.2 16.2.8 16.2Q4 16.2 4.4 13C4.8 10.6 5.2 7 5.8 3Z";
  // the three blades and the ring round the hub are one moulding
  const third = "C-5.9 6.9-5 11-4.8 18L-2.9 54.6Q-2.7 56.6-1 55.8L5.6 52.4Q6.7 51.8 6.8 50.4L7.7 22C7.9 13 6.4 6.6 7.4 4.3Z", part = (a, fill) => `<path transform="rotate(${a})" fill-rule="evenodd" d="M0 0L-7.4 4.3${third}${hole}" fill="${fill}"/>`, all = [0, 120, 240];
  const wing = (a) => `${part(a, "url(#ID-lghwing)")}<g transform="rotate(${a})" fill="none"><path d="M-7.4 4.3${third.slice(0, third.indexOf("L5.6"))}" stroke="#a9afb4" stroke-width=".45"/><path d="M5.6 52.4Q6.7 51.8 6.8 50.4L7.7 22C7.9 13 6.4 6.6 7.4 4.3" stroke="#c6cbcf" stroke-width=".4"/><path d="M3.4 19.6Q3.2 36 2.2 52" stroke="#fff" stroke-width="1.4" opacity=".75"/><path d="M-6.9 5.1L-5.2 4M6.9 5.1L5.2 4" stroke="#b3b9be" stroke-width=".2"/><path d="${hole}" stroke="${lo}" stroke-width="1.5"/><path d="${hole}" stroke="url(#ID-lghrim)" stroke-width="1.1"/><path d="M-2 12.6Q-1.6 15.2.8 15.2Q3.2 15.2 3.6 12.6" stroke="${deep}" stroke-width=".35" opacity=".8"/></g>`;
  return lghAll(lgpGrads(`${lgGrad("lghwing", [[0, "#cdd1d4"], [.2, "#eaeced"], [.5, "#fbfbfb"], [.8, "#f0f1f2"], [1, "#dadde0"]], 0, 0, 1, 0)}${lgGrad("lghrim", [[0, hi], [.35, rim], [.6, hi], [1, lo]], 0, 0, 1, 1)}${lgGrad("lghdisc", [[0, lo], [.22, hi], [.4, m], [.55, hi], [.78, m], [1, lo]], 0, .15, 1, .85)}`), `<circle class="lghf-blur" cx="${cx}" cy="${cy}" r="32"/>
<g class="lghf-air" fill="none">${[31, 40, 49].map((r, i) => `<circle class="a${i}" cx="${cx}" cy="${cy}" r="${r}" pathLength="120"/>`).join("")}</g><g transform="translate(${cx + 1.4} ${cy + 2.6})" opacity=".13"><g class="lghf-turn">${all.map((a) => part(a, "#10151a")).join("")}</g></g>
<g transform="translate(${cx} ${cy})"><g class="lghf-turn"><circle class="lgbox" r="56.4" fill="none"/>${all.map(wing).join("")}</g><g transform="scale(.76)"><circle r="9" fill="${deep}"/><circle r="8.7" fill="url(#ID-lghdisc)"/><g fill="none" stroke="#fff" stroke-opacity=".16" stroke-width=".18">${[7.6, 6.4, 5.2, 4].map((r) => `<circle r="${r}"/>`).join("")}</g><circle r="8.7" fill="none" stroke="${hi}" stroke-width=".35"/>
${lgaLogo(.6, -5.4, 2.1, "#33383c", m)}<g fill="#4a5056">${[[0, 0], [1.35, 0], [-1.35, 0], [.68, -1.17], [-.68, -1.17], [.68, 1.17], [-.68, 1.17]].map(([a, b]) => `<circle cx="${a}" cy="${f1(b - 1.2)}" r=".48"/>`).join("")}</g>
<g class="lghf-led"><path class="w" d="M-1-.05Q0-.95 1-.05M-.55.5Q0 0 .55.5M0 1h.01" transform="translate(0 3)"/>${Array.from({ length: 8 }, (_, i) => `<path class="t" d="M${f1(-3.15 + i * .9)} 5.1v${f1(.7 + i * .09)}"/>`).join("")}</g></g></g><path class="lgsy lgsy-s"/>`, [2, 112, 116, 26], [cx, cy, 1.4], " lghf");
};
SVG.ceiling_fan = (c) => { const of = lgLaundry(c, LG_CARE.ceiling_fan); return of ? lghFan(of[1]) : FAN_BEFORE_LG(c); };
ApplianceCardBase.prototype._lgFanDraw = function (m, sr, wrap) {
  const hass = this._hass, main = hass.states[this._config.entity], g = sr.querySelector(".lghf"), gone = m.status === "unavailable", unk = gone && !!main && main.state === "unknown", lv = Number((/^fan_(\d)$/.exec(m.status) || [])[1]) || 0, p = !lv ? 0 : m.pct != null ? m.pct / 100 : lv / 3, n = Math.ceil(p * 8 - .01);
  lghShow(g, gone, unk, gone ? [] : lv ? [{ sy: "fan", p, b: m.pct != null ? String(Math.round(m.pct)) : String(lv), t: tr(hass, "fan_speed") }] : [{ sy: "standby", t: tr(hass, "off") }], { "lgh-on": !!lv, "lgh-run": !!lv });
  g.querySelectorAll(".t").forEach((e, i) => e.classList.toggle("on", i < n)); g.querySelector(".w").classList.toggle("on", !gone); g.querySelectorAll(".lghf-air circle").forEach((e, i) => e.classList.toggle("on", !!lv && i < Math.ceil(p * 3)));
  // one turn: 3 s at the lowest speed, .7 s at the highest
  wrap.style.setProperty("--lgv", `${(3 - 2.3 * p).toFixed(2)}s`); wrap.style.setProperty("--lghb", (p * .2).toFixed(2));
};

/* ---- tiiun, an indoor garden with two shelves: 595 x 815 x 590 mm; tiiun mini: 480 x 411 x 165 mm with its extension ---- */
const LGH_TIIUN = { green: ["#4a6660", "#5d7b74", "#344a45"], beige: ["#e2ded8", "#f3f0ec", "#c4beb5"] }, LGH_MINI = { pink: "#dba0a0", green: "#cfe2d4", yellow: "#efe6a4" };
const LGH_MODE = { standard: ["auto", "A"], ext_flower: ["flower"], ext_herb: ["herb"], ext_leaf: ["leaf"], ext_expert: ["sliders"] };
// one plant of each sort, rooted in 0,0, h high
const lghLeafy = (h, a, b) => `<g fill="${a}" stroke="${b}" stroke-width=".25">${[[-52, .86], [52, .86], [-30, 1], [31, .98], [-10, 1.12], [12, 1.05]].map(([r, k]) => `<path transform="rotate(${r}) scale(${f1(h / 14 * k)})" d="M0 0Q-3.2-4-3.1-8.4Q-3.6-10-2.4-11.4Q-1.6-13.4 0-13.2Q1.8-13.6 2.5-11.4Q3.8-10 3.1-8.4Q3.2-4 0 0M0-1V-11M0-5L-1.7-7.4M0-5L1.7-7.4M0-8L-1.3-10M0-8L1.3-10"/>`).join("")}</g>`;
const lghHerb = (h, a, b) => `<g fill="${a}" stroke="${b}" stroke-width=".22">${[[-17, .9], [0, 1.05], [16, .95]].map(([r, k]) => `<g transform="rotate(${r}) scale(${f1(h / 14 * k)})"><path d="M0 0V-13" stroke-width=".5" fill="none"/>${[-3, -6, -9, -11.6].map((y, i) => `<path d="M0 ${y}q-2.8.2-3.8-2.2q2.8-.8 3.8 2.2q1-3 3.8-2.2q-1 2.4-3.8 2.2" transform="translate(0 ${y}) scale(${1 - i * .12}) translate(0 ${-y})"/>`).join("")}<circle cy="-13.4" r="1.1"/></g>`).join("")}</g>`;
const lghBloom = (h, cols) => `<g fill="none" stroke="#4d8a3c" stroke-width=".55">${cols.map((col, i) => { const r = [-21, -4, 15][i % 3], k = [.86, 1.05, .92][i % 3], y = -h * k; return `<g transform="rotate(${r})"><path d="M0 0V${f1(y)}"/><path d="M0 ${f1(y * .34)}q-3.4-.4-4.4-3.4q3.6-.2 4.4 3.4q.8-3.6 4.4-3.6q-1 3.2-4.4 3.6" fill="#5fa04a" stroke-width=".2"/><g transform="translate(0 ${f1(y)})" stroke="#0002" stroke-width=".15" fill="${col}">${[0, 60, 120, 180, 240, 300].map((q) => `<ellipse transform="rotate(${q})" cy="-1.55" rx="1.05" ry="1.6"/>`).join("")}<circle r=".95" fill="#f6c945"/></g></g>`; }).join("")}</g>`;
const LGH_CROP = {
  ext_leaf: (h, i) => lghLeafy(h, ["#7fc24f", "#93cf5c", "#8b4b63"][i % 3], ["#4e8c33", "#5b9a3a", "#5d2c41"][i % 3]), ext_herb: (h, i) => lghHerb(h, ["#5fa648", "#79b95c", "#4e9460"][i % 3], ["#37702b", "#4b8638", "#2f6a41"][i % 3]),
  ext_flower: (h, i) => lghBloom(h, [["#f7f4f2", "#f3a7bd", "#f7f4f2"], ["#f08a2c", "#f5b13c", "#f08a2c"], ["#d9507c", "#f3a7bd", "#c93c66"]][i % 3]), standard: (h, i) => LGH_CROP[["ext_leaf", "ext_flower", "ext_herb"][i % 3]](h, i), ext_expert: (h, i) => LGH_CROP[["ext_herb", "ext_leaf", "ext_leaf", "ext_flower"][i % 4]](h, i + 1),
};
// n plants in three trays from x1 to x2 on the ground y; every sort is drawn, the growing mode shows one
const lghBed = (x1, x2, y, h, n) => Object.entries(LGH_CROP).map(([k, f]) => `<g class="lgh-crop ${k}">${Array.from({ length: n }, (_, i) => `<g transform="translate(${f1(x1 + (x2 - x1) * (i + .5) / n)} ${y})"><g class="lgh-sway" style="animation-delay:-${f1(i * .43)}s">${f(h * [.92, 1, .84, .96][i % 4], i)}</g></g>`).join("")}</g>`).join("");
const LGH_SUN = () => `${lgGrad("lghsun", [[0, "#fff6c8", .95], [.3, "#f4f0a8", .5], [1, "#dff09a", .14]])}`;
const lghShelf = (i, x1, x2, y1, y2, h) => `<g class="lgh-shelf"><rect x="${x1}" y="${y1}" width="${f1(x2 - x1)}" height="${f1(y2 - y1)}" fill="url(#ID-lghback)"/><clipPath id="ID-lghsh${i}"><rect x="${x1}" y="${y1}" width="${f1(x2 - x1)}" height="${f1(y2 - y1)}"/></clipPath><g clip-path="url(#ID-lghsh${i})"><g class="lgh-plants">${lghBed(x1 + 2, x2 - 2, y2 - 1.6, h, 7)}</g></g>${[0, 1, 2].map((k) => { const w = (x2 - x1 - 5) / 3, a = f1(x1 + 1.5 + k * (w + 1)); return `<rect x="${a}" y="${f1(y2 - 2.6)}" width="${f1(w)}" height="2.6" rx=".6" fill="#eceeec"/><path d="M${a} ${f1(y2 - .5)}h${f1(w)}" stroke="#a9afac" stroke-width=".5"/>`; }).join("")}<rect class="lgh-sun" x="${x1}" y="${y1}" width="${f1(x2 - x1)}" height="${f1(y2 - y1)}" fill="url(#ID-lghsun)"/><rect class="lgh-lamp" x="${x1 + 3}" y="${y1}" width="${f1(x2 - x1 - 6)}" height="1.1" rx=".5"/><path class="lgh-temp" d="M${x1 + .5} ${y1 + 2}V${f1(y2 - 3.4)}"/></g>`;
const lghTiiun = (finish) => {
  const [w, hi, lo] = LGH_TIIUN[finish], x = 5, W = 86.4, R = x + W, t = 4, b = 120.6, a = x + W * .1, z = R - W * .1, ink = finish === "green" ? "#d5dfdb" : "#6e6a64";
  return lghAll(lgpGrads(`${LGH_SUN()}${lgGrad("lghback", [[0, "#2b3130"], [1, "#171b1c"]])}${lgGrad("lghdrawer", [[0, "#2c323c"], [.1, "#1c212a"], [1, "#11151b"]])}${lgGrad("lghdoor", [[0, "#fff", .16], [.3, "#fff", .04], [1, "#000", .14]])}${lgGrad("lghside", [[0, "#000", .26], [.02, "#fff", .2], [.06, "#fff", .04], [.94, "#fff", 0], [.98, "#000", .12], [1, "#000", .34]], 0, 0, 1, 0)}`), `${lgpFloor(x + W / 2, 46, 122.4)}${[x + 7, R - 15].map((q) => `<rect x="${f1(q)}" y="${b - .6}" width="8" height="2.4" rx=".6" fill="#0f1112"/>`).join("")}
<rect class="lgbox" x="${x}" y="${t}" width="${W}" height="${f1(b - t)}" rx="1.4" fill="${w}"/><rect x="${x}" y="${t}" width="${W}" height="${f1(b - t)}" rx="1.4" fill="url(#ID-lghdoor)"/>${lgaLogo(f1(x + W * .125), 10.8, 2.7, ink, w)}${lgaWord(f1(x + W * .87), 11.7, 2.5, "Objet", ink)}
<rect x="${f1(a - .7)}" y="15.5" width="${f1(z - a + 1.4)}" height="83" rx=".8" fill="${lo}"/><path d="M${f1(a - .7)} 98.7H${f1(z + .7)}" stroke="${hi}" stroke-width=".5"/><rect x="${f1(a)}" y="16.2" width="${f1(z - a)}" height="81.6" fill="#0e1113"/>
${lghShelf(0, +f1(a), +f1(z), 16.2, 39, 17)}<rect x="${f1(a)}" y="39" width="${f1(z - a)}" height="14.6" fill="url(#ID-lghdrawer)"/><path d="M${f1(a)} 39.3H${f1(z)}" stroke="#5a6470" stroke-width=".5"/><path class="lgh-spill" d="M${f1(a)} 39.6H${f1(z)}V43H${f1(a)}Z"/>
${lghShelf(1, +f1(a), +f1(z), 53.6, 76.6, 17)}<rect x="${f1(a)}" y="76.6" width="${f1(z - a)}" height="21.2" fill="url(#ID-lghdrawer)"/><path d="M${f1(a)} 76.9H${f1(z)}M${f1(a)} 85.4H${f1(z)}" stroke="#5a6470" stroke-width=".5"/><path class="lgh-spill two" d="M${f1(a)} 77.2H${f1(z)}V80.6H${f1(a)}Z"/>
<path d="M${f1(a + 3)} 16.2L${f1(a + 24)} 16.2L${f1(a + 6)} 97.8H${f1(a)}V40Z" fill="#fff" opacity=".045"/><path d="M${x} 109.6H${R}" stroke="#0b0e0e" stroke-opacity=".6" stroke-width=".6"/><path d="M${x} 110.1H${R}" stroke="${hi}" stroke-opacity=".8" stroke-width=".35"/><g fill="#0d0f10">${[111.6, 113.6, 115.6, 117.6].map((q) => `<rect x="${f1(a)}" y="${q}" width="${f1(z - a)}" height="1.25" rx=".3"/>`).join("")}</g><rect x="${x}" y="${t}" width="${W}" height="${f1(b - t)}" rx="1.4" fill="url(#ID-lghside)"/>`, [[96, 8, 36, 54], [96, 65, 36, 54]], [x + W / 2, 57]);
};
const lghMini = (finish) => {
  const col = LGH_MINI[finish], x = 5, W = 90, R = x + W, t = 5, b = 82, d = `M${x} ${b}V${t + 9}Q${x} ${t} ${x + 9} ${t}H${R - 9}Q${R} ${t} ${R} ${t + 9}V${b}Z`, i = `M${x + 5} 61V${t + 9}Q${x + 5} ${t + 4} ${x + 10} ${t + 4}H${R - 10}Q${R - 5} ${t + 4} ${R - 5} ${t + 9}V61Z`;
  return lghAll(lgpGrads(`${LGH_SUN()}${lgGrad("lghshell", [[0, "#ffffff"], [.4, "#f3f4f4"], [1, "#d9dcde"]])}<clipPath id="ID-lghopen"><path d="${i}"/></clipPath>${lgGrad("lghside", [[0, "#000", .2], [.03, "#fff", .1], [.95, "#fff", 0], [1, "#000", .22]], 0, 0, 1, 0)}`), `${lgpFloor(x + W / 2, 48, 83)}<g class="lgh-shelf"><g clip-path="url(#ID-lghopen)"><rect class="lgh-sun" x="${x}" y="${t}" width="${W}" height="57" fill="url(#ID-lghsun)"/><g class="lgh-plants">${lghBed(x + 9, x + W / 2 - 1, 62, 31, 4)}${lghBed(x + W / 2 + 1, R - 9, 62, 31, 4)}</g></g>
<path class="lgbox" fill-rule="evenodd" d="${d}${i}" fill="url(#ID-lghshell)"/><path d="${i}" fill="none" stroke="#9fa5a9" stroke-width=".45"/><path d="${d}" fill="none" stroke="#b6bbbf" stroke-width=".4"/><rect class="lgh-lamp" x="${x + 13}" y="${t + 3.7}" width="${W - 26}" height="1.3" rx=".6"/><path class="lgh-temp" d="M${x + 6} ${t + 14}V58"/></g>
<path d="M${x} 61H${R}V76H${x}Z" fill="#f4f5f5"/><path d="M${x} 61H${R}" stroke="#fff" stroke-width=".8"/><path d="M${x} 61.7H${R}" stroke="#a7adb1" stroke-width=".4"/>${[x + 8, x + W / 2 + 1].map((q) => `<rect x="${q}" y="59.6" width="${W / 2 - 9}" height="2.2" rx=".8" fill="#e9ebec" stroke="#b4babe" stroke-width=".25"/>`).join("")}${lgaLogo(x + W / 2, 69, 2.6, "#a9afb3", "#f4f5f5")}<path d="M${x} 76H${R}V80.6Q${R} 82 ${R - 1.6} 82H${x + 1.6}Q${x} 82 ${x} 80.6Z" fill="${col}"/><path d="M${x} 76.3H${R}" stroke="#000" stroke-opacity=".18" stroke-width=".5"/><path d="M${x} 61H${R}V80.6Q${R} 82 ${R - 1.6} 82H${x + 1.6}Q${x} 82 ${x} 80.6Z" fill="url(#ID-lghside)"/>`, [100, 5, 32, 78], [x + W / 2, 40]);
};
// entity -> what it says about its shelf
const LGH_GROW = [[/day_target|day_growth/, "day"], [/night_target|night_growth/, "night"], [/light_start|lights_on/, "start"], [/duration/, "hours"], [/brightness|intensity/, "lum"], [/wind/, "wind"], [/current_state|status/, "power"], [/growth_mode|_mode$/, "mode"], [/temperature/, "temp"]];
LG_OWN.plant_monitor = {
  svg: ([model, finish]) => (model === "tiiun" ? lghTiiun : lghMini)(finish),
  draw: (g, { hass, c, badge, known, st }) => {
    const shelves = [...g.querySelectorAll(".lgh-shelf")], ids = [].concat(c.lamps || []), read = shelves.map(() => ({})), other = [];
    ids.forEach((id) => {
      const s = hass.states[id]; if (!s) return;
      const key = String(((hass.entities || {})[id] || {}).translation_key || "").replace(/_for_location$/, ""), name = lgWordOf(`${id.split(".")[1]} ${(s.attributes || {}).friendly_name || ""}`), hit = [key, id.split(".")[1]].filter(Boolean).map((k) => LGH_GROW.find(([re]) => re.test(k))).find(Boolean);
      if (!hit) { other.push(id); return; }
      const at = /lower/.test(name) ? [1] : /upper/.test(name) ? [0] : [0, 1]; at.forEach((i) => { if (read[i]) read[i][hit[1]] = s; });
    });
    const ok = (s) => (s && !/^(unavailable|unknown)$/.test(s.state) ? s : null), n = (s) => (ok(s) ? parseFloat(s.state) : NaN), now = Date.now(), say = (s) => `${(s.attributes || {}).friendly_name || s.entity_id || ""}: ${stateText(hass, s)}`, lists = read.map((r, i) => {
      const e = shelves[i], power = ok(r.power), on = known && (!power || lgWordOf(power.state) !== "power_off"), hours = n(r.hours), start = ok(r.start) ? Date.parse(r.start.state) : NaN, day = !(hours > 0) || Number.isNaN(start) || (((now - start) % 864e5) + 864e5) % 864e5 < hours * 36e5, mode = lgWordOf(ok(r.mode) && r.mode.state), wind = n(r.wind), lum = n(r.lum), temp = lgWordOf(ok(r.temp) && r.temp.state), list = [];
      e.setAttribute("class", `lgh-shelf${on ? " on" : ""}${on && day ? " day" : ""}${on && wind > 0 ? " windy" : ""}`);
      e.querySelectorAll(".lgh-crop").forEach((q) => q.classList.toggle("show", q.classList.contains(LGH_MODE[mode] ? mode : "standard")));
      e.style.setProperty("--sun", on && day ? (lum > 0 ? .3 + lum * .13 : .8).toFixed(2) : "0"); e.style.setProperty("--lgv", `${(4.4 - (wind || 0)).toFixed(1)}s`); e.style.setProperty("--tmp", { high: "#ff5a4d", low: "#4aa8ff", normal: "#35d07f" }[temp] || "none");
      if (!known) return list;
      if (!on) { list.push({ sy: "standby", t: say(power) }); return list; }
      if (mode) { const [sy, b] = LGH_MODE[mode] || ["sliders"]; list.push({ sy, b: b || "", t: say(r.mode) }); } else if (power) list.push({ sy: "done", t: say(power) });
      if (lum > 0) list.push({ sy: day ? "bulb" : "moon", p: day ? lum / 5 : null, b: String(lum), c: day ? "#ffd86b" : "#8fa6ff", t: say(r.lum) }); else if (!day) list.push({ sy: "moon", c: "#8fa6ff", t: say(r.start) });
      if (wind > 0) list.push({ sy: "fan", p: wind / 3, b: String(wind), t: say(r.wind) });
      if (temp) list.push({ sy: "temper", c: { high: "#ff5a4d", low: "#4aa8ff", normal: "#35d07f" }[temp], b: { high: "+", low: "-", normal: "OK" }[temp] || "", t: say(r.temp) });
      if (n(r.day) > 0) list.push({ sy: "wake", b: String(Math.round(n(r.day))), c: day ? "#ffd86b" : null, t: say(r.day) });
      if (n(r.night) > 0) list.push({ sy: "moon", b: String(Math.round(n(r.night))), c: day ? null : "#8fa6ff", t: say(r.night) });
      if (hours > 0) list.push({ sy: "clock", b: `${Math.round(hours)}h`, t: say(r.hours) });
      if (!Number.isNaN(start)) { const q = new Date(start); list.push({ sy: "ton", b: `${q.getHours()}:${String(q.getMinutes()).padStart(2, "0")}`.replace(":00", "h"), t: say(r.start) }); }
      return list;
    });
    if (known && other.length) lgLampList(hass, { ...c, lamps: other }, lists[0], [], LGH_LAMPS);
    const unk = !known && lghUnknown(hass, ids), powers = read.map((r) => ok(r.power)).filter(Boolean), said = powers.find((s) => lgWordOf(s.state) !== "power_off") || powers[0];
    if (!known) badge.textContent = tr(hass, unk ? "unknown" : "unavailable"); else if (st === "ok" && said) badge.textContent = stateText(hass, said);
    lghBadge(badge, known && st !== "ok" ? null : !known || (said && lgWordOf(said.state) === "power_off") ? "" : "#35a864");
    lghShow(g, !known, unk, lists.length > 1 ? lists : lists[0], {});
  },
};
