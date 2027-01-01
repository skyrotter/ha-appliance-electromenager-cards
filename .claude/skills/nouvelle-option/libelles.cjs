// Adds labels to the 20 files of src/i18n: node .claude/skills/nouvelle-option/libelles.cjs <labels.json>
// Nothing is written unless every label is valid in every language. The format is described in SKILL.md, next to this file.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const DIR = path.resolve(__dirname, '../../../src/i18n');
const input = process.argv[2];
if (!input) { console.error('Usage: node .claude/skills/nouvelle-option/libelles.cjs <labels.json>'); process.exit(2); }
const labels = [].concat(JSON.parse(fs.readFileSync(path.resolve(input), 'utf8')));

const files = Object.fromEntries(fs.readdirSync(DIR).filter((f) => f.endsWith('.json')).map((f) => {
  const raw = fs.readFileSync(path.join(DIR, f), 'utf8');
  return [f.slice(0, -5), { raw, data: JSON.parse(raw) }];
}));
const langs = Object.keys(files);
const errors = [], notes = [];
// same tokens as tests/portuguese.cjs: {placeholders} and `option names` stay as in English
const tokens = (s) => [...s.matchAll(/\{\w+\}|`[^`]+`/g)].map((m) => m[0]).sort().join(' ');
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
// "poubelle.editor" reads a nested section
const at = (data, section) => section.split('.').reduce((o, k) => (o && typeof o === 'object' && has(o, k) ? o[k] : undefined), data);
const same = (data, text) => Object.entries(data).flatMap(([s, o]) => Object.entries(o).filter(([, v]) => v === text).map(([k]) => `${s}.${k}`));

if (!labels.length) errors.push('no label in the file');
for (const { section, key, after, texts } of labels) {
  const where = `${section}.${key}`;
  if (!section || !/^\w+$/.test(key || '') || !texts || typeof texts !== 'object') { errors.push(`${where}: section, key and texts are required`); continue; }
  const missing = langs.filter((l) => !has(texts, l)), extra = Object.keys(texts).filter((l) => !langs.includes(l));
  if (missing.length) errors.push(`${where}: missing ${missing.join(', ')}`);
  if (extra.length) errors.push(`${where}: unknown language ${extra.join(', ')}`);
  const twins = typeof texts.en === 'string' ? same(files.en.data, texts.en) : [];
  if (twins.length) notes.push(`${where}: same English text as ${twins.join(', ')}`);
  for (const l of langs.filter((x) => has(texts, x))) {
    const t = texts[l], node = at(files[l].data, section);
    if (typeof t !== 'string' || !t.trim()) { errors.push(`${where}: empty text for ${l}`); continue; }
    if (typeof texts.en === 'string' && tokens(t) !== tokens(texts.en)) errors.push(`${where}: placeholders of ${l} differ from English`);
    if (!node || typeof node !== 'object') { errors.push(`${l}.json: no section ${section}`); continue; }
    if (has(node, key)) { errors.push(`${l}.json: ${where} already exists`); continue; }
    if (after && !has(node, after)) { errors.push(`${l}.json: no key ${section}.${after}`); continue; }
    const entries = Object.entries(node), i = after ? entries.findIndex(([k]) => k === after) + 1 : entries.length;
    entries.splice(i, 0, [key, t]);
    for (const k of Object.keys(node)) delete node[k];
    for (const [k, v] of entries) node[k] = v;
  }
}

// every file is plain JSON.stringify output: if one is not, a rewrite would reformat it
for (const [l, f] of Object.entries(files)) {
  f.eol = f.raw.includes('\r\n') ? '\r\n' : '\n';
  f.text = (o) => `${JSON.stringify(o, null, 2)}\n`.replace(/\n/g, f.eol);
  if (f.text(JSON.parse(f.raw)) !== f.raw) errors.push(`${l}.json: unusual formatting, add the label by hand`);
}
for (const n of notes) console.log(`note: ${n}`);
if (errors.length) { for (const e of errors) console.error(`error: ${e}`); console.error('Nothing written.'); process.exit(1); }
for (const [l, f] of Object.entries(files)) fs.writeFileSync(path.join(DIR, `${l}.json`), f.text(f.data));
console.log(`${labels.length} label(s) added to ${langs.length} languages: ${labels.map((x) => `${x.section}.${x.key}`).join(', ')}`);
