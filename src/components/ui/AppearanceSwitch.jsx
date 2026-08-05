import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

import { useTheme } from '../../hooks/useTheme.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { DURATION_DEFAULT } from '../../constants/motion.js';
import { cn } from '../../utils/cn.js';

// Visible labels are the component's own UI chrome (doc 06), not portfolio
// content, so they live here rather than in src/data/.
const OPTIONS = [
  { value: 'light', label: 'Claro', Icon: Sun },
  { value: 'dark', label: 'Oscuro', Icon: Moon },
];

export function AppearanceSwitch({ className }) {
  const { theme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="radiogroup"
      aria-label="Apariencia"
      className={cn(
        'relative inline-flex items-center gap-1 rounded-[var(--radius-pill)] border border-border-soft bg-surface/10 p-1 backdrop-blur-lg',
        className
      )}
    >
      {OPTIONS.map(({ value, label, Icon }) => {
        const isActive = theme === value;
        return (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => setTheme(value)}
            className={cn(
              // Text color is theme-token driven, so it isn't transitioned
              // (see Button.jsx) — it snaps, same as the rest of the app.
              'relative z-10 flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-small font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
              isActive ? 'text-text' : 'text-text-secondary hover:text-text'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="appearance-indicator"
                className="absolute inset-0 -z-10 rounded-[var(--radius-pill)] bg-elevated"
                transition={{ duration: prefersReducedMotion ? 0 : DURATION_DEFAULT, ease: 'easeInOut' }}
              />
            )}
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
