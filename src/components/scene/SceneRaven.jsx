import { AnimatePresence, motion } from 'motion/react';

import { ANCHORS } from '../../constants/scene.js';

// El cuervo mensajero de la sección de contacto.
//
// Al abrirse el panel del estandarte llega volando, se posa en el asta y trae
// una carta lacrada en el color de la sección.

const { x: BX, y: BY } = ANCHORS.banner;

// Se posa por encima del asta para que aterricen las patas, no el cuerpo.
const PERCH = { x: BX, y: BY - 176 };

const ENTRY = { x: 300, y: -240 };

export function Corvid({ accent }) {
  return (
    <g>
      <path d="M-10 -20 L-58 6 L-52 16 L-6 -4 Z" fill="var(--scene-raven-tail)" />
      <path d="M-10 -20 L-58 6 L-55 11 L-8 -12 Z" fill="var(--scene-raven-lit)" opacity="0.35" />

      <path
        d="M-14 -26 C 4 -36, 24 -28, 29 -12 C 32 0, 20 10, 2 10 C -14 10, -24 0, -22 -12 Z"
        fill="var(--scene-raven)"
      />

      <path
        d="M-14 -26 C 4 -36, 24 -28, 29 -12 C 20 -26, 2 -30, -12 -22 Z"
        fill="var(--scene-raven-lit)"
      />

      <path
        d="M-16 -20 C 2 -28, 18 -22, 22 -10 C 16 4, -2 8, -16 2 Z"
        fill="var(--scene-raven-wing)"
      />
      <path
        d="M-16 2 L-38 10 M-14 4 L-34 14 M-10 6 L-28 17"
        stroke="var(--scene-raven-wing)"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />

      <path
        d="M-14 -18 C 2 -25, 15 -20, 20 -11"
        stroke="var(--scene-raven-lit)"
        strokeWidth="2"
        fill="none"
        opacity="0.7"
      />

      <path
        d="M14 -24 C 24 -32, 36 -30, 39 -21 C 41 -13, 34 -7, 25 -7 C 17 -7, 12 -14, 14 -24 Z"
        fill="var(--scene-raven)"
      />
      <path
        d="M14 -24 C 24 -32, 36 -30, 39 -21 C 32 -28, 22 -28, 15 -21 Z"
        fill="var(--scene-raven-lit)"
      />

      <path
        d="M14 -14 L20 -8 L22 -13 L27 -6 L29 -12 L33 -7 L34 -13"
        stroke="var(--scene-raven-wing)"
        strokeWidth="3"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M37 -25 L58 -19 L57 -15 L36 -14 Z" fill="var(--scene-raven-beak)" />
      <path d="M37 -25 L58 -19 L57 -17 L37 -21 Z" fill="var(--scene-raven-lit)" opacity="0.5" />
      <circle cx="31" cy="-23" r="3.4" fill="var(--scene-raven-eye)" />
      <circle cx="32" cy="-24" r="1.2" fill="var(--scene-raven)" />

      <path
        d="M-2 9 L-4 24 M8 9 L11 24"
        stroke="var(--scene-raven-beak)"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <path
        d="M-4 24 L-10 27 M-4 24 L1 28 M11 24 L5 28 M11 24 L16 27"
        stroke="var(--scene-raven-beak)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      <g transform="translate(-2 30) rotate(-8)">
        <rect x="-12" y="0" width="24" height="14" rx="6" fill="var(--scene-scroll)" />
        <rect x="-12" y="0" width="24" height="5" rx="2.5" fill="var(--scene-scroll-lit)" />
        <rect
          x="-12"
          y="10"
          width="24"
          height="4"
          rx="2"
          fill="var(--scene-raven-beak)"
          opacity="0.3"
        />

        <path
          d="M-1 0 L1 -9"
          stroke="var(--scene-raven-beak)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="0" cy="7" r="4.2" fill={accent} />
        <circle cx="-1.2" cy="5.8" r="1.5" fill="#ffffff" opacity="0.35" />
      </g>
    </g>
  );
}

export function SceneRaven({ active, animated, accent }) {
  return (
    // La posición va en un <g> normal: motion escribe style.transform, que
    // anularía el atributo transform si estuvieran en el mismo elemento.
    <g transform={`translate(${PERCH.x} ${PERCH.y})`}>
      <AnimatePresence>
        {active && (
          <motion.g
            aria-hidden="true"
            initial={animated ? { x: ENTRY.x, y: ENTRY.y, opacity: 0 } : { opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={animated ? { x: ENTRY.x * 0.7, y: ENTRY.y, opacity: 0 } : { opacity: 0 }}
            transition={{
              duration: animated ? 1.1 : 0.2,
              ease: [0.16, 0.9, 0.3, 1],
            }}
          >
            <motion.g
              style={{ transformOrigin: '0px 0px' }}
              animate={
                animated
                  ? {
                      scaleY: [1.16, 0.9, 1.12, 0.94, 1, 1],
                      scaleX: [0.94, 1.05, 0.96, 1.02, 1, 1],
                    }
                  : {}
              }
              transition={{ duration: 1.1, times: [0, 0.18, 0.38, 0.58, 0.8, 1] }}
            >
              <Corvid accent={accent} />
            </motion.g>
          </motion.g>
        )}
      </AnimatePresence>
    </g>
  );
}
