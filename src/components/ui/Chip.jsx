import { cn } from '../../utils/cn.js';

// Neutral technology tag (doc 04 Icons: "Technology names should be
// displayed as text chips. Do not use brand logos.").
export function Chip({ className, children, ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-[var(--radius-pill)] border border-border-soft bg-background-secondary px-3 py-1 text-caption text-text-secondary',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
