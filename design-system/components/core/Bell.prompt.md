The TireFire notification bell — `assets/img/bell.svg`, drawn in the favicon's hand: thick round-capped lanes, no outlines, the red → orange → amber ramp from the top down (red hanger and dome, orange rim, amber clapper). Use it for a notifications entry point where a word won't fit, such as a phone top bar. Never an emoji: it renders differently on every platform and never in the brand's colours.

```html
<button type="button" aria-label="Notifications, 2 pending" data-pending="true">
  <span class="tfi-bell" aria-hidden="true"></span>
  <span class="count">2</span>
</button>
```

States live on the holder's `data-pending`. `false`: the bell is quiet — grey, so a full-colour bell always means "something is waiting". `true`: full colour and one short ring, ±14° easing to rest over 0.9s, pivoting on the hanger. While its own sheet is open (`aria-expanded="true"` on the button) it is full colour too, like the gear, without ringing. The ring replays each time `data-pending` turns true, so a new arrival is noticed without a loop nagging. Off under `prefers-reduced-motion`.

Pair it with a counter in `--tfi-orange` on its shoulder and hide the counter at zero. Keep the button's `aria-label` current with the count; the bell is `aria-hidden`. Don't paint a hover or pressed fill behind it — the bell's colour already says its state.

Size the `.tfi-bell` box (1.4rem by default); the SVG holds its shape down to 16px.
