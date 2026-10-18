# HANDOFF: Portfolio (overwrite each session; keep it short)
updated 2026-10-18 (all 4 case studies on the template; old /work/[slug] page removed)

## Hosting
- THIS repo = shauna.dev (GitHub `shaunagits/shauna.dev`, private; Netlify "byshauna"). Push to `main` =
  prod deploy. Default is to ship finished, checked work (Shauna, 2026-10-11).
- shauna.digital is a separate repo (`shaunagits/shauna.digital`, Netlify "shauna-digital").
- The Mac copy lives at ~/Desktop/claudecode/shauna.digital/portfolio (NOT the empty shauna.dev folder)
  and is behind GitHub: `git pull` before working there. It could not pull from the cloud session.

## The split (decided 2026-10-18, DECISIONS)
- shauna.digital = every project page (clients). As of today: rescue, outreach, recruiting, PetReady,
  Mini Games (a section per game), client portals, Hawaiʻi Local Tools (311, 808 Alerts, Dog Maps, Get Local).
- shauna.dev = design-systems portfolio (hiring): 4 case studies + System page + résumé + notes, and a link
  to shauna.digital/projects for everything else.

## State (verified 2026-10-18)
- LIVE homepage = Waikīkī v3 (src/pages/index.astro + src/components/v2/WaikikiArt.astro). Painting layers in
  public/images/waikiki/. Scroll spec followed: half-speed drift, calm dial 1 to 0.15, stops when covered,
  pause button, reduced motion = still picture. Header over the painting: white signature + Menu pill.
- Tokens: roles renamed (accent, accent-text, accent-tint, accent-line) and moved to the Waikīkī palette
  site-wide. New: live, trade-wind, frond, pink-palace, rescue*, fonts hero (Boldonse) + script (Vujahday),
  type sizes hero/script/index/statement. check-ui: all 6 checks pass.
- Direction C nav icons are wired in. Footer wordmark is the script signature.
- All 4 case studies are on the template: /work/ui-checks, /work/rescue-platform, /work/outreach-app,
  /work/retail-brand-programs. Old URLs (aao-ecosystem, nike-retail, apple-retail) 301 to the new ones.
  /work/[slug].astro is deleted; projects.json is now only read by the unused old Work.astro.
- Old page not restyled: /blog (old Layout). /work -> /#work redirect stays (there is no /work page).
- The under-construction page is in git history (b019a08). _home-v2.astro is the parked v2 homepage.

## Header wordmark (2026-10-18)
- Solid header name is now System 2 (Shauna's pick): Archivo 800, caps, wdth 112, +0.04em, mark about 1.5x cap
  height (26px desktop, 22px phone). Archivo's Google Fonts link now loads wdth 100..125 and wght 400..800.
- Unchanged on purpose: the white script signature over the Waikīkī painting and the footer signature (asked
  Shauna whether they should switch too). Logo files: content-planning/substack/branding/systems/.

## Case study template (built 2026-10-18)
- `src/components/v2/case/`: CaseStudy (frame: Intro, Hero slot, Results, Next) + CaseSection and the
  picked blocks NumberedList, CodeRuns (Term), Annotated, Decisions, A11yStrip. Canvas boards
  Case-study-template (+ -phone), right of Waikiki-project. /work/ui-checks is the first page on it.
- Homepage Selected Work: 01 UI Checks, 02 Rescue platform, 03 Outreach app, 04 Retail Brand Programs.
- Retired 2026-10-18: /work/gradient, /work/client-portal, /work/launchkit (301 to shauna.digital).

## Next (in order)
1. DONE 2026-10-18: Rescue, Outreach, Retail on the template. Rescue audit re-measured with
   faf-app/scripts/ui-audit.sh (68c8d5d): hex 304 -> 80, inline styles 1,901 -> 774, fontSize 679 -> 184,
   ghost tokens 0. NOTE: the script reports 148 ghost classes because ghost-classes.py only reads
   design-system.css/index.css/App.css; the ds-apx-* classes live in src/styles/admin-applications.css.
   Counting every css file gives 4. Fix belongs in faf-app (not touched from here).
2. Delete the old system (Layout.astro, global.css, Work.astro, ProjectFrame, projects.json) once /blog moves.
3. Move /blog onto LayoutV2 and extend check:ui to every page. 4. "Ship fast" dates: UI Checks Oct 6;
   foster restyle 7 rounds on Sep 24, 11:41 to 14:17 HST (faf FOSTER-DESIGN-STATE.md); Token Morph Oct 17-18.
5. Expressive layer section; Token Morph post generator; Paint a theme.

## Open questions for Shauna
- CLAUDE.md still says old case studies generate from /work/[slug] + projects.json and lists the v2
  pages; needs her OK to update (asked 2026-10-18).
- PetReady: decided to keep Outreach as 03; PetReady's token cleanup (~900 hard-coded colours in 30
  files) can become a section of UI Checks once done.

## Flags
- Headless Chromium (no GPU) cannot keep up with the painting's filters at full rate; the frame governor
  steps it down. Real browsers were not checked from the cloud session: look at it on the Mac and a phone.
- No em/en dashes in customer-facing copy. Title Case on buttons. Fonts are Google Fonts (CSP allows them).
