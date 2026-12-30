/* ------------------------------------------------------------------ */
/* Option `device` in the visual editor: what was found, in one place   */
/* ------------------------------------------------------------------ */
// With a device chosen the form is: name, model or colour, device, "Found on the device: 9 of 12" (closed), Options (all the rest).
// Without a device the form of the card is left as it is.
// The texts (title, helper) are worked out when ha-form draws, so a new state never replaces the schema: the open section and the focus stay.
const DV_VARIANT = /^(model|style|finish|variant|illustration|shape)$|_(model|color)$/;
const dvLayout = (base, rules, ctx) => {
  const top = {}, look = [], found = [], ents = [], rest = [], last = [];
  let options;
  // takes out of a section what goes elsewhere, and drops the section if nothing is left in it
  const sift = (list) => list.map((it) => {
    if (!it || !it.selector) return it && Array.isArray(it.schema) && (!it.name || it.flatten) ? { ...it, schema: sift(it.schema) } : it;
    if (rules[it.name]) { const { required, ...f } = it; found.push(f); return null; }
    if (it.selector.select && DV_VARIANT.test(it.name)) { look.push(it); return null; }
    return it;
  }).filter((it) => it && !(Array.isArray(it.schema) && !it.schema.length));
  for (const it of base) {
    if (it.name === "name" || it.name === "device") { top[it.name] = it; continue; }
    const [x] = sift([it]);
    if (!x) continue;
    if (x.type === "expandable" && x.title === "Options" && !options) options = x;
    else (x.name === "labels" ? last : x.selector && x.selector.entity ? ents : rest).push(x);
  }
  look.sort((a, b) => /model/.test(b.name) - /model/.test(a.name)); // the model first, then style and colour
  ctx.names = found.map((f) => f.name);
  return [
    ...(top.name ? [top.name] : []), ...look, top.device,
    ...(found.length ? [{ type: "expandable", name: "", flatten: true, icon: "mdi:check-circle-outline", dv: true, get title() { return ctx.title(); }, schema: found }] : []),
    { type: "expandable", name: "", title: "Options", flatten: true, ...options, schema: [...ents, ...rest, ...(options ? options.schema : []), ...last] },
  ];
};
// what the editor knows: cfg() and hass() give the latest ones
const dvContext = (rules, cfg, hass) => {
  const ctx = { names: [] };
  let r, key;
  const found = () => {
    const ids = dvIds(cfg()), k = ids.join(), h = hass();
    if (!r || k !== key || deviceStale(r, h)) { key = k; r = deviceFill(rules(), { device: ids }, h); }
    return r.cfg;
  };
  const text = (k) => { const h = hass(), many = dvIds(cfg()).length > 1; return tr(h, many && (k === "dv_title" || k === "dv_missing") ? k + "_n" : k); };
  const show = (id) => {
    const h = hass() || {}, s = (h.states || {})[id], a = (s && s.attributes) || {};
    return (a.friendly_name || id) + (s ? ": " + (h.formatEntityState ? h.formatEntityState(s) : s.state + (a.unit_of_measurement ? " " + a.unit_of_measurement : "")) : "");
  };
  const count = () => { const c = found(); return ctx.names.filter((n) => c[n]).length; };
  ctx.title = () => text("dv_title").replace("{n}", count()).replace("{t}", ctx.names.length);
  ctx.helper = (base) => {
    const old = base && base.dvBase !== undefined ? base.dvBase : base || null;
    const fn = (s, ...a) => {
      if (s && dvIds(cfg()).length) {
        if (s.dv) return text(count() ? "dv_intro" : "dv_none");
        if (ctx.names.includes(s.name)) {
          const v = (cfg() || {})[s.name], f = [].concat(found()[s.name] || []);
          if (v === false || v === null) return text("dv_off");
          if (v !== undefined && v !== "" && !(Array.isArray(v) && !v.length)) return text("dv_yours");
          return f.length ? f.slice(0, 4).map(show).join(" · ") + (f.length > 4 ? ` · +${f.length - 4}` : "") : text("dv_missing");
        }
      }
      return old ? old(s, ...a) : undefined;
    };
    fn.dvBase = old;
    return fn;
  };
  return ctx;
};
// cards with getConfigForm: Home Assistant calls assertConfig on its form editor with every new config, before it draws
const deviceForm = (form, rules) => {
  if (!rules || !form || !Array.isArray(form.schema) || !form.schema.some((x) => x.name === "device")) return form;
  const base = form.schema, assert = form.assertConfig;
  let cfg, el, laid;
  const ctx = dvContext(() => rules, () => cfg, () => (el && el.hass) || dvPage());
  const schemaFor = (c, e) => { cfg = c; if (e) el = e; return dvIds(c).length ? (laid ??= dvLayout(base, rules, ctx)) : base; };
  return { ...form, schemaFor, computeHelper: ctx.helper(form.computeHelper),
    assertConfig(c) { if (assert) assert.call(this, c); if (this) this.schema = schemaFor(c, this); } };
};
// cards with their own editor element: all of them build their form in _draw()
const deviceEditor = (P) => {
  const draw = P._draw;
  P._draw = function (...a) {
    const r = draw.apply(this, a), f = this._form;
    if (!f || !Array.isArray(f.schema) || f.schema.some((x) => x.dv) || !dvIds(this._c).length) return r;
    const real = window.__acHasReal || ((t) => customElements.get(t));
    const rules = () => dvOwn(real(this.localName.replace(/^ac-impl-|-editor$/g, "")));
    if (!rules()) return r; // a card with its own way to use the device
    const ctx = (this._dvCtx ??= dvContext(rules, () => this._c, () => this._hass || dvPage()));
    f.schema = dvLayout(f.schema, rules(), ctx);
    f.computeHelper = ctx.helper(f.computeHelper);
    return r;
  };
};
