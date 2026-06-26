# design-system mirror status

This `design-system/` tree mirrors the canonical `claude.ai/design` project
("TireFire Industries Design System", id `9d6a0e33…`). Pull with the DesignSync
tool / `/design-sync` skill, one file at a time (there is no bulk export).

## Mirrored so far
- `README.md` — full brand canon / visual foundations / content fundamentals.
- `SKILL.md` — Agent-Skills entry point + house rules.
- `components/core/Button.{jsx,prompt.md}` — representative starting-point component.

The **served runtime layer** (tokens, fonts, `styles.css`) is already complete
one level up under `src/tfi_livery/static/` and published to cairn — see the
foundation PR.

## Remaining to mirror (mechanical, follow-up)
- `components/core/`: Badge, Card, CautionBar, DoubleBorderBox, Input,
  ScoreTable, StatBlock, StatusDot, Tag — each `.jsx` + `.d.ts` + `.prompt.md`;
  plus `core.card.html`. (Button `.d.ts` still pending.)
- `guidelines/`: 14 `*.card.html` specimen cards (type/colors/spacing/brand).
- `ui_kits/`: `deliverator/` + `rubberstamp/` recreations + `theme-toggle.jsx`.
- `_adherence.oxlintrc.json` (lint config). `_ds_*` files are generated — skip.
- Binary assets (`assets/logos/*.png`, `burger-*.png`, `BrandGuidelines.pdf`):
  remain canonical in the design project; the vector marks (`logo.svg`,
  `favicon.svg`, `burger.svg`) also live in `//projects/tfi-forgejo-theme`.
  Mirror specific rasters into `src/tfi_livery/static/assets/` on demand.

## Drift pushed back to the design system
- `tokens/typography.css`: self-hosted `@font-face` → cairn (was a runtime
  Google Fonts `@import`).
- `styles.css`: absolute cairn `@import` URLs (survive cairn ns→blob redirects).
