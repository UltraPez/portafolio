import { useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { DURATION_DEFAULT } from '../../constants/motion.js';
import { cn } from '../../utils/cn.js';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({ isOpen, onClose, title, children, className }) {
  const panelRef = useRef(null);
  const titleId = useId();
  const prefersReducedMotion = useReducedMotion();

  // AnimatePresence's exit-completion callback never fires for this portalled,
  // nested-motion.div structure (verified: onExitComplete never runs), which
  // left the closed modal stuck in the DOM at opacity 0 — invisible but still
  // focusable/tabbable, a real accessibility bug. Mounting is driven directly
  // by `isOpen` instead, with a plain timeout only for the closing fade,
  // which doesn't depend on Motion's exit tracking at all.
  //
  // `closing` is adjusted during render (React's documented pattern for
  // "reacting to a prop change") rather than in an effect, so the timeout
  // that eventually clears it is the only place state is set asynchronously.
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  const [closing, setClosing] = useState(false);

  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    setClosing(!isOpen);
  }

  const shouldRender = isOpen || closing;

  useEffect(() => {
    if (!closing) return undefined;
    const timeout = setTimeout(
      () => setClosing(false),
      prefersReducedMotion ? 0 : DURATION_DEFAULT * 1000
    );
    return () => clearTimeout(timeout);
  }, [closing, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const panel = panelRef.current;
    const focusables = panel?.querySelectorAll(FOCUSABLE_SELECTOR);
    (focusables?.[0] ?? panel)?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        onClose();
        return;
      }
      if (event.key !== 'Tab' || !panel) return;
      const items = panel.querySelectorAll(FOCUSABLE_SELECTOR);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previouslyFocused?.focus?.();
    };
  }, [isOpen, onClose]);

  if (!shouldRender) return null;

  return createPortal(
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-6"
      animate={{ opacity: isOpen ? 1 : 0 }}
      transition={{ duration: prefersReducedMotion ? 0 : DURATION_DEFAULT }}
      onClick={onClose}
    >
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        tabIndex={-1}
        className={cn(
          'max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-[var(--radius-large)] border border-border-soft bg-surface p-8 shadow-[var(--shadow-level-3)]',
          className
        )}
        animate={{
          opacity: isOpen ? 1 : 0,
          scale: isOpen || prefersReducedMotion ? 1 : 0.96,
        }}
        transition={{ duration: prefersReducedMotion ? 0 : DURATION_DEFAULT }}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          {title && (
            <h2 id={titleId} className="font-heading text-h3 font-semibold text-text">
              {title}
            </h2>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="ml-auto rounded-[var(--radius-small)] p-1 text-text-muted hover:bg-elevated hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </motion.div>
    </motion.div>,
    document.body
  );
}
