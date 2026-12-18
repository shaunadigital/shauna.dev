# CLAUDE.md — Shauna.Digital Portfolio (Astro)

Durable rules for this repo. Edit only with Shauna's approval.

## Start here (new session, read in this order)
1. HANDOFF.md — current state + what's open. Always read first.
2. This file (CLAUDE.md) — durable design/structure/deploy rules.
3. DECISIONS.md — the reasoning behind locked choices (don't re-litigate these).
4. DEPLOY.md — how to ship (Netlify auto-deploys on push to `main`; default is to ship (Shauna, 2026-10-11): push finished, checked work to `main`; a push IS a prod deploy; hold only when Shauna says to).
5. TODO.md: portfolio gaps for the target roles, most useful first (Shauna, 2026-11-11).
Recalled memories (Netlify account, Formspree, hosting topology, working style) load automatically.

## What this is
Live at **shauna.dev**, the personal portfolio (since 2026-10-07). shauna.digital is a
separate business site in ../shauna-digital with its own Netlify project; it is not this repo. The
link-in-bio page (/links) and /card live there now, not here.
Astro static site. Goal: personal brand
+ a lasting record of work first; freelance/FTE second. The work is the hero.

## Design system (source of truth: tokens/tokens.json + DESIGN.md)
Updated 2026-10-18 with Shauna's approval (case study list and the end of the old system the same day, approved); homepage and header notes updated 2026-10-20 (approved).
Case study pattern and phone frame added 2026-10-24 (Shauna asked for the docs update). One system:
- **v2:** every page is on `src/layouts/LayoutV2.astro` (`/`, `/system`, `/resume`, `/blog` and its posts,
  and the four case studies, in this order since 2026-11-03 (Shauna, after a recruiter and design-systems review): `/work/ai-design-systems`
  (was `/work/ui-checks`, 301; titled "Testing whether Claude follows a design system" since 2026-11-10), `/work/rescue-platform`, `/work/retail-brand-programs`, `/work/outreach-app` (the composer page was deleted 2026-10-20; the chat composer itself lives on /system#composer since 2026-11-03, `src/components/v2/Composer.astro`; the sidebar, menu and dialog live on /system#app-shell since 2026-11-04, `src/components/v2/AppShell.astro`, and the menu shares the composer's menu spec). Every value comes from `tokens/tokens.json`;
  `scripts/tokens.mjs` generates `src/styles/tokens.css` before every build. The rules are in DESIGN.md,
  and `npm run build` runs `scripts/check-ui.mjs`, which fails the build when any page breaks them.
- **Palette (one teal, 2026-10-24, Shauna; was Deep End blue):** white paper, ink #0B1416, one accent (deep teal #1F6A75,
  the same as shauna.digital) as `--accent` / `--accent-text`, a pale teal band (`--sand` #E4F0F2), `--live` #E26D7E for small dots only.
  The homepage pins card uses `--wash` / `--sand` / `--felt-deep` and `--pin-shadow`. Since 2026-11-02 (Shauna: fewer
  colours) there are nine base colours and every role maps to one (tokens.json `$colorGroups`); 10 unused art colours,
  accent-tint, felt, felt-light and plate-hover were removed or merged.
  Day and dusk themes from the same roles (dusk overrides in tokens.json). Art tokens (rescue*) are for artwork, never text. `--rescue*` is the rescue app's own purple
  (faf-app design-system.css), for its case study art.
- **Type (2026-10-24, Shauna; Unbounded + Archivo before):** shauna.digital's set. DM Serif Display (400, sentence case)
  for page titles, section headings, one callout per band and big numbers, never under 28px (2026-11-03, Shauna; item and card titles are LINE Seed JP 700), LINE Seed JP (body, labels in spaced capitals, the wordmark), self-hosted in
  src/styles/fonts.css. The homepage pins headline alone keeps Unbounded Light in capitals (`--font-pins`). JetBrains Mono for code only. Every font-size
  is a `--text-*` token.
- **Logo lockup (2026-10-20, Shauna):** one spec on both sites (DESIGN.md, "Letter-spacing and the wordmark"):
  `.lockup` + `.lockup-s` in v2.css, sizes from the `--wordmark-*` tokens (S 1.32em, gap 0.4em). Where it is used, set
  only font-size and the S colour (`--accent` on light, `--mark-on-deep` on the footer). Names stay "SHAUNA ARNOLD" here
  and "SHAUNA.DIGITAL" there, first word ExtraBold and the rest Regular (`.wordmark-2`), each in LINE Seed JP on both sites (2026-10-24).
- **Icons:** `src/data/icons-v2.json` via `src/components/v2/Icon.astro` (Direction C nav icons, currentColor).
- **Old system: deleted 2026-10-18** (Layout.astro, global.css, Nav, Footer, the old homepage sections,
  projects.json). Git history has it. Blog post components live in `src/components/blog/`.

## Structure / conventions
- Homepage: `src/pages/index.astro` (2026-10-20): the enamel pins hero (`src/components/v2/PinsHero.astro`, pins
  data in `src/data/pins.ts`, art in `public/images/pins/`), then Selected work, the wave line, Notes and
  About (Toolkit removed 2026-10-21, Shauna). Design source: canvas CRouzXr7KHiGQ6yNnwELaD, page "shauna.dev homepage · live vs new", board
  "NEW · THE FULL PAGE". The Waikīkī painting homepage and the previous v2 homepage are in git history (WaikikiArt.astro and
  _home-v2.astro were deleted 2026-11-02 with the unused art colours).
- Header and footer: `src/components/v2/SiteHeader.astro` (on the homepage it sits inside the top of the pins card:
  logo, X-ray (icon only since 2026-10-21), theme, Work With Me and a plain-text Menu (no pills since 2026-10-20); the full solid bar returns once the card scrolls away) and
  `SiteFooter.astro`.
- Case studies use the template in `src/components/v2/case/` (CaseStudy frame + CaseSection and the
  picked blocks), one page per study in `src/pages/work/`. The old `/work/[slug]` page was removed
  2026-10-18; its URLs 301 to the new pages (netlify.toml).
- No small label above a heading. The heading says what the section is. This holds site-wide (DESIGN.md, Shauna 2026-11-05).
- Case study pattern (2026-10-24, Shauna; changed 2026-11-10): every section has a sentence heading that makes a claim about the work, a line or two and one big visual. One story per case, about five sections, told once: no "Long story short", no "The question", no "On this page" bar, no repeated closing heading like "Three rules I would keep" (Shauna 2026-11-10).
  Blocks: NumberedCards, PhotoGrid, Rounds, Parts, Clips (still until a `video` is set). Real photos only show
  people who agreed; blur names and anything that identifies a camp or an applicant.
- Phone screens (2026-10-24): always `src/components/v2/PhoneFrame.astro`, never a hand-made frame; sizes come from
  the `device` tokens. check:ui fails a phone-sized screenshot outside it (DESIGN.md, Components).
- /card is the business card's QR target and is PRINTED: the route must never move (it lives on
  shauna.digital now; shauna.digital/card).
- The LogoS svg is rendered by a child component, so size rules for it must be `:global(...)`.
- Copy: no em dashes in customer-facing copy, Title Case on buttons (check:ui enforces both). Case studies also use
  sentences of 25 words or fewer and no insider words (check:ui rule 9, `plainCases`; add any new case to that list).
- The rescue case study and shauna.digital/projects/rescue-platform share facts, numbers and phone screens;
  change them together. Exception (Shauna, 2026-10-21): shauna.dev names the rescue and outreach clients;
  shauna.digital keeps them unnamed, except the rescue, which is named on both since 2026-11-16 (Shauna).

## Deploy
- Netlify, auto-deploys on push to `main`. Preview via Netlify CLI before promoting.
- Repo: `shaunadigital/shauna.dev` (account renamed from shaunagits on 2026-10-23; old links redirect) (private). Moved here on 2026-10-14 from `shaunagits/portfolio-2026`, which was deleted; history and branches came across intact.
- Netlify project is "byshauna" (id f63775ef-f653-4328-bf37-d5270d1882f2) on the PERSONAL
  account shauna.coy@gmail.com — NOT the AAO account, which has no portfolio site.
- Default is to ship: push finished, checked work to `main` unless Shauna says to hold (changed 2026-10-11; was "never without approval"). See DEPLOY.md.

## Hosting topology for shauna.digital (verified 2026-07-16 via live DNS)
- WEB hosting: Netlify (apex A -> 75.2.60.5; www CNAME -> byshauna.netlify.app; Server: Netlify).
- DNS: Namecheap (nameservers dns1/dns2.registrar-servers.com). So DNS records are edited in
  Namecheap, NOT in Netlify or DreamHost.
- EMAIL: Google Workspace since 2026-10-06 (SPF, DKIM and DMARC pass). DreamHost can be dropped later;
  remove its SPF/DKIM entries when it goes.
- Domain registrar: likely Namecheap (registrar-servers.com nameservers). Confirm in the registrar
  dashboard before any domain change. Claude must NOT edit live DNS or touch billing: supply the exact
  Namecheap records for Shauna to apply.

## Commits

Commit as Shauna Arnold <8376913+shaunadigital@users.noreply.github.com>, never as Claude, and never add Co-Authored-By or "Generated with" lines. Before every push, check `git log -1 --format='%an'`. `.claude/settings.json` sets this automatically.
