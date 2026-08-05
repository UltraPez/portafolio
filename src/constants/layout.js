// Fixed navbar height in pixels — mirrors Navbar.jsx's `h-16` Tailwind class
// (and MainLayout.jsx's matching `pt-16`). Duplicated here, rather than read
// from CSS, because utils/scroll.js needs a plain number to compute a scroll
// offset synchronously — same tradeoff already accepted for constants/motion.js
// in Phase 4. Keep both in sync if the navbar height ever changes.
export const NAVBAR_HEIGHT = 64;

// Extra breathing room between the fixed navbar and a scrolled-to section, in
// pixels. On the spacing scale (24).
export const SCROLL_OFFSET_GAP = 24;
