# HANDOFF: Portfolio (overwrite each session; keep it short)
updated 2026-10-11 (design session: project detail template on the canvas, no code changes)

## Hosting (since 2026-10-07)
- THIS repo = shauna.dev only (Netlify "byshauna"). Push to `main` = prod deploy. Default is to ship finished, checked work (Shauna, 2026-10-11).
- shauna.digital is a separate repo `../shauna-digital` (Netlify "shauna-digital"): home, services, results,
  stories, about, contact, /links, /card. Edits to links/card here do NOT reach shauna.digital.
- shauna.digital/work/* 301s to shauna.dev. No blog on shauna.digital; old posts stay here.

## State (verified 2026-10-11)
- main and redesign-v2 are the same commit and both pushed (2026-10-11: origin/main merged into
  redesign-v2, then main fast-forwarded). Site code is unchanged, so LIVE is still: Dusk theme (day/dusk
  switch), composer demo, Hawaiʻi 311 card, header fix. Direction C icon SVGs are in design/, not wired in.
- Git housekeeping done 2026-10-11 (stale maintenance locks and tmp_obj files removed).
- check-ui: all 6 checks pass on source (re-run 2026-10-11). Its dist/ step needs a build, which fails in the Cowork VM
  (rollup linux module); run on the Mac: `cd ~/Desktop/claudecode/shauna.digital/portfolio && npm run build`
- Still TEMPORARY in netlify.toml: /work and /work/ -> /#work. Other case studies are the OLD design.

## NEW: /lab/token-morph (live 2026-10-18)
Token Morph Demo: one mini hero + one design system card that morph between generated design systems.
Static page at public/lab/token-morph/index.html (not an Astro page; no data-system="v2", so check-ui skips it).
Source of truth is ../design-systems/token-demo/index.html; copy changes here, then push. Not linked from
the site yet (Shauna: likely a homepage feature or teaser after the Waikīkī relaunch). Used by the Substack post.

## NEW: Waikīkī homepage (designed, NOT built)
Design file: https://claude.ai/artifact/CRouzXr7KHiGQ6yNnwELaD, its own page "Waikīkī homepage" (the canvas
now opens on it; moved there 2026-10-09): desktop board, phone board, SCROLL BEHAVIOUR spec board, and the
Direction C nav icons board, plus a status sticky. Earlier homepage rounds stay on the "shauna.dev" page.
The boards are the spec; their current Tweak defaults are the chosen settings. Summary:
- Hero = Shauna's own Waikīkī painting (hers, OK to use), animated in layers: inpainted base, water
  ripple (SVG feTurbulence), 4 boats (drift/bob/rock), palm crown (sway + displacement bend + flutter).
  Pause button; reduced motion = still image. Painting runs past the fold, ends in a torn paper edge.
- Scroll (decided 2026-10-07): painting scrolls at HALF speed (transform, rAF) while the page slides over
  it, and the wind/boats/ripple settle from 100% to 15%; all animation pauses once covered. Full rules on
  the spec board.
- Header transparent over the painting; white name/logo with a tight shadow; Direction C nav icons.
- 4 paint chips on the torn edge = links: Deep End #0263AC -> Work, Trade Wind Blue #5193CF -> System,
  Coconut Frond #25461D -> About, Pink Palace #F3B2B5 -> Résumé. Hover lifts the chip and floods its colour.
- Palette "one accent + one": accent #0263AC, bands #EEF4FA, ink #0B1416 for pKoa/footer, #E26D7E only as
  "live" dots. Background white.
- Type: hero + intro headline Boldonse; headings Cal Sans; "Shauna" in Vujahday Script (About heading and
  footer wordmark). Body unchanged.
- Intro headline: "I love designing and building software, especially the systems that make products work
  better and feel more considered." Paragraph: "Recent work includes software for an animal rescue,
  mobile-first field tools, and AI-augmented workflows, building on a decade of retail brand marketing
  work for Nike and Apple." (Highlighter layout.)
- Selected work: rescue platform is the featured full-width first card; the separate "Three apps, one
  design language" lead section is REMOVED (folded in). Sections numbered 01 to 04.
- Phone board is capped at 8000px by the canvas, so its footer is clipped; footer = desktop footer.
- Nav icons, Direction C: design/icons-direction-c/ (SVG, currentColor). They replace the same-named
  entries in src/data/icons-v2.json when this ships.

## NEW: Project detail template (designed, NOT built; 2026-10-11)
One simple, image-led page for EVERY project (replaces the long story-style case study). Little text, lots
of image slots, so Shauna can maintain it per project. Design file: same canvas.
- Waikīkī page: `Project-detail` + `Project-detail-phone`, grey WIREFRAME (layout only), right of the
  homepage boards. Blue dashed tags are template notes, not page content.
- shauna.digital page: `Project-detail-digital` + `Project-detail-digital-phone`, same layout in that site's
  style (header, footer, fonts and accent Tweaks copied from Story-rescue), at the bottom under /card.
  Placeholder images and text kept on purpose.
- Order: back link, title, one-line summary. HERO = device group on a full-width grey band (Tweak:
  Browser + phone (default), Browser + tablet, Three phones); screens kept small to protect client data.
  Facts row Role, Type, Year, Tools. Challenge + Solution, 1 to 2 sentences each. Phone mockups (1 to 3).
  In situ (1 full + 2 half, or 1). Screens (2, 4 or 6, one caption each). Next project. Footer
  (.digital also keeps the "Have a problem like this?" CTA).
- Plan: refine the layout in the wireframe; restyle to Waikīkī only if that direction goes live.
- Old long case study boards (Case-rescue, Case-blocks on the "shauna.dev" page) are reference only now.
- Answered 2026-10-11: (a) it REPLACES the .digital "Project story page" (Story-rescue boards are marked
  superseded on the canvas). (b) Phone mockups is OPTIONAL, skipped when the hero is Three phones (tagged
  on all 4 boards). (c) Image slot sizes stay; Shauna handles client-data protection in the images herself.

## Queued: "Paint a theme" (approved 2026-10-07)
Curated gallery of Shauna's paintings that re-themes the whole site. Step 0 (Dusk) is live. Remaining
plan is in DECISIONS 2026-10-07. Needs Shauna's paintings (ask where they are).

## Next (in order; as of 2026-10-11)
1. Drop one real project's images into the template to test the slot counts; then build it (both sites:
   .dev case studies and the .digital Results stories, replacing the story page).
2. Build the Waikīkī homepage on a preview branch. Shauna 2026-10-11: "not yet". Hold.
3. Paint a theme (above). 4. Rebuild case studies on the new project detail template, then drop the
   /work redirect.
5. 808alerts.com card + résumé line (read ../808-alert/CLAUDE.md). TMK Reports OFF until Shauna says fixed.
6. Collaboration section: drafted, ON HOLD. 7. Optional Hawaiʻi 311 case study (no 62% finding).
8. Client portal off app.threadhawaii.com (own task). AEO-PLAN-2026-09-17.md untracked, unstarted.

## Done, for reference
- Business card: LOCKED, at the printer (v2, QR -> https://shauna.digital/card, which must never move).
- Email (hello@shauna.digital, Google Workspace): SPF/DKIM/DMARC pass, signatures in Gmail, Apple Mail,
  iPhone. Later: DMARC p=none -> quarantine after ~2 clean weeks; drop DreamHost once it goes.
- Lock-screen contact QR opens https://shauna.digital/shauna-arnold.vcf (contact with photo).

## Flags
- faf session: shauna.digital DNS has TWO CNAMEs for `faf-app`; keep the one Vercel asks for. Not touched.
- No em/en dashes in customer-facing copy. Title case on buttons. CSP: fonts.googleapis/gstatic
  (Boldonse, Cal Sans, Vujahday Script are Google Fonts: fine under the current CSP).
- Git in the Cowork VM needs delete permission on the folder or it strands .lock files.
