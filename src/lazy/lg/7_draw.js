/* LG drawings: what changes with the state. render.js calls _lgSigns once the display has its text, then _lgDraw. */
ApplianceCardBase.prototype._lgSigns = function (m, sr, lcdEl) {
  const lgPic = !m.kit && !m.air && !m.tv && !m.care;
  // LG laundry drawings: symbol of the state, lamps of the features that are on (paths in 3_laundry.js)
  // LG Series 5: one sign in the middle of the ring or two side by side; the time on the display is large, a long word gets smaller letters
  const s5 = lgPic && sr.querySelector(".lgs5n, .lgsty"); if (s5) s5.classList.toggle("lgtwo", !!(m.sy && m.syS));
  if (s5 && lcdEl) { const t = lcdEl.textContent; lcdEl.style.setProperty("--lcs", /\d:/.test(t) ? "6.6px" : `${Math.min(5.5, (s5.matches(".lgsty") ? 17 : 23.8) / Math.max(t.length, 1)).toFixed(2)}px`); }
  if (m.air) this._lgAirLamps(m, sr);
  if (m.care) this._lgCareLamps(m, sr);
  if (m.tv) { sr.querySelector(".lgsy-b").setAttribute("d", LG_SY[m.sy] || ""); sr.querySelector(".lgback").setAttribute("r", m.sy ? "14.5" : "0"); }
  if ((lgPic || m.kit || m.air || m.care) && sr.querySelector(".lgsy-b")) {
    sr.querySelector(".lgsy-b").setAttribute("d", LG_SY[m.sy] || ""); sr.querySelector(".lgback").setAttribute("r", m.sy || /wm-frost/.test(m.wmCls) ? "14.5" : "0"); sr.querySelector(".lgsy-s").setAttribute("d", LG_SY[m.syS] || "");
    lgLampsIn(sr.querySelector(".lgbd"), m.lamps || [], m.noteLamps || 0, m.air || m.care ? 4 : 8);
  }
};
// as large as the free area allows, so that one or two lamps are easy to see. warn: how many of the first ones are a warning
// a sign with a number: the symbol keeps to a band over the number and inside the ring, whatever its own size (measured along the path, which also works while the card is hidden)
const LG_FIT = {}, lgFit = (sy) => {
  if (LG_FIT[sy]) return LG_FIT[sy];
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path"); p.setAttribute("d", LG_SY[sy]);
  const n = p.getTotalLength(), pts = Array.from({ length: 61 }, (_, i) => p.getPointAtLength(n * i / 60)), y = pts.map((q) => q.y), a = Math.min(...y), b = Math.max(...y); let s = Math.min(.32, 5 / (b - a + 2.4));
  while (s > .15 && pts.some((q) => Math.hypot(q.x * s, -3.1 + (q.y - (a + b) / 2) * s) > 5.3)) s -= .01;
  return LG_FIT[sy] = `translate(0 ${(-3.1 - s * (a + b) / 2).toFixed(2)}) scale(${s.toFixed(3)})`;
};
const lgLampsIn = (g, on, warn, least) => {
  const [w, h] = g.dataset.box.split(" ").map(Number);
  let s = 15; while (s > least && Math.floor(w / s) * Math.floor(h / s) < on.length) s -= .5;
  const n = Math.floor(w / s), max = n * Math.floor(h / s);
  // a lamp is a symbol, or { sy: symbol, w: warning, p: level 0 to 1, c: colour, b: letters or number, t: tooltip } (kitchen)
  g.innerHTML = on.slice(0, max).map((x, i) => {
    const o = x.sy ? x : { sy: x }, p = o.p == null ? null : Math.max(0, Math.min(1, o.p));
    return `<g class="lgl${/low$/.test(o.sy) || o.w || i < warn ? " warn" : ""}" transform="translate(${(i % n + .5) * s} ${(Math.floor(i / n) + .5) * s}) scale(${(s / 15).toFixed(3)})">${o.t ? `<title>${esc(o.t)}</title>` : ""}<circle r="6.8"${o.c ? ` style="stroke:${o.c};stroke-width:1.3"` : ""}/>${p == null ? "" : `<circle class="lglv" r="6.8" pathLength="100" stroke-dasharray="${Math.round(p * 100)} 100" transform="rotate(-90)"/>`}<path class="lgsy" transform="${o.b ? lgFit(o.sy) : "scale(.44)"}"${o.c ? ` style="stroke:${o.c}"` : ""} d="${LG_SY[o.sy]}"/>${o.b ? `<text class="lgbt${String(o.b).length > 2 ? " lgbt3" : ""}" y="4.8">${esc(o.b)}</text>` : ""}</g>`;
  }).join("");
};
ApplianceCardBase.prototype._lgDraw = function (m, sr, wrap) {
  if (m.kit) this._lgKitchenDraw(m, sr, wrap);
  if (m.air) this._lgAirDraw(m, sr, wrap);
  if (m.tv) this._lgTvDraw(m, sr, wrap);
  if (m.care) this._lgCareDraw(m, sr, wrap);
  if (this._kind === "ceiling_fan") this._lgFanDraw(m, sr, wrap);
  // a word longer than its display has room for gets smaller letters
  sr.querySelectorAll("text[data-q]").forEach((e) => { const { q, n } = e.dataset; e.style.setProperty("font-size", `${+(q * Math.min(1, n / Math.max(1, e.textContent.length))).toFixed(2)}px`, "important"); });
};
ApplianceCardBase.prototype._lgKitchenDraw = function (m, sr, wrap) {
  const set = (sel, k, r) => { const p = sr.querySelector(sel); if (!p) return; p.setAttribute("d", LG_SY[k] || ""); const disc = p.parentNode.querySelector("circle"); if (disc) disc.setAttribute("r", k ? r : "0"); };
  const works = ["running", "heating", "preheating", "cooking"].includes(m.status), held = ["paused", "error"].includes(m.status) && m.syS, fx = (sy) => `kx-${LG_FX[sy] || "go"}`;
  const cav = (n, on, sy, still) => { const g = sr.querySelector(`.lgc${n}`); if (g) g.setAttribute("class", `lgc lgc${n}${on ? ` lgon ${fx(sy)}` : ""}${still ? " lgheld" : ""}`); };
  set(".lgsy-s", m.syS, "12.5");
  cav(1, works || held, m.syS, held);
  const two = sr.querySelector(".lgc2"); if (two && !m.oven2) m.oven2 = { st: "unavailable", on: false, lcd: "--" };
  if (m.oven2) {
    cav(2, m.oven2.on, m.oven2.sy); set(".lgb2", m.oven2.on ? null : m.oven2.sy, "14.5"); set(".lgs2", m.oven2.on ? m.oven2.sy : m.oven2.syS, "12.5");
    ["error", "paused", "finished"].forEach((k) => wrap.classList.toggle(`st2-${k}`, m.oven2.st === k)); const o = sr.querySelector(".lgo2"); if (o) o.textContent = m.status === "unavailable" ? "--" : m.oven2.lcd;
  }
  for (let i = 0; i < 4; i++) set(`.lgr${i + 1} path`, (m.rooms || [])[i], "12.5");
  // no zones when the card is unavailable: the plates go out
  if (this._kind === "hob" && !m.zones) for (let i = 1; i <= 5; i++) { const z = sr.querySelector(`.z${i}`), d = sr.querySelector(`.zd${i}`); z.classList.remove("on", "res"); z.style.setProperty("--lvl", "0"); d.classList.remove("on"); d.textContent = ""; }
  if (this._kind === "hob") (m.zoneSy || [0, 0, 0, 0, 0]).forEach((z, i) => { set(`.zs${i + 1} path`, z.sy, "12.5"); const g = sr.querySelector(`.zs${i + 1}`); if (g) g.setAttribute("class", `lgr zs${i + 1} zt-${z.st || "none"}`); });
  if (m.zoneRaw) m.zoneRaw.forEach((v, i) => { const d = sr.querySelector(`.zd${i + 1}`); if (d && v > 9) d.textContent = String(Math.round(v)); });
  const n = m.fan > 0 ? Math.max(1, Math.ceil(m.fan * 5 - .01)) : 0; for (let i = 1; i <= 5; i++) { const l = sr.querySelector(`.lgf${i}`); if (l) l.classList.toggle("on", i <= n); }
  wrap.classList.toggle("lgfan", n > 0); wrap.style.setProperty("--lgv", `${n ? (1.5 - n * .24).toFixed(2) : 1}s`);
  wrap.style.setProperty("--lum", (m.status === "off" && this._kind !== "microwave") || m.status === "unavailable" ? "0" : m.lum != null ? (m.lum > 0 ? .25 + m.lum * .75 : 0).toFixed(2) : this._kind === "wine_cooler" ? ".8" : "0");
  // no second zone, no freezer reading or nothing on: the display stays blank
  const l2 = sr.querySelector(".lcd2"); if (l2 && (m.status === "off" || m.zone2 == null)) l2.textContent = "";
  const fz = sr.querySelector(".fr-ftemp"); if (fz && m.status === "off") fz.textContent = "";
  if (this._kind === "beer_tap") { wrap.style.setProperty("--beer", m.beer || "#e0a02e"); wrap.style.setProperty("--lgk", String(Math.max(0, Math.min(100, m.keg ?? 0)))); }
};

// before the lamps are drawn: a model without a display, or with a very small one, shows the mode and the target as lamps
ApplianceCardBase.prototype._lgAirLamps = function (m, sr) {
  const A = m.air, g = sr.querySelector(".lga"); m.lamps = [...A.list];
  if (g.classList.contains("lgnolcd") && A.on && !A.dark) m.lamps.splice(m.noteLamps || 0, 0, { sy: A.sign, c: A.colour, t: tr(this._hass, m.status) });
  if (/lgnolcd|lgtarget/.test(g.getAttribute("class")) && A.on && A.target && !A.dark) m.lamps.splice((m.noteLamps || 0) + (g.classList.contains("lgnolcd") ? 1 : 0), 0, { sy: "goal", b: A.target, c: A.colour, t: tr(this._hass, "target") });
  if (sr.querySelector(".lgart")) m.lamps = m.lamps.filter((x) => !x.room && !x.hum); // on the screen of the Gallery
};
ApplianceCardBase.prototype._lgAirDraw = function (m, sr, wrap) {
  const A = m.air, set = (k, v) => wrap.style.setProperty(k, v), txt = (sel, t) => { const e = sr.querySelector(sel); if (e) e.textContent = t; }, idle = m.status === "at_target";
  txt(".lcd", A.lcd); set("--lgds", A.lcd.length > 3 ? ".56" : A.lcd.length > 2 ? ".8" : "1"); set("--lga", A.colour || "#8d9cab");
  const k = (idle ? .3 : 1), s = (v) => Math.round(v * 5 * k); // streams per half, 1 to 5
  [["lgsl", A.l], ["lgsr", A.r]].forEach(([cls, v]) => { const n = Math.max(v > 0 ? 1 : 0, s(v)); [...sr.querySelectorAll(`.lgs.${cls}`)].forEach((p) => p.classList.toggle("on", [1, 2, 3, 4].indexOf(Math.ceil((Number(p.getAttribute("class").match(/lgs(\d)/)[1])) / 2)) < n)); });
  const top = Math.max(A.l, A.r); sr.querySelectorAll(".lgs:not(.lgsl):not(.lgsr)").forEach((p) => p.classList.toggle("on", top > 0));
  set("--lgv", `${((idle ? 2.6 : 1.9) - top * 1.3).toFixed(2)}s`); set("--lgw", (.7 + top * .9).toFixed(2)); set("--lgx", `${A.x}deg`); set("--lgy", A.y.toFixed(2));
  const cls = { lgon: A.on, "lgm-cool": A.mode === "cool", "lgm-heat": A.mode === "heat", "lgm-dry": A.mode === "dry", "lgm-any": m.wmText != null && ["auto", "heat_cool"].includes(A.mode), "lgv-swing": A.vane === "swing", "lgh-swing": A.vaneh === "swing", "lgh-left": A.vaneh === "left", "lgh-right": A.vaneh === "right", lgaerr: !!A.error, lgadark: A.dark };
  Object.entries(cls).forEach(([n, v]) => wrap.classList.toggle(n, !!v));
  txt(".lgart", A.room ? `${A.room}°` : "--"); txt(".lgarh", A.hum ? `${A.hum} %` : "--"); txt(".lgamo", A.on ? stateText(this._hass, m.main) : "");
  // lamps of the control panel of the window unit
  const has = (sy) => A.list.some((x) => (x.sy || x) === sy), lit = { Cool: A.mode === "cool" || A.mode === "heat_cool", Energy: has("save"), Fan: A.mode === "fan_only", Dry: A.mode === "dry", Filter: A.list.some((x) => x.sy === "filter" && x.w) || A.list.includes("filter"), Sleep: has("moon"), "Wi-Fi": m.status !== "unavailable", Timer: has("ton") || has("toff") };
  sr.querySelectorAll(".lgawl").forEach((e) => e.classList.toggle("on", !!lit[e.dataset.m])); sr.querySelectorAll(".lgawv").forEach((e, i) => e.classList.toggle("on", A.on && i < Math.max(1, Math.round(top * 5))));
};

const lgtCut = (t, n) => (t.length > n ? `${t.slice(0, Math.max(1, n - 1)).trim()}…` : t);
ApplianceCardBase.prototype._lgTvDraw = function (m, sr, wrap) {
  const T = m.tv, one = (s) => sr.querySelector(`.lgt ${s}`), W = Number(one(".lgt-osd").dataset.w), media = this._config.show_media !== false, tip = (g, t) => { one(`${g} title`).textContent = t; };
  ["off", "home", "idle", "play", "pause", "load"].forEach((s) => wrap.classList.toggle(`lgt-s-${s}`, T.scene === s));
  wrap.classList.toggle("lgton", T.on); wrap.classList.toggle("lgtdark", T.dark); wrap.classList.toggle("lgtmute", T.mute);
  if (!T.on) return;
  const src = media ? lgtCut(T.src, Math.floor((W - 44) / 3.5)) : "", s = one(".lgt-s"), pill = one(".lgt-src");
  s.textContent = src; one(".lgt-srct").textContent = T.src; pill.classList.toggle("on", !!src); if (src) { const w = s.getComputedTextLength ? s.getComputedTextLength() : 0; pill.querySelector(".lgt-pill").setAttribute("width", (16 + (w || src.length * 3.4)).toFixed(1)); pill.querySelector(".lgt-i").setAttribute("d", LG_TV_IN[T.inp]); }
  one(".lgt-out").classList.toggle("on", !!T.out); if (T.out) { one(".lgt-out .lgt-i").setAttribute("d", LG_TV_OUT[T.out]); tip(".lgt-out", T.outText); }
  one(".lgt-vol").classList.toggle("on", T.vol != null || T.mute); one(".lgt-v").textContent = T.vol == null ? "" : String(T.vol); one(".lgt-vb").setAttribute("stroke-dasharray", `${T.vol || 0} 200`); tip(".lgt-vol", `${tr(this._hass, T.mute ? "muted" : "volume")}${T.vol == null ? "" : ` ${T.vol} %`}`);
  const art = one(".lgt-art"), t1 = one(".lgt-t1"), show = media && ["play", "pause", "load"].includes(T.scene), pic = show ? T.pic : "";
  if ((art.getAttribute("href") || "") !== pic) { if (pic) art.setAttribute("href", pic); else art.removeAttribute("href"); }
  art.classList.toggle("on", !!pic); t1.setAttribute("x", pic ? 23 : 6); t1.textContent = show ? lgtCut(T.title, Math.floor((W - (pic ? 57 : 40)) / 3.8)) : ""; one(".lgt-foot").classList.toggle("on", show && !!(pic || T.title));
};
ApplianceCardBase.prototype._lgCareLamps = function (m, sr) {
  const drawn = sr.querySelector(".lgp-n:not(.lgp-light)"); // a reading that the display shows large needs no lamp
  m.lamps = m.care.list.filter((x) => !(x.shown && drawn)).map(lgModeLamp);
};
ApplianceCardBase.prototype._lgCareDraw = function (m, sr, wrap) {
  const C = m.care, set = (k, v) => wrap.style.setProperty(k, v), sy = (n) => C.list.some((x) => (x.sy || x) === n), wet = this._kind === "dehumidifier";
  const stick = this._kind === "wet_vacuum", run = C.on && !C.full && m.status !== "at_target" && !C.error && (!stick || m.status === "wv_cleaning"), p = run ? C.p || { high: .7, turbo: 1 }[C.mode] || .3 : 0, n = Math.max(1, Math.round(p * 5));
  sr.querySelectorAll(".lcd").forEach((e) => { e.textContent = C.lcd; });
  set("--lgq", C.error ? "#ff4a3d" : wet ? "#7fd0ff" : LG_QUALITY[Math.round(C.air)]); set("--lga", sy("heat") ? "#ff9a5c" : "#8fd0ff"); set("--lgv", `${(1.9 - p * 1.4).toFixed(2)}s`); set("--lgw", (.7 + p * .8).toFixed(2));
  sr.querySelectorAll(".lgas path").forEach((e, i) => e.classList.toggle("on", run && [0, 2, 4, 1, 3].indexOf(Math.abs(i % 9 - 4)) < n)); // from the middle outwards
  sr.querySelectorAll(".lgp-side path").forEach((e) => e.classList.toggle("on", Number(e.getAttribute("class").match(/s(\d)/)[1]) < Math.ceil(p * 3))); sr.querySelectorAll(".lgp-blow").forEach((e, i) => e.classList.toggle("on", run && [2, 0, 4, 1, 3].indexOf(i) < n));
  const dirt = [2, 2, 5, 8, 12][Math.round(C.air)]; sr.querySelectorAll(".lgp-dust circle").forEach((e, i) => e.classList.toggle("on", run && i < dirt));
  if (stick) { set("--lgb", m.batt == null ? 0 : Math.round(m.batt)); set("--lgq", C.error || m.battLow ? "#ff4a3d" : /^charg/.test(m.status) ? "#35d07f" : C.on ? "#4db6ff" : "#9fb0bd"); }
  const cls = { "lgv-lit": stick && m.batt != null, "lgv-charge": stick && m.status === "charging", "lgp-lit": C.on && !C.dark || C.error, "lgp-run": run, "lgp-hot": run && sy("heat"), "lgp-swing": sy("swingh"), "lgp-moody": sy("mood"), "lgp-err": C.error, "lgp-full": C.full, "lgp-dark": C.dark };
  Object.entries(cls).forEach(([k, v]) => wrap.classList.toggle(k, !!v));
};
