import { SCENE_WIDTH } from './scene.js';

// Dónde se clava cada arma en el claro. Vive fuera del componente porque la
// vista también necesita la x: es la que decide de qué lado se abre el panel,
// para que no tape el arma que acabas de sacar.

const ARM_POSITIONS = [
  { x: 840, dy: 128, scale: 1.3 },
  { x: 1210, dy: 78, scale: 1.0 },
  { x: 170, dy: 70, scale: 0.94 },
  { x: 1450, dy: 8, scale: 0.7 },
  { x: 20, dy: 2, scale: 0.66 },
];

// Los cinco sitios están compuestos a mano: el arma grande al frente y las
// demás alejándose hacia el fondo. Si algún día hay más proyectos que sitios,
// el sobrante no cae en el mismo hoyo: se coloca una fila más atrás,
// desplazado hacia el centro y más pequeño.
export function armSlot(index) {
  const base = ARM_POSITIONS[index % ARM_POSITIONS.length];
  const row = Math.floor(index / ARM_POSITIONS.length);
  if (row === 0) return base;

  const towardsCentre = base.x < SCENE_WIDTH / 2 ? 1 : -1;
  return {
    x: base.x + row * 96 * towardsCentre,
    dy: base.dy - row * 26,
    scale: base.scale * Math.max(0.4, 1 - row * 0.18),
  };
}
