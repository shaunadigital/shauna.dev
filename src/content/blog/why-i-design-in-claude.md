---
title: "Why I design in Claude, not Figma"
category: "Process"
description: "I used Figma for years. For AI products I design in Claude now, because a mockup is a second copy of the product, and a second copy can't fail a build."
readTime: "5 min read"
publishedDate: 2026-10-18
---

I used Figma for years. I don't open it for product work anymore.

That isn't a dig at Figma. It's a good tool, and it shaped how a whole generation of designers works, me included. But the products I design now are built with AI, and some of the UI is built by AI too. For that work, designing in Claude is the better fit. Here's my case.

---

## The second-copy problem

A Figma file is a second copy of the product. The real one is the code.

The two match on the day the design is handed off. Then they drift. A developer nudges a gap to make something fit. A designer updates a frame that never gets built. Six months later nobody is sure which one is right, and someone spends a week finding out.

I call this **the second-copy problem**. Every hour spent keeping the copy in sync is an hour not spent on the product. It's worth paying when the copy is the fastest way to think. It isn't worth paying when you can design in the real thing just as fast.

---

## One copy, read by people and by Claude

When I design in Claude, there's one copy.

The tokens are the design. Spacing, color, type and corners live in one token file, named by what they're for, and the CSS is generated from it. The screens are real screens wired to those tokens. And the rules live in a plain file called [DESIGN.md](/system/), written for people and for Claude at the same time.

That last part is the reason I switched. Claude reads the rules directly and builds against them. So does every future session, without me explaining the system again. A mockup can show what a screen should look like. It can't tell the next person, or the next model, why.

---

## The test that changed my mind

I wanted to know if this actually held up, so I [tested it](/work/ai-design-systems/).

I gave a fresh Claude session nothing but my DESIGN.md and asked for a booking card. Every automated check passed. By the rules as written, the card was perfect.

Then I reviewed it anyway and found two problems. Every font size was typed by hand. And the whole card lifted on hover, promising a click it couldn't keep.

The cause wasn't Claude. My rules named seven type sizes but never made them tokens, so nothing could check them. When I counted, my own site used 32 different font sizes across 108 declarations. Claude hadn't broken the system. It had found the part that only existed in prose.

So I fixed the system, not the card. I made a real type scale where every size is a token, and added a rule that only links and buttons move on hover. Both now fail the build when they break. That new hover check caught my own System page on its first run. Then a new Claude session, same request, same blank slate, built the card again with the updated file. It passed everything.

You can't run that test on a mockup. A mockup can't fail a build.

---

## AI products are mostly behavior

The other reason is what AI products are made of.

A lot of their design isn't layout. It's what happens when data is late or the model gets something wrong. On [808 Alerts](https://808alerts.com), a failed source shows a banner, the last good data and an "as of" time. It never shows an empty screen. On the rescue platform, AI reads an uploaded vet bill and a person checks it before anything is saved.

Those decisions are hard to mock up and easy to see in working code. So I design them in working code.

---

## Where Figma still wins

I'd still reach for Figma for early, loose sketching, when I want to throw ten ideas on a board and not care about any of them yet. And it's great when a room full of people needs to point at the same thing.

But once I know what I'm building, I want one copy, rules that a model can read, and checks that can say no.

**Try this:** put your last shipped screen next to its Figma frame and count the differences. That number is what the second copy costs you.
