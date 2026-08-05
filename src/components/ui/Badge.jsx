import { cn } from '../../utils/cn.js';

const BASE =
  'inline-flex items-center gap-1.5 rounded-[var(--radius-pill)] border px-3 py-1 text-caption font-medium';

const VARIANTS = {
  default: 'bg-surface border-border-soft text-text-secondary',
  primary: 'bg-primary/10 border-primary/30 text-primary',
  success: 'bg-success/10 border-success/30 text-success',
  warning: 'bg-warning/10 border-warning/30 text-warning',
};

export function Badge({ variant = 'default', className, children, ...props }) {
  return (
    <span className={cn(BASE, VARIANTS[variant], className)} {...props}>
      {children}
    </span>
  );
}
