The TireFire action button — monospace, bold, square-ish; orange at rest, heats to red on hover, darker on press. Use for any primary/secondary action.

```jsx
<Button onClick={ship}>Deliver</Button>
<Button variant="secondary" size="sm">Cancel</Button>
<Button variant="ghost">Dismiss</Button>
<Button disabled>Deploying…</Button>
```

Variants: `primary` (solid, default), `secondary` (orange outline that fills on hover), `ghost` (text-only). Sizes: `sm` / `md` / `lg`. Pass any native button prop (`type`, `aria-*`). Don't add box-shadows or pill radii — off-brand.
