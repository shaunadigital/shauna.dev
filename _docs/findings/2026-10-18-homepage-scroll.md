# Homepage scroll stutter at the top (2026-10-18)

## Question
Scrolling the top of shauna.dev was choppy (Shauna). Why, and what fixes it without losing the painting?

## What it was
The painting's SVG filters (water ripple: feTurbulence + feDisplacementMap; palm crown: two feImage maps,
two displacements and a turbulence) are re-rendered every time `draw()` changes their attributes. The
loop did that at up to 30 fps while the page scrolled, so every scroll frame waited on a filter repaint.
The drift was also a custom property (`--wa-y`) set on `.wk-art`, which restyled every layer each frame.

## Evidence (headless Chromium, no GPU, 40 wheel steps of 25px over ~1s from the top)
| Build | 1440 median / p95 frame | 390 median / p95 frame |
|---|---|---|
| Live before (2a068eb) | 217 / 350 ms | 50 / 100 ms |
| Live before, reduced motion (no filters) | 16.7 / 16.7 ms | 16.7 / 16.7 ms |
| Fix (f01ee14), live | 16.7 / 16.8 ms | 16.7 / 16.8 ms |
The reduced-motion row is the proof: with the filters out, the same page scrolls at 60 fps.
Absolute numbers are pessimistic (software rendering); compare rows, not against real devices.

## Fix
- Pause `draw()` while scrolling: every scroll event sets `scrollEnd = now + 160`; the loop skips drawing
  until then. The painting has its own clock (`clock`), advanced only while drawing, so it resumes from
  the same pose instead of snapping ahead.
- Drift: `@keyframes wk-drift` on `.wk-art` with `animation-timeline: scroll(root)` and
  `animation-range: 0 calc(990px * var(--s))`, to `translate3d(0, calc(495px * var(--s)), 0)`. Same as
  the old `min(scrollY, heroHeight) / 2`. Where `CSS.supports('animation-timeline: scroll()')` is false,
  JS sets `.wk-art`'s transform directly (not a custom property).

## Rejected
- Slower frame governor: still repaints during scroll, and the painting looks worse at rest.
- Dropping the filters on scroll for good: loses the piece.

## Gotchas hit on the way
- A `const` was read before its declaration in the loop; the script threw once, the painting froze, and
  the first "after" measurement looked perfect for the wrong reason. Always check the painting still moves
  at rest (sample `[data-k="rd"]`'s `scale` attribute a few times) before trusting a perf number.
- `pkill -f "<pattern>"` from the cloud shell kills the shell itself (its command line contains the pattern).
- A `pgrep -f` guard matches its own shell the same way, so it can report a server that is not running.

## How to re-measure
Playwright (global install in the cloud session: /home/claude/.npm-global/lib/node_modules/playwright).
Serve the build (`cd /home/claude/shauna.dev && npm run build && npx astro preview --port 4329`), then run
the script below with node, passing the URL and a label. Run it with `reducedMotion: 'reduce'` too, as
the floor.

```js
import { chromium } from '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs';
const url = process.argv[2], label = process.argv[3] || '';
const b = await chromium.launch();
for (const [w,h] of [[1440,900],[390,844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, reducedMotion: process.env.RM ? 'reduce' : 'no-preference' });
  await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  await p.evaluate(() => { window.__f = []; window.__lt = []; let l = performance.now();
    const tick = (t) => { window.__f.push(t - l); l = t; if (window.__f.length < 2000) requestAnimationFrame(tick); }; requestAnimationFrame(tick);
    new PerformanceObserver((ls) => ls.getEntries().forEach((e) => window.__lt.push(e.duration))).observe({ type: 'longtask', buffered: false }); });
  await p.mouse.move(w/2, h/2);
  for (let i = 0; i < 40; i++) { await p.mouse.wheel(0, 25); await p.waitForTimeout(25); }
  await p.waitForTimeout(300);
  const r = await p.evaluate(() => { const f = window.__f.slice(1); const s = [...f].sort((a,b)=>a-b);
    return { frames: f.length, p50: s[Math.floor(s.length*0.5)].toFixed(1), p95: s[Math.floor(s.length*0.95)].toFixed(1), over50: f.filter(x=>x>50).length, longTasks: window.__lt.length, longMs: Math.round(window.__lt.reduce((a,b)=>a+b,0)), y: scrollY }; });
  console.log(label, w, JSON.stringify(r));
}
await b.close();
```
