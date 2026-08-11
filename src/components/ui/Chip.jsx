import { cn } from '../../utils/cn.js';

export function Chip({ className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex max-w-full items-center rounded-[var(--radius-pill)] border border-border-soft bg-background-secondary px-3 py-1 text-caption leading-snug text-text-secondary',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
