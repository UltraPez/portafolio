import { motion } from 'motion/react';

import { ANCHORS } from '../../constants/scene.js';

// La hoguera: llama, brasas, humo y el halo que ilumina el claro.

const { x: FIRE_X, y: FIRE_Y } = ANCHORS.campfire;

function flamePath(cx, baseY, width, height) {
  const halfWidth = width / 2;
  return [
    `M${cx - halfWidth} ${baseY}`,
    `C${cx - halfWidth} ${baseY - height * 0.42}, ${cx - width * 0.34} ${baseY - height * 0.62}, ${cx} ${baseY - height}`,
    `C${cx + width * 0.34} ${baseY - height * 0.62}, ${cx + halfWidth} ${baseY - height * 0.42}, ${cx + halfWidth} ${baseY}`,
    'Z',
  ].join(' ');
}

const STONES = [
  { cx: -74, cy: 6, rx: 20, ry: 13 },
  { cx: -46, cy: 16, rx: 17, ry: 11 },
  { cx: -12, cy: 21, rx: 19, ry: 12 },
  { cx: 24, cy: 21, rx: 18, ry: 12 },
  { cx: 58, cy: 15, rx: 17, ry: 11 },
  { cx: 84, cy: 4, rx: 20, ry: 13 },
  { cx: -60, cy: -12, rx: 15, ry: 9 },
  { cx: 70, cy: -13, rx: 15, ry: 9 },
];

const EMBERS = Array.from({ length: 10 }, (_, index) => ({
  id: index,
  dx: (index % 7) * 11 - 33,
  r: 1.6 + (index % 4) * 0.8,
  delay: (index * 0.42) % 3.6,
  duration: 2.8 + (index % 5) * 0.55,
  drift: `${(index % 2 === 0 ? 1 : -1) * (10 + (index % 5) * 9)}px`,
}));

const SMOKE = [
  { id: 0, dx: -14, rx: 17, ry: 13, delay: 0, duration: 9, drift: '54px' },
  { id: 1, dx: 8, rx: 14, ry: 11, delay: -2.4, duration: 10.5, drift: '78px' },
  { id: 2, dx: -2, rx: 20, ry: 15, delay: -5, duration: 8.5, drift: '36px' },
  { id: 3, dx: 18, rx: 12, ry: 10, delay: -7, duration: 11.5, drift: '92px' },
];

export function SceneCampfire({ animated, active }) {
  const reaction = { duration: animated ? 0.5 : 0, ease: [0.22, 1, 0.36, 1] };

  return (
    <g aria-hidden="true">
      <defs>
        <radialGradient id="scene-fire-glow">
          <stop offset="0%" stopColor="var(--scene-flame-mid)" stopOpacity="0.5" />
          <stop offset="40%" stopColor="var(--scene-flame-outer)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--scene-flame-outer)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="scene-flame-body" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stopColor="var(--scene-flame-outer)" />
          <stop offset="55%" stopColor="var(--scene-flame-mid)" />
          <stop offset="100%" stopColor="var(--scene-flame-core)" />
        </linearGradient>
      </defs>

      <motion.ellipse
        cx={FIRE_X}
        cy={FIRE_Y + 10}
        rx="300"
        ry="120"
        fill="url(#scene-fire-glow)"
        className={animated ? 'scene-glow' : undefined}
        style={{
          transformOrigin: `${FIRE_X}px ${FIRE_Y + 10}px`,
          opacity: 'var(--scene-fire-glow-strength)',
        }}
        animate={{ scale: active ? 1.35 : 1 }}
        transition={reaction}
      />

      <g fill="var(--scene-knight)">
        <rect
          x={FIRE_X - 58}
          y={FIRE_Y - 12}
          width="116"
          height="17"
          rx="8"
          transform={`rotate(-13 ${FIRE_X} ${FIRE_Y - 4})`}
        />
        <rect
          x={FIRE_X - 58}
          y={FIRE_Y - 12}
          width="116"
          height="17"
          rx="8"
          transform={`rotate(14 ${FIRE_X} ${FIRE_Y - 4})`}
        />
      </g>

      <ellipse
        cx={FIRE_X}
        cy={FIRE_Y - 6}
        rx="34"
        ry="9"
        fill="var(--scene-flame-outer)"
        opacity="0.65"
      />

      <g fill="var(--scene-ground-lit)">
        {STONES.map((stone) => (
          <ellipse
            key={`${stone.cx}-${stone.cy}`}
            cx={FIRE_X + stone.cx}
            cy={FIRE_Y + stone.cy}
            rx={stone.rx}
            ry={stone.ry}
          />
        ))}
      </g>

      <motion.g
        style={{ transformOrigin: `${FIRE_X}px ${FIRE_Y}px` }}
        animate={{ scale: active ? 1.3 : 1 }}
        transition={reaction}
      >
        <path
          d={flamePath(FIRE_X - 16, FIRE_Y - 8, 46, 84)}
          fill="url(#scene-flame-body)"
          opacity="0.85"
          className={animated ? 'scene-flame scene-flame--delayed' : undefined}
          style={{ transformOrigin: `${FIRE_X - 16}px ${FIRE_Y - 8}px` }}
        />
        <path
          d={flamePath(FIRE_X + 18, FIRE_Y - 8, 42, 74)}
          fill="url(#scene-flame-body)"
          opacity="0.85"
          className={animated ? 'scene-flame scene-flame--fast' : undefined}
          style={{ transformOrigin: `${FIRE_X + 18}px ${FIRE_Y - 8}px` }}
        />
        <path
          d={flamePath(FIRE_X, FIRE_Y - 10, 62, 124)}
          fill="url(#scene-flame-body)"
          className={animated ? 'scene-flame' : undefined}
          style={{ transformOrigin: `${FIRE_X}px ${FIRE_Y - 10}px` }}
        />
        <path
          d={flamePath(FIRE_X, FIRE_Y - 14, 26, 62)}
          fill="var(--scene-flame-core)"
          opacity="0.92"
          className={animated ? 'scene-flame scene-flame--fast' : undefined}
          style={{ transformOrigin: `${FIRE_X}px ${FIRE_Y - 14}px` }}
        />
      </motion.g>

      {animated && (
        <g fill="var(--scene-smoke)" style={{ opacity: 'var(--scene-smoke-opacity)' }}>
          {SMOKE.map((wisp) => (
            <ellipse
              key={wisp.id}
              cx={FIRE_X + wisp.dx}
              cy={FIRE_Y - 110}
              rx={wisp.rx}
              ry={wisp.ry}
              className="scene-smoke"
              style={{
                animationDelay: `${wisp.delay}s`,
                animationDuration: `${wisp.duration}s`,
                transformOrigin: `${FIRE_X + wisp.dx}px ${FIRE_Y - 110}px`,
                '--smoke-drift': wisp.drift,
              }}
            />
          ))}
        </g>
      )}

      {animated && (
        <g>
          {EMBERS.map((ember) => (
            <circle
              key={ember.id}
              cx={FIRE_X + ember.dx}
              cy={FIRE_Y - 26}
              r={ember.r}
              fill="var(--scene-ember)"
              className="scene-ember"
              style={{
                animationDelay: `${ember.delay}s`,
                animationDuration: `${ember.duration}s`,
                '--ember-drift': ember.drift,
              }}
            />
          ))}
        </g>
      )}
    </g>
  );
}
