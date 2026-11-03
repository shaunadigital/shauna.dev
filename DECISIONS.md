# DECISIONS.md — Portfolio Redesign

Locked reasoning. Append new decisions; don't rewrite history.

## 2026-10-24: Amazon stays on the résumé (Shauna)
- The Apple line on the résumé keeps Amazon ("Apple Stores, Target, Best Buy, and Amazon"). It stays off the Retail case
  study (2026-10-22). Settled; don't ask again.

## 2026-10-24: Rescue on the SoFi pattern (Shauna)
- Rescue is second on the new pattern, after Outreach. This reverses the 2026-10-22 cut to two visuals: the
  audit, calls, icons, parts, composer, tokens and rules-for-Claude sections return, each with a label, a sentence
  heading and one visual. The gala clip and the Home rounds stay.

## 2026-10-24: Outreach case study on the SoFi pattern (Shauna)
- Shauna asked to apply the structure of brandonleedesigns.com/sofi to the case studies, starting with Outreach.
  Kept from it: a label over every sentence heading, a "Long story short" block with the framing question, real
  field photos, a direction that was dropped, components cut out on their own tiles, short clips of the finished
  flows. Not kept: grey text on grey panels, emoji, unsourced or inconsistent numbers.
- This makes Outreach longer than the 2026-10-22 "two visuals" direction. Text stays at one or two lines per section
  so the value still comes through the visuals.
- People from the community stay out of frame; names on the paper list are blurred.


## 2026-10-22: Rescue platform cut to two visuals (Shauna)
- Pages were far too long; the value has to come through visually. The rescue page is now the intro (problem in the
  line), the gala clip (icons, motion and screens as one system) and the foster Home screen in six rounds (the
  system built from scratch). No results row, no audit, calls, parts, tokens, Claude or next-steps sections.
- Clip: 5 to 34 s of the Fur Ball Gala Video artifact, rendered frame by frame, MP4, with a Pause button (check:ui).
- Rounds: boards from Foster Home Redesign, rendered with the canvas runtime and its own images.
- CaseStudy.astro: the results section is skipped when results is empty.

## 2026-07-16 — Redesign direction
- Homepage is HYBRID: short identity hero, then the work takes over as the spine.
  Rationale: brand/record is priority #1; old site buried the work under a sales pitch.
- Positioning: designer + developer (rare hybrid who ships), not agency/pedigree-first.

## Hero headline
- Chose plain "I build websites, web apps, & AI tools." over clever options
  (e.g. "Designed. Built. Shipped."). Reason: Shauna wanted clear > clever.
  "build" emphasized in accent with an animated underline.

## Palette
- Near-monochrome (paper + near-black) with ONE accent used sporadically.
- Accent history: terracotta+teal pair → deep teal #246167 (single) → #9ECE9A (soft green)
  → **#2C8C99 teal, LOCKED 2026-07-16**.
- Dark bands (About/footer) are near-black, so the accent stays a pop, never floods.
- RESOLVED (was: "#9ECE9A is low-contrast as text"): the move to #2C8C99 fixed it.
  White-on-accent went 1.4:1 → 3.95:1. Two teal shades now, deliberately:
  --primary #2C8C99 for fills/underlines/large text; --accent-ink #1F6A75 (6.2:1) for
  SMALL teal text, because #2C8C99 on white fails AA below large sizes.

## 2026-07-16 (evening) — Colour system refinement
- Palette is strictly black + white + #2C8C99. Warm cream is gone.
- Neutrals are NOT pure greyscale: --ink #0B1416 and --ink-soft #55656A are pulled toward
  the brand hue (~192°). Rationale: pure #000 + neutral grey share no hue with the accent,
  so the teal read as *applied* rather than native. Still black to the eye (18.65:1).
- Three RGB triplets (--primary-rgb / --ink-rgb / --paper-rgb) are the ONLY colour literals.
  Lines, shadows and tints derive from them, so re-theming is a one-line change.
- Card stage tints renamed tint-teal/sand/cream → tint-1/2/3 (warm names, teal palette).

## Buttons — offset shape
- Chosen from a set of hover treatments (sweep, text-roll, magnetic, ripple, reveal…).
  Shauna picked the offset "hard shadow" family: a solid shape of the SAME silhouette
  sits behind and up-right; on hover it slides home and the button takes the fill.
- Variant B ("shape travels") over A ("button travels"): if the button moves under the
  cursor it can flicker-loop on fast hovers. B is flicker-proof.
- Implemented as a zero-blur box-shadow, NOT a pseudo-element: it inherits border-radius,
  so the shape can never drift from the button, and it always paints behind the fill with
  no stacking-context work. Offset via --btn-offset (7px page, 5px nav).
- Primary = solid teal shape → fills teal. Secondary = hollow teal ring → BECOMES the
  button's teal outline (fill stays white). Rationale: a black-filled secondary competed
  with the primary; giving the secondary the outline and the primary the fill keeps the
  hierarchy without inventing a second colour.
- Secondary's ring is faked with a --paper knockout, so it ONLY works on a --paper
  background. That's why the nav CTA uses the primary treatment instead.
- SUPERSEDED (later 2026-07-16): the hollow teal ring was dropped. Secondary is now a SOLID
  INK offset shape → fills ink on hover (Shauna found the ring weaker beside the solid
  primary). Ink, not teal, so the accent stays exclusive to .btn-primary. See CLAUDE.md for
  the current spec. The knockout-needs-white constraint no longer applies to the secondary.

## Nav
- Wordmark is black with a teal period (not all-teal): stops the logo competing with the CTA.
- Nav flips to a teal bar with white content ONLY at the footer. Rejected: flipping over
  every dark band — it flipped mid-page at About and back, which read as a glitch.
- Keyed to the footer coming INTO VIEW, not to overlapping the nav: the nav is fixed to the
  top and a short desktop footer (~394px) never physically reaches it, so an overlap test
  never fired at the bottom on desktop.

## Contact form — Formspree, not Netlify Forms
- The redesign had swapped the old site's working Formspree form for Netlify Forms. Netlify
  never detected it (0 forms registered), so the live form posted into a void.
- Restored Formspree (the endpoint the old site used). Reasons: already provisioned and
  proven; needs no Netlify dashboard access to enable form detection; portable off Netlify.
  Netlify Forms' only real edge is "no third party"; free tier 100/mo vs Formspree 50/mo.
- Kept native action=/method= so it still submits without JS; added a real error state and
  fixed the old bug where a 4xx still showed the success message.

## Favicon / S mark
- New S mark filled #2C8C99, not the source's #000000: pure black is no longer in the
  palette, and a black mark disappears on dark browser chrome (verified by rendering
  16/32/64 on light and dark).
- Old favicon drew its "S" with a <text> element in Fraunces — favicons don't load
  webfonts, so it had been falling back to Georgia. The new mark is a path.
- REJECTED (for now): putting the S mark into the nav wordmark. Options explored —
  mark-as-S, oversized, lockup, tile. The lockup stutters (two S's); mark-as-S makes a
  geometric object sit next to a high-contrast serif; and on the teal footer bar the mark
  must go white, surrendering the accent that the teal period currently carries in BOTH
  states. Mark stays where it has room: favicon, touch icon, og-image, footer.

## Logo
- "Shauna." wordmark (Logo direction A) + matching "S." monogram for favicon/avatar/portal.

## Case studies
- Data-driven content model: one src/pages/work/[slug].astro template, content from
  projects.json. Chosen over inline expanders for shareable per-project URLs + SEO.

## Client Portal (separate app, shauna-portal)
- Bento dashboard + floating dock nav; its own visual identity; distinct from green apps.
- Header = "Project Portal" + shauna.digital subtitle. "+ New" is a picker.


## 2026-07-16 (evening) — Project naming
- Headers lead with the WORK, not the client. Rationale: for a portfolio whose goal is
  "the work is the hero", the client is proof, not the headline; leading with a logo reads
  like a CV of employers, not a body of work.
- Client (incl. Nike/Apple) moved to a credited meta line — on the card under the name, and
  as the lead item in the case-study meta row. Shauna's call: don't headline the client,
  even Nike/Apple; list them in the info.
- Client stripped from category chips too (Retail & Brand · Nike -> Retail & brand), else
  it re-appears one line up.
- Names (all): AAO "A website, a store, and a field app"; Portal "A client portal, built
  from scratch"; Nike "Store-design programs, nationwide"; Apple "Retail builds for a
  global brand"; LaunchKit "Bespoke brand kits, ready to launch".
- "Bespoke" for LaunchKit = each kit is purpose-built for a niche (still a product, still
  sold from a catalog). Chosen over "productized template system", which is factory-speak
  that undersells it. Summary reworded to match.
- Portal's client is Shauna herself, labelled "Built for" — kept as a flex (builds
  production tools for her own business), not hidden.

## 2026-07-16 — Email host: Google Workspace (planned)
- Migrating @shauna.digital email off DreamHost. Chose Google Workspace over Fastmail/Zoho/
  self-hosting. Reason: Shauna already lives in Gmail (shauna.coy@gmail.com); Workspace puts
  domain email in that same interface, is what clients expect, and bundles Drive/Calendar.
  Fastmail was the close runner-up (cheaper, alias-friendly, the "developer" pick) but the
  familiar Gmail UI won. Self-hosting rejected outright (deliverability is a full-time fight).
- NOT started as of this note. Web hosting stays on Netlify regardless; this is DNS + mailbox.
- Rule: Claude supplies the exact Namecheap DNS records; Shauna applies them. Claude does not
  edit live DNS or billing.

## 2026-09-29 — Hero copy + positioning (SHIPPED)
- Hero is Shauna's copy: "Hi, I'm Shauna · Product designer + developer" / "I design software
  people can trust, and I build it too." Positioning: product designer + developer who serves
  two audiences, product teams (hiring) and small/growing businesses (clients).
- A full "field notes" redesign (Geist, warm paper) was prototyped and DROPPED the same day.
- shauna.digital is the main address again; shauna.dev will be a separate dev portfolio.

## 2026-09-30 — Homepage redesign, designed on a canvas first (NOT built yet)
- Work happens in the design file (https://claude.ai/artifact/CRouzXr7KHiGQ6yNnwELaD) before
  code. Every section goes on BOTH desktop and phone artboards.
- Fonts (design): Funnel Display headings, Archivo body, Space Grotesk labels. Palette lock
  holds: white, ink #0B1416, one teal #2C8C99. Title case on buttons. No em dashes.
- Hero: Booking Q4 pill and the eyebrow's leading rule REMOVED. S mark in the nav.
- Selected work = "Feature + Index" (chosen after an independent design/UX review over
  equal rows, before/after ledger, sticky casebook): 2 to 3 featured projects with device
  frames on a grey plate, a before → after line (the ONLY teal per project), problem line,
  role, what was built, whole block clickable; everything else in a "More work" table.
  Rationale: ranking beats six identical rows, scales to any project mix, shortest on phone.
  No forced metrics or placeholders. No section intro line.
- Device frames by product type: website+app = browser + overlapping phone; web app =
  browser; mobile-first = 2 to 3 phones (centre raised); physical work = plain photo.
- Featured titles are generic "[what it is] for [what it serves]", no leading "A"/"An",
  no client or product names (Shauna's call).
- New sections (Shauna's copy, em dashes swapped): What I do (For product teams / For
  businesses split), How I work (six questions), Experience (Independent, Nike, Apple +
  résumé link), About ("I'm Shauna."), Client services (replaces "What I build").

## 2026-09-30 (later) — Two sites, split by audience (Shauna)
- shauna.dev = personal portfolio + professional identity (hiring managers, product/eng
  leaders, collaborators). shauna.digital = business site that turns owners into clients.
  Rationale: one homepage talking to both audiences forced the "For product teams / For
  businesses" split everywhere; two sites let each speak plainly.
- The redesigned homepage in the design file becomes the SHAUNA.DEV homepage. Client services
  and the contact form were removed from it and replaced by a "Need something built?" band;
  every "Work With Me ↗" on .dev points to shauna.digital (selling lives on one site).
  .dev nav: Work, About, Résumé + Work With Me ↗. Lab/Notes only once they have real entries.
- shauna.digital gets a NEW, leaner business homepage (not designed yet): outcome hero,
  problems solved, offers, how it works, proof, one CTA. One strong /services page first.
- Same project, different story: .dev case studies go deep (constraints, reasoning, what I
  learned); .digital versions lead with the business problem and result. Titles stay generic.
- Free Assessment: a real concept, still being developed. LEFT OFF both sites for now.
- Blog: ARCHIVED (taken off the site for now; may return). Keep the content in the repo.
- /links stays on shauna.digital.
- Selected work on phone = swipe cards (next card peeks); desktop stays stacked, 3 featured.
  Client portal moved to More work. Rescue platform (featured 03) uses three phone screens,
  an exception to "website + app = browser + phone" (Shauna has 3 high-impact app screens).
- REPOS (approved 2026-09-30): portfolio-2026 becomes SHAUNA.DEV (it holds the case studies,
  projects.json and /work). A NEW repo `shauna-digital` + its own Netlify project holds the
  business site and /links. The retired shaunagits/shauna.dev repo stays retired and gets
  ARCHIVED on GitHub at cutover. Domain cutover happens LAST, in one planned step, with
  Shauna's go-ahead; shauna.digital/work/* redirects to shauna.dev/work/* so shared links survive.
- REPO MOVE (2026-10-14): the portfolio now lives in `shaunagits/shauna.dev` (private), replacing the
  retired link-page code, which is kept as the `retired-links-page` branch. `portfolio-2026` was deleted.
  Private because the repo holds working notes; the live site is the public portfolio.
- Order: design .digital homepage → build .dev (branch, preview) → build .digital (new repo,
  preview) → domain cutover → résumé + job-facing extras → Shauna applies. UI quality check
  (contrast/em dash) waits until the sites are ready to ship.

## 2026-10-06 — Fonts: Funnel Display + Funnel Sans (match the business card)
- Live site swapped Fraunces (display) + Inter (body) for Funnel Display (headings, name,
  tagline) + Funnel Sans (body). JetBrains Mono stays for labels/meta. Reason: match Shauna's
  new business card, and she never loved Fraunces. Supersedes the 2026-09-30 HANDOFF line
  "switch fonts only when the redesign ships" for the live site.
- Weights are the card's, and ONLY these load: Display 500/700, Sans 400/500, Mono 400/500.
  Every CSS weight was moved onto that set (Display 400 -> 500, 600 -> 700; Sans 600 -> 500;
  Mono 700 -> 500). Asking for an unloaded weight makes Chrome fake a bold, so don't.
- Accent words: Funnel has no italic. The hero "build" and contact "building" were already
  upright teal in code; they are now teal + Display 700, as on the card. Underline kept.
- Funnel sets wider than Fraunces: hero H1 max-width 20ch -> 22ch (20ch left "too." alone on
  a third line at desktop), and h1-h3 get text-wrap: balance site-wide (stops one-word last
  lines on project card titles).
- CSP unchanged: it already allows fonts.googleapis.com (style-src) and fonts.gstatic.com
  (font-src).
- NOT changed: public/images/og-image.jpg is a static image with Fraunces and the OLD headline
  baked in (and an em dash); it needs regenerating separately.
- /card -> /links/ added to netlify.toml as a 302 (QR code on the business card). 302, not
  301, so the card's destination can change later without reprinting.

## 2026-10-06 — /card is a real page, not a redirect (business card QR)
- The printed card's QR decodes to https://shauna.digital/card (checked from the print PDF).
  That route is now permanent. Shauna asked for it to be a designed page, so it replaces the
  earlier /card -> /links/ 302 idea (that 302 is still in the parked fonts-funnel commit;
  drop it there if that branch ever ships, or it would shadow nothing but confuse).
- Page mirrors the card: Funnel Display/Sans on THIS page only, teal slash, mono contact
  lines, dark "back" band with the tagline. Actions: Save Contact (vCard), Call, Text, Email.
- One data file (src/data/card.json) drives the page AND /shauna-arnold.vcf, so the saved
  contact can never drift from the page. /cards 301s to /card. noindex (QR landing page).
- Branch `card-page` (7442ab5), off main, independent of the font swap.

## 2026-10-06 — Card copy, and the two sites re-stated (Shauna)
- Business card + /card: title "Designer + developer" (plain words for the people a printed
  card reaches; "product designer" is jargon to a business owner). Tagline "Software that fits
  how your business actually runs." with "fits" teal + bold. Replaces "I design software
  people can trust, and I build it too." on the card; it also fixed that line's stranded "too.".
- Sites: shauna.digital = the BUSINESS site and the main address (email + cards use it).
  shauna.dev = personal portfolio + job applications (e.g. Anthropic roles). Thread is OUT for
  now, to simplify. Reverses the 2026-08-19 "shauna.digital reads as an agency term" reasoning.
- Fonts: Shauna is keeping Funnel Display + Funnel Sans site-wide (branch fonts-funnel), and
  adding Funnel Sans 600 for bold body text.

## 2026-10-06 (later) — Card font set B; card v2; email
- Card + /card use font set B: Funnel Display (name, tagline) / Archivo (title, body) /
  Space Grotesk (contact lines, labels). Shauna's pick over the Funnel Sans + JetBrains Mono
  set. Reason: shauna.digital and the card speak to business owners; Space Grotesk is friendlier
  than a code-style mono, and B matches the redesign design file. Mono-flavoured type suits
  shauna.dev (job applications) better. Website fonts are the other session's call.
- Card v2 rebuilt as vector (the original export was a flat JPEG): same layout and size,
  new copy, balanced 3-line tagline, larger QR (Q error correction), QR verified by decoding.
- Email signature is text-only HTML with Helvetica/Arial: email clients cannot load web
  fonts, and image signatures get blocked or show as attachments.
- Email auth gap found: SPF lacks Google, and there is no Google DKIM (only a leftover DreamHost
  key). Records supplied to Shauna; she applies them (house rule: Claude doesn't edit live DNS).

## 2026-10-06 (late) — Two QR codes, two jobs
- Printed card QR -> https://shauna.digital/card (a URL): the page can change forever without
  reprinting. Lock-screen / digital QR -> the vCard itself: one scan, "Add to Contacts", works with
  no signal at events (the Gala), but it is frozen, so regenerate it if contact details change.
- No web page can add a contact by itself (iOS/Android don't allow it); /card's Save Contact is the
  one-tap path and opens the phone's own contact sheet.
- Signature keeps the teal "fits" to match the card (Shauna, 2026-10-06).
- 2026-10-06: Instagram (@shaunadev_) removed from /links and /card at Shauna's request. The icon
  artwork stays in links.astro/card.astro, so restoring it is one JSON line.
- 2026-10-06: TikTok (@shauna.dev) removed from /links too. Socials are now LinkedIn + GitHub only.
- 2026-10-07: Save Contact vCard includes Shauna's photo (centre-cropped 400x400 JPEG, base64,
  PHOTO;ENCODING=b;TYPE=JPEG). Reason: people remember who they met after events. The lock-screen QR
  cannot carry a photo (QR capacity), so it stays text only.
- Where to send from: Gmail on the web for first impressions (signature lives in the account, best
  HTML); Apple Mail on the Mac is fine; phones send a plain one-line signature.

## 2026-10-07 — shauna.dev v2 launch, résumé, System, X-ray
- Headline: "Design systems drawn by hand and shipped in code." (Shauna picked option C.)
- Header over the hero is fully transparent (no gradient); a haze text-shadow keeps it legible over
  the palms. It turns solid once the hero scrolls away.
- Résumé lives on shauna.dev only (/resume page + PDF printed from it). Source: the Anthropic design
  systems variant in jobs/resume. Public edits Shauna approved: "Open to remote and relocation",
  "What I bring", and a current shauna.dev project line. No phone number on it. shauna.digital has
  no résumé link; its About page links to shauna.dev instead.
- LinkedIn: shauna.dev in the intro link, shauna.digital as Company, shauna.dev/resume optional.
- Kept the design rules + build checks (tokens.json, DESIGN.md, check-ui). A build fails on a rule
  break, whoever wrote the code. System page numbers are read from these files at build time.
- Lock-screen QR switched from offline vCard text to the .vcf URL so the photo comes along.
- shauna.digital copy (Shauna OK): eyebrow "For businesses that have outgrown their workarounds",
  hero line "...that make the business easier to run", proof lines on results, "Systems support"
  renamed "Ongoing improvements", "Send me the messy part" box, softer CTA, service-first form
  options. Headline stays "fits how" (matches the printed card).

## 2026-10-07 — Thread retired; everything is shauna.digital
- threadhawaii.com 308-redirects to shauna.digital (/work -> /results/, /automation-audit -> /contact/,
  everything else -> home). Set in the thread repo's vercel.json.
- Credits now read "Built with love by shauna.digital" (or "Built by shauna.digital" where the site
  had no heart) and link to https://shauna.digital: hawaii311, Hawaiʻi Dog Map (live), Fireside
  (branch credit-shauna-digital, Shauna merges), and the client repos AAO website, AAO app, FAF app,
  Gradient and the Gradient website (edited locally, Shauna commits and pushes).
- The CSS class and component names (thread-credit, ThreadCredit) were left as they are: nobody
  sees them, and renaming them across client repos is churn with no visible benefit.
- Client portal stays at app.threadhawaii.com for now (needs DNS, Supabase auth URLs and users told).
- Homepage lead heading on shauna.dev: "Three apps, one design language." (Shauna picked A.)

## 2026-10-07 — Hawaiʻi 311 in Selected work + résumé
- Third Selected work card, full width (screens left, text right; stacks on phones). Links straight to
  hawaii311.org: there is no case study page yet. Screens: 1440 map + 390 list view, shot from the
  islandreports devserver (public/images/v2/hawaii311-*.jpg).
- Résumé project line after HI Dog Maps. The "62% of closures on 14 days" finding is NOT used anywhere
  public: architecture.md says the cause is unresolved and the pitch goes to Civil Beat first.

## 2026-10-07 — Composer demo (/work/composer/)
- The "big demo moment" from the Anthropic notes. Own page, linked from the homepage built section.
- Replies are scripted, no AI connected, files never leave the browser; the page says so. Chosen so a
  reviewer can never see it fail in a way that was not designed. Real replies could be wired later.
- Demo controls (Normal / Slow / Fails) so stopped and error states are reachable on demand.
- Decisions recorded on the page itself: Send and Stop share one spot; typing allowed while streaming
  but Enter waits; streaming silent to screen readers, reply announced once; scrolling up stops
  auto-follow and shows Jump to Latest; oversize files shown as "Too large" chips; suggestions fill,
  never send; context persists across messages, files are spent on send.
- Composer.astro uses `<style is:global>` with cmp- prefixed classes, because messages and chips are
  built in script and never get Astro's scope attribute (scoped styles silently did nothing).
- Keyboard list hidden on touch screens under 980px.

## 2026-10-07 — /card on shauna.digital: no Call
- Call button removed; Text + Email side by side. The phone number on the card face now opens a text.
  Not WhatsApp: a regular text works on every phone with nothing to install (Shauna agreed).
- Collaboration section (Nike guidelines kept current from field reports, surveys, close-outs; FAF
  usage analysis 2026-08-22 and the inbox that moved to Gmail) drafted in chat, ON HOLD by Shauna.

## 2026-10-07 — Next showcase: "Paint a theme" (supersedes extending the composer)
- Chosen over: theming the composer alone, "Break the system" sandbox (kept as a later follow-up), and a
  Claude-run replay. Reason: it closes the theming gap and ties Shauna's painting to the token system.
- Honest framing: image-to-theme exists (Google Material You, palette tools). Never claim it is new.
  The difference is the craft: value-structure role casting, lightness-only contrast fixes, dusk dark
  mode, visible reasoning, curated own artwork, and real token export.
- Curated gallery only, no visitor uploads (safer, more on-brand).

## 2026-10-07/08: Waikīkī homepage (canvas design, not built)
- Hero art: Shauna's own Waikīkī painting replaces the watercolour. Reason: it is hers, more distinctive,
  and it gives the page a real palette to draw from.
- Animation in cut-out layers (water, 4 boats, palm crown) rather than whole-image effects. The water was
  turned DOWN after it read as too much; the palm got more natural movement from the painting's own fronds.
- Name and logo are plain white with a tight shadow. Earlier soft glows read as "glowing text"; Shauna
  rejected them twice.
- Paint chips (Pantone-style) on the torn edge as navigation. Trimmed to the 4 strongest colours. Names are
  playful colour names, not her name. Shauna rejected copywriter name sets that did not sound like her.
- Palette: one accent (#0263AC) + one second colour used only with meaning ("live" dots). Chips keep their
  own colours. Off-white background dropped for white.
- Fonts: Boldonse for the hero (Shauna's pick), Cal Sans for headings (Boldonse alone was too loud across
  the page), Vujahday Script for her name only. A wrong font (Boldonse) was first used for the name; corrected.
- Intro copy is Shauna's own words, lightly refined. She kept "feel more considered" over "more cohesive"
  and shortened the headline herself on 2026-10-07.
- Intro layout: editorial headline + one highlighted paragraph. Three columns were rejected.
- "Three apps, one design language" section removed: it repeated Selected work. The rescue platform
  became the featured first card instead.
- Scroll: painting at half speed + scene settles + pause when covered. Shauna first picked "settle" AND a
  fixed backdrop; once it was clear they conflict (fixed means no drift), she chose settle only.
- Nav icons: Direction C (open line + one dot). Work = Screens, System = Nodes, About = Bust + spark.
  Earlier sets were "too plain"; About had several rounds. SVGs in design/icons-direction-c/.

## 2026-10-07: Header stays transparent at the top
- Fix: solid only when the marker has scrolled off the top (`!isIntersecting && top < 90`). On short
  windows the marker sat inside the -90px rootMargin at scrollY 0, so the bar went solid with no scroll.

## 2026-10-11: Project detail template (canvas design, not built)
- One simple, image-led template for every project instead of the long story-style case study. Reason:
  images are what matter and what Shauna can keep up to date per project; long stories are not.
- Text is limited to title, one-line summary, Role, Type, Year, Tools, Challenge, Solution. Title and
  summary line were added by Claude (every page needs a title; the line gives the hero context). Approved.
- Hero kept before the facts, not facts-first. Reason: standard for image-led portfolios; facts-first suits
  text-heavy case studies, the opposite of the goal.
- Type appears once, in the facts row. The small Type label above the title was dropped as a duplicate.
- Hero is a device group (browser + phone or tablet, or three phones), not one full-bleed screen. Reason:
  most projects have several parts, and small screens protect client data. Supersedes the full-bleed
  single-image hero tried earlier the same session. The grey band still runs full width.
- Layout is settled in a wireframe on the Waikīkī page first; it gets the Waikīkī style only if that
  direction goes live. A copy in shauna.digital's style was added to that page with placeholders.
- The template REPLACES the shauna.digital "Project story page" (Shauna). One page type on both sites.
- Phone mockups section is optional; skip it when the hero is Three phones, so phones do not show twice.
- Image slot sizes stay as drawn. Shauna protects client data in the images herself (rejected: shrinking
  the in situ and screenshot slots).
- Deploy rule changed (Shauna): portfolio now ships by default like shauna-digital. Push finished, checked
  work to `main` unless she says to hold. Supersedes "never push to main without approval".

## 2026-10-18: Two sites, two jobs; Waikīkī homepage live
- shauna.digital holds every project page (it is for clients). shauna.dev is the design-systems portfolio
  (for hiring): 3 or 4 deep case studies plus the System page, and links to shauna.digital/projects for the
  rest. Reason (Shauna + Claude): showing the same projects on both made the second site redundant.
  Rejected: a shared project template rendered on both sites (shared code breaks once the looks drift), and
  one merged site (wrong signal for a full-time application while Shauna also takes clients).
- Case studies on shauna.dev: rescue platform (built), this site's system, Outreach app, Retail Brand Programs.
  PetReady offered as a swap for Outreach (open question). The case study template is the blocks board
  (Case-blocks), restyled in the Waikīkī look; the lighter Waikiki-project board is not used.
- Waikīkī v3 homepage built from Home4-waikiki + phone + the scroll spec, with the board's Tweak defaults.
  One change by decision: Selected Work lists the 4 case studies, not 10 projects.
- The painting's motion runs from one rAF loop (not CSS/SMIL) so a single calm dial can scale it and it
  can stop when covered. A frame governor halves the update rate when frames run long.
- The palm's bend, flutter and wind are ONE SVG filter. Reason: chained filters (url() url(), or url() plus
  brightness()) dropped the crown at large sizes and at dusk in Chromium. Dusk is overlays, not filters.
- Tokens renamed to roles: reef -> accent, teal-text -> accent-text, reef-tint/-line -> accent-tint/-line.
  Values moved to the Waikīkī palette site-wide (paper white, accent #0263AC, band #EEF4FA). The rescue
  app's own teal moved to art tokens rescue/rescue-text/rescue-tint so its case study art keeps its colour.
- Direction C nav icons wired into src/data/icons-v2.json (all 8 drawn in the folder).

## 2026-10-18 (later): All four case studies on the template; smooth scroll at the top
- PetReady question closed: Outreach stays case study 03 (Shauna took the recommendation). PetReady's token
  cleanup can become a section of UI Checks once it is done.
- Case study URLs renamed to match their names: /work/outreach-app and /work/retail-brand-programs, with
  301s from aao-ecosystem, nike-retail and apple-retail. Reason: one page per study on the template, so the
  generated /work/[slug] page had nothing left to do. Rejected: static pages at the old slugs (they would
  collide with the dynamic route while it existed, and the old names no longer match the cards).
- Rescue audit numbers are TODAY's counts from faf-app/scripts/ui-audit.sh against the UI-AUDIT.md
  baseline (hex 304 -> 80, inline 1,901 -> 774, fontSize 679 -> 184). Reason: re-measured rather than
  quoting the August figures (149 hex), which understated the work. Ghost classes are left out because the
  script under-reads the CSS (148 reported, 4 real); ghost tokens (0) are quoted instead.
- Client names stay off case studies (the rescue and the outreach nonprofit are unnamed). Nike and Apple
  are named on Retail Brand Programs because they were employers and the résumé names them.
- The rescue's three decision sketches carry over: Decisions gained an optional `art` field rather than a
  rescue-only block. Annotated gained `narrow` for tall phone screenshots. Reason: keep one block set.
- Rescue status stays "Live. Foster app in pilot." (Shauna, after a flag that no foster has used it yet.)
  The two Outreach screen notes read from the screenshot (sync pill, follow-up badge) are OK for now (Shauna).
- Homepage scroll: the painting's filter redraws pause while the page scrolls and resume 160ms after, on
  a clock that pauses with them. The half-speed drift moved to a CSS scroll-driven animation (JS fallback).
  Reason: measured, the redraws were the whole cost (still painting = 60 fps, animated = ~5 fps in the test
  browser). Rejected: lowering the frame governor further (still janks, and dulls the painting at rest) and
  dropping the effects on scroll-capable devices (loses the piece). See _docs/findings/2026-10-18-homepage-scroll.md.
- Wordmark: the System 2 caps wordmark replaces the script signature over the painting and in the footer,
  so the name reads the same everywhere (Shauna, answering the header session's question). The script
  stays for the About heading and the Notes line, where it reads as a signature, not a logo.


## 2026-10-18 (late): Tokens everywhere, blog on v2
- Letter-spacing is a token scale (`tracking` in tokens.json) and the wordmark is one `.wordmark` class
  driven by `wordmark` tokens; check:ui rejects any other letter-spacing. Shauna: "All of them".
- /blog moved onto LayoutV2 with v2 tokens; its MDX components live in src/components/blog/ and are
  covered by check:ui. Table status colours map to tokens: positive = accent-text, negative = koa,
  warn = muted (there is no red or amber in the palette). The old system (Layout.astro, global.css, Nav,
  Footer, old homepage sections, projects.json) is deleted; git history has it.
- The blog CTA is "Work With Me" to shauna.digital/contact/ (the old /#contact anchor no longer exists).

## 2026-10-18 (night): Rescue case study synced with shauna.digital
- The rescue case study uses the app's own purple, not teal (Shauna: "Recolor to purple"). Values from faf-app
  design-system.css, Sep 24 foster redesign: ink #1E1530, accent #7A2FB0, accent text #6E2A9E, tile #F1E8FA.
  The teal was this site's old brand colour, never the app's.
- Both sites show the same anonymised foster screens (the purple "Dog Rescue" set). Facts match: April 2026 to
  now, design and development start to finish, live with the foster app in pilot, 956 dog records, 1,775
  donations, instant replies vs a 3.6-day median. Each page links to the other.
- The rescue's public website is live (Shauna confirmed), so both pages keep that claim.
- Writing link added to the header and footer; the design-system blog post rewritten for the Waikīkī system.
- (later) Foster phone screens replaced with the real foster app (Home, Messages, Vacation cover), run on made-up
  data with no connection to the live database. The Fur-Angel logo stays on them; page copy stays generic
  (Shauna). The harness that renders them lives outside both repos (cloud session only).
- (later) Admin dashboard (App Design Board, mockup B) and the outreach field app (AAO board, Oct 18) replace the
  older shots on both sites. Logos stay, copy stays generic; the outreach screens use made-up names and a
  made-up place (Noelani, Uncle Kimo, Aunty Lehua, Harbor Park) in place of the board's.

## 2026-10-18 (night): Two typefaces
- Unbounded + Archivo replace Funnel Display, Boldonse and Space Grotesk (Shauna: the five fonts didn't pair;
  she liked shauna.digital's How it works). Unbounded Light in capitals for headlines, case study titles and
  project names; Unbounded Medium for small titles; Archivo for reading, labels and the wordmark; JetBrains
  Mono only for code. Long numbered-list lines are Archivo, since Unbounded Medium was heavy in sentences.
- (later) Same cleanup as shauna.digital: every heading is Unbounded Light in capitals at three sizes (page titles
  56, section headings and project names 46, smaller headings 28). Page titles had been 48, 52 and 70; section
  headings 46 and 52; small titles mixed Medium and Regular. Toolkit card titles, the blog closing line and the
  résumé role line are Archivo. One label style. Twelve type sizes, down from fourteen.
- (later) Token Morph goes in the UI Checks case study (Shauna picked option 1): "Then I let the system restyle itself", with three
  real generations (Neo-brutalism, Scandi soft, Bauhaus) and a Try the Demo button to /lab/token-morph. Images, not a live
  embed: the site's security headers deny framing, and they stay that way.

## 2026-10-18 (night): Blog split between the two sites
- shauna.dev keeps personal and portfolio writing: the design system post, why I design in Claude, and one stray dog article.
- The two stray dog essays merged into "What ends a stray dog problem, and how Hawaiʻi could do it". Bhutan wording: about 150,000 across the partnership since 2009, 61,680 in the 2022 to 2023 push, $58 per animal. The city's spay and neuter rules were still not adopted when checked in October 2026.
- The two short personal posts were removed (Shauna). Their URLs 301 to /blog/.
- The eight business explainers moved to shauna.digital/blog, rewritten in Shauna's voice. Old URLs 301 there (netlify.toml).

## 2026-10-18 (late): Token Morph pages, case study audit
- Post generator at /lab/token-morph/, screen demo at /lab/token-morph/screens/ (approved Token Morph next steps). Both pages got two fixes from a 400-generation headless check: the design card name shrinks instead of clipping, and long signature values wrap.
- Case studies audited against the repos. Composer: six top-bar state labels, so the copy now says Attaching shows as chips. Rescue numbers could not be checked against faf-app (no access; Shauna: fine for now).

## 2026-10-19 to 20: The eval, and "Design Systems That AI Follows"
- The UI Checks case study is now "Design Systems That AI Follows" (URL /work/ui-checks kept). Story: when many teams
  use AI on one product it drifts; a written, tested design system is what holds it together. Plain language throughout.
- Proof is a real eval, not a mock-up: fresh Claude sessions (Sonnet 5.5, safe mode) build components and a 12-screen
  app; a scorer checks every build against DESIGN.md. Every number on the page reads from eval/results.json.
- Compared against a standard DESIGN.md (the open format), not just brand notes, because "a design system made for AI"
  is the honest baseline. At component level they tied with v1 (40/50); at product scale only the tested system held
  (24/24, 7 button styles vs 16).
- Each rule added to the system came from a failed test (user-content Title Case, component sizes, screens rule).
  The live DESIGN.md points to the eval fixtures instead of pasting Harbor-specific rules, since those describe the
  test app, not this site.
- The scorer was corrected twice (motion judged by duration values; "as" and other small words in Title Case) and
  every score uses the final version. The page says so.
- Rescue client stays unnamed.

## 2026-10-20 (night): Buttons, not pills (both sites)
- Shauna: the pill buttons read as generic and plain. Picked option 3 of three: one soft-corner rectangle
  (--radius-sm) with the same-shape offset shadow per area, every other action an underlined text link
  (.btn--text), Menu as plain text. Small tags and chips stay rounded: they are labels, not buttons.
- shauna.digital got the same treatment in its teal style the same night (README there has the details), so
  the two sites share a button language without looking the same.

## 2026-10-20 (night): One logo lockup spec on both sites
- Shauna asked for the lockups to match. A brand review by a separate agent found three different S ratios (2.1x, 1.57x,
  1.63x the cap height) and three gaps; at 1.1em the S's speed lines blur at header size and the mark looks lighter
  than the 800 caps. Vertical centring was already right (under 0.2px off), so no offset.
- Picked option B (Shauna): S 1.32em, gap 0.4em, minimum name 14px, clear space 0.5em, as tokens on both sites.
  Rejected: A (current shauna.digital, 1.12em, streaks mush) and C (current .dev header, 1.44em / 0.5em, S dominates).
- Names stay two (Shauna): SHAUNA ARNOLD on shauna.dev (hiring managers expect a person), SHAUNA.DIGITAL on shauna.digital
  (clients can type what they see). Rejected: one shared name, name plus descriptor (unreadable at header size), and
  SHAUNA DIGITAL without the period (reads as a surname). The .digital period is pulled in and takes the S colour.
- Dark footers use a lighter mark colour token, mark-on-deep (#9CC3EA here, #5FB3BF on shauna.digital).
- 2026-10-20 (night): The stray dog article is renamed "Hawaiʻi's Stray Dog Solution" (Shauna). URL unchanged; title, pins card and shauna.digital/links row updated.
- 2026-10-21: Homepage pins no longer all fly in from the left edge on wider screens (Shauna: they jammed up at the start). Most pop out of the open column between the headline words, anywhere from the top band to the middle, and pins headed under the left-hand words mostly pop out of the open space under them; a few still come in from the left. Phones unchanged.
- 2026-10-21 (second pass, Shauna: still too many from the bottom): every desktop pin not headed under the left-hand words pops out of the open column at four heights in turn (just under the header to about 60% down), and only about a quarter of the floor slots sit under those words, since pins can only reach there low.
- 2026-10-21: Logo name in two weights on both sites (Shauna): SHAUNA ExtraBold 800, ARNOLD Regular 400 (`.wordmark-2`, token wordmark.weight-2). shauna.digital's logo moved to its body font, LINE Seed JP, split the same way; the S, gap and spacing spec stays shared.
- 2026-10-21: The résumé (/resume and its PDF) uses shauna.digital's type, DM Serif Display headings and LINE Seed JP body, self-hosted (Shauna: résumé only; the rest of shauna.dev stays Unbounded + Archivo). Tokens font.resume-display / resume-body; the page re-points --font-display/body/label inside .rs. PDF regenerated (2 pages).

## 2026-10-21: Case studies reordered and reframed for the Design Systems role
- Order: Rescue, Eval, Retail, Outreach. Reason: a hiring reader should meet real users first; the eval reads as
  experience when it follows the product it came from. Shauna took the recommendation.
- Clients named on shauna.dev (Fur Angel Foundation, Aloha Animal Outreach). Shauna: "Named is fine here."
  Replaces the 2026-10-18 "no client names" call for this site.
- Eval URL /work/ai-design-systems; the site's own rules and checks belong on /system, not in the case study.
- Each case study shows stats that prove the system worked plus one outcome, not everything we can count.
- Not used: a collage of Nike brand imagery offered as "brand guidelines" (Nike's marketing, not pages of the guidelines).

## 2026-10-21: Refinement pass across the site (Shauna approved every item)
- Koa retired: it had no job left (one résumé shadow, one table colour). One accent is the system's claim, so the
  tokens now match it. The script face retired with it; it only existed as its own specimen on /system.
- /system documents what is live, not what was: a design systems reviewer reads that page against the site.
- Toolkit removed from the homepage because it repeated Selected work; the wave line stays as the lighter way to
  show the tools.
- Long reading uses sentence case headings; capitals stay for page and section titles.

## 2026-10-21 (later): "Keeping AI on Brand", second rewrite in plain language
- Shauna: the 2 x 2 and the button-chip lineup were over complicated and read as written for Claude. A human decides
  this role, so the page now leads with something anyone can judge at a glance: sameness vs difference.
- Hero: three departments (Sales, Finance, People) each asked for their own page in their own words. Top row from brand
  guidelines (three different companies), bottom row from the design system (one product). One build each, not picked
  (eval/suite-depts). Three departments, not four: two reads as a before/after, four gets too small.
- Labels are neutral: "With brand guidelines" / "With a design system", never "my system" (Shauna).
- Rebrand test re-run on the real Harbor builds (eval/rebrand-suite): Claude applied a new brand fully from a complete
  DESIGN.md (24/24) and visibly well from three lines of notes; the token swap needed no AI (23/24, one hand-typed
  field). So the earlier toggle (tokens vs builds with no tokens) was not a fair test and is not used. The page says so
  in plain words: the brand was never the hard part; keeping one product is.
- Order: lineup, numbers, why it happens, the three rules (button rule quoted as written), how it was tested, the loop
  (write, build, check, fix the rules), the rebrand surprise, what it means for a company, rescue link.
- Cut: the 2 x 2 compare grids, the button chips, the standard DESIGN.md as a third group (kept in eval/README.md).
- Round 3 (Shauna: the system pages should be the best looking): fixtures/with-v5 adds a Quality section (header band,
  16px tables, blue figures, pills by meaning, initials). Only the three department pages were rebuilt with it (not the
  12-page suite); the page says so. Both rows cropped to the same height (886px). Hand-restyling was ruled out.
- v6 (Shauna): the system row now uses fixtures/with-v6, the refined editorial look of the brand-guidelines Sales page
  written as rules (accent bar, large title, ink rule, ink table header, bold first column, blue figures, outlined tags),
  keeping dark pill buttons so the quoted button rule stays true. The brand-guidelines Sales page is unchanged (real result).
- "Controls too small to tap" (8 of 24) is the score.json "targets" check, counted at build time.
- Board: canvas 5ySkeevZVhPNdt8HMV3V29, "Page draft: Keeping AI on Brand" (Page-Desktop, Page-Phone). On phones the
  live page stacks each row (all three guideline pages, then all three system pages) instead of pairing by department.

## 2026-10-21: "Keeping AI on Brand" (the eval case study, rewritten)
- An outside review (and Shauna) found "Design Systems That AI Follows" hard to follow and its example unclear: the
  toggle wall showed one build per screen, so the drift between two teams was never visible. Rewritten from the board
  page "shauna.dev case study · AI design systems (rework)" (canvas CRouzXr7KHiGQ6yNnwELaD), approved by Shauna.
- Title "Keeping AI on Brand" (Shauna's pick over six options). Homepage card, pins card and the rescue page's Next
  use the same name. URL unchanged: /work/ai-design-systems.
- The example is a 2 x 2: the team screen asked for in the designer's and the engineer's wording, built from brand
  notes and from the tested system (eval/suite-teams/{without,with-v4}/team/{1,2}). Same for the new request form
  lower down. The "every button" lineup is read from the saved builds' inventory.json at build time (32, 16, 7).
- Order: problem, how I tested it, every button, my system failed first, what it means for a team, the rescue loop.
- Cut: the booking-card origin story, the rebrand test, "how it works" (it is on /system), the system numbers line,
  "Reruns in under four minutes" (it described the 50-build component round, not this test).
- Claims: "what most people paste into AI" became "a common starting point"; DESIGN.md is described as Google's open
  format (Stitch), not "the format many AI tools read"; the EU Accessibility Act point stays out (Shauna).
- Known caveat, not on the page: the brand-notes fixture (eval/fixtures/without/BRAND.md) names shauna.dev, not Harbor.

## 2026-10-24: One teal across both sites (Shauna)
- shauna.dev's accent moves from Deep End blue #0263AC to shauna.digital's deep teal #1F6A75; the band, tints, lines,
  pins felt and pin shadow move to the matching pale and dark teals; dusk accent #5FB3BF (7.6:1 on the dusk paper).
- Why: the blue came from the Waikīkī painting, which left the homepage on 2026-10-20, and the two sites read as two
  brands. #1F6A75 has the same contrast as the blue (6.2:1 on white), so every checked pair still passes. The sites stay
  distinct through type and layout (Unbounded + Archivo here, DM Serif Display + LINE Seed JP there).
- Options not taken: an in-between ocean blue (#0B5F7A), or keeping the blue and sharing only small teal touches.
- Pin card dots: case study #1F6A75, note #E26D7E, project #2C8C99. The design-system post and /system copy now say teal.

## 2026-10-24: shauna.digital's type everywhere but the pins headline (Shauna)
- DM Serif Display (400, sentence case) for every heading, title and big number; LINE Seed JP for body, labels and the
  wordmark. Self-hosted copies of shauna.digital's files (src/styles/fonts.css); the résumé's separate font file is gone.
- The homepage pins headline keeps Unbounded Light in capitals (`--font-pins`), Shauna's call: it is the one place the
  portfolio gets its own voice. Archivo is no longer loaded.
- Heading rules dropped their capitals transform and weights 300/500 (DM Serif has one weight); tight tracking became snug.

## 2026-10-25: "Keeping AI on Brand", clarity pass (Shauna approved)
- Goal (Shauna): simple and easy to read and skim. Every number on the page now belongs to one of three stages
  (brand guidelines, first draft, final), so nothing appears to contradict.
- The button wall is back in a simpler form: two rows only (brand guidelines vs the design system), no third group.
  The 10-21 cut was about the 2 x 2 and a three-group lineup reading as written for Claude; Shauna approved the two-row version.
- The system is shown as an excerpt of the real guide, labelled "lightly trimmed".
- Cut as repeats: the Problem section (folded into Long story short) and the loop diagram (its one idea is now a single line).


## 2026-11-02: "Testing a design system on Claude" (case study 02, third rewrite)
- Shauna: "Keeping AI on Brand" read as basic: of course AI needs a design system. Reframed around what testing found
  (pages pass, product drifts), aimed at the Anthropic Product Designer, Design Systems posting (evals, Claude reading
  the system). Title picked by Shauna. Recruiter-readable top, expert depth below.
- New data only where the message needed it: 5 builds per page, standard DESIGN.md vs with-v4, same and varied wording.
  Brand notes not re-run. Model pinned to claude-sonnet-5-5 (the `sonnet` alias resolved to Sonnet 5 on her Mac).
- Wording finding dropped: 25 vs 25 button styles (standard), 6 vs 7 (system).
- Chart colours: system in the accent, standard in muted ink and dashed, direct labels, legend, sr-only table; a
  narrow SVG for phones so labels keep their size.
- Cost not on the page: the logs only give an estimate (about $55); the Console has the real figure.
