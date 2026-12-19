# tfi-livery — TireFire Industries shared brand livery

The shared visual livery every TireFire service dashboard wears: design tokens,
self-hosted webfonts, and the `tfi.css` component stylesheet, plus the brand
assets (logos, favicons, the burger mascot). One source of truth so doorman,
deliverator, rubberstamp, marge, and the `kan` board all render as the same
system instead of each re-inlining their own copy.

There are two halves:

- **`src/tfi_livery/static/`** — the *served* runtime: `styles.css` (import-only
  entry point), `tokens/*.css`, `tfi.css` (components), `content.css`, the
  `assets/fonts/*.woff2`, and `assets/img/*`. These are published to cairn and
  linked by every property. `statics.py` also exposes them as a Starlette
  `StaticFiles` app so a Python service can mount them at `/static` directly.
- **`design-system/`** — the *non-served* design-system source: brand canon,
  React component prototypes, guideline specimen cards, and UI-kit recreations.
  This tree mirrors the canonical external design system; see
  [`design-system/README.md`](design-system/README.md) for the full brand
  language (voice, color, DEC-front-panel aesthetic, component catalog).

This is **not a workload** — no image, no Tillerfile. Its deployable artifact is
a set of immutable blobs on cairn that every property links.

## The look, in brief

A DEC minicomputer front panel for the web: saturated switch-colors (off-red,
orange, amber) on a cream chassis, set in unapologetic monospace. The signature
interaction is **orange heats to red** on hover/press. Dark mode rides a
purple-tinted "steel" ladder and is selected by `<html data-theme="dark">` or the
OS `prefers-color-scheme`. Author against the semantic aliases (`--bg-page`,
`--surface-card`, `--text-body`, `--accent`), never raw hexes, and every
component themes automatically.

### Fonts — mono-first, self-hosted

Monospace is the body and UI face: **JetBrains Mono** (webfont) over a
`Menlo / Consolas / DejaVu Sans Mono` native stack. The display/brand face is
**Hanken Grotesk** (a substitute for the commercial Aaux Next), used only for
occasional large headings; products themselves stay mono.

JetBrains Mono and Hanken Grotesk are open-source (SIL OFL), so
`tokens/typography.css` loads them from [Fontsource](https://fontsource.org) on
jsDelivr, pinned to its major version. cairn hosts only what no public library
carries: the commercial faces (`content.css`), our tokens and our images.

### Signature components (`tfi.css`)

- **`.tfi-box`** — the hero device: an `8px` orange border with a second `8px`
  yellow border offset `-18px` behind it via `::before`, on a paper-white fill.
- **`.status-box`** — the topline **scoreboard** every service leads with: a flex
  row of label-over-value cards. Defined once here; do not re-inline per project.

  ```html
  <div class="tfi-box status-box">
    <div class="item"><span class="label">Queued</span><span class="value">3</span></div>
    <div class="item"><span class="label">Merged</span><span class="value">128</span></div>
  </div>
  ```

  `.label` is small uppercase grey; `.value` is `1rem` bold. doorman, deliverator,
  rubberstamp, and marge all read this one definition — reuse it when adding a new
  dashboard rather than inventing card CSS.
- **`.tfi-tally`** — the phone-first scoreboard: a ruled grid of figure tiles (two
  across on a phone) with a delta coloured by whether the move was good, an optional
  spark, one `.tfi-window` switch per board, a `.tfi-tally-banner` for what's holding
  things up, and `.tfi-rows` two-line rows (with `.tfi-turn` pills) instead of wide
  tables. See `design-system/components/core/Tally.prompt.md`. Firestorm's scoreboard
  is the first user; prefer it over `.status-box` for anything read on a phone.

## Publishing to cairn

Assets live under the **`tfi` namespace** on [cairn](../cairn) — the public,
immutable, CORS-enabled asset origin. Namespace *paths* are stable by name
(`/v1/ns/tfi/styles.css`, `/v1/ns/tfi/fonts/jetbrains-mono-latin.woff2`, …) while
the blobs behind them are content-addressed and immortal, so the CSS can reference
the URLs before the first publish and a rollback is just re-pointing a label at an
older blob.

`styles.css` and `tokens/typography.css` use **absolute** cairn `@import` /
`@font-face` URLs, not relative paths: cairn serves namespace aliases via a
302-redirect to a content-addressed blob path, so a *relative* import would
resolve against the post-redirect blob path and 404. Absolute URLs survive the
redirect. (When a CDN lands in front of cairn, swap the host here and in
`typography.css`.)

Publishing follows the same two-verb split as an OCI image (upload-by-digest, then
pin production to that digest), driven by `tools/publish.py`:

- **Deliver** (`bazel run //projects/tfi-livery:deploy_deliver`) uploads every
  file in the `assets` manifest (declared in `BUILD.bazel`, fed to a
  `source_deliver` rule) into cairn's CAS as an immortal blob. This labels
  nothing, so nothing goes live.
- **Deploy** (`bazel run //projects/tfi-livery:deploy -- --descriptor <d.json>`)
  points each `tfi` namespace path at the blob the descriptor pinned. This is the
  step that goes live; rolling back is deploying an older descriptor.

## Consumers

- **Service dashboards** (doorman, deliverator, rubberstamp, marge) depend on
  `:lib` and serve `tfi.css` from their own image at `/static`, and/or link the
  cairn-hosted `styles.css`. A livery fix isn't live on the image-embedded copies
  until each app is rebuilt and redeployed.
- **`kan`** (the stock kanban board) is re-skinned by an nginx `sub_filter`
  sidecar in `ops/kan` that injects a `<link>` to the cairn-hosted `kan.css` into
  the SSR `<head>`, so republishing the skin needs no redeploy. Note kan has two
  neutral scales — a `light-*` scale for light mode and a separate **inverted**
  `dark-*` scale for dark mode (toggled by `html.light` / `html.dark`); a real
  reskin must remap **both**, scoped under those classes.
