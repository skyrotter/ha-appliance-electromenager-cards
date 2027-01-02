/* ------------------------------------------------------------------ */
/* Télé (#1093) : source à l'écran, pavé de navigation et raccourcis    */
/* ------------------------------------------------------------------ */
// screen: source         → icône, logo ou image de la chaîne à la place de l'écran d'accueil animé
// source_icons           → { nom de source, d'appli ou de chaîne : "mdi:…" ou "/local/…png" }
// show_navigation: true  → haut, bas, gauche, droite, OK, retour, accueil
// entity_remote / keys   → télécommande à utiliser / touches à remplacer
// shortcuts              → liste de { name, icon ou image, color, channel, app, source, tap_action }
const TV_NAV = ["up", "left", "ok", "right", "back", "down", "home"];
const TV_NAV_ICON = { up: "mdi:chevron-up", down: "mdi:chevron-down", left: "mdi:chevron-left", right: "mdi:chevron-right", back: "mdi:arrow-left", home: "mdi:home" };
// touches de chaque intégration, dans l'ordre haut, bas, gauche, droite, OK, retour, accueil
const TV_KEYS = Object.fromEntries(Object.entries({
  samsungtv: "KEY_UP KEY_DOWN KEY_LEFT KEY_RIGHT KEY_ENTER KEY_RETURN KEY_HOME",
  webostv: "UP DOWN LEFT RIGHT ENTER BACK HOME",
  androidtv_remote: "DPAD_UP DPAD_DOWN DPAD_LEFT DPAD_RIGHT DPAD_CENTER BACK HOME",
  androidtv: "UP DOWN LEFT RIGHT CENTER BACK HOME",
  braviatv: "Up Down Left Right Confirm Return Home",
  philips_js: "CursorUp CursorDown CursorLeft CursorRight Confirm Back Home",
  roku: "up down left right select back home",
  panasonic_viera: "up down left right enter back home",
  apple_tv: "up down left right select menu home",
}).map(([p, l]) => [p, Object.fromEntries(l.split(" ").map((k, i) => [["up", "down", "left", "right", "ok", "back", "home"][i], k]))]));
TV_KEYS.samsungtv_smart = TV_KEYS.samsungtv;
const TV_COLORS = [[/netflix/, "#e50914"], [/youtube/, "#ff0033"], [/prime|amazon/, "#1a98ff"], [/plex/, "#e5a00d"], [/spotify/, "#1db954"], [/disney/, "#3b6fe0"], [/twitch/, "#9146ff"], [/kodi/, "#17b2e7"], [/hdmi/, "#5b8def"], [/^tv\b|antenn|live\s*tv|dvb/, "#43a047"]];
const tvColor = (name) => (TV_COLORS.find(([re]) => re.test(String(name || "").toLowerCase())) || [])[1] || "";
const tvNorm = (s) => String(s ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "");
const tvIsIcon = (v) => /^[a-z][\w-]*:[\w-]+$/i.test(String(v));
// logo choisi dans source_icons, d'après le nom (casse, accents et espaces ignorés)
const tvLogo = (c, ...names) => {
  const map = c.source_icons && typeof c.source_icons === "object" && !Array.isArray(c.source_icons) ? Object.entries(c.source_icons) : [];
  for (const n of names) { const k = tvNorm(n), hit = k && map.find(([key, v]) => tvNorm(key) === k && typeof v === "string" && v.trim()); if (hit) return hit[1].trim(); }
  return "";
};
const tvPic = (v, icon) => (v && !tvIsIcon(v) ? `<img src="${esc(v)}" alt="" data-fb="${esc(icon)}">` : `<ha-icon icon="${esc(v || icon)}"></ha-icon>`);
// une image introuvable laisse la place à l'icône
const tvPicGuard = (root) => root.querySelectorAll("img[data-fb]").forEach((im) => { im.onerror = () => { const i = document.createElement("ha-icon"); i.setAttribute("icon", im.dataset.fb); im.replaceWith(i); }; });

// comment envoyer une touche : { how, id, map } ; null si l'intégration n'a aucun moyen connu
ApplianceCardBase.prototype._tvWay = function () {
  if(readOnlyTvModel(this._config))return null;
  const c = this._config, reg = (this._hass && this._hass.entities) || {}, me = reg[c.entity] || {}, p = me.platform;
  if (reportedTvBrand(c)) {
    const id=c.entity_remote, brand=reportedTvBrand(c), family=tclTvModel(c)?.[1]||"", rp=(reg[id]||{}).platform;
    const accepted=brand==="epson"?[]:brand==="panasonic"?["panasonic_viera"]:brand==="philips"?["androidtv_remote","philips_js"]:brand==="sony"?["braviatv","androidtv_remote","androidtv"]:brand==="samsung"?["samsungtv","samsungtv_smart"]:(family.startsWith("r")||family.startsWith("s")||family==="q825")?["roku"]:["androidtv_remote","androidtv"];
    if (!/^remote\./.test(id||"") || !accepted.includes(rp) || this._hass?.states[id]?.state!=="on") return null;
    return {how:"remote",id,map:TV_KEYS[rp]};
  }
  const remote = (id) => ({ how: "remote", id, map: TV_KEYS[(reg[id] || {}).platform] || TV_KEYS[p] || TV_KEYS.samsungtv });
  if (c.entity_remote) return remote(c.entity_remote);
  if (p === "webostv") return { how: "webos", id: c.entity, map: TV_KEYS.webostv };
  // SamsungTV Smart (HACS) : touches par media_player.play_media, type send_key
  if (p === "samsungtv_smart") return { how: "send_key", id: c.entity, map: TV_KEYS.samsungtv };
  const twin = me.device_id && Object.values(reg).find((e) => e && e.device_id === me.device_id && String(e.entity_id).startsWith("remote."));
  return twin ? remote(twin.entity_id) : c.keys ? { how: "send_key", id: c.entity, map: TV_KEYS.samsungtv } : null;
};
ApplianceCardBase.prototype._tvKey = function (k) {
  if(readOnlyTvModel(this._config))return;
  const hass = this._hass, own = (this._config.keys || {})[k], w = this._tvWay();
  if (own && typeof own === "object") { window.applianceRunAction(this, own); return; }
  if (!w) return;
  if(reportedTvBrand(this._config) && (this._config.show_navigation!==true || !["on","idle","playing","paused","buffering"].includes(hass.states[this._config.entity]?.state) || hass.states[this._config.switch]?.state==="off" || !TV_NAV.includes(k)))return;
  const key = own || w.map[k];
  if (w.how === "remote") hass.callService("remote", "send_command", { entity_id: w.id, command: key });
  else if (w.how === "webos") hass.callService("webostv", "button", { entity_id: w.id, button: key });
  else hass.callService("media_player", "play_media", { entity_id: w.id, media_content_type: "send_key", media_content_id: key });
};
// raccourci : action libre, sinon source, puis chaîne ou appli (après 1,5 s si la source vient de changer)
ApplianceCardBase.prototype._tvShortcut = async function (s) {
  if(readOnlyTvModel(this._config))return;
  const hass = this._hass, c = this._config, id = c.entity;
  if(epsonProjectorModel(c)&&!epsonPhysicalPower(hass,c,hass?.states[id]))return;
  if (s.tap_action) { window.applianceRunAction(this, s.tap_action); return; }
  if (reportedTvBrand(c)) {
    const st=hass.states[id], a=st?.attributes||{};
    if (["playing","paused","buffering","idle","on"].includes(st?.state) && Number.isSafeInteger(a.supported_features) && a.supported_features>=0 && (a.supported_features&2048) && typeof s.source==="string" && Array.isArray(a.source_list) && a.source_list.includes(s.source) && !s.channel && !s.app && hass.states[c.switch]?.state!=="off") hass.callService("media_player","select_source",{entity_id:id,source:s.source});
    return;
  }
  const call = (svc, data) => hass.callService("media_player", svc, { entity_id: id, ...data });
  const ch = s.channel != null && s.channel !== "" ? String(s.channel).trim() : "", cur = ((hass.states[id] || {}).attributes || {}).source;
  if (s.source && !(ch && tvNorm(cur) === tvNorm(s.source))) {
    call("select_source", { source: String(s.source) });
    if (ch) await new Promise((r) => setTimeout(r, 1500));
  }
  if (ch) {
    const w = this._tvWay(), mode = c.channel_mode || (w && w.how === "send_key" && /^\d+$/.test(ch) ? "keys" : "channel");
    // chiffres enchaînés en un seul envoi (« KEY_4+800+KEY_1… »), pour que le zapping aille au bout même si la page est fermée
    if (mode === "keys") call("play_media", { media_content_type: "send_key", media_content_id: [...ch].map((d) => `KEY_${d}`).join(`+${Math.max(100, Number(c.channel_delay) || 800)}+`) });
    else call("play_media", { media_content_type: "channel", media_content_id: ch });
  } else if (s.app != null && s.app !== "") call("play_media", { media_content_type: "app", media_content_id: String(s.app) });
};
const tvShortcuts = (c) => (Array.isArray(c.shortcuts) ? c.shortcuts.filter((s) => s && typeof s === "object" && (s.tap_action || s.source || s.app || (s.channel != null && s.channel !== ""))) : []);
// raccourcis ronds puis pavé, sous les boutons de commande
ApplianceCardBase.prototype._tvPadHtml = function (off, unavailable) {
  const c = this._config, hass = this._hass, sc = tvShortcuts(c), nav = c.show_navigation === true && (this._tvWay() || (!reportedTvBrand(c) && c.keys));
  if(epsonProjectorModel(c)&&!epsonPhysicalPower(hass,c,hass?.states[c.entity]))return "";
  const row = sc.length ? `<div class="tv-sc">${sc.map((s, i) => {
    const name = s.name || s.source || s.channel || s.app || "", v = s.image || s.icon || tvLogo(c, s.name, s.source), inf = this._srcInfo(s.name || s.source || ""), known = v || inf.icon !== "mdi:apps";
    const col = c.shortcut_colors === false ? "" : s.color || tvColor(s.name || s.source);
    return `<button class="mode-btn sp-btn tv-scb${v && !tvIsIcon(v) ? " pic" : ""}" data-sc="${i}" title="${esc(name)}" aria-label="${esc(name)}"${/^[#\w(),.%\s-]+$/.test(col) ? ` style="--sc:${esc(col)}"` : ""}${unavailable || (off && !s.tap_action) || (reportedTvBrand(c) && !s.tap_action && (s.channel || s.app || !Number.isSafeInteger(hass.states[c.entity]?.attributes?.supported_features) || hass.states[c.entity].attributes.supported_features<0 || !(hass.states[c.entity].attributes.supported_features&2048) || !Array.isArray(hass.states[c.entity].attributes.source_list) || !hass.states[c.entity].attributes.source_list.includes(s.source))) ? " disabled" : ""}>${known ? tvPic(v, inf.icon) : `<span>${esc(name)}</span>`}</button>`;
  }).join("")}</div>` : "";
  return row + (nav ? `<div class="tv-nav">${TV_NAV.map((k) => `<button class="mode-btn sp-btn n-${k}" data-nav="${k}" title="${esc(tr(hass, `nav_${k}`))}" aria-label="${esc(tr(hass, `nav_${k}`))}"${off ? " disabled" : ""}>${k === "ok" ? "OK" : `<ha-icon icon="${TV_NAV_ICON[k]}"></ha-icon>`}</button>`).join("")}</div>` : "");
};
// écran de la télé : source, appli ou chaîne en cours
ApplianceCardBase.prototype._tvScreen = function (m) {
  const c = this._config, il = this.shadowRoot.querySelector(".illus");
  if (!il || !il.querySelector(".tv-content")) return;
  // en télécommande, la télé est au milieu et plus grande, tuiles dessous (sauf position choisie par l'utilisateur ou layout: split)
  const big = (c.screen === "source" || c.show_navigation === true || tvShortcuts(c).length > 0) && !c.tiles_position && !c.illustration_position && c.layout !== "split";
  if (big) { this.setAttribute("tiles-pos", "bottom"); il.querySelector("svg").setAttribute("viewBox", m.reportedTvScene ? "0 7 120 125" : "0 23 120 93"); } // même centre que l'écran, sans le vide au-dessus et en dessous
  this.shadowRoot.getElementById("wrap").classList.toggle("tv-big", big);
  let el = il.querySelector(".tv-src");
  const a = c.screen === "source" && m.status === "screen_on" && m.reportedTvScene !== "dark" && m.main && domainOf(c.entity) === "media_player" ? m.main.attributes || {} : null;
  const src = a && (m.reportedTvScene ? [a.app_name,a.source].find(x=>typeof x==="string"&&x.trim()) : (a.app_name || a.source)), inf = src ? this._srcInfo(src) : null;
  this.shadowRoot.getElementById("wrap").classList.toggle("src-on", !!inf); // l'accueil animé s'efface derrière
  if (!inf) { if (el) el.remove(); return; }
  // en direct (tuner), le nom de la chaîne compte plus que « TV »
  const live = inf.kind === "input" && !/hdmi/i.test(src) && (!m.reportedTvScene || m.reportedTvPlayback), title = live && (a.media_channel || a.media_title) ? String(a.media_channel || a.media_title) : String(src);
  const v = tvLogo(c, ...(m.reportedTvScene&&!m.reportedTvPlayback?[a.app_name,a.source]:[a.media_channel,a.media_title,a.app_name,a.source])) || (live ? a.entity_picture_local || a.entity_picture || "" : "");
  const html = `${tvPic(v, inf.icon)}<span>${esc(title)}</span>`;
  if (!el) { el = document.createElement("div"); el.className = "tv-src"; il.append(el); }
  if (reportedTvBrand(c)==="philips") {
    const pane=il.querySelector(".philips-tv-pane"),svg=il.querySelector("svg");
    if(pane&&svg){const vb=svg.viewBox.baseVal,cy=Number(pane.getAttribute("y"))+Number(pane.getAttribute("height"))/2;
      // The illustration has 4px of padding on each side. Align to the SVG content box, not its padded parent.
      el.style.top=`calc(4px + (100% - 8px) * ${(cy-vb.y)/vb.height})`;el.style.width=`calc((100% - 8px) * ${Number(pane.getAttribute("width"))/vb.width})`;}
  }
  const col = tvColor(src); if (col) el.style.setProperty("--sc", col); else el.style.removeProperty("--sc");
  if (el._h !== html) { el._h = html; el.innerHTML = html; tvPicGuard(el); }
};
