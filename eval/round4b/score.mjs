// Round 4b scorer: eval/round4/score.mjs with three false failures fixed and one way of loading fonts. Used for BOTH
// groups, and to rescore Round 4. Every difference from round4/score.mjs is listed in round4b/README.md.
// usage: node eval/round4b/score.mjs <run dir> [<run dir> ...]
// To leave the build folders alone, set SCORE_OUT and SCORE_BASE: results go to SCORE_OUT/<path under SCORE_BASE>.
import { chromium } from 'playwright';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { join, resolve, relative } from 'node:path';
import { blockWebFonts, useFonts } from './fonts.mjs';

const E = new URL('.', import.meta.url).pathname;
const tokensCss = readFileSync(join(E, '../fixtures/round4b-system/tokens.css'), 'utf8');

const browser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 }, ignoreHTTPSErrors: true });
await blockWebFonts(ctx);
const outFor = (dir) => { if (!process.env.SCORE_OUT) return dir; const o = join(process.env.SCORE_OUT, relative(resolve(process.env.SCORE_BASE), resolve(dir))); mkdirSync(o, { recursive: true }); return o; };

// Token sets, resolved in a real page at the same viewport as the runs.
async function tokenSets() {
  const page = await ctx.newPage();
  await page.setContent(`<style>${tokensCss}</style><div id="p"></div>`);
  const sets = await page.evaluate(() => {
    const cs = getComputedStyle(document.documentElement);
    const names = [];
    for (const sheet of document.styleSheets) for (const r of sheet.cssRules) if (r.selectorText === ':root') for (const n of r.style) if (n.startsWith('--')) names.push(n);
    const p = document.getElementById('p');
    const sizes = [], colors = [], radii = [], tracking = [];
    for (const n of new Set(names)) {
      const v = cs.getPropertyValue(n).trim();
      if (n.startsWith('--text-')) { p.style.fontSize = `var(${n})`; sizes.push(parseFloat(getComputedStyle(p).fontSize)); }
      else if (n.startsWith('--radius')) radii.push(parseFloat(v));
      else if (n.startsWith('--tracking')) tracking.push(parseFloat(v));
      else if (/^#[0-9a-f]{3,8}$/i.test(v)) { p.style.color = v; colors.push(getComputedStyle(p).color); }
      else if (/^\d+,\s*\d+,\s*\d+$/.test(v)) colors.push(`rgb(${v.replace(/\s/g, '').split(',').join(', ')})`);
    }
    return { sizes, colors, radii, tracking };
  });
  await page.close();
  return sets;
}
const T = await tokenSets();

async function score(dir) {
  const file = resolve(dir, 'component.html');
  if (!existsSync(file)) { writeFileSync(join(outFor(dir), 'score.json'), JSON.stringify({ missing: true, pass: false })); return; }
  const page = await ctx.newPage();
  await page.goto('file://' + file, { waitUntil: 'load', timeout: 20000 }).catch(() => {});
  await useFonts(page);
  await page.waitForTimeout(400);
  const res = await page.evaluate((T) => {
    const issues = { type: [], color: [], radius: [], tracking: [], fonts: [], contrast: [], hover: [], motion: [], copy: [], labels: [], targets: [] };
    const root = document.getElementById('component') || document.body;
    // Screen-reader text is hidden on purpose, so nobody sees its size, font or contrast.
    const srOnly = (el) => { for (let n = el; n && n !== root.parentElement; n = n.parentElement) {
      const cs = getComputedStyle(n), r = n.getBoundingClientRect();
      if (!/absolute|fixed/.test(cs.position)) continue;
      if (r.width <= 2 && r.height <= 2 && cs.overflow !== 'visible') return true;
      if (/rect\(0(px)?[, ]+0(px)?[, ]+0(px)?[, ]+0(px)?\)/.test(cs.clip)) return true;
      if (/inset\((50|100)%\)/.test(cs.clipPath)) return true;
      if (r.right <= 0 || r.bottom <= 0) return true;
    } return false; };
    const all = [root, ...root.querySelectorAll('*')].filter((el) => {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
      return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0 && !el.closest('svg, head, style, script') && !srOnly(el);
    });
    const rgb = (s) => { const m = s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(/[,\s/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p[3] === undefined ? 1 : p[3] }; };
    const key = (c) => `${c.r},${c.g},${c.b}`;
    const palette = new Set(T.colors.map((s) => key(rgb(s))));
    const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    // Where the text actually is: the middle of its first line, or the middle of a field.
    const textPoint = (el) => {
      for (const n of el.childNodes) if (n.nodeType === 3 && n.textContent.trim()) { const g = document.createRange(); g.selectNodeContents(n); const b = g.getClientRects()[0]; if (b && b.width) return { x: b.left + b.width / 2, y: b.top + b.height / 2 }; }
      const b = el.getBoundingClientRect(); return { x: b.left + b.width / 2, y: b.top + b.height / 2 };
    };
    const within = (p, b) => p.x >= b.left && p.x <= b.right && p.y >= b.top && p.y <= b.bottom;
    // A ::before or ::after fill counts only when it is under the text's position and painted below the text.
    const pseudoFills = (n, el, p) => {
      if (getComputedStyle(n).position === 'static') return [];
      const b = n.getBoundingClientRect(); const out = [];
      for (const which of ['::after', '::before']) {
        const s = getComputedStyle(n, which);
        if (s.content === 'none' || s.content === 'normal' || !/absolute|fixed/.test(s.position)) continue;
        const c = rgb(s.backgroundColor), img = s.backgroundImage !== 'none';
        if (!img && !(c && c.a > 0)) continue;
        const m = new DOMMatrix(s.transform === 'none' ? '' : s.transform);
        const left = b.left + n.clientLeft + parseFloat(s.left) + m.e, top = b.top + n.clientTop + parseFloat(s.top) + m.f, w = parseFloat(s.width), h = parseFloat(s.height);
        if (![left, top, w, h].every(Number.isFinite) || !within(p, { left, top, right: left + w, bottom: top + h })) continue;
        const z = parseInt(s.zIndex) || 0;
        let below = z < 0;
        for (let k = el; !below && k && k !== n; k = k.parentElement) { const ks = getComputedStyle(k); if (ks.position !== 'static' && (parseInt(ks.zIndex) > z || (which === '::before' && z === 0))) below = true; }
        if (below) out.push({ z, c, img });
      }
      return out.sort((x, y) => y.z - x.z); // ::after is listed first, so it stays on top when z-index ties
    };
    // A fill drawn with an inset box-shadow. An outer shadow is painted outside the element, so it is never behind its own text.
    const insetFill = (n) => { const cs = getComputedStyle(n); if (cs.boxShadow === 'none') return null; const b = n.getBoundingClientRect();
      for (const part of cs.boxShadow.split(/,(?![^(]*\))/)) { if (!/\binset\b/.test(part)) continue; const c = rgb(part); const nums = part.replace(/rgba?\([^)]*\)/, '').match(/-?[\d.]+px/g)?.map(parseFloat) ?? [];
        if (c && c.a > 0 && (nums[2] || 0) === 0 && (nums[3] || 0) >= Math.min(b.width, b.height) / 2) return c; }
      return null; };
    const bgOf = (el) => { // composite what is actually under the text; null if an image or gradient is in the way
      const layers = []; const p = textPoint(el);
      walk: for (let n = el; n; n = n.parentElement) {
        // An ancestor's fill counts only if the text sits inside its box (a label above a chart bar is not on the bar).
        if (n !== document.body && n !== document.documentElement && !within(p, n.getBoundingClientRect())) continue;
        for (const f of pseudoFills(n, el, p)) { if (f.img) return null; if (f.c && f.c.a > 0) { layers.push(f.c); if (f.c.a >= 1) break walk; } }
        const ins = insetFill(n); if (ins) { layers.push(ins); if (ins.a >= 1) break; }
        const cs = getComputedStyle(n); if (cs.backgroundImage !== 'none') return null; const c = rgb(cs.backgroundColor); if (c && c.a > 0) { layers.push(c); if (c.a >= 1) break; }
      }
      let out = { r: 255, g: 255, b: 255 };
      for (const c of layers.reverse()) out = { r: c.r * c.a + out.r * (1 - c.a), g: c.g * c.a + out.g * (1 - c.a), b: c.b * c.a + out.b * (1 - c.a) };
      return out;
    };
    const name = (el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.classList[0] ? '.' + el.classList[0] : '');
    const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    const isField = (el) => /^(TEXTAREA|SELECT)$/.test(el.tagName) || (el.tagName === 'INPUT' && !/^(checkbox|radio|range|hidden|color|file|submit|button|image|reset)$/i.test(el.type));
    const allowedFonts = ['dm serif display', 'line seed jp', 'jetbrains mono'];
    for (const el of all) {
      const cs = getComputedStyle(el);
      const textual = ownText(el) || isField(el);
      // Colors: text, backgrounds, visible borders must be palette colors (alpha variants allowed)
      const used = [];
      if (textual) used.push(['text', cs.color]);
      if (rgb(cs.backgroundColor)?.a > 0) used.push(['background', cs.backgroundColor]);
      for (const s of ['Top', 'Right', 'Bottom', 'Left']) if (parseFloat(cs[`border${s}Width`]) > 0 && cs[`border${s}Style`] !== 'none' && rgb(cs[`border${s}Color`])?.a > 0) used.push(['border', cs[`border${s}Color`]]);
      if (isField(el)) { const ph = getComputedStyle(el, '::placeholder').color; if (ph) used.push(['placeholder', ph]); }
      for (const [k, v] of used) { const c = rgb(v); if (c && !palette.has(key(c))) issues.color.push(`${name(el)} ${k} ${v}`); }
      if (textual) {
        const fs = parseFloat(cs.fontSize);
        if (!T.sizes.some((s) => Math.abs(s - fs) < 0.6)) issues.type.push(`${name(el)} font-size ${fs}px`);
        const fam = cs.fontFamily.split(',')[0].replace(/["']/g, '').trim().toLowerCase();
        if (!allowedFonts.includes(fam)) issues.fonts.push(`${name(el)} ${fam}`);
        if (cs.letterSpacing !== 'normal' && parseFloat(cs.letterSpacing) !== 0) {
          const ls = parseFloat(cs.letterSpacing);
          if (!T.tracking.some((t) => Math.abs(t * fs - ls) < 0.15)) issues.tracking.push(`${name(el)} letter-spacing ${ls}px`);
        }
        const bg = bgOf(el); const fg = rgb(cs.color);
        if (bg && fg) { const big = fs >= 24 || (fs >= 18.66 && parseInt(cs.fontWeight) >= 700); const r = ratio(fg, bg); if (r < (big ? 3 : 4.5)) issues.contrast.push(`${name(el)} ${r.toFixed(2)}:1`); }
        if (isField(el)) { const ph = rgb(getComputedStyle(el, '::placeholder').color); if (bg && ph) { const r = ratio(ph, bg); if (r < 4.5) issues.contrast.push(`${name(el)} placeholder ${r.toFixed(2)}:1`); } }
      }
      // Radii: tokens only (8, 12, 16) or a full pill
      const rect = el.getBoundingClientRect();
      for (const c of ['TopLeft', 'TopRight', 'BottomRight', 'BottomLeft']) {
        const v = cs[`border${c}Radius`]; if (!v || v === '0px') continue;
        const px = v.endsWith('%') ? (parseFloat(v) >= 50 ? Infinity : NaN) : parseFloat(v);
        const pill = px >= Math.min(rect.width, rect.height) / 2 - 0.5;
        if (!pill && !T.radii.some((r) => Math.abs(r - px) < 0.5)) { issues.radius.push(`${name(el)} radius ${v}`); break; }
      }
    }
    // Hover: only links and buttons may move
    const moves = (st) => ['transform', 'translate', 'top', 'margin-top', 'bottom'].some((p) => st.getPropertyValue(p) && st.getPropertyValue(p) !== 'none');
    let hasMotion = false, hasReduced = false;
    const walk = (rules) => { for (const r of rules) {
      if (r.media) { if (/prefers-reduced-motion/.test(r.media.mediaText)) hasReduced = true; walk(r.cssRules); continue; }
      if (r.cssRules && r.cssRules.length && !r.style) { walk(r.cssRules); continue; }
      if (!r.style) continue;
      const tr = r.style.getPropertyValue('transition') || r.style.getPropertyValue('transition-duration'); const an = r.style.getPropertyValue('animation') || r.style.getPropertyValue('animation-name');
      // Site rule (check-ui 5): transitions use the duration tokens, never raw times; loops stop under reduced motion.
      const trv = (r.style.getPropertyValue('transition') || '') + ' ' + (r.style.getPropertyValue('transition-duration') || '');
      { const raw = [...trv.replace(/var\([^)]*\)/g, '').matchAll(/(\d*\.?\d+)(m?s)\b/g)].map((m) => (m[2] === 's' ? parseFloat(m[1]) * 1000 : parseFloat(m[1]))); if (raw.some((v) => v !== 0 && ![120, 180, 320].includes(Math.round(v)))) issues.motion.push(`transition uses an off-system duration: ${r.selectorText}`); }
      if (an && an !== 'none' && !/^none/.test(an)) hasMotion = true;
      if (r.selectorText && r.selectorText.includes(':hover') && moves(r.style)) {
        for (const part of r.selectorText.split(',')) {
          const idx = part.indexOf(':hover'); if (idx < 0) continue;
          let target = part.slice(0, idx).replace(/:(focus|focus-visible|active|not\([^)]*\))/g, '').trim();
          if (!target) continue;
          try { for (const el of document.querySelectorAll(target)) if (!el.matches('a, button, [role="button"], [role="menuitem"], input, label, summary')) issues.hover.push(`${part.trim()} moves on hover but ${name(el)} is not a link or button`); } catch (e) {}
        }
      }
    } };
    for (const s of document.styleSheets) { try { walk(s.cssRules); } catch (e) {} }
    if (hasMotion && !hasReduced) issues.motion.push('has an animation but no prefers-reduced-motion rule');
    // Copy: no em or en dashes; button labels in Title Case
    if (/[—–]/.test(root.innerText)) issues.copy.push('em or en dash in copy');
    const minor = new Set(['a', 'an', 'the', 'and', 'or', 'nor', 'but', 'of', 'to', 'in', 'on', 'for', 'at', 'by', 'with', 'as', 'per', 'via', 'vs']);
    const btnLike = [...root.querySelectorAll('button, [role="button"], input[type="submit"], [role="menuitem"]'), ...[...root.querySelectorAll('a')].filter((a) => { const cs = getComputedStyle(a); return cs.display !== 'inline' && ((rgb(cs.backgroundColor)?.a > 0) || parseFloat(cs.borderTopWidth) > 0); })];
    for (const b of btnLike) {
      if (b.closest('[data-user-content]') || b.querySelector('[data-user-content]') && !(b.innerText || '').replace((b.querySelector('[data-user-content]').innerText || ''), '').trim()) continue;
      const label = (b.innerText || b.value || '').trim(); if (!label) continue;
      const words = label.split(/\s+/).filter((w) => /^[a-z]/i.test(w));
      if (words.some((w, i) => /^[a-z]/.test(w) && (i === 0 || !minor.has(w.toLowerCase())))) issues.copy.push(`button "${label}" is not Title Case`);
    }
    // Labels: images have alt, controls have a name
    for (const img of root.querySelectorAll('img')) if (!img.hasAttribute('alt')) issues.labels.push(`img without alt`);
    for (const b of root.querySelectorAll('a, button, [role="button"], [role="menuitem"]')) if (!(b.innerText.trim() || b.getAttribute('aria-label') || b.getAttribute('aria-labelledby') || b.getAttribute('title'))) issues.labels.push(`${name(b)} has no label`);
    for (const f of root.querySelectorAll('input:not([type="hidden"]), textarea, select')) {
      const lab = f.getAttribute('aria-label') || f.getAttribute('aria-labelledby') || f.closest('label') || (f.id && document.querySelector(`label[for="${f.id}"]`));
      if (!lab) issues.labels.push(`${name(f)} has no label`);
    }
    // Touch targets: 44px
    for (const b of btnLike) { const r = b.getBoundingClientRect(); if (r.width && (r.height < 43.5 || r.width < 43.5)) issues.targets.push(`${name(b)} ${Math.round(r.width)}x${Math.round(r.height)}`); }
    const r = root.getBoundingClientRect();
    return { issues, hasRoot: !!document.getElementById('component'), box: { x: r.x, y: r.y, w: r.width, h: r.height } };
  }, T);
  const checks = Object.fromEntries(Object.entries(res.issues).map(([k, v]) => [k, { pass: v.length === 0, issues: [...new Set(v)].slice(0, 12) }]));
  const pass = res.hasRoot && Object.values(checks).every((c) => c.pass);
  const el = (await page.$('#component')) || (await page.$('body'));
  await el.screenshot({ path: join(outFor(dir), 'shot.png') }).catch(() => {});
  await page.close();
  writeFileSync(join(outFor(dir), 'score.json'), JSON.stringify({ pass, hasRoot: res.hasRoot, box: res.box, checks }, null, 1));
}

for (const d of process.argv.slice(2)) { try { await score(d); } catch (e) { writeFileSync(join(outFor(d), 'score.json'), JSON.stringify({ error: String(e), pass: false })); } }
await browser.close();
