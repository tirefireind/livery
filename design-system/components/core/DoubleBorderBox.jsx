import React from 'react';

/**
 * The brand's hero frame: an 8px orange border with a second 8px yellow border
 * offset behind it. Paper-white fill, 1em radius. Reserve for hero/featured
 * content — it is loud on purpose.
 */
export function DoubleBorderBox({ children, style, ...rest }) {
  return (
    <div
      style={{
        position: 'relative',
        background: 'var(--surface-card)',
        color: 'var(--text-body)',
        border: '8px solid var(--accent)',
        borderRadius: 'var(--radius-lg)',
        padding: 'var(--space-5) var(--space-6)',
        margin: '18px',
        fontFamily: 'var(--font-mono)',
        ...style,
      }}
      {...rest}
    >
      <span
        aria-hidden="true"
        style={{
          content: '""',
          position: 'absolute',
          inset: -18,
          border: '8px solid var(--tfi-yellow)',
          borderRadius: '1.5em',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      />
      <span style={{ position: 'relative', zIndex: 1, display: 'block' }}>{children}</span>
    </div>
  );
}
