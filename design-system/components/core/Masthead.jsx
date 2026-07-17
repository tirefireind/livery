import React from 'react';

/**
 * TireFire page header: [icon] [title] by TireFire Industries, a small nav rail
 * on the right, wrapped in the house casing.
 *
 * The project leads and TireFire is attribution beside it — the shape the old
 * Flowmetal banner used. Content sites pass `by`; a muted `tagline` under the
 * title is just a second, quieter title competing with the first. Dashboards
 * are the exception (`doorman / ollama queuing proxy`) — there the subtitle
 * says what the tool does and earns its place. Pass one or the other.
 *
 * The mark is sized in em of the wordmark, so it scales with the type instead
 * of pinning to a fixed band, and it's the *project's* mark, not TireFire's.
 *
 * Separation is the casing, not a rule: this used to sit under a 2px
 * --tfi-light-grey hairline, which is table styling (tfi.css uses border-bottom
 * for th/td and nothing else) and appears nowhere else in the livery.
 *
 * Pass `icon` a bare monogram (img/mark.svg, img/joe-mark.svg). The lockups —
 * logo.svg, icon.svg — bake the name in and turn to mush at this size, which
 * is also why `by` is text and not the lockup; see Masthead.prompt.md.
 *
 * No casing. Every dashboard we run — doorman, deliverator, rubberstamp — puts
 * its header plain at the top-left and spends its single casing on the
 * scoreboard, and they read better for it. Casing the header *and* the content
 * is two, which is how the loudest device in the livery stops meaning "look
 * here" and starts meaning wallpaper. Spend it once, on the lede — see
 * DoubleBorderBox.prompt.md.
 */
export function Masthead({
  href = '/',
  icon,
  name,
  tagline,
  by,
  byHref,
  nav = [],
  style,
  ...rest
}) {
  const bar = {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1rem',
    flexWrap: 'wrap',
    marginBottom: '1.5rem',
    ...style,
  };

  // NOT a flex container. A flex box takes its baseline from its first flex
  // item, and an <img>'s baseline is its bottom edge — baseline-aligning `by`
  // against a flex brand lines it up with the bottom of the icon and knocks it
  // onto a second line. Inline keeps the baseline on the text.
  const brand = {
    display: 'block',
    whiteSpace: 'nowrap',
    textDecoration: 'none',
    color: 'var(--tfi-black)',
    fontFamily: 'var(--font-mono)',
    fontWeight: 'var(--weight-bold)',
    // Leads the page — never level with the prose under it.
    fontSize: '1.4rem',
    lineHeight: 1,
  };

  const lockup = { display: 'flex', alignItems: 'baseline', gap: '0.5rem', flexWrap: 'wrap' };

  return (
    <header style={bar} {...rest}>
      <div style={lockup}>
        <a href={href} style={brand}>
          {/* alt="" — decorative: `name` already carries the wordmark, and a
              screen reader shouldn't say the name twice any more than the mark
              should print it twice. */}
          {icon && (
            <img
              src={icon}
              alt=""
              style={{ height: '1.9em', width: 'auto', verticalAlign: 'middle', marginRight: '0.4rem' }}
            />
          )}
          {name}
          {tagline && (
            // Dashboards only — must read as an aside, never the wordmark's weight.
            <small style={{ color: 'var(--tfi-dark-grey)', fontSize: '0.62em', fontWeight: 'var(--weight-normal)' }}>
              {tagline}
            </small>
          )}
        </a>

        {/* Attribution — subordinate to the title, never under the body size.
            Text, not the lockup: logo.svg needs room to breathe or it's mush. */}
        {by && (
          <span style={{ color: 'var(--tfi-dark-grey)', fontSize: '1rem', whiteSpace: 'nowrap' }}>
            by{' '}
            {byHref ? (
              // No color override — the credit takes the ordinary link
              // treatment, like every other link on the page.
              <a href={byHref} style={{ color: 'var(--tfi-blue)', fontWeight: 'var(--weight-bold)', textDecoration: 'none' }}>
                {by}
              </a>
            ) : by}
          </span>
        )}
      </div>

      {nav.length > 0 && (
        <nav style={{ display: 'flex', alignItems: 'center', gap: '1rem', fontSize: '1rem' }}>
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              style={{ color: 'var(--tfi-blue)', textDecoration: 'none', fontWeight: 'var(--weight-bold)' }}
            >
              {/* ↗ marks the one destination that leaves the public site. */}
              {item.label}{item.external ? ' ↗' : ''}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
