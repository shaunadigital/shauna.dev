# HANDOFF: Portfolio (overwrite each session; keep it short)
updated 2026-10-18, end of session (4 case studies on the template; smooth scroll at the top of the homepage)

## Hosting
- THIS repo = shauna.dev (GitHub `shaunagits/shauna.dev`, private; Netlify "byshauna"). Push to `main` =
  prod deploy. Default is to ship finished, checked work (Shauna, 2026-10-11).
- shauna.digital is a separate repo (`shaunagits/shauna.digital`, Netlify "shauna-digital").
- The Mac copy lives at ~/Desktop/claudecode/shauna.digital/portfolio (NOT the empty shauna.dev folder).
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
- Wordmark: System 2 (Archivo 800 caps, wdth 112, S mark about 1.5x cap height) everywhere: solid header,
  header over the painting (white, small shadow) and footer (mark in accent-line). The script signatures
  there were retired 2026-10-18 (Shauna). Vujahday Script remains only in the About heading ("I'm Shauna.")
  and the "Notes from Waikīkī" line on the homepage.
- Old system still used only by /blog (Layout.astro, global.css, Nav, Footer). Work.astro, ProjectCard,
  ProjectFrame and projects.json are unused. LogoS is SHARED: the v2 SiteHeader uses it, keep it. /work -> /#work 302 stays (there is no /work page).

## Next (in order)
1. Move /blog (index + [slug]) onto LayoutV2 and add both to check:ui, so the checks cover every page.
2. Then delete the old system: Layout.astro, global.css, Nav, Footer, Work, ProjectCard, ProjectFrame,
   projects.json, and the old homepage parts (About, Hero, Contact, Services, ServiceCards) if nothing
   imports them. Keep LogoS (v2 header). Keep BlogCallout and BlogTable (wordpress-vs-custom-build.mdx uses them).
3. Look at the homepage scroll on the Mac and a phone (real GPUs; the cloud test browser has none).
4. Token Morph (Oct 17-18): no page mentions it yet; place its ship date when it gets a section.
5. Expressive layer section; Token Morph post generator; Paint a theme.
- faf-app (not this repo): ghost-classes.py only reads design-system.css, index.css and App.css, so it
  reports 148 ghost classes; counting every css file gives 4. Worth fixing in that repo's own session.

## Open questions for Shauna
- None open.

## Decided this session (details in DECISIONS)
- Rescue status stays "Live. Foster app in pilot." Outreach screen notes (sync pill, follow-up count) OK
  for now. CLAUDE.md case study lines updated with approval.

## Flags
- No em/en dashes in customer-facing copy. Title Case on buttons. Fonts are Google Fonts (CSP allows them).
- Never `pkill -f` from the cloud shell: the pattern matches the shell's own command and kills it (exit 144).

- Wordmark follow-up (2026-10-18, second session): the blog footer (old Footer.astro) uses the caps lockup (Layout.astro loads Archivo 800 wdth), and the homepage "I'm Shauna." and "Notes from Waikīkī" use the caps style instead of the script. Branch logo-system-2-footers is retired.
