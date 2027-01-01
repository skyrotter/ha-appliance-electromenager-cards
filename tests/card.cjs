// Runs only the sections of docs/tests.html that mention a card: node tests/card.cjs desk-lamp
// Several texts can be given (any of them matches, upper and lower case alike). --list shows the sections without running them.
// A section goes from one "// comment" at the start of a line to the next. The helpers it uses from other sections are added.
// A more precise text gives fewer sections and a shorter run: node tests/card.cjs "modèles Blink"
// Quick local check: the full suite (node tests/browser.cjs) still runs in the CI.
'use strict';
const { parts, pageOf } = require('./sections.cjs');

const args = process.argv.slice(2);
const list = args.includes('--list');
const words = args.filter((a) => a !== '--list').map((a) => a.toLowerCase());
if (!words.length) { console.error('Usage: node tests/card.cjs <text> [text…] [--list]'); process.exit(2); }

const hits = new Set(parts.filter((p) => words.some((w) => p.code.toLowerCase().includes(w))).map((p) => p.section));
if (!hits.size) { console.error(`No test mentions ${words.join(', ')}.`); process.exit(2); }
console.log(`${hits.size} section(s):`);
for (const s of hits) console.log(`  ${parts.find((p) => p.section === s).title.slice(0, 110)}`);
if (!list) require('./browser.cjs').run(pageOf(hits));
