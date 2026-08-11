import { SCENE_HEIGHT, SCENE_WIDTH } from '../constants/scene.js';

// Ancho que ocupa el panel: max-w-xl (576) más el margen exterior.
const PANEL_WIDTH = 608;

// Dónde cae en la pantalla un punto del paisaje.
//
// El lienzo es fijo (1600×900) y se muestra con `slice`: se escala hasta llenar
// la ventana y se recorta lo que sobra, simétricamente. De ahí sale esta
// fórmula — el centro del lienzo siempre coincide con el centro de la ventana.
function sceneXToScreen(sceneX, viewport) {
  const scale = Math.max(viewport.width / SCENE_WIDTH, viewport.height / SCENE_HEIGHT);
  return viewport.width / 2 + scale * (sceneX - SCENE_WIDTH / 2);
}

// De qué lado abrir el panel para no tapar el elemento que lo abrió.
//
// La regla anterior comparaba la x del lienzo contra su punto medio y ya está.
// Fallaba con cualquier elemento cerca del centro: la espada del claro, a solo
// un 2,5 % del medio, quedaba debajo de su propio panel en ventanas 4:3.
export function panelSide(sceneX, viewport) {
  const screenX = sceneXToScreen(sceneX, viewport);
  const opposite = screenX > viewport.width / 2 ? 'left' : 'right';

  const clearsOnLeft = screenX > PANEL_WIDTH;
  const clearsOnRight = screenX < viewport.width - PANEL_WIDTH;

  if (clearsOnLeft && clearsOnRight) return opposite;
  if (clearsOnLeft) return 'left';
  if (clearsOnRight) return 'right';

  // Ventana demasiado estrecha para el panel y el elemento a la vez: se elige
  // el lado que deja más espacio libre.
  return opposite;
}
