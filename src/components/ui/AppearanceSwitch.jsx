import { useRef } from 'react';
import { Moon, Sun } from 'lucide-react';
import { motion } from 'motion/react';

import { useTheme } from '../../hooks/useTheme.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { DURATION_DEFAULT } from '../../constants/motion.js';
import { cn } from '../../utils/cn.js';

const OPTIONS = [
  { value: 'light', label: 'Claro', Icon: Sun },
  { value: 'dark', label: 'Oscuro', Icon: Moon },
];

export function AppearanceSwitch({ className }) {
  const { theme, setTheme } = useTheme();
  const prefersReducedMotion = useReducedMotion();
  const optionRefs = useRef({});

  function handleKeyDown(event) {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    const currentIndex = OPTIONS.findIndex((option) => option.value === theme);
    const direction = event.key === 'ArrowLeft' || event.key === 'ArrowUp' ? -1 : 1;
    const nextIndex = (currentIndex + direction + OPTIONS.length) % OPTIONS.length;
    const nextValue = OPTIONS[nextIndex].value;
    setTheme(nextValue);
    optionRefs.current[nextValue]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label="Apariencia"
      onKeyDown={handleKeyDown}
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
            ref={(node) => {
              optionRefs.current[value] = node;
            }}
            type="button"
            role="radio"
            aria-checked={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => setTheme(value)}
            className={cn(
              'relative z-10 flex items-center gap-2 rounded-[var(--radius-pill)] px-4 py-2 text-small font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]',
              isActive ? 'text-text' : 'text-text-secondary hover:text-text'
            )}
          >
            {isActive && (
              <motion.span
                layoutId="appearance-indicator"
                className="absolute inset-0 -z-10 rounded-[var(--radius-pill)] bg-elevated"
                transition={{
                  duration: prefersReducedMotion ? 0 : DURATION_DEFAULT,
                  ease: 'easeInOut',
                }}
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
