/*
 * Remplaçant de <ha-form> de Home Assistant : les éditeurs des cartes ne passent que par lui.
 * Mêmes propriétés (hass, data, schema, computeLabel, computeHelper) et même événement « value-changed ».
 * Les sélecteurs inconnus et « object » se saisissent en YAML, comme dans Home Assistant.
 */
import { dump, load } from "/yaml/js-yaml.mjs";
import { entitiesFor } from "./autofill.js";

const el = (tag, props = {}, ...children) => { const e = Object.assign(document.createElement(tag), props); e.append(...children); return e; };
const arr = (v) => (v == null || v === "" ? [] : [].concat(v));

/* ---------- Listes de suggestions (entités, appareils) : une seule <datalist>, remplie quand un champ prend le focus ---------- */
const list = el("datalist", { id: "ha-form-suggestions" });
document.body.append(list);
const suggest = (input, items) => {
  input.setAttribute("list", list.id);
  input.addEventListener("focus", async () => {
    const found = await items();
    if (document.activeElement !== input) return;
    list.replaceChildren(...found.map(([value, label]) => el("option", { value, label })));
  });
};
const entities = (hass, sel) => entitiesFor(hass, sel).map((id) => [id, hass.states[id].attributes.friendly_name || id]);

/* ---------- Champs : chacun renvoie { node, set(valeur) } ; change(valeur) signale une saisie, undefined = champ vidé ---------- */
const textInput = (change, props) => {
  const input = el("input", { type: "text", spellcheck: false, ...props });
  input.onchange = () => change(input.value.trim() || undefined);
  return { node: input, set: (v) => { input.value = v ?? ""; } };
};
const multiple = (change, single) => {
  // une ligne par valeur, plus une ligne vide pour en ajouter une
  const node = el("div", { className: "multi" });
  let values = [];
  const draw = () => {
    node.replaceChildren(...[...values, undefined].map((v, i) => {
      const f = single((x) => { const next = [...values]; if (x === undefined) next.splice(i, 1); else next[i] = x; values = next; change(next.length ? next : undefined); draw(); });
      f.set(v);
      return f.node;
    }));
  };
  return { node, set: (v) => { const next = arr(v); if (JSON.stringify(next) !== JSON.stringify(values) || !node.firstChild) { values = next; draw(); } } };
};
const yaml = (change) => {
  const area = el("textarea", { rows: 2, spellcheck: false, placeholder: "YAML" }), err = el("span", { className: "bad" });
  area.onchange = () => {
    try { const v = load(area.value); err.textContent = ""; change(v ?? undefined); } catch (e) { err.textContent = `YAML invalide : ${e.reason || e.message}`; }
  };
  return {
    node: el("div", {}, area, err),
    set: (v) => { area.value = v === undefined || v === null || v === "" ? "" : dump(v); area.rows = Math.min(14, Math.max(2, area.value.split("\n").length)); },
  };
};
const select = (change, s) => {
  const options = (s.options || []).map((o) => (typeof o === "object" ? o : { value: o, label: String(o) }));
  if (s.multiple) {
    let values = [];
    const boxes = options.map((o) => {
      const box = el("input", { type: "checkbox" });
      box.onchange = () => { values = options.map((x) => x.value).filter((v) => (v === o.value ? box.checked : values.includes(v))); change(values.length ? values : undefined); };
      return { o, box };
    });
    return { node: el("div", { className: "checks" }, ...boxes.map(({ o, box }) => el("label", { className: "check" }, box, o.label))), set: (v) => { values = arr(v); for (const { o, box } of boxes) box.checked = values.includes(o.value); } };
  }
  if (s.custom_value) {
    const f = textInput(change);
    suggest(f.node, () => options.map((o) => [o.value, o.label]));
    return f;
  }
  const node = el("select"), blank = !options.some((o) => o.value === "");
  if (blank) node.append(el("option", { value: "", textContent: "—" }));
  node.append(...options.map((o) => el("option", { value: String(o.value), textContent: o.label ?? o.value })));
  node.onchange = () => { const o = options.find((x) => String(x.value) === node.value); change(o ? o.value : undefined); };
  return {
    node,
    set: (v) => {
      for (const o of node.querySelectorAll("[data-extra]")) o.remove();
      const text = v == null ? "" : String(v);
      // valeur absente de la liste (écrite à la main, ancienne option) : montrée telle quelle, jamais remplacée en silence
      if (text && !options.some((o) => String(o.value) === text)) { const o = el("option", { value: text, textContent: text }); o.dataset.extra = ""; node.append(o); }
      node.value = text;
    },
  };
};
const hex = (v) => "#" + v.map((n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0")).join("");

function field(selector, change, form) {
  const [kind, raw] = Object.entries(selector || {})[0] || ["text", {}], s = raw || {};
  switch (kind) {
    case "entity": {
      const one = (ch) => {
        const f = textInput(ch, { placeholder: "entité" });
        suggest(f.node, () => entities(form.hass, s));
        const check = () => f.node.classList.toggle("unknown", !!f.node.value && /^[a-z_]+\.[a-z0-9_]+$/.test(f.node.value) && !form.hass.states[f.node.value]);
        f.node.addEventListener("change", check);
        return { node: f.node, set: (v) => { f.set(v); check(); } };
      };
      return s.multiple ? multiple(change, one) : one(change);
    }
    case "device": {
      const one = (ch) => {
        const f = textInput(ch, { placeholder: "appareil" });
        suggest(f.node, async () => {
          const devices = await form.hass.callWS({ type: "config/device_registry/list" }).catch(() => []);
          return devices.map((d) => [d.id, d.name_by_user || d.name || d.id]).sort((a, b) => a[1].localeCompare(b[1]));
        });
        return f;
      };
      return s.multiple ? multiple(change, one) : one(change);
    }
    case "boolean": {
      const node = el("input", { type: "checkbox" });
      node.onchange = () => change(node.checked);
      return { node, set: (v) => { node.checked = !!v; }, inline: true };
    }
    case "number": {
      const node = el("input", { type: "number", min: s.min ?? "", max: s.max ?? "", step: s.step ?? "any" });
      node.onchange = () => change(node.value === "" ? undefined : Number(node.value));
      return { node, set: (v) => { node.value = v ?? ""; }, unit: s.unit_of_measurement };
    }
    case "select": return select(change, s);
    case "color_rgb": {
      const color = el("input", { type: "color" }), clear = el("button", { type: "button", className: "alt", textContent: "Effacer" });
      color.onchange = () => { clear.hidden = false; change([1, 3, 5].map((i) => parseInt(color.value.slice(i, i + 2), 16))); };
      clear.onclick = () => { clear.hidden = true; change(undefined); };
      return { node: el("div", { className: "row" }, color, clear), set: (v) => { const ok = Array.isArray(v) && v.length === 3; clear.hidden = !ok; color.value = ok ? hex(v) : "#808080"; } };
    }
    case "date": return textInput(change, { type: "date" });
    case "icon": return textInput(change, { placeholder: "mdi:washing-machine" });
    case "text": case "image":
      return s.multiline ? (() => { const f = textInput(change); const a = el("textarea", { rows: 3 }); a.onchange = () => change(a.value || undefined); return { ...f, node: a, set: (v) => { a.value = v ?? ""; } }; })()
        : s.multiple ? multiple(change, (ch) => textInput(ch)) : textInput(change);
    default: return yaml(change);
  }
}

customElements.define("ha-form", class extends HTMLElement {
  #data = {}; #schema = []; #hass = { states: {}, entities: {} }; #label; #helper; #timer = 0; #sig = ""; #fields = [];
  get hass() { return this.#hass; } set hass(v) { this.#hass = v || this.#hass; this.#later(); }
  get data() { return this.#data; } set data(v) { this.#data = v || {}; this.#later(); }
  get schema() { return this.#schema; } set schema(v) { this.#schema = v || []; this.#later(); }
  get computeLabel() { return this.#label; } set computeLabel(f) { this.#label = f; this.#later(); }
  get computeHelper() { return this.#helper; } set computeHelper(f) { this.#helper = f; this.#later(); }

  // un seul rendu pour les propriétés posées à la suite ; après la saisie en cours, pour que le focus soit déjà sur le champ suivant
  #later() { if (!this.#timer) this.#timer = setTimeout(() => { this.#timer = 0; this.#render(); }); }

  #text(item, fn) { try { return (fn && fn(item, this.#data)) || ""; } catch { return ""; } }

  #render() {
    const texts = [], walk = (items) => items.forEach((i) => { texts.push(this.#text(i, this.#label), this.#text(i, this.#helper)); if (i.schema) walk(i.schema); });
    walk(this.#schema);
    const sig = JSON.stringify([this.#schema, texts]);
    if (sig !== this.#sig) {
      this.#sig = sig;
      const focus = this.contains(document.activeElement) && document.activeElement.closest("[data-path]")?.dataset.path;
      const open = new Set([...this.querySelectorAll("details[open]")].map((d) => d.dataset.path));
      this.#fields = [];
      this.replaceChildren(...this.#build(this.#schema, []));
      for (const d of this.querySelectorAll("details")) d.open = open.has(d.dataset.path);
      if (focus) this.querySelector(`[data-path="${CSS.escape(focus)}"] :is(input, select, textarea)`)?.focus();
    }
    for (const f of this.#fields) {
      if (f.node.contains(document.activeElement) && f.dirty) continue; // saisie en cours : ne pas l'écraser
      f.set(this.#get(f.path) ?? f.def);
    }
  }
  #get(path) { return path.reduce((o, k) => (o == null ? undefined : o[k]), this.#data); }
  #change(path, value) {
    const put = (o, [k, ...rest]) => ({ ...o, [k]: rest.length ? put((o && o[k]) || {}, rest) : value });
    this.#data = put(this.#data, path);
    this.dispatchEvent(new CustomEvent("value-changed", { detail: { value: this.#data }, bubbles: true, composed: true }));
  }
  #build(items, base) {
    return items.map((item) => {
      if (item.type === "constant") return el("p", { className: "hint", textContent: `${this.#text(item, this.#label)} ${item.value ?? ""}`.trim() });
      const nested = item.name && !item.flatten ? [...base, item.name] : base;
      if (item.type === "expandable") {
        const d = el("details", {}, el("summary", { textContent: item.title || this.#text(item, this.#label) || item.name || "Options" }), ...this.#build(item.schema, nested));
        d.dataset.path = `${base.join(".")}>${item.title || item.name}`;
        return d;
      }
      if (item.schema) return el("div", { className: "grid" }, ...this.#build(item.schema, nested));
      const path = [...base, item.name];
      const f = { path, def: item.default, dirty: false };
      Object.assign(f, field(item.selector, (v) => { f.dirty = false; this.#change(path, v); }, this));
      f.node.addEventListener("input", () => { f.dirty = true; });
      const label = (this.#text(item, this.#label) || item.name) + (f.unit ? ` (${f.unit})` : ""), help = this.#text(item, this.#helper);
      const box = el("div", { className: f.inline ? "field inline" : "field" });
      // un <label> ne désigne qu'un seul champ : un groupe de champs reçoit un simple titre
      const single = f.node.matches("input, select, textarea");
      box.append(single ? el("label", {}, ...(f.inline ? [f.node, label] : [label, f.node])) : el("div", { role: "group", ariaLabel: label }, el("span", { className: "legend", textContent: label }), f.node));
      if (help) box.append(el("p", { className: "hint", textContent: help }));
      box.dataset.path = path.join(".");
      this.#fields.push(f);
      return box;
    });
  }
});
