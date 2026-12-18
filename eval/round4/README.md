# Round 4: a held-out test of the design system

## The question
Rounds 1 to 3 tested the system on Harbor screens, and I changed the rules after looking at those results. So those
rounds can't show how the rules do on work they weren't tuned on. Round 4 asks: on a new app and on screens the rules
were not written against, does the system still keep Claude's builds consistent, compared with a standard DESIGN.md?

## Method
- **App:** Lantern, a made-up home-services scheduling app. Content is in `screens.json`, and wording templates are in
  `teams.json` (the same four teams as `eval/teams.json`, with Lantern in place of Harbor).
- **Groups:** `round4-system` (the frozen DESIGN.md and tokens.css) and `round4-open-spec` (the control, one standard
  DESIGN.md with the same values and no tokens file).
- **Size:** 12 screens x 2 models (`claude-sonnet-5-5`, `claude-opus-5-5`) x 2 wordings (`same`, `varied`) x 2 groups x
  2 builds = 192 builds.
- **Output:** `eval/round4/<model>/<same|varied>/<group>/<screen>/<n>/`.
- **Scoring:** `eval/round4/score.mjs`, the same scorer for both groups so the comparison is fair.

## Rules frozen
The rules are frozen as of the commit below. They must not change until every build is done and scored. If they do
change, this stops being a held-out test and has to start again.

- **Commit:** `8cd48ec22dc802b21146513b172cba72ee7cc205`
- `eval/fixtures/round4-system/DESIGN.md`: copy of `DESIGN.md`, sha256 `0b6ebadc5cac1bb40b16aeca91cdfb46a10cb315f124f3bb1aef6bf5e08eda28`
- `eval/fixtures/round4-system/tokens.css`: copy of `src/styles/tokens.css`, sha256 `3603b6b8571eab1bbe779aeb7700348ee10b10a1fc2ac5d99d84f22f09898eb6`

Both files are byte-identical to that commit. To check them: `shasum -a 256 eval/fixtures/round4-system/*`

## How held-out this is: fully
None of the 12 screen types appears in `eval/screens.json`, and the rules were frozen before these screens were chosen.
An earlier draft repeated five types (billing and invoices, notifications, account settings, empty state, setup wizard
step). Those were replaced before the full run.

| Round 4 screen | Key | In `eval/screens.json`? |
|---|---|---|
| Calendar | `calendar` | No |
| Search results | `search` | No |
| Service catalog | `catalog` | No |
| File upload | `upload` | No |
| Task board | `board` | No |
| Customer profile | `profile` | No |
| Job photo gallery | `gallery` | No |
| Pricing plans | `pricing` | No |
| Error page | `error` | No |
| Chat thread | `chat` | No |
| Report with a chart | `report` | No |
| Map with a list | `map` | No |

Held out here means new screen types on a new app. The screens still use common parts the rules have seen before, such
as buttons, fields and filter buttons, because reusing those parts on new screens is what this round tests.

## The control: what changed from `eval/fixtures/open-spec/`
Same format and sections, with values updated to the frozen tokens: the accent (#0263AC to #1F6A75), Sand (#EEF4FA to
#E4F0F2), Accent line (#9CC3EA to #9CCBD2), a new Wash colour (#F6F8F8), Accent tint removed (it is no longer a token,
and Sand does that job), fonts (Unbounded and Archivo to DM Serif Display and LINE Seed JP), the largest size (88 to
84), one letter-spacing value (0.04em to 0.05em), label weight (500 to 700), and buttons (pill to an 8px radius).
Rules from the live DESIGN.md that aren't token values, like "no small label above a heading", were not added. Those
rules are what the system group has and the control doesn't.

## How `round4/score.mjs` differs from `eval/score.mjs`
`eval/score.mjs` is hardcoded to the old system, so a correct build using today's teal and fonts would fail it.
Round 4 uses this copy for both groups, and `eval/score.mjs` itself is unchanged. These are all the differences:

1. **Tokens file:** reads `eval/fixtures/round4-system/tokens.css`, not `eval/fixtures/with-v1/tokens.css`. The allowed
   colours, type sizes, radii and letter-spacing all come from this file, so they are today's values.
2. **Allowed fonts:** DM Serif Display, LINE Seed JP and JetBrains Mono, not Unbounded, Archivo and JetBrains Mono.
   Unbounded now fails, even though the tokens keep it as `--font-pins`, because it is for the homepage headline only.
3. **Fonts loaded for rendering:** the Google Fonts stylesheet and the preload list use the new families, so
   measurements and screenshots use the right fonts. The stylesheet loads LINE Seed JP 400, 700 and 800.
4. **Header comment:** new text, and the tokens path is relative to `eval/round4/`.

Every check, threshold and the render size are unchanged. Worth knowing when reading results:

- The allowed palette is every day-theme colour in tokens.css, including component colours such as the rescue purple,
  `--live` and the terminal colours. A build could use one of those and still pass.
- The scorer does not check three things: the "no small label above a heading" rule, the "no serif under 28px" rule,
  and button shape. Passing does not mean a build followed those.
- The control is scored against the same token set, so both groups are held to the same values.

## Running it
- `bash eval/round4.sh --dry` lists the builds (192).
- `bash eval/round4.sh` runs them, 3 at a time. Finished builds are skipped, so it is safe to stop and re-run.
- Run builds from a normal terminal signed in to Claude Code. In the desktop app's own shell, `claude` reports
  "Not logged in".
- To score: `PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node --import ./eval/round4/playwright-hook.mjs eval/round4/score.mjs <run dir>`

## Status: run complete, read the problems below first
All 192 builds ran on 2026-11-05 with no errors or re-runs. It took about 56 minutes at 3 at a time and cost $30.89 at API rates: Sonnet $0.082 per build, Opus $0.239 per build. The rules, tokens, screens and scorer did not change during the run. Numbers are in `summary.json`, written by `summarize.mjs`.

| Model and group | Builds passed | Passed, without false failures | Screens passed | Button styles | Field styles | Text colours | Corners | Build time | Cost |
|---|---|---|---|---|---|---|---|---|---|
| Sonnet, standard DESIGN.md | 38/48 | 43/48 | 8/12 | 37 | 8 | 4 | 6 | 24 min | $3.01 |
| Sonnet, system | 45/48 | 46/48 | 9/12 | 33 | 5 | 4 | 6 | 31 min | $4.90 |
| Opus, standard DESIGN.md | 40/48 | 45/48 | 6/12 | 32 | 6 | 4 | 7 | 49 min | $9.06 |
| Opus, system | 36/48 | 43/48 | 4/12 | 33 | 8 | 4 | 7 | 64 min | $13.92 |

"Builds passed" is the scorer's output. "Without false failures" is my hand reading, described below. "Screens passed" means all 4 builds of a screen passed the scorer. Build time is the sum across builds.

### This did not test the system from Round 2
The system group showed no clear gain in button styles, 33 against 37 and 32. In Round 2 it was 7 against 25. The likely reason is the setup, not the new screens: the frozen file is the live `DESIGN.md`, which does not contain the rules that produced the Round 2 result. Those rules are the "Screens" section of `fixtures/with-v4` through `with-v6` (page layout, one form-field style, three button kinds in one size). The live file only says to write such rules, and points to a fixture folder the builders could not read. It also names `.btn` without supplying its CSS, so 93 of the 96 system builds wrote their own.

So Round 4 measured the live site's rules on new screens. It does not show that the Screens rules fail on held-out work, because they were not in the test. That has not been tested yet.

The system did tighten some things. 44px buttons: 115 of 129 and 107 of 125 in the system group, against 91 of 132 and 54 of 129 in the control. In the same wording, Sonnet went from 26 button styles to 18 and Opus from 21 to 17. In varied wording there was no gain (27 to 26 for Sonnet, 21 to 27 for Opus).

### False failures in the scores
I left the scorer unchanged during the run, so these are still in `summary.json` and `score.json`.
- **Six system builds, 1.00:1 contrast on `.btn`.** The fill is on `::after`, which the scorer can't see, so it compares white text with the white page. All 6 use that pattern, and the one screenshot checked (`catalog/2`) reads fine.
- **Six control builds, 84px on the error page.** My control spec lists 84px, but that token computes to 82px at the scorer's 1440px width, so following the spec fails. This was my mistake when writing the control, and it counts against the control only.
- **Five builds, hidden screen-reader text** (`sr-only`, `visually-hidden`) checked for size and font as if it were visible.
- **Four builds, chart value labels.** Labels sitting above a bar are checked against the bar's colour. I checked one screenshot (Sonnet, varied, control, `report/2`) and assumed the other three match.

The small radius failures (4px and under) stay counted as failures, though many are parts of drawings on the gallery and map screens, which the prompts asked for.

### Also worth knowing
- `inventory.mjs` still loads the old fonts. Re-counting with today's fonts gave the same button and field counts in all four rows.
- Opus system builds used 20 background colours, mostly see-through versions of palette colours, which the scorer allows. Text colours stayed at 4 everywhere.
- Opus cost 42% more than my estimate ($0.239 against about $0.17). System builds cost more than control builds on both models, because the system group reads a longer `DESIGN.md` and a tokens file.
