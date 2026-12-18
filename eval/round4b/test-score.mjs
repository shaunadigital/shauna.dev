// Proves each scorer fix clears the false failure and still catches the real failure next to it.
// usage: PLAYWRIGHT_MODULE=... node eval/round4b/test-score.mjs
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
const H = new URL('.', import.meta.url).pathname;
const base = 'body{margin:0;font-family:"LINE Seed JP";font-size:16px;color:#0B1416;background:#fff}';
const btn = (fill, text, extra = '') => `.b{position:relative;isolation:isolate;display:inline-flex;min-height:44px;padding:0 20px;border:0;background:transparent;color:${text};font:inherit}.b::before{content:"";position:absolute;inset:0;z-index:-1;background:#1F6A75;transform:translate(6px,-6px)}.b::after{content:"";position:absolute;inset:0;z-index:-1;background:${fill}}${extra}`;
const cases = {
  'button filled by ::after, good contrast': [btn('#0B1416', '#fff'), '<button class="b">Save</button>', 'pass'],
  'button filled by ::after, bad contrast': [btn('#55656A', '#0B1416'), '<button class="b">Save</button>', 'contrast'],
  'white button text with no fill at all': ['.b{min-height:44px;padding:0 20px;border:0;background:transparent;color:#fff;font:inherit}', '<button class="b">Save</button>', 'contrast'],
  'button filled by inset box-shadow, good contrast': ['.b{min-height:44px;padding:0 20px;border:0;background:transparent;color:#fff;font:inherit;box-shadow:inset 0 0 0 100px #0B1416}', '<button class="b">Save</button>', 'pass'],
  'offset shape painted over the button fill, label invisible': ['.b{position:relative;isolation:isolate;min-height:44px;padding:0 20px;border:0;background:#fff;color:#0B1416;font:inherit}.b::after{content:"";position:absolute;inset:0;z-index:-1;background:#0B1416;transform:translate(4px,4px)}', '<button class="b">Save</button>', 'contrast'],
  'white text beside an outer box-shadow only': ['.b{min-height:44px;padding:0 20px;border:0;background:transparent;color:#fff;font:inherit;box-shadow:6px 6px 0 #0B1416}', '<button class="b">Save</button>', 'contrast'],
  'visually hidden text': ['.v{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);font-size:13px;font-family:Arial}', '<span class="v">Hidden</span><p>Seen</p>', 'pass'],
  'small visible text in the wrong size': ['.v{font-size:13px}', '<p class="v">Seen</p>', 'type'],
  'label above a bar, dark on white': ['.bar{position:relative;margin-top:60px;height:80px;background:#1F6A75}.l{position:absolute;top:-30px;left:0;color:#0B1416}', '<div class="bar"><span class="l">$18,200</span></div>', 'pass'],
  'label above a bar, white on white': ['.bar{position:relative;margin-top:60px;height:80px;background:#1F6A75}.l{position:absolute;top:-30px;left:0;color:#fff}', '<div class="bar"><span class="l">$18,200</span></div>', 'contrast'],
  'label inside a bar, ink on teal': ['.bar{height:80px;background:#1F6A75;color:#0B1416}', '<div class="bar"><span>$18,200</span></div>', 'contrast'],
};
const dir = mkdtempSync(join(tmpdir(), 'score-test-')); let bad = 0; const names = Object.keys(cases);
names.forEach((n, i) => { const d = join(dir, String(i)); mkdirSync(d); writeFileSync(join(d, 'component.html'), `<!doctype html><meta charset=utf-8><style>${base}${cases[n][0]}</style><main id="component">${cases[n][1]}</main>`); });
execFileSync('node', ['--import', join(H, 'playwright-hook.mjs'), join(H, 'score.mjs'), ...names.map((_, i) => join(dir, String(i)))], { stdio: 'inherit' });
names.forEach((n, i) => { const s = JSON.parse(readFileSync(join(dir, String(i), 'score.json'), 'utf8')); const want = cases[n][2]; const failed = Object.entries(s.checks ?? {}).filter(([, c]) => !c.pass).map(([k]) => k); const ok = want === 'pass' ? s.pass : failed.includes(want);
  console.log(`${ok ? 'ok  ' : 'FAIL'} ${n}: wanted ${want}, got ${failed.length ? failed.join(', ') : s.error ?? 'pass'}`); if (!ok) bad++; });
process.exit(bad ? 1 : 0);
