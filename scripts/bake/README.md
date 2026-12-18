# Baked images that contain phones

Rule (DESIGN.md, Components): a phone inside an image is rendered from PhoneFrame in a browser, never drawn by hand,
so its bezel and corners match every live phone exactly.

## Outreach hero (public/images/v2/outreach/hero.webp, 2400 x 1320), redrawn 2026-11-03
- `outreach-hero-left.png`: the left 934px of the old hero (the Near you and Recent giving cards and the dashed
  lines), with its background flattened to the day --sand.
- `outreach-hero.astro.txt`: the page. To rebuild: copy it to src/pages/bake-outreach-hero.astro and the PNG to
  public/bake-left.png, build and serve dist, screenshot `#stage` at 2400 x 1320 (deviceScaleFactor 1), save as WebP
  quality 90, then delete both copies. Phones: Home at left 936, top 88, width 536; Give at left 1640, top 185, width 504.
