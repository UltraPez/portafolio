import { motion, useScroll } from 'motion/react';

// Reflects raw scroll position — not a decorative animation, so it stays
// active regardless of Reduced Motion (same reasoning as the browser's own
// native scrollbar thumb).
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-primary"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
