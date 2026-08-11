import { ArrowLeft } from 'lucide-react';

import { AppearanceSwitch } from '../ui/AppearanceSwitch.jsx';

// Lo que rodea a las dos salas: la salida, el rótulo y el pie con la pista.
// Era idéntico en el claro de las armas y en la herrería, así que vive aquí.
//
// `exitRef` apunta al botón de salir: es a donde vuelve el foco cuando se
// cierra un panel.

export function RoomChrome({ accent, eyebrow, title, hint, onExit, exitRef }) {
  return (
    <>
      <header className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 sm:p-8">
        <div className="pointer-events-auto flex items-center gap-4">
          <button
            type="button"
            onClick={onExit}
            ref={exitRef}
            className="inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-border-soft bg-background/85 px-5 py-3 text-small font-medium text-text backdrop-blur-sm transition-colors hover:border-border-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]"
          >
            <ArrowLeft size={18} strokeWidth={2} aria-hidden="true" />
            Volver al campamento
          </button>

          <div className="flex flex-col gap-0.5 rounded-[var(--radius-large)] border border-border-soft bg-background/85 px-5 py-3 backdrop-blur-sm">
            <p
              className="text-caption font-semibold uppercase tracking-[0.14em]"
              style={{ color: accent }}
            >
              {eyebrow}
            </p>
            <p className="font-heading text-body font-semibold text-text">{title}</p>
          </div>
        </div>

        <div className="pointer-events-auto">
          <AppearanceSwitch />
        </div>
      </header>

      <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center text-small text-text-secondary">
        {hint}
      </p>
    </>
  );
}
