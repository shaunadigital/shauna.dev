// score.mjs imports playwright, which is not a project dependency, and NODE_PATH does not reach ES modules.
// usage: PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node --import ./eval/round4b/playwright-hook.mjs eval/round4b/score.mjs <run dir>
import { registerHooks } from 'node:module';
import { pathToFileURL } from 'node:url';
const pw = process.env.PLAYWRIGHT_MODULE;
if (!pw) { console.error('Set PLAYWRIGHT_MODULE to the path of playwright/index.mjs'); process.exit(1); }
registerHooks({ resolve(spec, ctx, next) { return spec === 'playwright' ? { url: pathToFileURL(pw).href, shortCircuit: true } : next(spec, ctx); } });
