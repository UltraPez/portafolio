import { Loader2 } from 'lucide-react';

import { cn } from '../../utils/cn.js';

// transition-property intentionally excludes color/background/border: those
// are theme-token driven, and some engines fail to re-transition them when
// the change comes from an ancestor's CSS variable (theme switch) rather
// than a same-element state change — they'd get stuck showing the old
// theme's color until an unrelated repaint. Only transform/shadow (the
// hover effects doc 04 actually asks for) are animated; color changes snap.
const BASE = 'inline-flex items-center justify-center gap-2 rounded-[var(--radius-medium)] font-body font-medium transition-[transform,box-shadow] duration-default ease-in-out focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)] disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed';

const SIZES = {
  sm: 'px-4 py-2 text-small',
  md: 'px-6 py-3 text-body',
  lg: 'px-8 py-4 text-body-lg',
};

const VARIANTS = {
  primary:
    'bg-primary text-[var(--color-on-primary)] hover:shadow-[var(--shadow-level-1)] hover:scale-[1.02] active:scale-100',
  secondary:
    'bg-transparent border border-border-soft text-text hover:bg-background-secondary hover:border-border-strong',
  ghost: 'bg-transparent text-text-secondary hover:bg-surface hover:text-text',
  danger: 'bg-danger text-white hover:shadow-[var(--shadow-level-1)] hover:scale-[1.02] active:scale-100',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  href,
  type = 'button',
  className,
  children,
  ...props
}) {
  const classes = cn(BASE, SIZES[size], VARIANTS[variant], className);
  const isDisabled = disabled || loading;

  if (href) {
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={classes}
        aria-disabled={isDisabled || undefined}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...props}
      >
        {loading && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Loader2 size={16} className="animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
}
