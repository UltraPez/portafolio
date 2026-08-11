import { motion } from 'motion/react';

import { ANCHORS, HORIZON_Y, SCENE_WIDTH } from '../../constants/scene.js';

// Cielo, luna, sol, estrellas, nubes y aves.
//
// Todos los cuerpos se dibujan siempre; qué se ve es una opacidad por tema,
// así que el cambio día/noche es una fundida y no un intercambio de nodos.

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

const STARS = (() => {
  const random = seededRandom(20260808);
  return Array.from({ length: 130 }, (_, index) => {
    const x = random() * SCENE_WIDTH;

    const y = random() * random() * (HORIZON_Y - 40);
    const r = 0.7 + random() * 1.5;
    return {
      id: index,
      x,
      y,
      r,

      twinkles: r > 1.82,
      delay: random() * 4,
      duration: 3 + random() * 3.5,
    };
  });
})();

const SUN_RAYS = Array.from({ length: 12 }, (_, index) => index * 30);

const CLOUDS = [
  { id: 'a', x: 210, y: 118, scale: 1, delay: 0, duration: 34 },
  { id: 'b', x: 620, y: 236, scale: 0.7, delay: -12, duration: 44 },
  { id: 'c', x: 1400, y: 96, scale: 0.85, delay: -24, duration: 38 },
  { id: 'd', x: 900, y: 62, scale: 0.5, delay: -6, duration: 52 },
  { id: 'e', x: 430, y: 320, scale: 0.58, delay: -18, duration: 47 },
  { id: 'f', x: 1180, y: 300, scale: 0.66, delay: -30, duration: 41 },
  { id: 'g', x: 60, y: 250, scale: 0.44, delay: -9, duration: 56 },
];

const FLOCKS = [
  {
    id: 'high',
    y: 150,
    delay: -4,
    duration: 30,
    birds: [
      { dx: 0, dy: 0, s: 1 },
      { dx: 26, dy: 14, s: 0.85 },
      { dx: -24, dy: 16, s: 0.85 },
      { dx: 52, dy: 30, s: 0.7 },
      { dx: -50, dy: 32, s: 0.7 },
    ],
  },
  {
    id: 'low',
    y: 300,
    delay: -19,
    duration: 44,
    birds: [
      { dx: 0, dy: 0, s: 0.7 },
      { dx: 20, dy: 11, s: 0.6 },
      { dx: -19, dy: 12, s: 0.6 },
    ],
  },
];

export function SceneSky({ animated, active }) {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="scene-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--scene-sky-top)" />
          <stop offset="55%" stopColor="var(--scene-sky-mid)" />
          <stop offset="100%" stopColor="var(--scene-sky-low)" />
        </linearGradient>

        <linearGradient id="scene-haze" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--scene-haze)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--scene-haze)" stopOpacity="0.55" />
        </linearGradient>

        <radialGradient id="scene-moon-glow">
          <stop offset="0%" stopColor="var(--scene-moon)" stopOpacity="0.55" />
          <stop offset="45%" stopColor="var(--scene-moon)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--scene-moon)" stopOpacity="0" />
        </radialGradient>

        <radialGradient id="scene-sun-glow">
          <stop offset="0%" stopColor="var(--scene-sun)" stopOpacity="0.85" />
          <stop offset="35%" stopColor="var(--scene-sun)" stopOpacity="0.3" />
          <stop offset="100%" stopColor="var(--scene-sun)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect x="0" y="0" width={SCENE_WIDTH} height={HORIZON_Y + 60} fill="url(#scene-sky)" />
      <rect x="0" y={HORIZON_Y - 220} width={SCENE_WIDTH} height="280" fill="url(#scene-haze)" />

      <g style={{ opacity: 'var(--scene-star-opacity)' }} className="scene-tint">
        {STARS.map((star) => {
          const twinkling = animated && star.twinkles;
          return (
            <circle
              key={star.id}
              cx={star.x}
              cy={star.y}
              r={star.r}
              fill="var(--scene-star)"
              opacity={twinkling ? undefined : 0.7}
              className={twinkling ? 'scene-star' : undefined}
              style={
                twinkling
                  ? { animationDelay: `${star.delay}s`, animationDuration: `${star.duration}s` }
                  : undefined
              }
            />
          );
        })}
      </g>

      <motion.g
        style={{
          opacity: 'var(--scene-moon-opacity)',
          transformOrigin: `${ANCHORS.moon.x}px ${ANCHORS.moon.y}px`,
        }}
        className="scene-tint"
        animate={{ scale: active ? 1.18 : 1 }}
        transition={{ duration: animated ? 0.5 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <g
          className={animated ? 'scene-glow' : undefined}
          style={{ transformOrigin: `${ANCHORS.moon.x}px ${ANCHORS.moon.y}px` }}
        >
          <circle cx={ANCHORS.moon.x} cy={ANCHORS.moon.y} r="170" fill="url(#scene-moon-glow)" />
        </g>
        <path
          d={`M${ANCHORS.moon.x + 6} ${ANCHORS.moon.y - 46}
              A 46 46 0 1 1 ${ANCHORS.moon.x + 6} ${ANCHORS.moon.y + 46}
              A 62 62 0 1 0 ${ANCHORS.moon.x + 6} ${ANCHORS.moon.y - 46} Z`}
          fill="var(--scene-moon)"
        />
      </motion.g>

      <motion.g
        style={{
          opacity: 'var(--scene-sun-opacity)',
          transformOrigin: `${ANCHORS.moon.x}px ${ANCHORS.moon.y}px`,
        }}
        className="scene-tint"
        animate={{ scale: active ? 1.18 : 1 }}
        transition={{ duration: animated ? 0.5 : 0, ease: [0.22, 1, 0.36, 1] }}
      >
        <circle cx={ANCHORS.moon.x} cy={ANCHORS.moon.y} r="210" fill="url(#scene-sun-glow)" />
        <g
          className={animated ? 'scene-sun-rays' : undefined}
          style={{ transformOrigin: `${ANCHORS.moon.x}px ${ANCHORS.moon.y}px` }}
        >
          {SUN_RAYS.map((angle) => (
            <rect
              key={angle}
              x={ANCHORS.moon.x - 3}
              y={ANCHORS.moon.y - 96}
              width="6"
              height="26"
              rx="3"
              fill="var(--scene-sun)"
              opacity="0.65"
              transform={`rotate(${angle} ${ANCHORS.moon.x} ${ANCHORS.moon.y})`}
            />
          ))}
        </g>
        <circle cx={ANCHORS.moon.x} cy={ANCHORS.moon.y} r="52" fill="var(--scene-sun)" />
        <circle cx={ANCHORS.moon.x} cy={ANCHORS.moon.y} r="38" fill="#fff6c2" opacity="0.75" />
      </motion.g>

      {animated && (
        <g fill="none" stroke="var(--scene-bird)" strokeLinecap="round" className="scene-tint">
          {FLOCKS.map((flock) => (
            <g
              key={flock.id}
              className="scene-bird"
              style={{ animationDelay: `${flock.delay}s`, animationDuration: `${flock.duration}s` }}
            >
              {flock.birds.map((bird, index) => (
                <g
                  key={index}
                  className="scene-bird-wing"
                  style={{
                    transformOrigin: `${bird.dx}px ${flock.y + bird.dy}px`,
                    animationDelay: `${index * 0.11}s`,
                  }}
                >
                  <path
                    d={`M${bird.dx - 9 * bird.s} ${flock.y + bird.dy} q ${4.5 * bird.s} ${-5 * bird.s} ${9 * bird.s} 0 q ${4.5 * bird.s} ${-5 * bird.s} ${9 * bird.s} 0`}
                    strokeWidth={1.8 * bird.s}
                  />
                </g>
              ))}
            </g>
          ))}
        </g>
      )}

      <g style={{ opacity: 'var(--scene-cloud-opacity)' }} className="scene-tint">
        {CLOUDS.map((cloud) => (
          <g
            key={cloud.id}
            className={animated ? 'scene-cloud' : undefined}
            style={
              animated
                ? { animationDelay: `${cloud.delay}s`, animationDuration: `${cloud.duration}s` }
                : undefined
            }
          >
            <g transform={`translate(${cloud.x} ${cloud.y}) scale(${cloud.scale})`} opacity="0.9">
              <ellipse cx="0" cy="0" rx="58" ry="26" fill="#ffffff" />
              <ellipse cx="-42" cy="10" rx="38" ry="19" fill="#ffffff" />
              <ellipse cx="44" cy="9" rx="42" ry="20" fill="#ffffff" />
              <ellipse cx="6" cy="-18" rx="34" ry="22" fill="#ffffff" />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}
