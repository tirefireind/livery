The TireFire menu button — three red bars that spin into a cross when the menu opens and back when it closes. Use it wherever a narrow screen folds navigation behind a toggle (tentacles' nav, Firestorm's phone top bar). It toggles; it never navigates.

```html
<button class="tfi-menu-button" type="button" aria-expanded="false" aria-controls="menu" aria-label="Open menu">
  <span class="tfi-menu-bars" aria-hidden="true"></span>
</button>
```

```js
button.setAttribute('aria-expanded', String(open));
button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
```

Anatomy: one `<span>` is the middle bar; its `::before`/`::after` are the outer bars, 8px above and below. Opening fades the middle bar to transparent and spins the outer two ±405° onto the centre line — a full turn plus the 45° that makes the cross, which is what reads as a flourish rather than a snap. 400ms on `cubic-bezier(0.23, 1, 0.32, 1)`; it's off under `prefers-reduced-motion`.

State lives on `aria-expanded`, not a hidden checkbox (tentacles' original): that keeps it a real, focusable, announced `<button>`, lets script open and close it, and keeps CSS and assistive tech reading the same truth. Always set `aria-label` — the bars are `aria-hidden`.

Sizing: `--tfi-menu-bar` (30px), `--tfi-menu-weight` (4px), `--tfi-menu-gap` (8px) on `.tfi-menu-button`. The hit area is 44×44 regardless; shrink the bars, not the button. Red (`--tfi-red`) on cream or white; on `--tfi-black` it holds up too.
