import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

import { SECTION_ACCENTS } from '../../constants/scene.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { useViewportSize } from '../../hooks/useViewportSize.js';
import { panelSide } from '../../utils/panelSide.js';
import { ScenePanelBody } from './ScenePanelBody.jsx';
import { alpha } from '../../utils/alpha.js';

// Panel lateral de contenido. Diálogo modal con trampa de foco, cierre con
// Escape y devolución del foco al elemento que lo abrió.

const FOCUSABLE =
  'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

function CornerFlourish({ accent, className }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true" fill="none">
      <path d="M2 14 L2 6 Q2 2 6 2 L14 2" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      <path
        d="M8 20 L8 10 Q8 8 10 8 L20 8"
        stroke={accent}
        strokeWidth="1.5"
        opacity="0.5"
        strokeLinecap="round"
      />
      <circle cx="6" cy="6" r="2" fill={accent} />
    </svg>
  );
}

export function ScenePanel({ hotspot, onClose, returnFocusRef }) {
  const panelRef = useRef(null);
  const headingRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const viewport = useViewportSize();

  // Las vistas construyen su `hotspot` y su `onClose` en cada render, así que
  // no sirven como dependencias: el efecto se rearmaría con cada movimiento del
  // ratón sobre la escena y devolvería el foco al título a media navegación.
  // El efecto se ata al identificador, que sí es estable, y lee lo demás por
  // referencia.
  const hotspotId = hotspot?.id ?? null;
  const closeRef = useRef(onClose);

  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => {
    if (!hotspotId) return undefined;

    const elementToRestore = returnFocusRef?.current;

    headingRef.current?.focus();

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        closeRef.current();
        return;
      }
      if (event.key !== 'Tab') return;

      const focusables = panelRef.current?.querySelectorAll(FOCUSABLE);
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      elementToRestore?.focus?.();
    };
  }, [hotspotId, returnFocusRef]);

  const accent = hotspot
    ? (SECTION_ACCENTS[hotspot.section] ?? SECTION_ACCENTS.projects)
    : undefined;

  const side = hotspot ? panelSide(hotspot.x, viewport) : 'right';

  return (
    <AnimatePresence>
      {hotspot && (
        <motion.div
          className={`fixed inset-0 z-50 flex items-center p-4 sm:p-8 ${
            side === 'right' ? 'justify-end' : 'justify-start'
          }`}
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.25 }}
        >
          <div className="absolute inset-0 bg-background/35" onClick={onClose} aria-hidden="true" />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="scene-panel-title"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, scale: 0.94, x: side === 'right' ? 48 : -48 }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { opacity: 0, scale: 0.94, x: side === 'right' ? 48 : -48 }
            }
            transition={{ duration: prefersReducedMotion ? 0 : 0.42, ease: [0.22, 1, 0.36, 1] }}

            className="relative flex max-h-[calc(100dvh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-[var(--radius-xl)] border bg-background sm:max-h-[calc(100dvh-4rem)]"
            style={{
              borderColor: accent,

              boxShadow: `0 0 0 1px ${alpha(accent, 20)}, 0 24px 64px rgba(0,0,0,0.45), 0 0 90px -30px ${accent}`,
            }}
          >
            <header
              className="relative shrink-0 overflow-hidden border-b px-6 py-5 sm:px-7"
              style={{ borderColor: alpha(accent, 27), backgroundColor: alpha(accent, 10) }}
            >
              {!prefersReducedMotion && (
                <div
                  aria-hidden="true"
                  className="scene-panel-shimmer pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 skew-x-12"
                  style={{
                    background: `linear-gradient(90deg, transparent, ${alpha(accent, 20)}, transparent)`,
                  }}
                />
              )}

              <CornerFlourish accent={accent} className="absolute left-1.5 top-1.5 h-6 w-6" />
              <CornerFlourish
                accent={accent}
                className="absolute right-1.5 top-1.5 h-6 w-6 -scale-x-100"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex flex-col gap-1 pl-4">
                  <p
                    className="text-caption font-semibold uppercase tracking-[0.14em]"
                    style={{ color: accent }}
                  >
                    {hotspot.label}
                  </p>
                  <h2
                    id="scene-panel-title"
                    ref={headingRef}
                    tabIndex={-1}
                    className="font-heading text-h3 font-semibold leading-snug text-text outline-none"
                  >
                    {hotspot.title}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-pill)] border border-border-soft text-text-secondary transition-colors hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
                  style={{ backgroundColor: alpha(accent, 8) }}
                >
                  <X size={20} strokeWidth={2} aria-hidden="true" />
                </button>
              </div>
            </header>

            <div className="scene-panel-scroll min-h-0 flex-1 overflow-y-auto px-6 py-6 sm:px-8">
              <ScenePanelBody
                sectionId={hotspot.section}
                accent={accent}
                projectId={hotspot.projectId}
                focusId={hotspot.focusId}
              />
            </div>

            <div
              className="pointer-events-none absolute inset-x-0 bottom-1 h-12 bg-gradient-to-t from-background to-transparent"
              aria-hidden="true"
            />

            <div
              className="h-1 w-full shrink-0"
              style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
              aria-hidden="true"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
