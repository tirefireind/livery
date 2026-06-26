---
name: tirefire-design
description: Use this skill to generate well-branded interfaces and assets for TireFire (Heavy) Industries, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

# TireFire Industries — design skill

TireFire Heavy Industries is a parody of high-availability posturing in Silicon
Valley — punk/homelab/DIY infrastructure with a DEC-retro, monospace,
cream-and-fire-orange visual language. *"Delivered is a state of being."*

Read **`README.md`** first — it is the full design guide: brand canon, content
fundamentals (voice/tone/casing), visual foundations, iconography, and the
manifest of everything in this folder.

Then explore the other files:
- `styles.css` + `tokens/` — link `styles.css` to inherit all color, type, and
  spacing custom properties.
- `assets/` — logos (wordmark, TF monogram, burger mascot), favicon, spinner.
- `guidelines/` — foundation specimen cards (Type / Colors / Spacing / Brand).
- `components/core/` — reusable React primitives (Button, Badge, StatBlock,
  ScoreTable, Card, Input, Tag, StatusDot, DoubleStripe, DoubleBorderBox). Each has
  a `.prompt.md` with usage.
- `ui_kits/deliverator/` and `ui_kits/rubberstamp/` — full product recreations.

## How to work
If creating **visual artifacts** (slides, mocks, throwaway prototypes), copy the
assets you need out of `assets/`, link `styles.css`, and produce static HTML files
the user can view. If working on **production code**, copy assets and read the
rules here to become an expert in designing with this brand.

The components are bundled to `window.TireFireIndustriesDesignSystem_9d6a0e`
after `_ds_bundle.js` loads; mount them in a `<script type="text/babel">` block
(see any `ui_kits/*/index.html` for the exact wiring).

If invoked without guidance, ask what the user wants to build, ask a few
focused questions, and act as an expert designer who outputs HTML artifacts
**or** production code, depending on the need.

## House rules (don't violate)
- Monospace everywhere; cream page, paper-white insets; never pure white.
- **Dark mode is routine:** set `<html data-theme="dark">` (or follow the OS). It
  rides the purple-tinted steel ladder, never pure black; author against semantic
  tokens (`--bg-page`, `--surface-card`, `--text-body`, `--accent`) so both themes
  work for free.
- Orange (`--accent`) heats to **red** on hover; press = darker shade. No glow/scale.
- Borders over shadows. Small radii. No bluish-purple gradients, no emoji confetti.
- Product names are lowercase (`marge`, `rubberstamp`); the parent brand is TIREFIRE.
- Lead with the big number. Keep identifiers (SHAs, Bazel labels) raw in mono.
- For errors/warnings, use a red `Badge` or a red-bordered `Card`; quote the lore where it lands.
