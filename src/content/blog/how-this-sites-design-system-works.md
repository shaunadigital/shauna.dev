---
title: "How this site's design system works"
category: "Process"
description: "White paper, near-black ink, one teal. Every value lives in one token file, and the build refuses to ship a page that breaks the rules."
readTime: "5 min read"
publishedDate: 2026-10-18
---

This site runs on one rule: if a value isn't in the token file, it doesn't ship. Not a guideline in a doc. The build checks every page and fails when something drifts.

Here is the system under every page, and the parts of it I fought with.

---

## One file holds every value

Every colour, font size, letter-spacing step, space, radius and animation timing lives in one file, `tokens.json`. A small script turns it into CSS before every build. Pages never type a hex code or a pixel size. They ask for a role: ink, muted, accent, a step on the type scale.

That sounds strict because it is. The moment a stylesheet collects one-off values, the palette stops being a decision and becomes an archaeology project. With one file, changing the accent is one line. I know because I changed it twice this month, from teal to blue and then to a deeper teal, and nothing else had to move.

---

## The palette is a swim at Waikīkī

White paper. Near-black ink, #0B1416. One accent, a deep teal, #1F6A75, the same one my business site uses. A pale teal band for sections that need to sit back. A coral pink for small live dots, and nothing else.

The ink is not pure black. It carries a trace of teal, so the accent looks like it belongs to the page instead of sitting on top of it. Nobody will consciously notice. That's the point.

---

## One teal does both jobs

The brighter teal has a problem. It looks good, but on white it measures under 4.5 to 1, so it fails for small text. Using it means keeping a second, darker teal just for labels and links, plus a rule about which one goes where.

The deep teal measures 6.2 to 1 on white. It passes for small text and still reads well on a button. One teal, no exceptions to remember. Picking the colour for its contrast first made the whole system simpler.

---

## Dusk is the same roles at night

The site has a day theme and a dusk theme. Dusk is not a second design. It's the same roles with different values: paper goes dark, ink goes light, the accent lifts so it still passes contrast.

That only works because no component knows what colour it is. A card asks for "card" and "ink," and the theme answers. The one trap is text on a solid ink fill. Ink turns light at dusk, so that text uses its own role, "on ink," which flips with it.

---

## The build checks itself

Every build runs a script that reads the finished pages and the styles behind them. It fails the build when:

1. Any text pair drops under 4.5 to 1, in day or dusk.
2. A style uses a colour, font size or letter-spacing that isn't a token.
3. A button isn't in Title Case, or any copy has an em dash.
4. An image has no alt text, or a control has no label.
5. Something that isn't a link or button moves on hover.

I wrote these after catching the same mistakes more than once. A rule I have to remember is a rule I'll eventually break. A rule the build enforces is just how the site works. The full story is in the case study [Design Systems That AI Follows](/work/ai-design-systems/).

---

## Buttons that can't come apart

Every button is an outlined pill with a solid shape of the same outline sitting just behind it. On hover, the shape slides home and fills the button.

The obvious way to build that is a second element. I didn't, because two elements can disagree. Change the corner radius on one and the shape drifts a pixel off the button. The shape is a box-shadow instead, and a shadow always takes the element's own corners. It can't drift.

The shape moves, not the button. I tried it the other way. If the button slides out from under a fast cursor, hover ends, it slides back, hover starts again, and it flickers forever.

---

## See it instead of reading about it

Two ways. The [System page](/system/) shows every token, type step and icon on one page. And the X-ray switch in the header lays the tokens and components over whatever page you're on, so you can see what each part is made of.

A design system for one person is still a design system. Fewer decisions, held longer, enforced by the code instead of by memory.
