import { cn } from '../../utils/cn.js';

const BASE =
  'rounded-[var(--radius-large)] border p-8 transition-[transform,box-shadow] duration-default ease-in-out hover:-translate-y-0.5';

const VARIANTS = {
  default:
    'bg-surface border-border-soft hover:shadow-[var(--shadow-level-1)] hover:border-border-strong',
  featured: 'bg-elevated border-primary/40 shadow-[var(--shadow-level-1)] hover:border-primary/70',
};

export function Card({ variant = 'default', className, children, ...props }) {
  return (
    <div className={cn(BASE, VARIANTS[variant], className)} {...props}>
      {children}
    </div>
  );
}
