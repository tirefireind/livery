# design-system mirror status

This `design-system/` tree mirrors the canonical `claude.ai/design` project
("TireFire Industries Design System", id `9d6a0e33…`). Pull with the DesignSync
tool / `/design-sync` skill, one file at a time (there is no bulk export).

> **Read this before writing a component.** An unmirrored component is not an
> absent one — it is a component you cannot see. Everything under "remaining to
> mirror" exists in the design project and is canon. `list_files` against the
> project takes one call; check there before you invent anything.
>
> This is not hypothetical. The masthead/livery work (PR #689) re-derived the
> 8px piping, "one frame per page, spend it on the hero", and the offset-ring
> margin by scraping live CSS with a headless browser — all three were already
> written down in `DoubleBorderBox.prompt.md`, which was unmirrored and so
> invisible on disk. It also shipped a `Lede` component that was
> `DoubleBorderBox` with a new name, and hand-ported a table that was
> `ScoreTable`. The prose sites read worse than the dashboards for exactly one
> reason: the dashboards follow this system and the prose sites never did.

## Mirrored so far
- `README.md` — full brand canon / visual foundations / content fundamentals.
- `SKILL.md` — Agent-Skills entry point + house rules.
- `components/core/Button.{jsx,prompt.md}` — representative starting-point component.
- `components/core/DoubleBorderBox.{jsx,prompt.md}` — the hero frame (`.tfi-box`).
- `components/core/Badge.{jsx,prompt.md}` — status pill for tables/scoreboards.
- `components/core/ScoreTable.prompt.md` — the dense data table.

The **served runtime layer** (tokens, fonts, `styles.css`) is already complete
one level up under `src/tfi_livery/static/` and published to cairn — see the
foundation PR.

## Remaining to mirror (mechanical, follow-up)
- `components/core/`: Card, DoubleStripe, Input, StatBlock, StatusDot, Tag —
  each `.jsx` + `.d.ts` + `.prompt.md`; plus `core.card.html`. `.d.ts` still
  pending for Button/DoubleBorderBox/Badge/ScoreTable, and `ScoreTable.jsx`.
  (`CautionBar` is listed in older notes but is not in the project.)
- `guidelines/`: 14 `*.card.html` specimen cards (type/colors/spacing/brand).
- `ui_kits/`: `deliverator/` + `rubberstamp/` recreations + `theme-toggle.jsx`.
- `_adherence.oxlintrc.json` (lint config). `_ds_*` files are generated — skip.
- Binary assets (`assets/logos/*.png`, `burger-*.png`, `BrandGuidelines.pdf`):
  remain canonical in the design project; the vector marks (`logo.svg`,
  `favicon.svg`, `burger.svg`) also live in `//projects/tfi-forgejo-theme`.
  Mirror specific rasters into `src/tfi_livery/static/assets/` on demand.

## Pushed up from here
- `components/core/Masthead.{jsx,prompt.md}` — **new**. The system had no shared
  header: `ui_kits/*/…Header.jsx` are per-product recreations, not a component.
- `components/core/Loader.{jsx,prompt.md}` — **new**. The system had
  `assets/spinner.svg` but no component and no rules for using it.
- `components/core/DoubleBorderBox.prompt.md` — extended, additively: "one per
  page", and what the frame means on a prose page (the lede) where there is no
  scoreboard to spend it on.

## Known deviation: status colors on cream
`tokens/colors.css` maps `--status-ok` → `--tfi-green` and `--status-idle` →
`--tfi-dark-grey`. On the content sites' cream those are **1.87:1** and
**2.64:1** — both fail WCAG AA for the 12px bold text a `Badge` is. The
content livery (`src/tfi_livery/static/content.css`) darkens them to 4.51:1 and
keeps canon's role names and glyphs. The dashboards may want the same look at:
`--tfi-yellow` on cream is 1.70:1.

## Drift pushed back to the design system
- `tokens/typography.css`: self-hosted `@font-face` → cairn (was a runtime
  Google Fonts `@import`).
- `styles.css`: absolute cairn `@import` URLs (survive cairn ns→blob redirects).
