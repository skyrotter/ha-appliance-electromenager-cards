// Cuts docs/tests.html into sections, so that only some of them run: tests/card.cjs (one card), tests/browser.cjs --part 1/4 (CI).
// A section goes from one "// comment" at the start of a line to the next.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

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
const esc = (n) => n.replace(/\$/g, '\\$&');
// a name that a part declares for itself, inside a block or as a parameter, is not the shared one
const own = (p, n) => { const e = `(?<![\\w$]|(?<!\\.\\.)\\.)${esc(n)}(?![\\w$])`; return declared.get(n) !== p && new RegExp([
  `(?:const|let|var)\\s+${e}`, `(?:const|let|var)\\s[^\\n]*,\\s*${e}\\s*=(?![=>])`, // const n, const a=1,n=2
  `(?:const|let|var)\\s*[[{][^=\\n]*${e}[^=\\n]*[\\]}]\\s*(?:=|of\\s)`, // const {n}=…, for (const [n] of …)
  `${e}\\s*=>`, `\\([^()\\n]*${e}[^()\\n]*\\)\\s*=>`, // parameters
].join('|')).test(bare(p.code)); };
const sets = (p, n) => new RegExp(`(?<![\\w$.])${esc(n)}\\s*=(?![=>])`).test(p.code) && !own(p, n);

// the test page with only these sections, and the helpers they use from the others
function pageOf(sections) {
  const keep = new Set(parts.filter((p) => sections.has(p.section)));
  for (const p of keep) { // a Set also visits what is added on the way
    const code = bare(p.code).replace(/([{,]\s*)[A-Za-z_$][\w$]*\s*:/g, '$1'); // object keys are not variables
    for (const n of new Set(code.match(/(?<![\w$]|(?<!\.\.)\.)[A-Za-z_$][\w$]*/g) || [])) {
      const from = declared.get(n);
      if (!from || from === p || own(p, n)) continue;
      keep.add(from);
      // list declared empty: it also needs the lines that fill it, above; without them its tests would be lost without a word
      if (new RegExp(`(?<![\\w$.])${esc(n)}\\s*=\\s*(?:\\[\\]|\\{\\}|new (?:Map|Set)\\(\\))`).test(from.code)) {
        for (const q of parts.slice(0, parts.indexOf(p))) if (new RegExp(`(?<![\\w$.])${esc(n)}(?:\\.(?:push|unshift|add|set)\\(|\\[[^\\]]+\\]\\s*=(?!=))`).test(q.code) && !own(q, n)) keep.add(q);
      }
      // shared variable (let) read before it is set: it needs the last value given to it above
      if (!new RegExp(`^(?:async )?let\\s[^\\n]*?(?<![\\w$.])${esc(n)}\\b`, 'm').test(from.code)) continue;
      if (new RegExp(`(?<![\\w$.])${esc(n)}(?![\\w$])\\s*(=(?![=>]))?`).exec(code)?.[1]) continue;
      for (let i = parts.indexOf(p) - 1; i >= 0; i--) if (sets(parts[i], n)) { keep.add(parts[i]); break; }
    }
  }
  return html.slice(0, start) + parts.filter((p) => keep.has(p)).map((p) => p.code).join('\n') + '\n' + html.slice(end);
}

// the longest sections, in seconds (the others: about 0.3): only used to give the parts the same length.
// A wrong or missing value makes the parts uneven, it never skips a test.
const SECONDS = [
  ['The picture is really drawn (SVG', 119], ['different for each, only the pairs of same', 86], ['Ring doorbells and cameras: each state', 68],
  ['cheminée à gaz : modèle photo', 34], ['LG kitchen range: every state', 33], ['télé : source à l\'écran', 28], ['UniFi Protect cameras: the rest of the range', 17],
  ['on every UniFi model of both cards', 16], ['UniFi doorbells: every state', 16], ['UniFi switches of the PoE switch card', 14], ['Ring alarm, sensors, lighting', 12],
  ['curseurs des extra_controls', 11], ['LG laundry range: every state', 10], ['more smart locks drawn as SVG', 8], ['door access card: a door', 7],
];

// this check looks at the cards left on the page by every section above it: they all stay in the same group
const WITH_ALL_ABOVE = 'unique SVG ids';

// every section in one of `count` groups of about the same length: the longest first, each in the shortest group
function groups(count) {
  const title = new Map(parts.map((p) => [p.section, p.title]));
  const last = [...title].find(([, t]) => t.startsWith(WITH_ALL_ABOVE))?.[0];
  if (last === undefined) throw new Error(`docs/tests.html: section "${WITH_ALL_ABOVE}" not found`);
  const each = [...title].map(([section, t]) => ({ sections: [section], s: SECONDS.find(([start]) => t.startsWith(start))?.[1] ?? 0.3 }));
  const above = each.filter((x) => x.sections[0] <= last);
  const all = [{ sections: above.flatMap((x) => x.sections), s: above.reduce((a, x) => a + x.s, 0) }, ...each.filter((x) => x.sections[0] > last)]
    .sort((a, b) => b.s - a.s || a.sections[0] - b.sections[0]);
  const out = Array.from({ length: count }, () => ({ s: 0, sections: new Set() }));
  for (const x of all) { const g = out.reduce((a, b) => (b.s < a.s ? b : a)); g.s += x.s; for (const s of x.sections) g.sections.add(s); }
  return out.map((g) => g.sections);
}

module.exports = { parts, pageOf, groups };
