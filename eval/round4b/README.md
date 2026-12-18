# Round 4b: the system with its Screens rules, on new screens

## The question
Round 4 did not test the rules that produced the Round 2 result, because the live `DESIGN.md` had lost its Screens
section (page layout, one field style, three button kinds in one size) and the `.btn` CSS. Those are back. Round 4b
asks: on screens the rules were not written against, does the complete published system keep Claude's builds
consistent, compared with a standard DESIGN.md?

## Method
- **App:** Lantern again. Content is in `screens.json`. Wording templates in `teams.json` are copied from Round 4.
- **Groups:** `round4b-system` (the frozen DESIGN.md and tokens.css) and `round4b-open-spec` (the control).
- **Size:** 12 screens x 2 models (`claude-sonnet-5-5`, `claude-opus-5-5`) x 2 wordings (`same`, `varied`) x 2 groups x
  2 builds = 192 builds, the same as Round 4. The prompt text is the same as Round 4 apart from the screen content.
- **Output:** `eval/round4b/<model>/<same|varied>/<group>/<screen>/<n>/`.
- **Scoring:** `eval/round4b/score.mjs` for both groups, and for the rescore of Round 4.

## Rules frozen
The rules must not change until every build is done and scored.

- **Commit:** `cdb641a68af40802b377baf1004c872739da634a`
- `eval/fixtures/round4b-system/DESIGN.md`: copy of `DESIGN.md`, sha256 `e921d69bc07bc91ebe7fa37df54393ce9ff08ef9e640d2a8c1ee62ab0b480ed0`
- `eval/fixtures/round4b-system/tokens.css`: copy of `src/styles/tokens.css`, sha256 `3603b6b8571eab1bbe779aeb7700348ee10b10a1fc2ac5d99d84f22f09898eb6`

Both files are byte-identical to that commit. `tokens.css` is also byte-identical to Round 4's. To check them:
`shasum -a 256 eval/fixtures/round4b-system/*`

## Screens: 12 new types
`node eval/round4b/check-no-repeats.mjs` compares these with `eval/screens.json` and `eval/round4/screens.json` by key,
by type wording, and by any shared content word in the type name. It reports no repeats. It caught one near miss, which
I renamed rather than loosening the check: "customer sign-off" shared "sign" with "sign-in", so it became "work
completion".

| Screen | Key |
|---|---|
| Job estimate | `estimate` |
| Weekly timesheet | `timesheet` |
| Parts inventory | `inventory` |
| Job safety checklist | `checklist` |
| Customer reviews | `reviews` |
| Help article | `article` |
| System status | `status` |
| Release notes | `changelog` |
| Technician leaderboard | `leaderboard` |
| Customer feedback survey | `survey` |
| Work completion | `completion` |
| Booking confirmation | `confirmation` |

Held out means new screen types. The app is not new: Round 4 already used Lantern. The rules were also frozen before
these screens were chosen.

## The control: what changed from `eval/fixtures/round4-open-spec/`
The Round 4 fixture stays as it is, so the updated control is a new folder, `eval/fixtures/round4b-open-spec/`. Two lines
changed:

1. **Largest size, 84 to 82.** This is the mistake from Round 4: the token computes to 82px at the scorer's 1440px width,
   so following the old spec failed.
2. **Input radius, 12px to 8px.** The Screens section sets field corners to `--radius-sm`. Today's tokens are otherwise
   the same as Round 4's.

Rules that aren't values, including the Screens section, were not added. Those are what the system group has and the
control doesn't.

## How `round4b/score.mjs` differs from `round4/score.mjs`
1. **Fill on `::before` or `::after`:** a pseudo-element's fill counts when it is positioned, sits under the text's
   position (offsets and transforms included) and is painted below the text. The topmost one wins.
2. **Fill drawn with a box-shadow:** an inset, unblurred shadow large enough to cover the element counts as a fill. An
   outer shadow never does, because it paints outside the element and so is never behind that element's own text.
3. **Hidden screen-reader text:** `sr-only` and `visually-hidden` text (a 1 to 2px clipped box, a zero `clip`, a 50% or
   more `clip-path`, or positioned off screen) is no longer checked for colour, size, font, spacing or contrast.
4. **Chart labels:** a parent's background counts only if the text sits inside the parent's box, so a label above a bar
   is checked against what is actually behind it. `html` and `body` always count.
5. **Fonts:** see below.
6. **Output folder:** `SCORE_OUT` and `SCORE_BASE` send results elsewhere, which is how Round 4 was rescored without
   touching its build folders.
7. **Tokens path:** reads `round4b-system/tokens.css`, which is byte-identical to Round 4's.

Every other check and threshold is the same, and so is the render size. `test-score.mjs` proves each fix clears the
false failure and still catches the real failure beside it (11 cases).

The scorer still does not check the "no small label above a heading" rule, the "no serif under 28px" rule, or button
shape. It also does not check the Screens rules for page layout, navigation and tables. Style counts come from
`inventory.mjs`.

## Fonts
`fonts.mjs` loads the site's own `src/styles/fonts.css` with its font files inlined, for every build in both groups, in
both the scorer and `round4b/inventory.mjs`. Requests to Google Fonts are blocked, so nothing depends on the network or
on what a build linked (no Round 4 build linked a web font). If DM Serif Display or LINE Seed JP fails to load, the
scorer records an error for that build instead of scoring it with fallback fonts. JetBrains Mono is not self-hosted, so
it is not loaded. The font check reads the family name, so that changes no result.

## Round 4 rescored
`eval/round4/summary-rescored.json` holds all 192 builds rescored with this scorer. The builds, their `score.json` files
and `summary.json` are unchanged.

| Model and group | Builds passed (was) | Screens passed (was) | Button styles | Field styles | Text colours | Corners | Cost |
|---|---|---|---|---|---|---|---|
| Sonnet, standard DESIGN.md | 40/48 (38) | 9/12 (8) | 37 | 8 | 4 | 6 | $3.01 |
| Sonnet, system | 46/48 (45) | 10/12 (9) | 33 | 5 | 4 | 6 | $4.90 |
| Opus, standard DESIGN.md | 42/48 (40) | 8/12 (6) | 32 | 6 | 4 | 7 | $9.06 |
| Opus, system | 41/48 (36) | 8/12 (4) | 33 | 8 | 4 | 7 | $13.92 |

- **12 builds now pass, 2 now fail.** Failures went from 33 to 23, and style counts did not change.
- **The 2 new failures are real.** In both `upload/1` Opus system builds the `::after` offset shape paints over the
  button's own fill, so "Choose Files" is ink on ink and unreadable. I checked screenshots of both. The old scorer
  could not see this.
- **6 of the 23 are still the 84px spec mistake,** three on each model, all control builds. The scorer is right to fail
  84px, so they stay in the table. Without them the control would be 43/48 on Sonnet and 45/48 on Opus. Round 4b's
  control no longer has this problem, so keep it in mind when comparing the two rounds.
- **The chart label fix confirmed what I had assumed.** All 4 builds pass now. Their labels sit above the bars.

## Running it
- `bash eval/round4b.sh --dry` lists the builds (192).
- `bash eval/round4b.sh` runs them, 3 at a time. Finished builds are skipped, so it is safe to stop and re-run.
- Run builds from a terminal signed in to Claude Code. In the desktop app's own shell, `claude` reports "Not logged in".
- To score: `PLAYWRIGHT_MODULE=/path/to/node_modules/playwright/index.mjs node --import ./eval/round4b/playwright-hook.mjs eval/round4b/score.mjs <run dir>`
- To count styles: the same command with `eval/round4b/inventory.mjs`.
- To summarize: `node eval/round4b/summarize.mjs eval/round4b eval/round4b/summary.json`

## Status: run and scored
All 192 builds finished on the first try, with no session errors and no missing files, so nothing was re-run. Frozen
files were unchanged throughout. Scores are in `summary.json`. Style counts use `eval/inventory.mjs`, the Round 4
inventory. Recounting with `round4b/inventory.mjs` and today's fonts changed one number: Sonnet control buttons, 35 to 33.

| Model and group | Builds passed | Screens passed | Button styles | Field styles | Text colours | Corners | Cost |
|---|---|---|---|---|---|---|---|
| Sonnet, standard DESIGN.md | 47/48 | 11/12 | 35 | 16 | 4 | 5 | $3.30 |
| Sonnet, system | 44/48 | 11/12 | 3 | 2 | 4 | 4 | $5.20 |
| Opus, standard DESIGN.md | 47/48 | 11/12 | 26 | 14 | 4 | 5 | $10.20 |
| Opus, system | 38/48 | 8/12 | 4 | 2 | 4 | 6 | $14.32 |

- **12 of the 14 system failures come from the system's own Quiet button.** `.btn--text` has almost no side padding and
  no minimum width, so "Skip" is 37 to 40px wide and "No" is 25 to 28px, under the system's own 44px target rule. The
  builds copied the CSS as written. Without these 12, the system would be 48/48 on Sonnet and 46/48 on Opus.
- **One control failure is a scorer false failure.** Opus `same` `inventory/2` fails Title Case only because the copy check
  reads hidden screen-reader text in its Reorder buttons. The scorer stayed frozen, so the result stands.
- **Round 4 and 4b use different screens,** so style counts compare groups within a round more safely than across rounds.
