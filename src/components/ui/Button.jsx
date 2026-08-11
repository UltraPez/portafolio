import { cn } from '../../utils/cn.js';

// Enlace con aspecto de botón. Los únicos botones del portafolio que llevan a
// algún sitio son los del panel de proyectos (repositorio y demo), así que
// siempre es un <a>: no hay ninguna acción que ejecutar, solo destinos.

const BASE =
  'inline-flex items-center justify-center gap-2 rounded-[var(--radius-medium)] px-6 py-3 font-body text-body font-medium transition-[transform,box-shadow] duration-default ease-in-out hover:shadow-[var(--shadow-level-1)] hover:scale-[1.02] active:scale-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-primary)]';

const VARIANTS = {
  primary: 'bg-primary text-[var(--color-on-primary)]',
  secondary:
    'bg-transparent border border-border-soft text-text hover:bg-background-secondary hover:border-border-strong',
};

export function Button({ variant = 'primary', href, className, children, ...props }) {
  // Sin destino no hay botón. Un <a> sin href se pinta igual que uno bueno y
  // al pulsarlo no pasa nada, que es peor que no mostrarlo.
  if (!href) return null;

  const isExternal = /^https?:\/\//.test(href);

  return (
    <a
      href={href}
      className={cn(BASE, VARIANTS[variant], className)}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      {...props}
    >
      {children}
    </a>
  );
}
