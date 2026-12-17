The phone-first scoreboard: a ruled grid of figure tiles, one window switch for the board, a banner for whatever is holding things up, and two-line rows in place of wide tables. Use it for a new dashboard, or where `.status-box` and a ScoreTable don't fit a phone.

```html
<nav class="tfi-window" aria-label="Window">
  <a href="?window=24h">24h</a><a href="?window=7d" aria-current="page">7d</a><a href="?window=30d">30d</a>
</nav>
<p class="tfi-tally-banner" data-tone="bad">trunk is red; 3 approved pull requests wait behind it</p>

<h2 class="tfi-tally-caption">Last 7 days</h2>
<div class="tfi-tally">
  <div class="tally" data-trend="better">
    <span class="tally-value">31</span>
    <span class="tally-label">Landed</span>
    <span class="tally-delta">▲ 6 on the week before</span>
    <svg class="tally-spark" viewBox="0 0 7 10" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0.1" y="6" width="0.8" height="4"/> … <rect class="now" x="6.1" y="2" width="0.8" height="8"/>
    </svg>
  </div>
</div>

<ul class="tfi-rows">
  <li><details><summary>
    <span class="row-title">#1132 Capture verified project facts</span>
    <span class="tfi-turn" data-turn="you">you · 2h</span>
    <span class="row-facts"><span>approved</span><span>2 rounds</span><span>CI green</span></span>
  </summary><div class="row-more">…</div></details></li>
</ul>
```

Tiles: the value is first visually but the label can come first in the markup; `order` puts the figure on top. Labels are sentence case, not caps, and carry no window: the caption or the switch says it once. A tile reads in a phone's half width (about 170px), so keep values short (`4.2h`, `$4.10`, `31`).

`.tally-note` is an optional muted line for a second figure or a breakdown (`p90 9.8h`, `222 critic · 101 implementer`), so the label stays short. `data-trend` is `better`, `worse` or `flat` and colours only the delta line (`--tfi-good`, `--tfi-red`, muted). The page decides it, because only the page knows whether up is good; write the arrow in the text. `data-tone="you"` turns the figure red for a count that is waiting on the reader.

The spark is an inline SVG in `currentColor` (the hairline grey), stretched to the tile; mark the current bucket `class="now"` to draw it darker. Bars read better than a line for counts per day.

Rows: line one is the title (ellipsised) and one figure (`.row-figure`) or a `.tfi-turn` pill; line two, `.row-facts`, is dot-separated facts. `<details>` unfolds `.row-more` with no script; a summary's figure or pill gets ▸/▾. A row with nothing more is `<div class="row">` or `<a class="row">`. Above 760px the facts take a middle column, so one markup serves both.

`.tfi-turn[data-turn]`: `you` (red, bold), `author` (caution), `review` (blue), `landed` (good); anything else is muted. Every control is 44px tall; the smallest text is 12px.
