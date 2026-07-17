The TireFire page header — `[icon] [title] by TireFire Industries` and a nav rail. One line, quiet, gets out of the way of the page. Use at the top of any product page or content site.

The **project leads and TireFire is attribution beside it** — the shape the old Flowmetal banner used. Content sites take `by`; a muted `tagline` under the title reads as a second, quieter title competing with the first. Dashboards are the exception: there the subtitle earns its place by saying what the tool *does* (`doorman / ollama queuing proxy`), so they keep `tagline`. One or the other — never both.

```jsx
<Masthead
  href="/"
  icon="https://cairn.tirefireind.us/v1/ns/tfi/img/joe-mark.svg"
  name="joe"
  by="TireFire Industries"
  byHref="https://tirefireind.us/"
  nav={[
    { label: "Home", href: "/" },
    { label: "Why Joe", href: "/about/" },
    { label: "Console", href: "/app/", external: true },
  ]}
/>
```

## The credit

Spell it out — "TireFire Industries", never "TireFire Ind.". It's a link and takes the sheet's ordinary link treatment (blue, bold, orange on hover); give it no colour override. Only the "by" itself is muted (`--tfi-dark-grey`). On a project site, link it home.

`by` is text, never `logo.svg`. The Flowmetal lockup reads because it's ~300px wide with room to breathe; at a masthead's height its "INDUSTRIES" lands ~3px tall. The parent site (tirefireind.us) passes no `by` at all — it *is* TireFire, and its title is simply "TireFire Heavy Industries".

## The mark

`icon` is the **project's** mark: joe.tirefireind.us wears the burger (`img/joe-mark.svg`), not the TF monogram. A project's own banner should never wear TireFire's mark — that's what `by` is for.

**Always a bare monogram, never a lockup.** `img/mark.svg` (TireFire) and `img/joe-mark.svg` (Joe) are the marks. The lockups all bake the name in and turn to mush at this size:

| asset | what it is | at ~34px tall |
|---|---|---|
| `img/mark.svg` | bare TF monogram | ✅ the mark slot |
| `img/joe-mark.svg` | bare burger (sloppy-joe's `favicon.svg`) | ✅ the mark slot |
| `img/icon.svg` | *stacked* lockup — monogram + "TIRE FIRE" | caption ~4px → mush |
| `img/logo.svg` | 2.45:1 lockup — wordmark + "INDUSTRIES" | "INDUSTRIES" ~3px → mush |

A lockup also says the name a second time next to the live `name` wordmark. Where a project ships both a detailed and a simplified mark (Joe ships `logo.svg` with sesame seeds and `favicon.svg` without), take the simplified one — the detail is noise at 48px. A lockup needs room to breathe; a masthead hasn't got it. If a mark that small still feels thin, the answer is a bigger *wordmark*, not a bigger lockup.

`icon` sits at ~1.9em of the wordmark, so the mark scales with the type rather than pinning to a fixed band. The `<img>` takes `alt=""` — decorative, because the adjacent `name` already carries the wordmark. Don't make a screen reader say the name twice, for the same reason the mark shouldn't print it twice.

## Layout

Whatever holds the icon and the title **must not be a flex container**. A flex box takes its baseline from its first flex item, and an `<img>`'s baseline is its bottom edge — so baseline-aligning `by` against a flex brand lines it up with the bottom of the *icon* and knocks it onto a second line. Keep the brand inline so its baseline is the text's, and `vertical-align: middle` the mark.

**Nothing in the banner may be smaller than the prose it heads.** `name` leads at ~1.4rem; `nav` sits at 1rem — body size, never under. This is easy to get wrong through the *base* rather than the numbers: `content.css` runs an 18px base, so it must sit on `:root` (rem == base). Put it on `body`, leave `html` at the 16px default, and every rem in the sheet silently renders ~11% small against the text beside it — that's how the nav ended up at 13.6px next to 18px prose. Don't copy tfi.css's rem numbers onto a different base and assume the ratios survive; there body and rem are both 16px.

`nav` items are bold and body-sized. Mark the one destination that leaves the public site (an authed console, the source repo) with `external` — it renders a `↗` so it doesn't read as another page here. The current page's item is plain; don't add a boxed "active" chip.

## No casing

**The masthead wears no casing at all.** Every dashboard we run — doorman, deliverator, rubberstamp — puts its header plain at the top-left and spends its one casing on the scoreboard. Measured: each of them has exactly **one** cased element, and it is never the header.

That's the whole reason they read cleaner than the prose sites did. The piping is the loudest device in the livery, so using it once makes it mean *look here*; using it on the header **and** the content means neither, and the device degrades into wallpaper. The page's casing budget is one, and it belongs to the one [DoubleBorderBox](./DoubleBorderBox.prompt.md) on the page — the lede.

Nor does it get a rule instead. A `border-bottom` under a masthead is table styling — `tfi.css` uses `border-bottom` for `th`/`td` and nothing else — and a light-grey hairline appears nowhere in the livery. It needs no separator: the type does the work.

## Plain HTML

Consumers use the same class names, which exist in both `content.css` and `tfi.css`:

```html
<header class="masthead">
  <div class="masthead-lockup">
    <a class="masthead-brand" href="/">
      <img src="…/img/joe-mark.svg" alt="">
      joe
    </a>
    <span class="masthead-by">by <a href="https://tirefireind.us/">TireFire Industries</a></span>
  </div>
  <nav class="masthead-nav">
    <a href="/">Home</a>
    <a data-external href="/app/">Console</a>
  </nav>
</header>
```

Don't: blow the mark up into a full-width hero band (it eats the viewport on a prose page and leaves the nav orphaned), reach for a lockup where only a mark fits, case the masthead, separate with a hairline rule, subtitle a project site, wear TireFire's mark on a project's own banner, abbreviate the credit, or stack more than ~4 nav items — this is a masthead, not a site map. Underlines belong to `h2`, not here.
