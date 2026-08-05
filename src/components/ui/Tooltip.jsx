import { cloneElement, useId, useState } from 'react';

import { cn } from '../../utils/cn.js';

// Wraps a single trigger element (button/link) and shows `label` on hover
// AND keyboard focus, so it works without a mouse. `children` must be a
// single element so aria-describedby can be attached to the real trigger.
export function Tooltip({ label, children, className }) {
  const [visible, setVisible] = useState(false);
  const id = useId();
  const trigger = cloneElement(children, { 'aria-describedby': id });

  return (
    <span
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {trigger}
      <span
        role="tooltip"
        id={id}
        className={cn(
          'pointer-events-none absolute -top-2 left-1/2 z-20 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-[var(--radius-small)] border border-border-soft bg-elevated px-3 py-1.5 text-caption text-text shadow-[var(--shadow-level-1)] transition-opacity duration-fast',
          visible ? 'opacity-100' : 'opacity-0'
        )}
      >
        {label}
      </span>
    </span>
  );
}
