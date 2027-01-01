// Runs only the sections of docs/tests.html that mention a card: node tests/card.cjs desk-lamp
// Several texts can be given (any of them matches, upper and lower case alike). --list shows the sections without running them.
// A section goes from one "// comment" at the start of a line to the next. The helpers it uses from other sections are added.
// A more precise text gives fewer sections and a shorter run: node tests/card.cjs "modèles Blink"
// Quick local check: the full suite (node tests/browser.cjs) still runs in the CI.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const args = process.argv.slice(2);
const list = args.includes('--list');
const words = args.filter((a) => a !== '--list').map((a) => a.toLowerCase());
if (!words.length) { console.error('Usage: node tests/card.cjs <text> [text…] [--list]'); process.exit(2); }

const html = fs.readFileSync(path.resolve(__dirname, '../docs/tests.html'), 'utf8').replace(/\r\n/g, '\n');
const start = html.indexOf('\n// registration\n') + 1, end = html.indexOf('\nwindow.RESULTS=R;') + 1;
if (!start || !end) throw new Error('docs/tests.html: start or end of the tests not found');

// the shortest groups of lines that are valid on their own: one or more whole statements
const parses = (code) => { try { new vm.Script(`(async()=>{${code}\n})`); return true; } catch { return false; } };
const parts = [];
let buf = [], title = '', section = -1;
for (const line of html.slice(start, end).split('\n')) {
  if (!buf.length && /^\/\/ ?\S/.test(line)) { title = line.replace(/^\/\/ ?/, ''); section++; }
  buf.push(line);
  // only a line that can close a statement is worth a try
  if (!/[;})\]]\s*(\/\/.*)?$|^\s*(\/\/.*)?$/.test(line)) continue;
  const code = buf.join('\n');
  if (parses(code)) { parts.push({ code, title, section }); buf = []; }
}
if (buf.join('').trim()) throw new Error(`docs/tests.html: cannot split from "${buf[0].slice(0, 80)}"`);

// names declared at the top level of each part
const declared = new Map();
for (const p of parts) {
  for (const m of p.code.matchAll(/^(?:async )?(?:const|let|var|function\*?|class)\s+([^\n]*)/gm)) {
    const names = /^[{[]/.test(m[1]) ? m[1].split('=')[0].match(/[\w$]+/g) || [] : [m[1].match(/^[\w$]+/)?.[0], ...[...m[1].matchAll(/,\s*([\w$]+)\s*=(?![=>])/g)].map((x) => x[1])];
    for (const n of names) if (n && !declared.has(n)) declared.set(n, p);
  }
}

const hits = new Set(parts.filter((p) => words.some((w) => p.code.toLowerCase().includes(w))).map((p) => p.section));
if (!hits.size) { console.error(`No test mentions ${words.join(', ')}.`); process.exit(2); }
// the code without its comments, regular expressions and texts ('on' is not the variable on); the ${…} of a template stay
function bare(code) {
  let out = '', i = 0;
  const walk = (inTemplate) => {
    for (let depth = 0; i < code.length;) {
      const ch = code[i], two = code.slice(i, i + 2);
      if (two === '//') { while (i < code.length && code[i] !== '\n') i++; continue; }
      if (two === '/*') { i = code.indexOf('*/', i) + 2; out += ' '; continue; }
      if (ch === "'" || ch === '"') { for (i++; code[i] !== ch && i < code.length; i++) if (code[i] === '\\') i++; i++; out += "''"; continue; }
      if (ch === '`') {
        out += '`'; i++;
        while (code[i] !== '`' && i < code.length) {
          if (code[i] === '\\') i += 2;
          else if (code.startsWith('${', i)) { i += 2; out += '${'; walk(true); out += '}'; } else i++;
        }
        i++; out += '`'; continue;
      }
      if (ch === '/' && /(^|[(,=:[!&|?{};+>~^*%-]|\breturn|\btypeof)\s*$/.test(out.slice(-20))) {
        let set = false;
        for (i++; i < code.length && (set || code[i] !== '/'); i++) { if (code[i] === '\\') i++; else if (code[i] === '[') set = true; else if (code[i] === ']') set = false; }
        i++; while (/[a-z]/.test(code[i] || '')) i++;
        out += '/x/'; continue;
      }
      if (inTemplate && ch === '}' && !depth) { i++; return; }
      if (ch === '{') depth++; else if (ch === '}') depth--;
      out += ch; i++;
    }
  };
  walk(false);
  return parses(out) ? out : code; // misread: keep everything, at the cost of a few sections too many
}
const keep = new Set(parts.filter((p) => hits.has(p.section)));
const esc = (n) => n.replace(/\$/g, '\\$&');
// a name that a part declares for itself, inside a block or as a parameter, is not the shared one
const own = (p, n) => { const e = `(?<![\\w$]|(?<!\\.\\.)\\.)${esc(n)}(?![\\w$])`; return declared.get(n) !== p && new RegExp([
  `(?:const|let|var)\\s+${e}`, `(?:const|let|var)\\s[^\\n]*,\\s*${e}\\s*=(?![=>])`, // const n, const a=1,n=2
  `(?:const|let|var)\\s*[[{][^=\\n]*${e}[^=\\n]*[\\]}]\\s*(?:=|of\\s)`, // const {n}=…, for (const [n] of …)
  `${e}\\s*=>`, `\\([^()\\n]*${e}[^()\\n]*\\)\\s*=>`, // parameters
].join('|')).test(bare(p.code)); };
const sets = (p, n) => new RegExp(`(?<![\\w$.])${esc(n)}\\s*=(?![=>])`).test(p.code) && !own(p, n);
for (const p of keep) { // a Set also visits what is added on the way
  const code = bare(p.code).replace(/([{,]\s*)[A-Za-z_$][\w$]*\s*:/g, '$1'); // object keys are not variables
  for (const n of new Set(code.match(/(?<![\w$]|(?<!\.\.)\.)[A-Za-z_$][\w$]*/g) || [])) {
    const from = declared.get(n);
    if (!from || from === p || own(p, n)) continue;
    keep.add(from);
    // shared variable (let) read before it is set: it needs the last value given to it above
    if (!new RegExp(`^(?:async )?let\\s[^\\n]*?(?<![\\w$.])${esc(n)}\\b`, 'm').test(from.code)) continue;
    if (new RegExp(`(?<![\\w$.])${esc(n)}(?![\\w$])\\s*(=(?![=>]))?`).exec(code)?.[1]) continue;
    for (let i = parts.indexOf(p) - 1; i >= 0; i--) if (sets(parts[i], n)) { keep.add(parts[i]); break; }
  }
}

console.log(`${hits.size} section(s):`);
for (const s of hits) console.log(`  ${parts.find((p) => p.section === s).title.slice(0, 110)}`);
if (!list) {
  const page = html.slice(0, start) + parts.filter((p) => keep.has(p)).map((p) => p.code).join('\n') + '\n' + html.slice(end);
  require('./browser.cjs').run(page);
}
