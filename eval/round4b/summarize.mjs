// Writes a summary from each build's score.json, inventory.json, session.json and timing.json. Same counting as
// round4/summarize.mjs. With a scores folder, score and inventory come from there (session and timing stay in the build
// folder), and each build's result is compared with the score.json beside it.
// usage: node eval/round4b/summarize.mjs <builds folder> <out.json> [<scores folder>] [--note "text"]
import { readFileSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
const args = process.argv.slice(2); const ni = args.indexOf('--note'); const note = ni >= 0 ? args.splice(ni, 2)[1] : '';
const [R, outFile, scores] = [resolve(args[0]), resolve(args[1]), args[2] && resolve(args[2])];
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const dirs = (p) => readdirSync(p).filter((d) => statSync(join(p, d)).isDirectory());
const uniq = (a) => new Set(a).size;
const round = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n;
const failsOf = (s) => (s?.error ? { error: s.error } : Object.fromEntries(Object.entries(s?.checks ?? {}).filter(([, c]) => !c.pass).map(([k, c]) => [k, c.issues])));
const builds = [];
for (const model of dirs(R).filter((d) => d.startsWith('claude-'))) for (const wording of dirs(join(R, model))) for (const group of dirs(join(R, model, wording)))
  for (const screen of dirs(join(R, model, wording, group))) for (const n of dirs(join(R, model, wording, group, screen))) {
    const rel = join(model, wording, group, screen, n), d = join(R, rel);
    const at = (base, f) => (existsSync(join(base, f)) ? read(join(base, f)) : null);
    const from = scores ? join(scores, rel) : d;
    const score = at(from, 'score.json'), inv = at(from, 'inventory.json'), s = at(d, 'session.json'), t = at(d, 'timing.json');
    builds.push({ id: rel, model, wording, group, screen, n, pass: !!score?.pass, score, inv, orig: scores ? at(d, 'score.json') : null, cost: s?.total_cost_usd ?? 0, seconds: t?.seconds ?? 0, isError: !!s?.is_error });
  }
function stats(list) {
  const all = (k) => list.flatMap((b) => b.inv?.[k] ?? []);
  const counts = {}; for (const x of all('buttons')) counts[x] = (counts[x] || 0) + 1;
  const top3 = Object.values(counts).sort((a, b) => b - a).slice(0, 3).reduce((a, b) => a + b, 0);
  const screens = [...new Set(list.map((b) => b.screen))];
  const cost = list.reduce((a, b) => a + b.cost, 0), secs = list.reduce((a, b) => a + b.seconds, 0);
  return {
    builds: list.length, buildsPassed: list.filter((b) => b.pass).length,
    screens: screens.length, screensPassed: screens.filter((s) => list.filter((b) => b.screen === s).every((b) => b.pass)).length,
    buttonStyles: uniq(all('buttons')), fieldStyles: uniq(all('inputs')), textColours: uniq(all('text')), corners: uniq(all('radii')),
    backgrounds: uniq(all('bg')), fontSizes: uniq(all('sizes')), top3ButtonShare: all('buttons').length ? Math.round((top3 / all('buttons').length) * 100) : null,
    totalBuildSeconds: secs, totalCostUSD: round(cost), costPerBuildUSD: round(cost / list.length, 3), secondsPerBuild: round(secs / list.length, 1),
  };
}
const models = [...new Set(builds.map((b) => b.model))], groups = [...new Set(builds.map((b) => b.group))], wordings = [...new Set(builds.map((b) => b.wording))];
const out = {
  run: note,
  definitions: { buildsPassed: 'builds passing every scored check', screensPassed: 'screens where every build in the row passed', totalBuildSeconds: 'sum of build times; builds ran 3 at a time', totalCostUSD: 'total_cost_usd from session.json, at API rates' },
  byModelAndGroup: {}, byModelGroupAndWording: {}, byGroup: {}, byModel: {}, total: stats(builds),
  failedScoring: builds.filter((b) => !b.pass).map((b) => ({ build: b.id, failed: failsOf(b.score), hasRoot: b.score?.hasRoot })),
  sessionErrors: builds.filter((b) => b.isError).map((b) => b.id),
};
if (scores) out.changedFromOriginalScore = {
  nowPass: builds.filter((b) => b.pass && !b.orig?.pass).map((b) => ({ build: b.id, wasFailing: failsOf(b.orig) })),
  nowFail: builds.filter((b) => !b.pass && b.orig?.pass).map((b) => ({ build: b.id, failing: failsOf(b.score) })),
  stillFailDifferently: builds.filter((b) => !b.pass && !b.orig?.pass && JSON.stringify(failsOf(b.score)) !== JSON.stringify(failsOf(b.orig))).map((b) => ({ build: b.id, was: failsOf(b.orig), now: failsOf(b.score) })),
};
for (const m of models) { out.byModel[m] = stats(builds.filter((b) => b.model === m)); out.byModelAndGroup[m] = {}; out.byModelGroupAndWording[m] = {};
  for (const g of groups) { out.byModelAndGroup[m][g] = stats(builds.filter((b) => b.model === m && b.group === g)); out.byModelGroupAndWording[m][g] = {};
    for (const w of wordings) out.byModelGroupAndWording[m][g][w] = stats(builds.filter((b) => b.model === m && b.group === g && b.wording === w)); } }
for (const g of groups) out.byGroup[g] = stats(builds.filter((b) => b.group === g));
writeFileSync(outFile, JSON.stringify(out, null, 1) + '\n');
