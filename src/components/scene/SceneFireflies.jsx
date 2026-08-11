import { HORIZON_Y, SCENE_HEIGHT, SCENE_WIDTH } from '../../constants/scene.js';

// Luciérnagas nocturnas. Se desvanecen de día mediante una opacidad por tema.

const FIREFLIES = [
  { id: 0, x: 190, y: HORIZON_Y + 120, r: 3.2, delay: 0, duration: 15 },
  { id: 1, x: 330, y: HORIZON_Y + 210, r: 2.4, delay: -3.5, duration: 12 },
  { id: 2, x: 980, y: HORIZON_Y + 150, r: 3, delay: -6, duration: 17 },
  { id: 3, x: 1140, y: HORIZON_Y + 240, r: 2.2, delay: -9, duration: 13 },
  { id: 4, x: 1330, y: HORIZON_Y + 110, r: 2.8, delay: -1.5, duration: 16 },
  { id: 5, x: 120, y: SCENE_HEIGHT - 120, r: 3.4, delay: -7.5, duration: 14 },
  { id: 6, x: 1480, y: SCENE_HEIGHT - 160, r: 2.6, delay: -4.5, duration: 18 },
  { id: 7, x: 620, y: SCENE_HEIGHT - 90, r: 2.4, delay: -11, duration: 15 },
];

export function SceneFireflies({ animated }) {
  if (!animated) return null;

  return (
    <g
      aria-hidden="true"
      className="scene-tint"
      style={{ opacity: 'var(--scene-firefly-opacity)' }}
    >
      <defs>
        <radialGradient id="scene-firefly-glow">
          <stop offset="0%" stopColor="var(--scene-firefly)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--scene-firefly)" stopOpacity="0" />
        </radialGradient>
      </defs>

      {FIREFLIES.map((fly) => (
        <g
          key={fly.id}
          className="scene-firefly"
          style={{
            animationDelay: `${fly.delay}s, ${fly.delay}s`,
            animationDuration: `${fly.duration}s, 2.6s`,
          }}
        >
          <circle cx={fly.x} cy={fly.y} r={fly.r * 5} fill="url(#scene-firefly-glow)" />
          <circle cx={fly.x} cy={fly.y} r={fly.r} fill="var(--scene-firefly)" />
        </g>
      ))}
    </g>
  );
}
