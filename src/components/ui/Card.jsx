import { cn } from '../../utils/cn.js';

// See Button.jsx for why color/background/border are excluded from the
// transitioned properties (ancestor CSS-variable changes can get stuck).
const BASE = 'rounded-[var(--radius-large)] border p-8 transition-shadow duration-default ease-in-out';

// `glass` exists per doc 06's Card spec, but doc 04/VISUAL_BRIEF restrict glass
// to nav/AppearanceSwitch/floating panels — use it for overlay-style cards
// only, never as a general content-card style.
const VARIANTS = {
  default: 'bg-surface border-border-soft hover:shadow-[var(--shadow-level-1)] hover:border-border-strong',
  elevated: 'bg-surface border-border-soft shadow-[var(--shadow-level-1)] hover:border-border-strong',
  glass: 'bg-surface/10 border-border-soft backdrop-blur-lg shadow-[var(--shadow-level-1)] hover:border-border-strong',
  featured: 'bg-elevated border-primary/40 shadow-[var(--shadow-level-1)] hover:border-primary/70',
};

export function Card({ variant = 'default', className, children, ...props }) {
  return (
    <div className={cn(BASE, VARIANTS[variant], className)} {...props}>
      {children}
    </div>
  );
}
