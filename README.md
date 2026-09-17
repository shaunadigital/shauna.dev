# shauna.dev — RETIRED REPO, DO NOT EDIT

> **This repo is not the live site, and has not been since 2026-08-19.**
> Nothing you change here will ever reach a visitor.

The link-in-bio page at <https://shauna.dev/> is now served from
**[shaunagits/portfolio-2026](https://github.com/shaunagits/portfolio-2026)**,
the repo that also holds the portfolio and the blog.

| What you want to edit | Where it actually lives, in portfolio-2026 |
|---|---|
| The page | `src/pages/links.astro` |
| Its content (every link, one entry each) | `src/data/links.json` |

The `shauna-dev` Netlify project that used to build this repo has been
**deleted**. shauna.dev is now a domain on the `byshauna` project, which builds
portfolio-2026 and deploys on push to its `main`.

## What happened

- **2026-08-13** — the page was moved OUT of portfolio-2026 into this repo, with
  its own Netlify project and certificate. `CUTOVER.md` is the record of that.
- **2026-08-19** — that move was **reversed**. shauna.dev became the primary
  address for the portfolio itself, so the link-in-bio page was ported back into
  portfolio-2026 as `/links` and this repo was retired. The runbook, the
  verification and the two steps still outstanding are in portfolio-2026's
  `DOMAIN-SWAP.md`.

## Why this repo still exists

Its git history is the only record of how the link-in-bio page evolved while it
lived on its own. That is the whole reason it is kept. It is not archived on
GitHub yet, which is the last step of the retirement.

The page and its data (`src/pages/index.astro`, `src/data/links.json`) were
**deleted on 2026-09-17** so that nobody edits a copy that cannot ship. They
were already drifting: this repo's version still carried the Etsy shop link,
which was removed from the live site that day. Both files are in the history if
you ever need them:

```bash
git log --oneline -- src/data/links.json
git show <commit>:src/data/links.json
```

`npm run build` no longer produces a site here, by design.
