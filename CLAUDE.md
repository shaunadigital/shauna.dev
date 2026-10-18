# CLAUDE.md — Shauna.Digital Portfolio (Astro)

Durable rules for this repo. Edit only with Shauna's approval.

## Start here (new session, read in this order)
1. HANDOFF.md — current state + what's open. Always read first.
2. This file (CLAUDE.md) — durable design/structure/deploy rules.
3. DECISIONS.md — the reasoning behind locked choices (don't re-litigate these).
4. DEPLOY.md — how to ship (Netlify auto-deploys on push to `main`; default is to ship (Shauna, 2026-10-11): push finished, checked work to `main`; a push IS a prod deploy; hold only when Shauna says to).
Recalled memories (Netlify account, Formspree, hosting topology, working style) load automatically.

## What this is
Live at **shauna.dev**, the personal portfolio (since 2026-10-07). shauna.digital is a
separate business site in ../shauna-digital with its own Netlify project; it is not this repo. The
link-in-bio page lives here too, at `src/pages/links.astro` + `src/data/links.json`.
Astro static site. Goal: personal brand
+ a lasting record of work first; freelance/FTE second. The work is the hero.

## Design system (source of truth: src/styles/global.css :root)
- Palette is STRICTLY black + white + one teal accent (plus shades of those).
  White paper (--paper #FFFFFF), black ink (--ink #0B1416 — a hue-shifted near-black,
  NOT pure #000000), grey --ink-soft for muted text.
  Change the theme from the :root token block only — everything references it.
- ONE accent used sparingly: --primary / --accent = #2C8C99 (teal).
  Dark bands (About, Footer, case-study next-project) use --primary-deep = black.
- Text on the accent fill uses --on-accent (WHITE) — the accent is dark enough for it.
- Two teal shades, on purpose: --primary (#2C8C99) for fills, underlines and large text;
  --accent-ink (#1F6A75) for SMALL teal text on white. #2C8C99 on white is only 3.95:1
  and fails AA at small sizes; --accent-ink is 6.2:1. Don't use --primary for small labels.
- Type: Fraunces (display), Inter (body), JetBrains Mono (labels/meta). Sentence case.
- Logo: the "S" logomark (src/components/LogoS.astro) in the nav, teal at rest. Same
  artwork as the favicon (public/favicon.svg), but viewBox-trimmed to its ink bounds
  (1237x1185+136+166 of a 1500x1500 canvas — the raw file is ~20% padding, so a CSS
  height on it would lie) and fill="currentColor" instead of a hardcoded #2C8C99, so it
  inherits .nav-logo's colour and flips to white on the teal footer bar for free.
  NOTE: the svg is rendered by a child component, so it never receives Nav.astro's scope
  attribute — its size rule MUST be `:global(.nav-mark)` or it silently computes to
  height:0 and the logo disappears.
  The "Shauna." wordmark (black/white with a teal accent period) is retained in the
  FOOTER — it's where the full name now lives.
- The nav mark carries no name, so the hero reintroduces it: the eyebrow reads
  "Hi, I'm Shauna · Product designer + developer" (role wrapped in .nb so it wraps as a
  unit on phones). Set 2026-09-29.
- Buttons: all three share one "offset shape" gesture — outlined pill at rest with a solid
  shape of the SAME silhouette offset up-right behind it; on hover/focus the shape slides
  home and the button takes that fill. The shape is a zero-blur box-shadow, NOT a
  pseudo-element — it inherits border-radius so it can never drift from the button. Offset
  is --btn-offset (7px page, 5px nav). They differ only by shape colour:
    .btn-primary  — TEAL shape → fills teal, white label.
    .btn (2nd'ry) — INK shape → fills ink, white label. Ink (not teal) so the accent stays
      exclusive to the primary and the two don't compete side by side. (An earlier hollow
      teal ring was dropped — it needed a --paper knockout that only worked on white.)
    .nav-cta      — uses the primary treatment; on the teal footer bar its shape swaps
      teal→ink and the label knockout follows the bar colour, so it stays visible.
- Nav: translucent white by default; swaps to a teal bar with white logo/links (and the CTA
  inverted to a white pill) once you reach the FOOTER. Keyed to the footer coming into view,
  not to overlapping a dark section — the nav is fixed to the top and a short desktop footer
  never physically reaches it. Do not re-add mid-page flips; Shauna rejected that.
- Motion: respect prefers-reduced-motion (global.css already guards it).

## Structure / conventions
- Homepage sections are components: Nav, Hero, Work, About, ServiceCards, Contact, Footer.
- Hero (Shauna's copy, 2026-09-29): H1 "I design software people can trust, and I build it
  too." WITH a trailing period; "build" keeps the accent em + animated underline. Two
  subhead paragraphs (.hero-subhead, then .hero-subhead--2). CTAs: "See My Work" (primary,
  #work) then "Work With Me" (secondary, #contact). Her draft had em dashes; they were
  swapped for commas (no em dashes in customer-facing copy).
- Work is DATA-DRIVEN from src/data/projects.json. Each project has an id, frame, tint,
  role/timeline/scope, problem/whatIDid/outcome, stats, tools.
- Media treatments live in ONE place: src/components/ProjectFrame.astro. Both the homepage
  card (ProjectCard) and the case-study hero (work/[slug].astro) render it, so the two can
  never show different screenshots. Add treatments there, not in either consumer.
  frame = "browser" | "photo" | "combo" | "triptych":
    browser  — single image in browser chrome (uses `image`)
    photo    — single framed image (uses `image`)
    combo    — website in browser chrome + overlapping phone (`laptopImage` + `phoneImage`)
    triptych — three phones, centre raised (`phoneImages` array; empty slots render
               "screen N" placeholders, ready for screenshots)
- Case studies generate from src/pages/work/[slug].astro (one page per project).
  To add a project: add a JSON entry — the card AND case-study page appear automatically.
- Elements that carry .container must NOT use the `padding` shorthand — its 0 inline values
  override .container's horizontal padding (Astro scoped selectors outrank .container) and
  the content goes flush to the viewport edge. Use padding-block / padding-top instead.
- /card (src/pages/card.astro + src/data/card.json) is the business card's QR target and is
  PRINTED: the route must never move. It mirrors the card in card font set B (Funnel Display /
  Archivo / Space Grotesk, loaded on that page only). card.json also builds /shauna-arnold.vcf.
  Change card copy there, and keep it identical to the printed card.
- Blog (src/content/blog + src/pages/blog) is untouched by the redesign. Keep it intact.
- Icon set: custom line icons (outline default, solid = active). Use OFFICIAL GitHub/
  LinkedIn marks in production; custom set for everything else.

## Deploy
- Netlify, auto-deploys on push to `main`. Preview via Netlify CLI before promoting.
- Repo: `shaunagits/shauna.dev` (private). Moved here on 2026-10-14 from `shaunagits/portfolio-2026`, which was deleted; history and branches came across intact.
- Netlify project is "byshauna" (id f63775ef-f653-4328-bf37-d5270d1882f2) on the PERSONAL
  account shauna.coy@gmail.com — NOT the AAO account, which has no portfolio site.
- Default is to ship: push finished, checked work to `main` unless Shauna says to hold (changed 2026-10-11; was "never without approval"). See DEPLOY.md.

## Hosting topology for shauna.digital (verified 2026-07-16 via live DNS)
- WEB hosting: Netlify (apex A -> 75.2.60.5; www CNAME -> byshauna.netlify.app; Server: Netlify).
- DNS: Namecheap (nameservers dns1/dns2.registrar-servers.com). So DNS records are edited in
  Namecheap, NOT in Netlify or DreamHost.
- EMAIL: DreamHost (MX -> mx1/mx2.dreamhost.com; SPF include:mailchannels.net). DreamHost is
  NOT serving the website — its only live role for this domain is email. Do NOT cancel the
  DreamHost piece without first confirming/migrating @shauna.digital email, or mail breaks.
- Domain registrar: likely Namecheap (registrar-servers.com nameservers) — confirm in the
  registrar dashboard before any domain change.
- PLANNED (decided 2026-07-16, not started): migrate email DreamHost -> Google Workspace.
  See HANDOFF.md "Open" for the step order. Claude must NOT edit live DNS or touch billing —
  supply the exact Namecheap records for Shauna to apply. Web hosting (Netlify) is unaffected.

## Commits

Commit as Shauna Arnold <8376913+shaunagits@users.noreply.github.com>, never as Claude, and never add Co-Authored-By or "Generated with" lines. Before every push, check `git log -1 --format='%an'`. `.claude/settings.json` sets this automatically.
