/* ------------------------------------------------------------------ */
/* Option `device` in the visual editor: what was found, in one place   */
/* ------------------------------------------------------------------ */
// With a device chosen the form is: name, model or colour, device, "Found on the device: 9 of 12" (closed), "Not on this device (3)" (closed), Options (all the rest).
// A field with `only` (one integration or a list) belongs to these integrations: with a device from another one it is hidden, unless it is already set.
// Without a device the form of the card is left as it is.
// The texts and the fields of a section are worked out when ha-form draws, so a new state never replaces the schema: the open section and the focus stay.
const DV_VARIANT = /^(model|style|finish|variant|illustration|shape)$|^(?!ams_).*_(model|color)$/;
const dvLayout = (base, rules, ctx) => {
  const top = {}, look = [], fields = [], ents = [], rest = [], last = [];
  let options;
  // takes out of a section what goes elsewhere, and drops the section if nothing is left in it
  const sift = (list) => list.map((it) => {
    if (!it || !it.selector) return it && Array.isArray(it.schema) && (!it.name || it.flatten) ? { ...it, schema: sift(it.schema) } : it;
    if (rules[it.name]) { const { required, ...f } = it; fields.push({ ...f, get default() { return ctx.pick(f.name); } }); return null; } // ha-form shows `default` in an empty entity picker and never writes it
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
  // the same list as long as the same fields are in it
  const live = (list) => { let old = []; return () => { const l = list(); return l.length === old.length && l.every((f, i) => f === old[i]) ? old : (old = l); }; };
  ctx.fields = fields;
  const all = [...ents, ...rest, ...(options ? options.schema : []), ...last], seen = () => fields.filter(ctx.shown), miss = (f) => !ctx.hit(f);
  const lists = { found: live(() => { const l = seen(), hit = l.filter(ctx.hit); return ctx.two ? hit : [...hit, ...l.filter(miss)]; }), missing: live(() => seen().filter(miss)), options: live(() => all.filter(ctx.shown)) };
  const start = [...(top.name ? [top.name] : []), ...look, top.device,
    ...(fields.length ? [{ type: "expandable", name: "", flatten: true, icon: "mdi:check-circle-outline", dv: true, get title() { return ctx.title(); }, get schema() { return lists.found(); } }] : [])];
  const missing = { type: "expandable", name: "", flatten: true, icon: "mdi:minus-circle-outline", dvMissing: true, get title() { return ctx.missing(); }, get schema() { return lists.missing(); } };
  const end = { type: "expandable", name: "", title: "Options", flatten: true, ...options, get schema() { return lists.options(); } };
  const one = [...start, end], two = [...start, missing, end];
  return () => (ctx.split() ? two : one);
};
const dvSet = (v) => v !== undefined && v !== "" && !(Array.isArray(v) && !v.length);
// what the editor knows: cfg() and hass() give the latest ones
const dvContext = (rules, cfg, hass) => {
  const ctx = { fields: [] };
  let r, key, from;
  const found = () => {
    const ids = dvIds(cfg()), activeRules = rules(), k = ids.join()+"|"+JSON.stringify(activeRules), h = hass();
    if (!r || k !== key || deviceStale(r, h)) {
      key = k; r = deviceFill(activeRules, { device: ids }, h);
      from = r.reg && new Set(Object.values(r.reg).filter((e) => e && ids.includes(e.device_id)).map((e) => e.platform));
    }
    return r.cfg;
  };
  const text = (k) => tr(hass(), dvIds(cfg()).length > 1 && /^dv_(title|missing|rest)$/.test(k) ? k + "_n" : k);
  const nameOf = (id) => ((((hass() || {}).states || {})[id] || {}).attributes || {}).friendly_name || id;
  const stateOf = (id) => {
    const h = hass() || {}, s = (h.states || {})[id], u = s && (s.attributes || {}).unit_of_measurement;
    return s ? (h.formatEntityState ? h.formatEntityState(s) : s.state + (u ? " " + u : "")) : "";
  };
  const show = (id) => [nameOf(id), stateOf(id)].filter(Boolean).join(": ");
  // the picker itself shows the name (an older Home Assistant does not): the text under it only gives the state
  const named = () => !!customElements.get("ha-selector-entity")?.elementProperties?.has("placeholder");
  ctx.hit = (f) => !!found()[f.name];
  ctx.shown = (f) => { found(); return !f.only || !from || dvSet((cfg() || {})[f.name]) || [].concat(f.only).some((p) => from.has(p)); };
  const seen = () => ctx.fields.filter(ctx.shown), count = () => seen().filter(ctx.hit).length;
  // a second section only if something was found and something was not
  ctx.split = () => { const n = count(); return (ctx.two = n > 0 && n < seen().length); };
  ctx.pick = (n) => (dvSet((cfg() || {})[n]) ? undefined : [].concat(found()[n] || []).map(nameOf).join(", ") || undefined);
  ctx.title = () => text("dv_title").replace("{n}", count()).replace("{t}", seen().length);
  ctx.missing = () => text("dv_rest").replace("{n}", seen().length - count());
  ctx.helper = (base) => {
    const old = base && base.dvBase !== undefined ? base.dvBase : base || null;
    const fn = (s, ...a) => {
      if (s && dvIds(cfg()).length) {
        if (s.dv) return text(count() ? "dv_intro" : "dv_none");
        if (s.dvMissing) return text("dv_optional");
        if (ctx.fields.some((f) => f.name === s.name)) {
          const v = (cfg() || {})[s.name], f = [].concat(found()[s.name] || []);
          if (v === false || v === null) return text("dv_off");
          if (dvSet(v)) return text("dv_yours");
          if (f.length === 1 && named()) return stateOf(f[0]) || undefined;
          return f.length ? f.slice(0, 4).map(show).join(" · ") + (f.length > 4 ? ` · +${f.length - 4}` : "") : ctx.two ? undefined : text("dv_missing");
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
  let cfg, el, laid, ruleKey;
  const current = () => typeof rules === "function" ? rules(cfg) : rules;
  const ctx = dvContext(current, () => cfg, () => (el && el.hass) || dvPage());
  const schemaFor = (c, e) => {
    cfg = c; if (e) el = e;
    if (!dvIds(c).length) return base;
    const r = current(), key = typeof rules === "function" ? JSON.stringify(r) : null;
    if (!laid || key !== ruleKey) { ruleKey = key; laid = dvLayout(base, r, ctx); }
    return laid();
  };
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
    const cls = real(this.localName.replace(/^ac-impl-|-editor$/g, ""));
    const rules = () => dvOwn(cls, this._c);
    const current = rules();
    if (!current) return r; // a card with its own way to use the device
    // The same device can now have different searches after a mode change.
    if (typeof cls.deviceRules === "function") {
      const key = JSON.stringify(current);
      if (key !== this._dvRuleKey) { this._dvRuleKey = key; this._dvCtx = null; }
    }
    const ctx = (this._dvCtx ??= dvContext(rules, () => this._c, () => this._hass || dvPage()));
    f.schema = dvLayout(f.schema, current, ctx)();
    f.computeHelper = ctx.helper(f.computeHelper);
    return r;
  };
};
