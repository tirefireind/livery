The dense scoreboard/data table — orange-underlined headers, hairline rows, zebra hover, tabular numerals.

```jsx
<ScoreTable
  columns={[
    { key: 'target', label: 'Target' },
    { key: 'n', label: 'Deliveries', num: true },
    { key: 'status', label: 'Deploy' },
  ]}
  rows={[
    { target: '//projects/marge:deploy_deliver', n: 19, status: <Badge tone="ok">deployed</Badge> },
    { target: '//ops/forgejo:deploy_deliver', n: 20, status: <Badge tone="idle">—</Badge> },
  ]}
/>
```

Mark numeric columns `num: true` for right-align + tabular nums. Cell values can be nodes — drop `<Badge>` / `<StatusDot>` straight in. Or omit `columns`/`rows` and pass your own `<thead>/<tbody>` as children.
