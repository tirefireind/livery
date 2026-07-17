import React from 'react';

const TONES = {
  ok:      { fg: 'var(--status-ok)',   glyph: '✓' },
  warn:    { fg: 'var(--status-warn)', glyph: '●' },
  fail:    { fg: 'var(--status-fail)', glyph: '✗' },
  idle:    { fg: 'var(--status-idle)', glyph: '—' },
  info:    { fg: 'var(--status-info)', glyph: 'i' },
  neutral: { fg: 'var(--text-muted)',  glyph: null },
};

/**
 * Compact status pill used in scoreboard tables. Outlined in its tone color
 * with a faint tonal wash; optional leading status glyph.
 */
export function Badge({ tone = 'neutral', glyph, children, style, ...rest }) {
  const t = TONES[tone] || TONES.neutral;
  const mark = glyph === undefined ? t.glyph : glyph;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.35em',
        fontFamily: 'var(--font-mono)',
        fontSize: 'var(--text-xs)',
        fontWeight: 'var(--weight-bold)',
        color: t.fg,
        background: 'color-mix(in srgb, currentColor 10%, transparent)',
        border: '1px solid color-mix(in srgb, currentColor 45%, transparent)',
        borderRadius: 'var(--radius-xs)',
        padding: '0.15em 0.5em',
        lineHeight: 1.3,
        whiteSpace: 'nowrap',
        ...style,
      }}
      {...rest}
    >
      {mark && <span aria-hidden="true">{mark}</span>}
      {children}
    </span>
  );
}
