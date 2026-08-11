import { AnimatePresence, motion } from 'motion/react';

// La cortina entre vistas. No lleva reloj propio: SceneStage ejecuta la
// secuencia y le dice en qué fase está, para que no haya dos relojes.
//
// Fases: 'rise' y 'walk' con pantalla limpia, 'fade' y 'return' en negro.

const OPAQUE = ['fade', 'return'];

export function SceneTransition({ phase, onSkip }) {
  const covering = OPAQUE.includes(phase);
  return (
    <AnimatePresence>
      {phase && (
        <motion.div
          className="pointer-events-none fixed inset-0 z-40 flex items-end justify-center bg-black p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: covering ? 1 : 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.34, ease: 'easeInOut' }}
        >
          {!covering && (
            <button
              type="button"
              onClick={onSkip}
              className="pointer-events-auto rounded-[var(--radius-pill)] border border-white/25 bg-black/60 px-5 py-2.5 text-caption font-medium uppercase tracking-[0.14em] text-white/85 transition-colors hover:border-white/50 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Saltar
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
