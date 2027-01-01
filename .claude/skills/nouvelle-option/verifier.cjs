// Lists what an option still lacks: node .claude/skills/nouvelle-option/verifier.cjs <card> <option> [label key]
// <card> is the card type without "appliance-" and "-card": roller-shutter, ev-charger, washer…
// It only looks for names in the files: it does not prove that the option works.
'use strict';
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '../../..');
const [card, option, labelKey] = process.argv.slice(2);
if (!/^[\w-]+$/.test(card || '') || !/^\w+$/.test(option || '') || !/^\w*$/.test(labelKey || '')) {
  console.error('Usage: node .claude/skills/nouvelle-option/verifier.cjs <card> <option> [label key]'); process.exit(2);
}
const read = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8').replace(/\r\n/g, '\n');
const walk = (d) => fs.readdirSync(path.join(ROOT, d), { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(`${d}/${e.name}`) : [`${d}/${e.name}`]));
const word = new RegExp(`(?<![\\w-])${option}(?![\\w-])`);
const kind = card.replace(/-/g, '_'), tag = `appliance-${card.replace(/_/g, '-')}-card`;

/* ---- the files of the card ---- */
const cards = walk('src/cards').filter((f) => f.endsWith('.js') && !/\/(picker|card-helpers|editor-labels)\.js$/.test(f));
const own = `src/cards/${card.replace(/_/g, '-')}.js`;
const defines = new RegExp(`['"\`]${tag}['"\`]|^\\s*['"]?${kind}['"]?: \\{`, 'm');
let sources = cards.includes(own) ? [own] : cards.filter((f) => defines.test(read(f)));
if (!sources.length && defines.test(walk('src/core').filter((f) => f.endsWith('.js')).map(read).join('\n'))) sources = [...walk('src/core'), ...walk('src/lazy')].filter((f) => f.endsWith('.js'));
if (!sources.length) { console.error(`No card "${card}" in src/.`); process.exit(2); }

let missing = 0;
const line = (ok, what, detail) => { if (!ok) missing++; console.log(`${ok ? 'ok     ' : 'MISSING'} ${what}${detail ? `: ${detail}` : ''}`); };
const places = (list) => `${list.slice(0, 4).join(', ')}${list.length > 4 ? `, +${list.length - 4}` : ''}`;

/* ---- code and visual editor ---- */
// a field is { name: 'option' } or a helper call such as bool('option') or ent('option', …); in src/core also a name in a list
const field = new RegExp(`(?:\\bname:\\s*|\\b(?!get|has|includes)\\w+\\(\\s*)['"]${option}['"]`);
const inList = new RegExp(`[[,]\\s*['"]${option}['"]`);
const use = new RegExp(`\\.${option}(?!\\w)|\\[['"]${option}['"]\\]|[{,]\\s*${option}\\s*[,}:=]`);
const code = [], form = [];
for (const f of sources) read(f).split('\n').forEach((l, i) => {
  if (!word.test(l) || /^\s*(\/\/|\*|\/\*)/.test(l)) return;
  if (use.test(l)) code.push(`${f}:${i + 1}`);
  if (field.test(l) || (f.startsWith('src/core/') && inList.test(l))) form.push(`${f}:${i + 1}`);
});
line(code.length, 'code', places(code) || `${option} is not read in ${sources.length > 3 ? 'src/core or src/lazy' : sources.join(', ')}`);
line(form.length, 'visual editor', places(form) || 'no field found');

/* ---- labels ---- */
const langs = fs.readdirSync(path.join(ROOT, 'src/i18n')).filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5));
const i18n = Object.fromEntries(langs.map((l) => [l, JSON.parse(read(`src/i18n/${l}.json`))]));
const keys = labelKey ? [labelKey] : [option, `f_${option}`];
const sections = ['editor', 'common', kind].filter((s, i, a) => i18n.en[s] && a.indexOf(s) === i);
// a label missing in English only is still found through the other languages
const found = sections.flatMap((s) => keys.map((k) => [s, k])).find(([s, k]) => langs.some((l) => typeof i18n[l][s]?.[k] === 'string'));
if (!found) line(false, 'label', `no ${keys.join(' or ')} in ${sections.join(', ')} (other key: give it as third argument)`);
else {
  const [s, k] = found, without = langs.filter((l) => !i18n[l][s]?.[k]);
  line(!without.length, `label ${s}.${k}`, without.length ? `not in ${without.join(', ')}` : `${langs.length} languages, "${i18n.en[s][k]}"`);
  const copied = langs.filter((l) => l !== 'en' && i18n[l][s]?.[k] && i18n[l][s][k] === i18n.en[s][k]);
  if (copied.length) console.log(`        to check: same text as English in ${copied.join(', ')}`);
}

/* ---- documentation ---- */
const sheets = walk('docs/cards').filter((f) => f.endsWith('.md')), mine = `docs/cards/${card.replace(/_/g, '-')}.md`;
const docs = sheets.filter((f) => f === mine || read(f).includes(tag));
const told = docs.flatMap((f) => read(f).split('\n').flatMap((l, i) => (word.test(l) && !l.includes('<img') ? [`${f}:${i + 1}`] : [])));
line(told.length, 'documentation', places(told) || `not in ${docs.join(', ') || `docs/cards (no page mentions ${tag})`}`);

/* ---- tests: the same sections as tests/card.cjs, so that the card name runs them ---- */
const tests = [];
let section = [];
const close = () => { if (section.some(([l]) => l.toLowerCase().includes(card.toLowerCase()))) tests.push(...section.filter(([l]) => word.test(l) && !/^\s*\/\//.test(l)).map(([, n]) => `docs/tests.html:${n}`)); section = []; };
read('docs/tests.html').split('\n').forEach((l, i) => { if (/^\/\/ ?\S/.test(l)) close(); section.push([l, i + 1]); });
close();
line(tests.length, 'tests', places(tests) || `no section of docs/tests.html mentions both ${card} and ${option}`);

console.log(missing ? `\n${missing} item(s) missing.` : '\nNothing missing.');
process.exit(missing ? 1 : 0);
