The signature hero frame — 8px orange border with a yellow border offset behind it. The `.tfi-box` device, as a component.

```jsx
<DoubleBorderBox>
  <h2>Delivered is a state of being.</h2>
  <p>The pizza does not stop for anyone.</p>
</DoubleBorderBox>
```

Loud by design — reserve for hero/featured content, not routine cards (use `Card` for those). Leave margin around it for the offset ring.

**One per page.** Measured across the dashboards — doorman, deliverator, rubberstamp — each has exactly one framed element, always the scoreboard, never the header. That's what makes it read as *look here first*. Frame the header as well and the device stops being emphasis and becomes wallpaper; the prose sites wore two and read visibly worse than the apps for it, using the same brand.

On a **prose page** there is no scoreboard, and the one thing worth framing is the *lede*: what this is, in one breath, above the first `h2`. If the page reads fine with the lede deleted, it wasn't a lede — and a page with nothing worth leading with is better with no frame than a decorative one. On a static site keep it in front matter (`lede:`), so "one per page" is structural rather than remembered. If you want a second, you want an `h2`.
