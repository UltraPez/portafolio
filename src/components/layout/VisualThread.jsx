import { motion, useScroll } from 'motion/react';

import { useReducedMotion } from '../../hooks/useReducedMotion.js';

// Decision 14: a continuous, very subtle accent line that accompanies the
// visitor through the whole experience, reinforcing "continuous growth".
// Purely narrative, not content — hidden from assistive tech and hidden
// below `lg` where a vertical line would cross narrow, text-heavy content
// instead of sitting quietly in the margin.
//
// A faint static line gives it a constant presence; the brand-accent overlay
// grows with scrollYProgress (0 at the top of the page, full by the bottom),
// so the thread visibly "accompanies" the scroll. Trayectoria (Phase 10) is
// where this line visually becomes the timeline itself.
export function VisualThread() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-6 z-0 hidden w-px lg:block xl:left-10"
    >
      <div className="h-full w-full bg-[var(--color-border-strong)]" />
      <motion.div
        className="absolute inset-x-0 top-0 h-full w-full origin-top bg-primary/25"
        style={prefersReducedMotion ? undefined : { scaleY: scrollYProgress }}
      />
    </div>
  );
}
