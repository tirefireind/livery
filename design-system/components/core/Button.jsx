import React from 'react';

/**
 * TireFire primary action. Orange at rest, heats to red on hover, darker
 * orange on press. Mono, bold, square-ish (4px) corners. No shadow.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  type = 'button',
  onClick,
  style,
  children,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const [active, setActive] = React.useState(false);

  const sizes = {
    sm: { padding: '0.3rem 0.85rem', fontSize: 'var(--text-xs)' },
    md: { padding: '0.5rem 1.5rem', fontSize: 'var(--text-sm)' },
    lg: { padding: '0.7rem 2rem', fontSize: 'var(--text-base)' },
  };

  const base = {
    fontFamily: 'var(--font-mono)',
    fontWeight: 'var(--weight-bold)',
    border: '2px solid transparent',
    borderRadius: 'var(--radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    lineHeight: 1.1,
    letterSpacing: '0.01em',
    transition: 'background-color 140ms linear, color 140ms linear, border-color 140ms linear',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.5rem',
    ...sizes[size],
  };

  const skins = {
    primary: {
      background: active ? 'var(--accent-press)' : hover ? 'var(--accent-hover)' : 'var(--accent)',
      color: 'var(--on-accent)',
      borderColor: 'transparent',
    },
    secondary: {
      background: hover && !disabled ? 'var(--accent)' : 'transparent',
      color: hover && !disabled ? 'var(--on-accent)' : 'var(--accent)',
      borderColor: 'var(--accent)',
    },
    ghost: {
      background: 'transparent',
      color: hover && !disabled ? 'var(--accent-hover)' : 'var(--text-body)',
      borderColor: 'transparent',
    },
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setActive(false); }}
      onMouseDown={() => setActive(true)}
      onMouseUp={() => setActive(false)}
      style={{ ...base, ...skins[variant], ...style }}
      {...rest}
    >
      {children}
    </button>
  );
}
