/* LG televisions (src/lazy/lg/6_tv.js): what webostv, lg_netcast, lg_tv_rs232 and lg_infrared report through the media_player, and the switch "Screen" of webostv (option screen). Read only when one of these models is chosen. */
const lgTvOf = (kind, c) => (LG_TV[kind] ? lgLaundry(c, LG_TV[kind]) : null);

// sound output of webOS -> words (common.out_…), a name that is the same in every language after the /, + between two outputs at once
const LG_TV_SOUND = {
  tv_speaker: "tv", mastervolume_tv_speaker: "tv", external_speaker: "ext", external_optical: "opt", external_arc: "/HDMI ARC", lineout: "line", headphone: "phones", soundbar: "bar", tv_speakerbar: "bar", builtin_soundbar: "bar", bt_soundbar: "bar/Bluetooth", bt_audio: "/Bluetooth", mobile_phone: "phone",
  wisa_speaker: "ext/WiSA", usb_speaker: "ext/USB", wow_cast: "/WOWCAST", flex_connector: "/FlexConnect", tv_external_speaker: "tv+ext", tv_external_headphone: "tv+phones", tv_speaker_headphone: "tv+phones", tv_speakerbar_headphone: "bar+phones", tv_speaker_bluetooth: "tv+/Bluetooth", tv_speaker_external_arc: "tv+/HDMI ARC", tv_speaker_optical_arc: "tv+opt/HDMI ARC", tv_speaker_wow_cast: "tv+/WOWCAST",
};

ApplianceCardBase.prototype._lgTv = function (m) {
  const hass = this._hass, c = this._config, main = m.main, mp = !!main && domainOf(c.entity) === "media_player", a = (mp && main.attributes) || {}, ms = mp ? String(main.state).toLowerCase() : "", on = m.status === "screen_on";
  m.sy = m.status !== "unavailable" ? null : main && String(main.state).toLowerCase() === "unknown" ? "unknown" : "nolink"; m.syS = null; if (m.sy === "unknown") m.wmText = tr(hass, "unknown");
  const sc = c.screen_switch ? hass.states[c.screen_switch] : null, dark = on && !!sc && String(sc.state).toLowerCase() === "off", word = (v) => (v == null ? "" : String(v).trim());
  const T = m.tv = { on, dark, scene: !on ? "off" : { playing: "play", paused: "pause", idle: "idle", buffering: "load" }[ms] || "home", mute: on && a.is_volume_muted === true };
  if (!on) return;
  if (dark) m.wmText = tr(hass, "screen_dark"); else if (["playing", "paused", "idle", "buffering"].includes(ms)) m.wmText = tr(hass, ms);
  T.vol = a.volume_level != null && Number.isFinite(Number(a.volume_level)) ? Math.round(Number(a.volume_level) * 100) : null;
  T.src = word(a.app_name || a.source); T.title = word(a.media_title); if (T.title === T.src) T.title = "";
  const o = word(a.sound_output).toLowerCase();
  if (Object.hasOwn(LG_TV_SOUND, o)) T.outText = LG_TV_SOUND[o].split("+").map((p) => { const [k, by] = p.split("/"); return [k && tr(hass, `out_${k}`), by && (k ? `(${by})` : by)].filter(Boolean).join(" "); }).join(" + ");
  else try { T.outText = (o && hass.formatEntityAttributeValue(main, "sound_output")) || word(a.sound_output); } catch (e) { T.outText = word(a.sound_output); /* older Home Assistant */ }
  T.out = !o ? "" : /headphone|^bt|bluetooth|mobile_phone/.test(o) && !/soundbar/.test(o) ? "phones" : /speakerbar|soundbar|external|arc|optical|theater|theatre|wisa|usb|wow_cast|flex/.test(o) ? "bar" : /^(mastervolume_)?tv_speaker$|^internal/.test(o) ? "tv" : /line/.test(o) ? "line" : "more";
  T.inp = a.media_content_type === "channel" || /\btv\b|dvb|antenn|satell|cable/i.test(T.src) && !/apple/i.test(T.src) ? "antenna" : /hdmi|\bav\b|component|composite|\bpc\b|usb|scart|display ?port/i.test(T.src) ? "plug" : "apps";
  const pic = a.entity_picture_local || a.entity_picture;
  T.pic = pic && /^(https?:\/\/|\/)/.test(pic) && c.show_media !== false ? (/^https?:/.test(pic) || typeof hass.hassUrl !== "function" ? pic : hass.hassUrl(pic)) : "";
  m.tvSub = [c.show_media === false ? "" : T.title, T.outText].filter(Boolean).join(" · ");
};
