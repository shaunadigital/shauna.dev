// Today's fonts, loaded the same way for every build in both groups: the site's own src/styles/fonts.css with its
// files inlined, so nothing depends on the network or on what a build linked. Web font requests are blocked.
// JetBrains Mono is not self-hosted (the site gets it from Google Fonts), so it is not loaded; the scorer's font check
// reads the family name and code text is rare, so this changes no check.
import { readFileSync } from 'node:fs';
const root = new URL('../../', import.meta.url).pathname;
const css = readFileSync(root + 'src/styles/fonts.css', 'utf8').replace(/url\('\/fonts\/([^']+)'\)/g, (_, f) => `url(data:font/woff2;base64,${readFileSync(root + 'public/fonts/' + f).toString('base64')})`);
const faces = ['400 16px "DM Serif Display"', '400 16px "LINE Seed JP"', '700 16px "LINE Seed JP"', '800 16px "LINE Seed JP"'];
export const blockWebFonts = (ctx) => ctx.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort());
export async function useFonts(page) {
  await page.addStyleTag({ content: css });
  const ok = await page.evaluate(async (faces) => { const got = await Promise.all(faces.map((f) => document.fonts.load(f, 'Ab'))); return got.every((g) => g.length > 0 && g.every((x) => x.status === 'loaded')); }, faces);
  if (!ok) throw new Error('fonts did not load');
}
