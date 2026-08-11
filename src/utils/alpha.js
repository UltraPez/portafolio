// Aplica transparencia a un color que puede ser una variable CSS.
//
// Los acentos de sección son `var(--accent-*)`, así que ya no se les puede
// pegar un par de dígitos hexadecimales al final: hay que mezclar en CSS.
export function alpha(color, percent) {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}
