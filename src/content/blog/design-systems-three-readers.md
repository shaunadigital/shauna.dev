---
title: "Design systems now have three readers"
category: "Process"
description: "Designers and engineers have always read the design system. AI now reads it too, which makes one source of truth more important than which tool you design in."
readTime: "5 min read"
publishedDate: 2026-10-18
---

For most of my career, a design system had two readers. Designers worked from the Figma library and engineers worked from the code. Handoff and design review kept the two in step.

More of the interface is now built by AI, and that makes the model a third reader. It doesn't sit in design review, and it doesn't learn the system over time. It follows the rules it's given, and only those.

---

## Two copies drift

I've designed digital products for more than fifteen years, and for most of that time I built systems the standard way: the Figma library first, then handed to engineering. That setup means two copies of the system, and someone has to keep them matched by hand.

They match on the day of handoff. After that, a developer adjusts a gap to make something fit, or a designer updates a frame that never ships. A few months later, nobody is sure which copy is right. I call this the second-copy problem.

A team of people can live with it, because someone notices the difference in review. A model reading one copy has no way of knowing the other one changed.

---

## One source, read three ways

In my own work, the tokens are the source. Color, type, spacing and corners live in one token file, named by what they're for, and the site's CSS is generated from it. The rules live in a plain file called [DESIGN.md](/system/), written for people and for Claude at the same time.

Figma fits into that picture as another reader of the same tokens, through variables, rather than a second copy kept in sync by hand. It's still the right tool for exploring many directions quickly and for reviewing work as a group. It's also where most design teams keep the library they build with. What matters to me is whether every tool reads from the same source.

Most of my recent product work happens in Claude and in code, because the products are AI products and much of their design is behavior. On [808 Alerts](https://808alerts.com), a failed data source shows a banner, the last good data and an "as of" time instead of an empty screen. On the rescue platform, AI reads an uploaded vet bill and a person checks it before anything is saved. Those decisions are easier to judge in working code than in a frame.

---

## Testing the third reader

I wanted to know whether a model could actually build from the rules, so I [tested it](/work/ai-design-systems/). I gave a fresh Claude session nothing but my DESIGN.md and asked it to build a booking card. The card passed every automated check on my site. On review, though, every font size had been typed in by hand, and the whole card lifted on hover as if it were clickable, when it wasn't.

The cause was in my rules, not the model. I had documented seven type sizes but never made them tokens, so nothing could enforce them. When I audited my own site, I found 32 different font sizes across 108 declarations.

So I fixed the system rather than the card. Every type size became a token, and a new rule says only links and buttons move on hover. Both now fail the build when they break, and the hover check caught my own System page on its first run. A new Claude session, given the updated file and the same request, built the card again. It passed everything.

That test showed me what the third reader needs. A rule that only exists in prose is a suggestion to a model. A rule that exists as a token, with a check behind it, is something the model can follow and the build can enforce.

---

## What this means for design teams

If AI builds part of your interface, treat it as a reader of your design system. Keep the values in tokens that Figma and code both consume, and write the rules where a model can read them.

Then give a fresh session nothing but your system and ask it for a real component. Review what comes back as closely as you would a new teammate's work. The gaps it finds are the ones your team has been covering by hand.
