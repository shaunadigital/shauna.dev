# Plan: one token source for code, Figma and Claude (2 Nov 2026)

**Status:** Draft for Shauna. Nothing built. Decisions marked OPEN need her.

## Status (2 Nov 2026)

- Figma file built: https://www.figma.com/design/UaYBadfQohgJvDGDvsVItd (Shauna's drafts, Starter plan). 70 variables with CSS code syntax, 12 text styles, a Tokens page, and a Components page with Button (Style x State, Label property) and Card, all bound to variables. Dusk mode skipped: Starter allows one mode per collection.
- Built through the Figma connection. `figma-plugin/` builds the same file from tokens.json for re-runs (for example after upgrading, to get Dusk).
- Added later on 2 Nov: Icon set (the 14 dev icons plus attach and send), Menu, Dialog, Sidebar and Chat composer from the eval's component specs (eval/fixtures/with-v3/DESIGN.md), and a Docs page. Text input and disabled states were left out on purpose: they aren't in the site code yet; add them to code and DESIGN.md first.
- The Figma plugin does not build these five yet (it builds Button and Card only).
- Next for Shauna: finishing pass (properties panels, spacing).

## Why

Design system job postings (Cohere, Celigo, Anthropic, Flodesk) all ask for the same three things:
- a Figma library built with variables, modes and component properties
- tokens that reach Figma and code from one source "rather than manual translation" (Celigo)
- a system "legible to Claude" or "something a model can read, reason about, and build with" (Anthropic, Cohere)

shauna.dev already has the third (DESIGN.md, check:ui, the eval in `eval/`). This plan adds the first two and
makes the third queryable, so the case study can say the system has three readers and show each one.

## What gets built

### 1. Tokens built by Style Dictionary

- Replace `scripts/tokens.mjs` with Style Dictionary reading `tokens/tokens.json`. The token file stays the one
  source; its shape may need small changes to Style Dictionary's format (`value`, `type`).
- Outputs:
  - `src/styles/tokens.css` (same variables as today, so no page changes)
  - `tokens/build/figma-variables.json` for Figma
  - `tokens/build/tokens.d.ts` so code gets autocomplete on token names
- Day and dusk stay as they are: dusk overrides become a second **mode**.
- check:ui keeps running after the build. The build must produce byte-identical CSS on day one, which
  proves the switch changed nothing.

### 2. The Figma library

Built fresh in Figma, not from old files.
- **Variables:** every color, space, radius and type token, imported from `figma-variables.json`. Collections
  match the token groups. Day and Dusk are modes on the color collection.
- **Text styles:** the type scale (DM Serif Display and LINE Seed JP), bound to the type variables.
- **Components**, each with variants and component properties, bound to variables only (no raw values):
  Button (fill, outline, text; default, hover, focus, disabled), Card, PhoneFrame, BrowserFrame, Tag,
  Site header (with and without the pins card), Nav item.
- **Documentation page:** usage notes for each component, taken from DESIGN.md so both say the same thing.
- **Code Connect** (OPEN, needs a Figma Organization or Enterprise plan; check current plan terms): link each Figma component to its Astro component so Dev
  Mode shows the real code.
- **Sync:** a script that pushes variable changes to Figma through the Figma Variables REST API (writes have needed an
  Enterprise plan; check current terms) or, on lower plans, the Tokens Studio plugin pulling `figma-variables.json` from
  GitHub. (OPEN: which Figma plan.)

### 3. A design system MCP server

A small MCP server in this repo (`mcp/`) that Claude or any MCP client can connect to. Tools:
- `get_tokens(group?)`: token names, values and what each is for
- `get_component(name)`: the component's props, states, sizes and its DESIGN.md rules
- `check_html(html)`: runs the same checks as check:ui on a snippet and returns each failure with the rule
  it broke
- `list_rules()`: the DESIGN.md rules as structured data

The server reads the same token file and DESIGN.md as the site, so it can't drift from them. The `check_html`
tool lets Claude check its own work against the system before handing it over, which is the step the
original booking card test was missing.

### 4. The eval becomes a release check

`eval/` already ran 200 builds across four rule versions. Turn it into a repeatable run:
- `npm run eval:system`: 5 fresh sessions per component (card, menu, dialog, sidebar, composer), scored by
  `score.mjs`.
- Run it whenever DESIGN.md, the tokens or the MCP server change. Save each run under `eval/runs/` with the date.
- Add a group that gets the MCP server instead of the files, so the case study can compare files vs MCP.
- Show the latest pass rate and run date on /system.

### 5. Portfolio updates

- Case study (/work/ai-design-systems): new section on the three readers, with Figma screenshots (variables
  panel with Day and Dusk modes, a component's properties panel), the MCP server in use, and the pass rate
  history.
- /system: link to the Figma library (view-only community file, OPEN) and the MCP server's README.
- Blog: the "three readers" post can then link to the real Figma side.

## Order

1. Figma refresher on variables, modes and component properties (Shauna; see "Getting current" below).
2. Style Dictionary swap with byte-identical CSS.
3. Figma variables imported, then text styles, then components.
4. MCP server with `get_tokens` and `check_html` first.
5. `eval:system` with the MCP group.
6. Case study and /system updates (design board first, desktop and phone).

## Getting current in Figma (Shauna)

The features these roles ask about, all added since 2023:
- **Variables and modes:** Figma's built-in tokens. Modes switch a whole collection (Day and Dusk).
- **Component properties:** boolean, text, instance swap and variant properties on one component.
- **Auto layout** with gap and padding bound to variables.
- **Dev Mode and Code Connect:** what engineers see when they inspect a design.
Figma's help center and its free learning resources cover these. Building this library is
the practice.

## Open decisions

1. Which Figma plan? Writes to variables by API and Code Connect need paid plans. Tokens Studio works on any plan.
2. Decided (2 Nov 2026): view-only link while it is being built; publish to Figma Community once the components and documentation page are finished.
3. MCP server: local only (run from the repo), or hosted so a reviewer can connect without cloning?
