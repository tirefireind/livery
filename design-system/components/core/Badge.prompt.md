A compact status pill for tables and scoreboards — tone-colored outline, faint wash, optional leading glyph.

```jsx
<Badge tone="ok">deployed</Badge>
<Badge tone="fail">failed</Badge>
<Badge tone="warn">in review</Badge>
<Badge tone="idle">pending</Badge>
<Badge tone="neutral" glyph={null}>trunk</Badge>
```

Tones: `ok` (green ✓), `warn` (amber ●), `fail` (red ✗), `idle` (grey —), `info` (blue), `neutral`. Glyph auto-selects from tone; override with `glyph` or hide with `glyph={null}`.
