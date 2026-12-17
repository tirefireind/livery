The TireFire view-settings gear — `assets/img/gear.svg`, the bell's sibling in the favicon's hand: an orange toothed rim around a red bore, thick round-joined strokes, no fills. Use it for the controls of what is on screen — a chat's End chat and display options, a storm's Pause/Stop and tabs — kept apart from the menu (which goes elsewhere) and the bell (which says what's waiting).

```html
<button type="button" aria-label="Page controls" aria-expanded="false" aria-controls="page-sheet">
  <span class="tfi-gear" aria-hidden="true"></span>
</button>
```

Grey at rest, like a quiet bell; full colour and a 45° turn (one tooth) while its panel is open (`aria-expanded="true"`) or the button is pressed. Hide the button entirely on a view with nothing to set rather than opening an empty panel. Don't paint a hover fill behind it.
