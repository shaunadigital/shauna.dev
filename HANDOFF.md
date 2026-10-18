# HANDOFF: Portfolio (overwrite each session; keep it short)
updated 2026-10-18 (Waikīkī homepage built and shipped; two-site split decided)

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
- Selected Work rows: 01 Rescue platform (/work/rescue-platform/, the blocks template), 02 This site's
  system (/system/), 03 Outreach app and 04 Retail Brand Programs (both still the OLD /work/[slug] design).
- Old pages not restyled: /blog (old Layout), /work/[slug] case studies. /work -> /#work redirect stays.
- The under-construction page is in git history (b019a08). _home-v2.astro is the parked v2 homepage.

## Next (in order)
1. Case study 02 "This site's system" as a case study page (tokens, icon sets, UI checks, token morph demo,
   the Claude rules), on the Case-blocks template in the Waikīkī look.
2. Case studies 03 and 04 on the same template (Outreach or PetReady, see open question; Retail Brand
   Programs needs Shauna's Nike/Apple images, role, years).
3. Restyle /blog and the post page in the Waikīkī look (Waikiki-post board).
4. Paint a theme (DECISIONS 2026-10-07). 5. 808alerts/TMK notes from the old queue still apply.

## Open questions for Shauna
- PetReady as case study 03 instead of Outreach? (It needs a token cleanup first: ~900 hard-coded colours
  in 30 files of the PetReady repo; that cleanup would be the case study.)
- Toolkit card "Supabase · Used in Rescue, Outreach" is from the board; confirm it is true.
- CLAUDE.md still describes the old teal palette and Fraunces/Inter. It says edit only with Shauna's OK.

## Flags
- Headless Chromium (no GPU) cannot keep up with the painting's filters at full rate; the frame governor
  steps it down. Real browsers were not checked from the cloud session: look at it on the Mac and a phone.
- No em/en dashes in customer-facing copy. Title Case on buttons. Fonts are Google Fonts (CSP allows them).
