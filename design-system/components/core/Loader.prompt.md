The TireFire title card — the mark strokes itself in on a black scrim, holds a beat, fades to the page. Use for a first-paint reveal on a site or dashboard. It is not a spinner: it plays once, it doesn't loop, and it must never gate anything slow.

```jsx
<Loader onDone={reveal} />
<Loader durationMs={3400} scrim="var(--tfi-black)" />
```

Anatomy: a fixed full-bleed scrim, the mark centred, drawn by animating `stroke-dashoffset` on each path. Yellow and orange strokes on `--tfi-black` — **the scrim is not optional and it is not cream**. The brand's yellow (`#eeb922`) against cream (`#f5f9ef`) is nearly no contrast; on cream, half the mark disappears and the whole thing reads as a smudge behind a blur.

Timing: ~3s of draw, ~0.4s holding the finished mark, then a 0.4s fade. Under about 2s it registers as a flicker rather than a mark being drawn. The hold is what makes it read as deliberate — cutting the instant the last stroke lands feels like a glitch.

Sizing: give the SVG a `viewBox` and size the *container* (`width: min(240px, 45vw)`). Don't set pixel `width`/`height` on the SVG and a smaller box on its wrapper — that's how it ends up overflowing its own box and sitting off-centre.

Always fade out, never `display: none` straight from a dark scrim to a light page — that's a flashbang. And always arm a timeout fallback: if the SMIL `endEvent` never fires, the scrim must not strand the page behind it.

Plain-HTML consumers use the served classes (`content.css` / `tfi.css`):

```html
<div id="loading-overlay">
  <div class="loader-mark">
    <svg viewBox="0 0 220 180" role="img" aria-label="TireFire Industries">
      <path class="yellow" … stroke-dasharray="76 418" />
      <path class="red"    … stroke-dasharray="159 216" />
      <animate xlink:href="#yellow-left" attributeName="stroke-dashoffset"
               dur="3.4s" keyTimes="0; .88; 1" values="-494; 0; 0"
               calcMode="spline" keySplines=".8 .3 .3 1; 0 0 0 0" begin="0s" repeatCount="1" />
    </svg>
  </div>
</div>
```

Then `.loader-done` (fade) → `.hidden` on `transitionend`.

**Gate it to once per session — this is not optional on a static site.** Every internal link on a Jekyll site is a fresh page load, so an ungated overlay replays on every single click and the front-door flourish becomes a toll booth. Decide in `<head>`, before first paint; a script at the end of `<body>` runs after the scrim has already painted, so skipping it there *flashes*:

```html
<head>
  <script>
    (function () {
      try {
        if (sessionStorage.getItem("tfi-loader-seen")) {
          document.documentElement.className += " loader-seen";
        } else {
          sessionStorage.setItem("tfi-loader-seen", "1");
        }
      } catch (e) { /* private mode — just play it */ }
    })();
  </script>
</head>
```

`content.css` has the matching `html.loader-seen #loading-overlay { display: none }`. Session scope, not `localStorage`: a returning visitor on a new day should get the front door again — they just shouldn't get it four times while reading three pages. Skip the SMIL wiring when the flag is set; don't animate what isn't shown.

Don't: loop it, put it in front of real work, use it as a progress indicator, or run it on every navigation — it's a front-door flourish, and it gets old fast. That last one is not hypothetical: it shipped that way on tirefireind.us, because "don't run it on every navigation" is a thing you have to *build*, and on a static site the default is that it does.
