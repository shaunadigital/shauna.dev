// Writes eval/round4/summary.json from each build's score.json, inventory.json, session.json and timing.json.
// Style counts use the same logic as eval/tally.mjs. usage: node eval/round4/summarize.mjs
import { readFileSync, readdirSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
const R = new URL('.', import.meta.url).pathname;
const read = (p) => JSON.parse(readFileSync(p, 'utf8'));
const dirs = (p) => readdirSync(p).filter((d) => statSync(join(p, d)).isDirectory());
const uniq = (a) => new Set(a).size;
const round = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n;
const builds = [];
for (const model of dirs(R).filter((d) => d.startsWith('claude-'))) for (const wording of dirs(join(R, model))) for (const group of dirs(join(R, model, wording)))
  for (const screen of dirs(join(R, model, wording, group))) for (const n of dirs(join(R, model, wording, group, screen))) {
    const d = join(R, model, wording, group, screen, n);
    const at = (f) => (existsSync(join(d, f)) ? read(join(d, f)) : null);
    const score = at('score.json'), inv = at('inventory.json'), s = at('session.json'), t = at('timing.json');
    builds.push({ model, wording, group, screen, n, pass: !!score?.pass, score, inv, cost: s?.total_cost_usd ?? 0, seconds: t?.seconds ?? 0, isError: !!s?.is_error });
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
  run: '2026-11-05, Claude Code headless, 12 Lantern screens x 2 models x 2 wordings x 2 groups x 2 builds. Rules frozen at 8cd48ec. Scored by eval/round4/score.mjs, styles counted by eval/inventory.mjs.',
  definitions: { buildsPassed: 'builds passing every scored check', screensPassed: 'screens where every build in the row passed', totalBuildSeconds: 'sum of build times; builds ran 3 at a time', totalCostUSD: 'total_cost_usd from session.json, at API rates' },
  byModelAndGroup: {}, byModelGroupAndWording: {}, byGroup: {}, byModel: {},
  total: stats(builds),
  failedScoring: builds.filter((b) => !b.pass).map((b) => ({ build: `${b.model}/${b.wording}/${b.group}/${b.screen}/${b.n}`, failed: b.score?.error ? { error: b.score.error } : Object.fromEntries(Object.entries(b.score?.checks ?? {}).filter(([, c]) => !c.pass).map(([k, c]) => [k, c.issues])), hasRoot: b.score?.hasRoot })),
  sessionErrors: builds.filter((b) => b.isError).map((b) => `${b.model}/${b.wording}/${b.group}/${b.screen}/${b.n}`),
};
for (const m of models) { out.byModel[m] = stats(builds.filter((b) => b.model === m)); out.byModelAndGroup[m] = {}; out.byModelGroupAndWording[m] = {};
  for (const g of groups) { out.byModelAndGroup[m][g] = stats(builds.filter((b) => b.model === m && b.group === g)); out.byModelGroupAndWording[m][g] = {};
    for (const w of wordings) out.byModelGroupAndWording[m][g][w] = stats(builds.filter((b) => b.model === m && b.group === g && b.wording === w)); } }
for (const g of groups) out.byGroup[g] = stats(builds.filter((b) => b.group === g));
writeFileSync(join(R, 'summary.json'), JSON.stringify(out, null, 1) + '\n');
