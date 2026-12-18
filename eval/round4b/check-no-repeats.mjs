// Fails if any Round 4b screen repeats a screen type from eval/screens.json or eval/round4/screens.json.
// Checks three ways: the same key, the same type wording, and any shared content word in the type name.
// usage: node eval/round4b/check-no-repeats.mjs
import { readFileSync } from 'node:fs';
const E = new URL('..', import.meta.url).pathname;
const load = (f) => JSON.parse(readFileSync(E + f, 'utf8'));
const generic = new Set(['screen', 'page', 'a', 'an', 'the', 'with', 'for', 'and', 'of', 'to', 'job', 'customer']);
const type = (v) => v.slice(0, v.indexOf('. Use exactly this content: '));
const words = (s) => new Set(s.toLowerCase().split(/[^a-z]+/).filter((w) => w && !generic.has(w)).map((w) => w.replace(/s$/, '')));
const sources = { 'eval/screens.json': load('screens.json'), 'eval/round4/screens.json': load('round4/screens.json') };
const next = load('round4b/screens.json');
const problems = [];
for (const [k, v] of Object.entries(next)) {
  if (!v.includes('. Use exactly this content: ')) problems.push(`${k}: not in the same format`);
  if (/[—–]/.test(v)) problems.push(`${k}: contains a dash the copy check would fail`);
  for (const [f, s] of Object.entries(sources)) {
    if (k in s) problems.push(`${k}: same key as ${f}`);
    for (const [ok, ov] of Object.entries(s)) {
      if (type(ov) === type(v)) problems.push(`${k}: same type as ${f} ${ok}`);
      const shared = [...words(type(v))].filter((w) => words(type(ov)).has(w) || words(ok).has(w));
      if (shared.length) problems.push(`${k} ("${type(v)}") shares "${shared.join(', ')}" with ${f} ${ok} ("${type(ov)}")`);
    }
  }
}
console.log(`${Object.keys(next).length} screens, checked against ${Object.values(sources).map((s) => Object.keys(s).length).join(' + ')}`);
if (problems.length) { console.log(problems.join('\n')); process.exit(1); }
console.log('No repeats.');
