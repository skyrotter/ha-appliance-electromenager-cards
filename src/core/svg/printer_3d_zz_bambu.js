/* Bambu Lab printers, drawn in SVG (no photo, no logo), in millimetres (front view): P1P, P1S, P2S, X1 Carbon, X1E, X2D, H2S, H2C, H2D, H2D Pro, P3C, H3C, A1 mini, A1 and A2L.
   The front views of the P1S, X1 Carbon, H2D and A1 are "p1s_front_svg"...: the older drawings of these four keep their names.
   `ams_model` chooses the AMS drawn with the printer; without it, the unit sold with that printer is drawn as soon as `ams` lists trays.
   Every state of the Bambu Lab integration changes the drawing: classes set by kinds/printer_3d.js (door-open, lid-open, sg-<stage>, is-offline...), looks in printer-3d.css.
   Shared parts (pd...): printer_3d_zz_a_parts.js and printer_3d_zz_a_stages.js. */
/* AMS units by key, filled in by printer_3d_zz_bambu_tools.js and printer_3d_zz_bambu_units.js: { w, h, d } in millimetres, drawn with the top left corner at 0, 0.
   Humidity: drop that fills up, green to red; drying: the inside glows and warm air rises */
const BL_AMS = { __proto__: null };
const blAms = (c, combo) => {
  const k = String((c && c.ams_model) || "").toLowerCase().replace(/[^a-z0-9]/g, ""), n = c && c.ams, t = Array.isArray(n) ? n.length : n;
  return k === "none" ? null : BL_AMS[k] || (t ? BL_AMS[combo] : null);
};

/* Drawing of each model by key, filled in by the files printer_3d_zz_bambu_*.js */
const BL_MODELS = { __proto__: null };

// "p2s_svg", "Bambu Lab P2S Combo", "h2dpro_svg"...
const blModel = (m) => BL_MODELS[String(m || "").toLowerCase().replace(/[^a-z0-9]/g, "").replace(/^bambu(lab)?/, "").replace(/svg$/, "").replace(/combo$/, "")];
const P3D_BEFORE_BL = SVG.printer_3d;
SVG.printer_3d = (c) => { const f = blModel(c && c.model); return f ? f(c) : P3D_BEFORE_BL(c); };
