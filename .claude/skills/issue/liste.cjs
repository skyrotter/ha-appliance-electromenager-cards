// Lists the open issues that wait for the maintainer: node .claude/skills/issue/liste.cjs
// An issue waits when nobody answered it, or when the last message is not from the owner of the repository. Needs gh, signed in. Reads only.
'use strict';
const { spawnSync } = require('node:child_process');

const gh = (...args) => {
  const r = spawnSync('gh', args, { encoding: 'utf8', maxBuffer: 1 << 28 });
  if (r.error || r.status) { console.error(r.error ? 'gh not found in PATH' : r.stderr.trim()); process.exit(1); }
  return JSON.parse(r.stdout);
};
const LIMIT = 1000;
const owner = gh('repo', 'view', '--json', 'owner').owner.login;
const issues = gh('issue', 'list', '--state', 'open', '--limit', String(LIMIT), '--json', 'number,title,author,createdAt,comments');
const day = (d) => d.slice(0, 10);
const login = (x) => x.author?.login || 'ghost';

const fresh = [], replied = [];
for (const i of issues) {
  const last = i.comments.filter((c) => !/\[bot\]$|^github-actions$/.test(login(c))).sort((a, b) => a.createdAt.localeCompare(b.createdAt)).pop();
  if (!last) fresh.push({ i, at: i.createdAt, who: login(i) });
  else if (login(last) !== owner) replied.push({ i, at: last.createdAt, who: login(last), text: last.body.replace(/\s+/g, ' ').trim() });
}
const print = (title, list) => {
  console.log(`${title} (${list.length})`);
  for (const { i, at, who, text } of list.sort((a, b) => a.at.localeCompare(b.at))) {
    console.log(`  ${i.number}  ${day(at)}  ${who}: ${i.title}`);
    if (text) console.log(`        > ${text.length > 160 ? `${text.slice(0, 160)}…` : text}`);
  }
};
print('No answer yet', fresh);
print('New message since the last answer', replied);
console.log(`${issues.length - fresh.length - replied.length} other open issue(s): the last message is from ${owner}.`);
if (issues.length === LIMIT) console.log(`Only the ${LIMIT} most recent issues were read.`);
