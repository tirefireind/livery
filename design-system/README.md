# TireFire Industries — Design System

> *"Delivered is a state of being. The pizza does not stop for anyone."*

A design system for **TireFire (Heavy) Industries** — at once a joke and a
deadly-serious effort to build industrial-grade (or better) infrastructure in a
**punk / homelab / DIY** environment. The brand wears its self-deprecation on
its sleeve: it is literally a tire fire and a sesame-seed hamburger. Underneath
the bit is a coherent, opinionated visual language — bold **DEC PDP-era**
colors, relentless **monospace**, cream "casing" backgrounds, and dense,
high-signal scoreboards.

This folder is the machine-readable design system: tokens, brand assets,
reusable React primitives, and product UI-kit recreations. A compiler indexes
it automatically (see the root layout below).

> **Repo note:** this `design-system/` tree mirrors the canonical
> `claude.ai/design` project ("TireFire Industries Design System"). The *served*
> runtime tokens, fonts, and CSS live one level up under
> `src/tfi_livery/static/` (and are published to cairn); this tree holds the
> design-system source — brand canon, component prototypes, specimen cards, and
> ui-kit recreations.

### Brand canon (from the original development spec)

- **It is a parody of high-availability posturing in Silicon Valley.** The org
  site presenting an *error page* is part of the bit. The members are industry
  professionals at "Real Serious Companies with Real Serious Names" whose own
  internals are "held together with… duct tape and cobwebs."
- **Punk-rock coping mechanisms:** *"let it burn"* and *"can I start drinking
  yet"* are the house mantras. *"Amidst the unturn'd green fields of software
  engineering; we shovel coal into bird-shaped furnaces; tend to the dumpster
  fires; own the tire swing ablaze."*
- **"Heavy Industries"** is a deliberate callback to **l0pht Heavy Industries**
  (1990s hacker collective) and to East-Asian industrial conglomerates
  (Fuji/Hyundai/Daewoo Heavy Industries) — consumer ambitions riding on serious
  industrial capacity. The grandiosity is the joke; the capability is real.
- **aspirational.cloud** — they own the domain because they "aspire one day to
  actually have a cloud instead of a theoretical strategy FOR a cloud."
- **"The Journey is 1% Finished"** — borrowed eng-slogan energy: software is
  never *finished*.
- **DEC retro is the north star.** The Digital Equipment Corporation visual
  language (PDP-11, PDP-8/f front panels) has "far more staying power than the
  hardware itself" — bold switch-colors on cream chassis, set in mono.
- **Murphy's Law is operational doctrine.** The press photo is gorgeous; then a
  forklift goes clear through the one machine you needed, or someone transposes
  cable 3 to socket 2 and it's in Tokyo and will never be fixed. *"Something
  chaotic and evil at work in our facilities."*
- **Reference aesthetic:** the punk/metal gig-poster house
  `allhailtheblackmarket.com` — bold, high-contrast, hand-set, a little feral.

---

## Sources

These are the materials this system was built from. The reader may not have
access; links are recorded for provenance.

| Source | Where | Notes |
| --- | --- | --- |
| Banner / org site | https://tirefireind.us/ | Marketing landing page |
| Ollama frontend | https://ollama.tirefireind.us/ | Local LLM hosting UI |
| The Deliverator | https://deliverator.tirefireind.us/ | Deploy scoreboard (Bazel-style targets) |
| marge | https://marge.tirefireind.us/ | Merge-queue bot dashboard |
| klepsydra | https://klepsydra.tirefireind.us/ | Scheduler ("water clock") |
| rubberstamp | https://rubberstamp.tirefireind.us/ | Automated PR-review scoreboard |
| Forgejo | https://git.tirefireind.us/ | Self-hosted git (`arrdem/source` monorepo) |
| `uploads/BrandGuidelines.pdf` | project filesystem | Logo, color, type guidelines |
| `uploads/tfi.css` | project filesystem | **Canonical** shared brand stylesheet — the de-facto pre-existing design system |
| `uploads/theme-tirefire-{light,dark,auto}.css` | project filesystem | Full Forgejo themes — source of the dark-mode steel ladder + semantic mapping |
| Logo set | `uploads/Logo*.png`, `logo.svg`, `favicon.svg` | Wordmark, monogram, burger mark |

The products are server-rendered **scoreboards** by `arrdem` (Reid McKenzie):
read-only public dashboards over a private homelab CI/CD + deploy pipeline.
They all link the single shared `tfi.css`, which this system formalizes and
extends into tokens + components.

---

## The products at a glance

- **The Deliverator** — deploy scoreboard. Big stat blocks (deliveries all-time
  / 30-day / today), a leaderboard table of Bazel-style targets
  (`//projects/sloppy-joe:deploy_deliver`) with Build / Apply / Deploy timings
  and `✓ deployed` / `✗ failed` / `—` status. Snow-Crash naming throughout.
- **rubberstamp** — review scoreboard. Stat blocks (reviews posted / approvals /
  changes requested / awaiting), an open-PR table with CI status + review state
  badges, links into Forgejo.
- **marge** — merge-queue bot dashboard. Reconcile-loop heartbeat, queue.
- **klepsydra** — scheduler / time-based jobs.
- **ollama** — local LLM hosting frontend.

---

## CONTENT FUNDAMENTALS

How TireFire writes. The voice is the product.

**Register — deadpan sysadmin with a literary streak.** Terse, lowercase,
technical. Dry humor delivered straight-faced; never winking emoji-speak. It
quotes *Snow Crash* without explaining the joke and assumes you get it.

- **Casing:** Product names are **lowercase** (`marge`, `rubberstamp`,
  `klepsydra`, `deliverator`) — except the parent brand, **TireFire** /
  **TIREFIRE INDUSTRIES** (the wordmark is all-caps). UI section headers are
  Sentence case or lowercase ("Open pull requests", "Recent deliveries").
  Caps-with-tracking is reserved for the wordmark tagline ("INDUSTRIES") and
  small label chips.
- **Person:** Mostly **impersonal / third-person about the system** — "Dispatches
  a Joe worker to review each PR", "marge merges once it approves." Rarely "you",
  never "we love...". The machines are the subject.
- **Taglines & flavor text:** literary, fatalistic, funny.
  - "Delivered is a state of being. The pizza does not stop for anyone."
  - "Dispatches a Joe worker to review each PR once it's quiet and CI has finished."
  - Brand-level mantras: *let it burn* · *can I start drinking yet* · *the
    journey is 1% finished* · *we aspire to have a cloud instead of a strategy
    for a cloud* · *own the tire swing ablaze*.
  - **Murphy's-Law fatalism** is fair game for empty/error states: the forklift
    through the machine, cable 3 in socket 2, the box that's in Tokyo and will
    never be fixed.
- **Microcopy facts are precise.** Times are relative ("13m ago", "3d ago").
  Footers state operational truth plainly: "public read-only scoreboard ·
  auto-refresh 30s · all times relative".
- **Numbers are the headline.** A screen leads with a giant count and a small
  label beneath it ("464 / Deliveries (all time)"). Let the data shout.
- **Status is words + a glyph, not prose:** `✓ deployed`, `✗ failed`,
  `Changes requested`, `In review`, `Approved`, `—`.
- **Identifiers are sacred** and shown verbatim in mono: Bazel labels
  (`//projects/marge:deploy_deliver`), short SHAs (`1a611d5f`), release tags
  (`sloppy-joe-61b31ee20ac2`), branch arrows (`arrdem/foo → trunk`).
- **Emoji:** essentially none in UI chrome. The only "emoji-adjacent" marks are
  the functional check/cross status glyphs (✓ ✗ —) and the burger mascot as an
  illustration. Do **not** sprinkle 🎉🚀✨.
- **Punctuation:** middot `·` as a separator in footers/meta; em-dash and
  arrows `→` for relationships.

**Do:** be terse, lead with the number, quote the bit if it lands, keep
identifiers raw. **Don't:** corporate enthusiasm, exclamation marks, emoji
confetti, Title Case Everywhere, explaining the joke.

---

## VISUAL FOUNDATIONS

**Overall vibe.** A DEC minicomputer front panel rendered for the web: bold
saturated switch-colors (off-red, orange, amber) on a cream chassis, set in
unapologetic monospace. Utilitarian, dense, high-contrast, flat. Think
`htop` meets a 1970s rack-mount label, with a hamburger sticker on it.

**Color.**
- Page background is **cream** (`--tfi-cream #f5f9ef`) — paper/casing, never
  pure white. Inset surfaces (`pre`, cards, inputs) step up to paper-white
  `--tfi-white #f4f8ee`.
- The accent ladder is **orange → red**: orange (`#ca4f1f`) is the resting
  brand/action color; **red (`#bb2d2e`) is the hover/heat state**. This
  orange-heats-to-red move is the single most characteristic interaction in the
  brand (buttons, links).
- Amber/yellow (`#eeb922`) = accent underlines, warnings, the outer ring of the
  double-border box. Green (`#a5c426`) = go/success. Blue (`#288bc2`) = links &
  info (but links flip to orange on hover). Black is a deep indigo-black
  (`#171426`), used for text and for DEC "front-panel" inverted surfaces.
- Imagery is **warm and flat** — the burger mark is solid orange/red/amber
  fills, no gradients, no photography. Keep palette warm; cool blue is an accent
  only.

**Dark mode (used routinely).** TireFire ships a full dark configuration (the
Forgejo `theme-tirefire-dark`). It is **not pure black** — it rides a
purple-tinted **"steel" ladder** from `#0b0914` (panel/nav) through `#17142a`
(page, ≈ `--tfi-black`), `#1e1b33` (insets), `#26233a` (cards), up to `#e2dfec`
(body text). The accent inverts its ramp: orange rests as a **brightened peach**
`#e58863` and **deepens** through `#d96d42` to true brand orange `#ca4f1f` on
hover/press — so the "heat" gesture survives. Links lighten to `#4ea3d0`; status
colors brighten for legibility on the steel ramp. **Activation:**
`<html data-theme="dark">` (or `"light"` to force), else it follows the OS via
`prefers-color-scheme`. Because only the *semantic* aliases are remapped
(`tokens/theme-dark.css`), every component themes automatically — author against
`--bg-page` / `--surface-card` / `--text-body` / `--accent`, never raw hexes.

**Type.**
- **Monospace is the body and UI face** — `JetBrains Mono` webfont over a
  `Menlo / Consolas / DejaVu Sans Mono` native stack. Tables, stats, labels,
  paragraphs: all mono. Tabular numerals everywhere data lives.
- The **display/brand face is Aaux Next** (per guidelines) — a friendly
  humanist sans used in the logo lockups. ⚠️ **Substituted with Hanken Grotesk**
  because Aaux Next is commercial and no file was provided. Used only for
  occasional large display headings; products themselves stay mono.
- Headings: `h1` bold ~1.8rem with an **orange underline accent**; `h2` ~1.1rem
  bold with a **yellow underline** (`text-decoration` underline, offset 0.15em).
  Underline-as-accent is a brand signature.

> **Repo drift-correction:** webfonts are **self-hosted on cairn**, not loaded
> from Google Fonts at runtime (no third-party dependency / privacy leak;
> CDN-cacheable). `tokens/typography.css` uses `@font-face` → cairn and
> `styles.css` uses absolute cairn `@import` URLs. See `src/tfi_livery/static/`.

**Backgrounds & texture.** Flat cream fields. No gradients, no blur, no
glassmorphism. Optional motif: the burger mark or TF monogram as a large,
low-key illustration. The `burger-tirefire-bg.png` is a centered mascot on
cream. No repeating patterns; the texture is *typographic density*.

**Caution / warning-sign motif.** "When you work in the future, you need to
know the warning signs." Industrial **hazard striping** (45° yellow/black or
orange/black bars) and caution-label framing are an on-brand device for
warnings, error states, and danger callouts — evoking datacenter signage and
Murphy's Law. Use sparingly and functionally, never as decoration.

**Borders & the signature box.** Borders do the structural work that shadows do
elsewhere. Hairlines are `1px --tfi-light-grey`; emphasis borders are
`2px`. The brand's hero device is the **double-border box** (`.tfi-box`): an
`8px` orange border with a second `8px` **yellow** border offset `-18px` behind
it via `::before`, on a paper-white fill, `1em` radius. Use it to frame hero
content.

**Corner radii.** Small and square-ish: `3px` code/tags, `4px`
buttons/inputs/cards, `8px` panels. Fully-round (`999px`) only for status dots
and avatars. Nothing is pill-shaped or super-rounded.

**Shadows.** Minimal. The brand leans on solid borders, not elevation. A
faint `0 2px 6px rgba(23,20,38,.12)` is the ceiling; most cards have **no**
shadow and a hairline border instead. On black "panel" surfaces, a 1px inset
light line suggests bezel.

**Hover states.** **Color shift, warming up:** orange→red on buttons; blue→orange
(plus underline appears) on links; table rows tint to cream/zebra on
`tr:hover`. No scale-up, no glow.

**Press / active states.** Step to a **darker shade** of the same hue
(`--tfi-orange-dark`, `--tfi-red-dark`). Optionally a 1px downward nudge. No
bounce.

**Focus.** `outline: none` replaced by **border-color → orange** on inputs, plus
an optional soft orange focus ring (`--ring`, `0 0 0 3px rgba(202,79,31,.35)`).

**Animation.** Sparse and mechanical. Spinners (`spinner.svg`) for loading;
scoreboards "auto-refresh 30s". Prefer instant state changes and short
linear/ease transitions (~120–160ms) on color. No easing-bounce, no parallax,
no decorative motion. Respect `prefers-reduced-motion`.

**Transparency & blur.** Used only for subtle tints — status backgrounds at
~8% alpha (`rgba(187,45,46,.08)` for errors), the focus ring. No backdrop blur.

**Layout rules.** Centered single column, `max-width ~960px`, generous
`2rem` page padding, content `margin: 0 auto`. Left-aligned everything inside.
`hr` is a `2px` yellow rule. Footers are tiny (`0.75rem`) dark-grey, middot-
separated. Tables go full-width, `border-collapse`, orange header underline,
right-aligned tabular numbers (`.num`).

**Cards.** Paper-white fill, hairline `--tfi-light-grey` border (or `2px` for
emphasis), `4px` radius, little/no shadow. The fancy variant is the
double-border `.tfi-box`.

---

## ICONOGRAPHY

The brand is **icon-light and glyph-first**. There is no custom icon font.

- **Functional status glyphs** are plain Unicode, rendered in the status color:
  `✓` (deployed / approved, green), `✗` (failed / changes-requested, red),
  `—` (not run / pending, dark-grey), `·` (meta separator), `→` (branch/flow).
  These carry almost all the "iconographic" load in the products.
- **No emoji** in UI chrome (see Content Fundamentals).
- **Logos & marks** live in `assets/logos/` (see below) plus the burger mascot
  (`assets/burger.svg`, `assets/burger-1024.png`, `assets/burger-bg.png`) and
  `assets/favicon.svg`. The **burger** is the playful mascot; the **TF
  monogram** and **TIREFIRE wordmark** are the serious marks.
- **Loading:** `assets/spinner.svg`.
- **Substitution policy for UI icons:** where a product genuinely needs line
  icons (nav, toolbar), use **Lucide** from CDN (`https://unpkg.com/lucide@latest`)
  — clean 2px-stroke, square-ish, matches the utilitarian flat feel. This is a
  ⚠️ substitution (no native icon set exists in the brand); keep usage minimal
  and monochrome (`currentColor`), never multicolor.

### Logo assets (`assets/logos/`)
Guideline rules: scale proportionally (never stretch), keep clear space, always
high-contrast, single-color **or** the orange/yellow/red layered option.

| File | Mark | Use |
| --- | --- | --- |
| `wordmark-color.png` | TIREFIRE INDUSTRIES, layered yellow/orange/red | Primary, light bg |
| `wordmark-mono.png` | TIREFIRE INDUSTRIES, single color | Single-color light bg |
| `wordmark-drk-color.png` | Wordmark for dark backgrounds | On `--tfi-black` |
| `monogram-color.png` | TF monogram + "TIRE FIRE", layered | Compact, light bg |
| `monogram-mono.png` | TF monogram, single color | Favicon-scale / single-color |
| `monogram-drk-*.png` | Monogram for dark backgrounds | On `--tfi-black` |
| `burger.svg` / `burger-1024.png` | Hamburger mascot | Playful contexts, favicons |
| `favicon.svg` | Site favicon | Tabs |

(Variants `-03/-04`, `-06/-07`, `-10/-11`, `-13/-14` are additional
color/contrast treatments from the guideline export — kept for completeness.)

> **Repo note:** raster logo PNGs + `BrandGuidelines.pdf` remain in the
> `claude.ai/design` project (their canonical home); the vector marks
> (`logo.svg`, `favicon.svg`, `burger.svg`) also live in
> `//projects/tfi-forgejo-theme`. Mirror specific rasters into
> `src/tfi_livery/static/assets/logos/` on demand when a surface needs them.

---

## Root layout / index

- `styles.css` — **import-only entry point** consumers link. Reaches all tokens.
- `tokens/` — `colors.css` (base palette + steel ladder), `typography.css`,
  `spacing.css`, `theme-dark.css` (dark-mode semantic remap; `data-theme` /
  `prefers-color-scheme`).
- `assets/` — `logos/`, burger mascot, favicon, spinner.
- `guidelines/` — foundation specimen cards (Type / Colors / Spacing / Brand)
  shown in the Design System tab.
- `components/core/` — reusable React primitives, each with `.jsx` + `.d.ts` +
  `.prompt.md`, all bundled to `window.TireFireIndustriesDesignSystem_9d6a0e`:
  - **Button** — orange→red action button (primary / secondary / ghost)
  - **Badge** — status pill (ok / warn / fail / idle / info) with glyph
  - **StatusDot** — small solid status dot
  - **StatBlock** — the signature big-number scoreboard stat
  - **Card** — hairline / emphasis / dark-panel surface
  - **ScoreTable** — the dense scoreboard data table
  - **Input** — mono text input (focus heats to orange)
  - **Tag** — code-chip for SHAs / branches / release names
  - **CautionBar** — hazard-striped warning callout
  - **DoubleBorderBox** — the signature `.tfi-box` hero frame
- `ui_kits/` — full interactive product recreations:
  - `deliverator/` — The Deliverator deploy scoreboard (stat row, tabbed
    leaderboard / recent tables, live target filter)
  - `rubberstamp/` — review scoreboard (stat row, open-PR table, click-to-expand
    Joe-worker review panel)
- `SKILL.md` — Agent-Skills-compatible entry point.
- `_ds_*` files are **generated** — do not edit.

### Starting points
- Components marked as starting points: Button, Badge, StatBlock, ScoreTable,
  CautionBar, DoubleBorderBox.
- Screens marked as starting points: the Deliverator and rubberstamp boards.

> ⚠️ **Open substitutions for the user to confirm:** (1) **Aaux Next → Hanken
> Grotesk** for the display face, and (2) **Lucide** for the (otherwise
> nonexistent) UI icon set. Provide Aaux Next webfonts and/or an icon
> preference to make these exact.
