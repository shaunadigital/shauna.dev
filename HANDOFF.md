# HANDOFF: Portfolio (overwrite each session; keep it short)

## 2026-11-02 (job-search session)
- Fewer colours (Shauna): nine base colours, every role maps to one (tokens.json `$colorGroups`, enforced by scripts/tokens.mjs). Removed 10 unused art colours, accent-tint and felt merged into sand, felt-light and chrome-bar merged into the new `--wash`, plate-hover removed. WaikikiArt.astro and _home-v2.astro deleted (git history keeps them).
- Figma library: https://www.figma.com/design/UaYBadfQohgJvDGDvsVItd (Shauna's drafts, Starter plan, so Day only). Base, Color roles, Component and Art collections; text styles; Tokens page; Components page (Button, Card, Icon, Menu, Dialog, Sidebar, Chat composer); Docs page. `figma-plugin/` rebuilds Button and Card from tokens.json (not the other five yet). Plan and status: _docs/plans/2026-11-02-figma-sync-and-mcp.md.
- Blog post reframed and renamed: "Design systems now have three readers" at /blog/design-systems-three-readers/ (was "Why I design in Claude, not Figma"; old URL 301s in netlify.toml). Same UI Checks story; Figma is now framed as another reader of the same tokens, so the post works for Figma-heavy design system roles too. Homepage pin updated.
- Resume fixed: Shauna Digital 2017 to Present, AAO Vice President (src/data/resume.ts, PDF regenerated).
## 2026-11-02: Case study 02 is now "Testing a design system on Claude" (LIVE)
Shauna: the old page proved the obvious (AI needs a design system) and wouldn't impress the Anthropic Design Systems
team. New message: pages can pass every check while the product drifts; measure the whole product. Eval round 2
(eval/round2, eval/round2-summary.json, eval/tally.mjs; run on Shauna's Mac with her linked Console org's API key,
Sonnet 5.5 pinned, 240 builds, 0 errors): standard DESIGN.md 118/120 passed with 30 button and 16 field styles; final
system 120/120 with 7 and 4. Button styles grow 14 -> 30 with pages built for the standard file and stay 6-7 for the
system (the hero chart). Same vs varied wording barely mattered, so that finding was dropped (one line on the page).
Hero, results, button wall and 12-page walls read round 2; "Every rule came from a failure" uses round 1. Title,
homepage card, pins card, rescue Next, retail link and the OG image updated. Rerun: eval/round2.sh (skips finished builds).

## 2026-10-25: "Keeping AI on Brand" made easy to skim (LIVE)
Shauna: "simple and easy to read/skim." One story for the numbers: brand guidelines 0/24 and 32 button styles, first
draft 22/24 and 21, final 24/24 and 7 (the old page showed 32 -> 7 up top and "Round 1: 21" below without saying Round 1
was a first draft). "Tested on 150 pages" removed. Results row is three before/after numbers (buttons, pages passed,
small tap targets 8 -> 0). Added: a two-row button wall (32 vs 7, with a note on why 7 when the rule allows three) and
an excerpt of the real guide (with-v4 Screens rules, lightly trimmed). Cut: the Problem section and the loop diagram
(repeats); "What I changed" shows the three stages instead. Plain words (no "evals", "fresh session", "token file").
Also 2026-10-25 (Shauna approved): Rescue trimmed from 12 sections to 9 and leads with outcomes (results: Instant
applicant email, 3 apps on one system, restyle in under 3 hours; Shipped moved up to second; Problem folded into Long
story short; the audit counts merged into "Held by the build"; Messages composer section cut; plainer words). Facts and
numbers unchanged, so shauna.digital/projects/rescue-platform needs no change. Retail: the guidelines-to-today mapping
and the Now line use plain words instead of "token file", "DESIGN.md" and "checks that fail the build". Links to the
eval case now say "Keeping AI on Brand".

## 2026-10-24 session: case studies on one pattern, one phone frame, résumé fixes (ALL LIVE)
Reference: Brandon Lee's SoFi case study (brandonleedesigns.com/sofi). Every section is a small label, a sentence
heading, a line or two and one big visual, so the labels and headings alone tell the story. All four cases use it.
- **Outreach** (/work/outreach-app): hero composite, results (500+ lb, 4 visits), Long story short, In the field
  (Mar 29 2026 photos: dogs, food, a volunteer from the shoulders up; nobody from the community), Before the app
  (June paper list, names blurred), How Give changed (9 guided screens, one page Sep 30, October 3-step redesign:
  "too much for field volunteers with a line of people to serve"), The parts (6 tiles), Shipped (stills), The
  website, What I learned. Say "outreach event" or "visit", never "giveaway". Images: public/images/v2/outreach/.
- **Rescue** (/work/rescue-platform): sections cut on 10-22 are back (from 26ef8e3) with labels, plus the real foster
  app loop (public/video/rescue-app-loop.mp4, from faf/press-videos/app-loop) as the first Shipped clip. Audit numbers
  kept as is (Shauna). The Aug 19 faf audit screenshots show real applicant data: never use them.
- **Keeping AI on Brand**: labels, Long story short, the twelve-page walls in The test, one rebrand screen before and
  after (token swap), What it means as three cards. Numbers unchanged.
- **Retail**: leads with the $10M+ portfolio. Guidelines are "helped create", used by Nike and its partners at every
  Nike-branded location in North America, covering stores, digital and print; she helped run the brand coordinator
  trainings. "200 pages" is retired everywhere (homepage list, pins card, résumé). Amazon: off the case study, on
  the résumé (settled, see DECISIONS).
- **New case blocks** (src/components/v2/case/): NumberedCards, PhotoGrid, Rounds, Parts, Clips; CaseSection `eyebrow`.
  Clips shows a still until `video` is set, then loops muted with a Pause button.
- **One phone frame**: PhoneFrame.astro everywhere (homepage hover preview, rounds, clips, composer, parts), sized by
  the `device` tokens (bezel 2.4%, corner 11%, screen 8.6% of the phone's width). Rule in DESIGN.md, specimen on
  /system, and a seventh check:ui rule: a phone-sized screenshot outside PhoneFrame fails the build (thumbnails
  that crop a screen carry data-thumb). Baked images (Outreach hero) use the same numbers.
- **Résumé**: Nike lines reworded as above; education corrected (no degree): "Web Development & Design coursework,
  Portland Community College. Self-taught since, which keeps my skills current." The wrong degree came in with the
  first web résumé on Oct 7. PDF regenerated (2 pages). Other copies (LinkedIn, job-search files) may still be wrong.
- Outreach volunteer quote: tabled by Shauna. Don't raise it again unless she does.

## 2026-10-24: shauna.digital's fonts (LIVE)
- Every page except the homepage pins headline now uses DM Serif Display + LINE Seed JP (self-hosted, src/styles/fonts.css).
  The headline keeps Unbounded Light caps via `--font-pins`. /system type section and DESIGN.md updated.

## 2026-10-24: One teal (LIVE)
- Accent is now shauna.digital's deep teal #1F6A75 (was Deep End blue), with pale teal band, tints and pins felt; dusk
  accent #5FB3BF. Tokens only, plus the copy that named the blue (/system colour section, the design-system post).
  Reasoning in DECISIONS.md. The art tokens (sky, trade-wind...) are unchanged; they only feed the unused WaikikiArt.
updated 2026-10-20 night (logo lockup spec live on both sites; shauna.digital/links rebuilt) (eval + "Design Systems That AI Follows" live; shauna.digital buttons; Mac copy deleted)



## 2026-10-21 (late): "Keeping AI on Brand" rewritten in plain language (LIVE)
- Hero is the department lineup (Sales, Finance, People; brand guidelines vs a design system). Reasoning in DECISIONS.md.
- New eval data: eval/rebrand-suite (rebrand test on the 12 Harbor pages, README has results) and eval/suite-depts.
- Homepage card and pins card use dept-lineup.webp and the new line; social image redrawn from the lineup.
- Substack draft for this story: content-planning/substack/drafts/ (not linked from the site).
- Open: the brand-notes fixture still names shauna.dev, not Harbor (known caveat). Old boards (Hero-Switch, Wipe-12)
  are still on the canvas, unused.

## 2026-10-21: "Keeping AI on Brand" (LIVE)
- /work/ai-design-systems rewritten after an outside review: 2 x 2 hero (designer vs engineer wording, brand notes vs
  tested system), the button lineup counted from the saved builds, a second 2 x 2 for the form, then "My system failed
  first". New social image from the same 2 x 2. Reasoning and cuts in DECISIONS.md (2026-10-21).

## Pick up here (next session)
- New app screenshots and recordings (Shauna is improving the Outreach app first, incl. the Give button's
  "Log a food giveaway" label): swap them into all four case studies in one pass. Outreach clips: set `video` on the
  Clips items; re-cut the hero and part tiles from the new screens with the same frame numbers.
- Sources for case art: Outreach design boards in aao/aao-app/docs/designs (render without support.js), field media
  in aao/historical_AAO/Outreach-Photos; rescue design exports in faf/_docs/design, press videos in faf/press-videos.
- Anthropic application (Product Designer, Design Systems): brief is on the Mac at
  shauna.digital/_session-handoff/ANTHROPIC-BRIEF.md. Order: portfolio, then referral, then resume, then apply.
- Substack post "design systems for AI" is a Claude Doc (id d09b3d61-ebdc-48c2-82e0-5f902b100d5c, rev 25): two-wall
  header, subtitle "Writing a design system for AI is the first step. Testing it at the scale you'll use it is what
  makes it hold." Shauna posts it plus a Note this week. WHEN LIVE: swap any in-progress Substack links on shauna.dev
  (case study, blog) to the live URL.
- Design canvas for this case study: https://claude.ai/artifact/5ySkeevZVhPNdt8HMV3V29 (boards CS-Desktop and
  CS-Phone are the approved mock; Flipbook, Eval-Concept and Rebrand-Test are earlier concepts, kept).
- Re-running the eval: see eval/README.md. Runs use the Max plan from a cloud session (claude -p, sonnet,
  xargs -P 6); a round of fifty component builds takes under four minutes. Scoring needs Playwright launched with the HTTPS proxy.
- shauna.digital (other repo) shipped one pill button system on 2026-10-19 (commit 7ba15d2; its README has the rule).

## 2026-10-21 (later): Site-wide refinement pass (LIVE)
- Retired: the koa accent (koa, koa-tint, .btn--koa) and the script face + its size (Vujahday no longer loads).
  Type scale is twelve sizes again. Art tokens (sky, lagoon, palm...) stay for the unused WaikikiArt.astro.
- /system matches the live site: no painting copy, colour swatches add --live, a Pins card palette (felt, pin-shadow),
  type heading counts sizes from tokens, icon copy without koa, reduced-motion line about pins and the wave. Components:
  Button, Label + pill, Work row, Logo lockup, Decision card (the real component). Recruiting work card and tab bar gone.
- Homepage: hero lead now leads with design systems; pin strip quieter (muted Drop Again). Selected work rows: one frame
  shape for every thumbnail plus a kind label. Toolkit removed (wave line kept). Notes shows design posts only.
  About: "I'm Shauna." in the display face, new line about Nike and Apple then code with Claude (the "open to roles" line was dropped, Shauna)
- Chrome: X-ray is icon-only in the header bar (label in the menu); dusk switch no longer shows a filled tile;
  footer drops "How This Site Is Checked", copyright reads Shauna Arnold. Résumé: Work With Me is a text link.
- Case studies: an "On this page" bar under the header on desktop (built from section headings, current one
  marked, thin progress line). Blog posts: h2 in Unbounded Medium, sentence case.

## 2026-10-21: Case studies restructured for the Anthropic application (LIVE)
- Order is now 01 Rescue platform, 02 Keeping AI on Brand (renamed 2026-10-21; was Design Systems That AI Follows), 03 Retail Brand Programs, 04 Outreach app
  (homepage list, case numbers and next links). Real product first, then the eval that tests it.
- Eval moved to /work/ai-design-systems (301 from /work/ui-checks). Its site-checks sections (Six rules, Two calls,
  a11y strip) are gone; the two calls now sit under the checks on /system. Footer "How This Site Is Checked" -> /system/#checks.
- Rescue: client named (Fur Angel Foundation, Shauna OK). Hero stats are system-first (304 -> 80, 7 rounds, instant
  applicant email). New section "Written for Claude, held by the build" (faf CLAUDE.md rules, pre-commit hook, drift
  count). Restyle merged into the tokens section.
- Outreach: Aloha Animal Outreach named, board member + works outreach days, store folded into the site caption,
  tag Maps -> Field research, "2 grants" now reads as 2 grant applications.
- Template: facts always Role / When / Where / Status; decision cards numbered "Call 01" (no "Chosen" pill), one
  shadow colour; art labels Chosen / Not chosen; résumé link moved under the next-case link; per-page social images
  in public/images/og/ (LayoutV2 `image` prop).
- shauna.digital keeps the rescue unnamed on purpose (Shauna, 2026-10-21); CLAUDE.md updated with her OK.
- Rescue: new section "One composer for every conversation" (screen rendered from faf _docs/design
  FAF-Foster-GalaRefresh.EXPORT-2026-10-05/GalaVetChat, logos recoloured, demo data).
- Outreach stats from Shauna: 500+ lbs of food a month, 2 grants awarded in 2026 (no amounts on the site),
  3 volunteers logging about 4 visits a month. Status "Foster app in pilot" stays (pilot is starting).

## 2026-10-21: Résumé fonts, two-weight logo (LIVE)
- /resume + PDF: DM Serif Display + LINE Seed JP (src/styles/resume-fonts.css, files in public/fonts/, copies of shauna.digital's). Re-run `NODE_PATH=/opt/npm-tools/node_modules npm run resume:pdf` after any résumé change.
- Logo: SHAUNA ExtraBold, ARNOLD Regular (.wordmark-2). shauna.digital matches in LINE Seed JP.

## 2026-10-21: Pins pop out across the card (LIVE)
- PinsHero launch(): on desktop pins pop from the widest open column between the headline words (popL/popR from measure()) at four heights in turn (popN), top band to 60% down. About a quarter of the floor slots sit under the left words; those pins still come in low from the left (a word is a roof). Phones unchanged.

## 2026-10-20 (night): Logo lockup, one spec on both sites (LIVE)
- Brand review by a separate agent (critique, three options rendered, naming). Shauna picked option B and kept two names.
- Spec (tokens.json "wordmark", emitted as --wordmark-*): S 1.32em of the name size, gap 0.4em, no offset, minimum name
  14px, clear space 0.5em. `.lockup` / `.lockup-s` in v2.css; header (18px, 16 on phones) and footer (28px) use them and
  set only size and colour. Was: header S 26px / gap 10px, footer S 1.08em / gap 0.45em.
- New colour token mark-on-deep #9CC3EA (footer S; no dusk override, the footer is dark in both themes; it was
  accent-line, which turns dark blue at dusk).
- shauna.digital got the same spec (Lockup.astro), its period pulled in and teal, and a lighter footer S (#5FB3BF).

## 2026-10-20 (later): New homepage (LIVE)
- Built from canvas CRouzXr7KHiGQ6yNnwELaD, page "shauna.dev homepage · live vs new", board "NEW · THE FULL PAGE" (Shauna approved).
- Hero: the enamel pins (src/components/v2/PinsHero.astro, ported from shauna.digital's HeroGlass onto this site's tokens).
  Zigzag headline "Product / designer + / developer." Pins are case studies, notes and projects (src/data/pins.ts, two pins
  each, contact pins open "Say hello"). Art in public/images/pins/ (copied from shauna.digital, drawn by its scripts/pins).
  The SiteHeader sits inside the top of the card (over mode: logo, X-ray, theme, Work With Me, Menu), lined up with
  the card's inner edge, and becomes the full solid bar once the card scrolls away (Shauna, 2026-10-20).
  The Toolkit wave line repeats the tool list and drifts left along the path (still for reduced motion).
- New tokens: color felt-light, felt, felt-deep, pin-shadow (dusk overrides), contrast pairs on felt, and type "pins"
  (the headline only). matter-js added as a dependency.
- Sections: intro removed (its statement is the hero lead); Selected work rows have a tall thumbnail (phone screens for
  rescue and outreach) and one real result each, hover preview kept; Toolkit is a short list (cards and icons gone);
  the black marquee is now a wave line (SVG textPath); Notes is a quiet list of the 3 latest posts; About unchanged.
- The Waikīkī painting homepage is in git history; WaikikiArt.astro and its images remain unused for now.
- CLAUDE.md updated for the new homepage and header (Shauna OK'd, 2026-10-20).
- /work/composer deleted (orphaned; Shauna, 2026-10-20). Composer.astro removed; /work/composer 301s to /#work.

## 2026-10-20: "Design Systems That AI Follows" (LIVE)
- /work/ui-checks rewritten as "Design Systems That AI Follows" (URL kept). Story: many teams using AI on one
  product drift apart; brand notes vs a standard DESIGN.md vs my tested system, on a 12-screen app (Harbor),
  built by fresh Claude sessions with four teams' wording. Numbers read from eval/results.json (`suite`):
  brand notes 0/24 screens, 32 button styles; standard 22/24, 16; my system v4 24/24, 7 buttons, 2 field styles.
- Sections: One product not fifty, It started with one card, The test, What happened (3-way wall toggle),
  Testing found the gaps, Why it matters to a large team, How it works, then Six rules, Two calls, A11y, rescue link.
- Homepage row 01, retail next link, resume text and PDF renamed to match. Blog post link text updated.
- eval/ now holds the suite runs (suite-teams, suite-same-wording), fixtures with-v3/with-v4/open-spec, screens.json,
  teams.json, inventory.mjs. 72 screens total.

## 2026-10-19: UI Checks eval (LIVE)
- New: `eval/` at the repo root. 300 real Claude Code sessions (Sonnet 5.5, --safe-mode, clean folder each), scored by
  `eval/score.mjs` against DESIGN.md. Controlled run (`eval/runs/`, same copy for every build): brand notes only 4/50,
  DESIGN.md v1 + tokens 40/50 (all 10 failures = sidebar chat titles vs the Title Case rule), v2 with one new rule 50/50.
  Method, results, cost: `eval/README.md`. Numbers on the page come from `eval/results.json`.
- /work/ui-checks: the Token Morph section is gone. New sections: "Then I ran it 150 times." (table + overlay toggle of
  10 stacked builds per component), "The sidebar found a gap in my rules." (the v2 rule), "Then I changed the brand."
  (real rebrand test: token values swapped on real builds; images in public/images/v2/eval/). Third result: 50/50.
- /lab/token-morph is no longer linked from the case study (kept live, unfeatured, until the generator is rebuilt).
- DONE (Shauna OK): the v2 rule is in the live DESIGN.md (Buttons) and check:ui skips `[data-user-content]`.
- v3 run DONE: `eval/fixtures/with-v3/DESIGN.md` adds a Components section (card 400, dialog 480, menu 240, sidebar
  280x640, composer 720; spacing in tokens). 50/50 passed and size spread fell to near zero (eval/README.md). The page
  now has a third overlay state, "Plus Component Specs", and a System v3 column.
- DONE (Shauna OK 2026-10-19): live DESIGN.md has a short Components rule (spec every shared component before Claude
  builds it) pointing to the v3 fixture as worked examples. The five specs themselves stay in the fixture, since the
  site has no dialog, sidebar or chat composer.
- Phones (2026-10-19): the overlay and rebrand toggles stick under the header while the pictures scroll, short
  labels on phones (`.lg`/`.sm` spans), rebrand cards side by side, table fits at 320px. Token Morph lab pages: the
  Generate button floats at the bottom on phones (copy this back to design-systems/token-demo if editing there).
- CaseSection: `.csx-head, .csx-body { min-width: 0; }` so wide blocks (the eval table) can scroll inside on phones.

## Hosting
- THIS repo = shauna.dev (GitHub `shaunadigital/shauna.dev`, private; Netlify "byshauna"). Push to `main` =
  prod deploy. Default is to ship finished, checked work (Shauna, 2026-10-11).
- shauna.digital is a separate repo (`shaunadigital/shauna.digital`, Netlify "shauna-digital").
- No Mac copy since 2026-10-19 (deleted; everything was on GitHub). Work from a fresh clone of shaunadigital/shauna.dev.
  On 2026-10-18 it was at 1b37efc, many commits behind GitHub, with an UNCOMMITTED edit to HANDOFF.md, so
  a plain pull will stop. Keep GitHub's version: `cd ~/Desktop/claudecode/shauna.digital/portfolio && git
  stash && git pull` (the stash keeps the old local edit, in case it is wanted).

## The split (decided 2026-10-18, DECISIONS)
- shauna.digital = every project page (clients). shauna.dev = design-systems portfolio (hiring): 4 case
  studies + System page + résumé + notes, and a link to shauna.digital/projects for everything else.

## State (verified 2026-10-18: build + check:ui pass on 8 pages; live URLs and redirects checked)
- Homepage = Waikīkī v3 (src/pages/index.astro + src/components/v2/WaikikiArt.astro). Selected Work:
  01 UI Checks, 02 Rescue platform, 03 Outreach app, 04 Retail Brand Programs.
- Scroll fix (live, f01ee14): the painting holds its pose while you scroll and resumes 160ms after (its
  own clock pauses, so nothing jumps). The half-speed drift is a CSS scroll-driven animation on .wk-art
  (JS sets a transform where unsupported: Safari before 26, Firefox). Measured in headless Chromium,
  scrolling the top: live before 217ms median frame on desktop, after 16.7ms (60 fps), phone the same.
  Method in _docs/findings/2026-10-18-homepage-scroll.md.
- Case study template: `src/components/v2/case/` (CaseStudy frame + CaseSection + blocks NumberedList,
  CodeRuns/Term, Annotated (new `narrow` option for phone screenshots), Decisions (new optional `art`),
  A11yStrip). Pages: /work/ui-checks, /work/rescue-platform, /work/outreach-app, /work/retail-brand-programs.
  Old URLs aao-ecosystem, nike-retail, apple-retail 301 to the new ones; /work/[slug].astro is deleted.
- Rescue audit re-measured 2026-10-18 with faf-app/scripts/ui-audit.sh (faf-app 68c8d5d), baseline from
  faf/UI-AUDIT.md: hex 304 -> 80, inline styles 1,901 -> 774, fontSize 679 -> 184, ghost tokens 0.
- Wordmark: System 2 (Archivo 800 caps, wdth 112; S mark 1.32em since 2026-10-20, see the lockup note above) everywhere: solid header,
  header over the painting (white, small shadow) and footer (mark in accent-line). The script signatures
  there were retired 2026-10-18 (Shauna). Vujahday Script remains only in the About heading ("I'm Shauna.")
  and the "Notes from Waikīkī" line on the homepage.
- Every page is v2 now (23 pages, all in check:ui). The old system is deleted. LogoS is SHARED (v2 header and footer).
  Blog components: src/components/blog/ (BlogTable, BlogCallout, Callout, Checklist, ProcessSteps, TLDRBox).
- Tokens: letter-spacing scale (`--tracking-*`) and `.wordmark` (System 2) come from tokens.json; check:ui
  rejects raw letter-spacing. /work -> /#work 302 stays (there is no /work page).
- shauna.digital is tokenized too (its own tokens/tokens.json, generator and check-ui; see its README).

- Rescue platform synced with shauna.digital/projects/rescue-platform (2026-10-18): same facts, numbers, phone
  screens and cross-links. Case study art and token table use the app's real purple (faf-app design-system.css,
  Sep 24 foster redesign values); its art uses --card and --on-ink so it reads at dusk. The facts and screens
  are shared: change both pages together. Writing is in the header and footer; the design-system post is rewritten.

- Token Morph (/lab/token-morph) now has a section in the UI Checks case study (three real generations
  and a Try the Demo button). The demo can't be embedded live: the site's headers deny framing.

- Token Morph (2026-10-18 late): the post generator is now /lab/token-morph/ and the screen demo moved to
  /lab/token-morph/screens/ (each links to the other). Composer case study: "Seven states" line now explains
  that Attaching shows as file chips (the top-bar label has six states).

- Blog (2026-10-18 night): 3 posts here; the 8 business explainers live on shauna.digital/blog; old URLs 301 (DECISIONS).

- Buttons (2026-10-20, Shauna: "pills read as generic"): pills retired. .btn is a soft-corner rectangle
  (--radius-sm) with the same-shape offset shadow, one per area; every second action is .btn--text (underlined
  text link). Menu in the homepage header and Drop Again are plain text. X-ray and theme toggles use radius-sm.
  Shipped and live. DESIGN.md Buttons section updated. Tags/labels (e.g. case study chips) are still pills.
  CLAUDE.md header note fixed (approved). shauna.digital got the same change the same night (shipped).

## Next (in order)
0. Later, from the cross-site list: the government paperwork, CW Associates outreach. (The /links revamp shipped
   2026-10-20; see the shauna.digital README.)
1. Look at the homepage scroll on the Mac and a phone (real GPUs; the cloud test browser has none).
3. Expressive layer section; Paint a theme. (Token Morph post generator shipped 2026-10-18.)
- faf-app (not this repo): ghost-classes.py only reads design-system.css, index.css and App.css, so it
  reports 148 ghost classes; counting every css file gives 4. Worth fixing in that repo's own session.

## Open questions for Shauna
- None open. (The old "Try the Demo" question went away with the rewrite: the case study no longer links Token Morph.)

## Decided this session (details in DECISIONS)
- Rescue status stays "Live. Foster app in pilot." Outreach screen notes (sync pill, follow-up count) OK
  for now. CLAUDE.md case study lines updated with approval.

## Flags
- No em/en dashes in customer-facing copy. Title Case on buttons. Fonts are Google Fonts (CSP allows them).
- Never `pkill -f` from the cloud shell: the pattern matches the shell's own command and kills it (exit 144).

- Wordmark follow-up (2026-10-18, second session): the blog footer (old Footer.astro) uses the caps lockup (Layout.astro loads Archivo 800 wdth), and the homepage "I'm Shauna." and "Notes from Waikīkī" use the caps style instead of the script. Branch logo-system-2-footers is retired.
