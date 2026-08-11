import { AnimatePresence, motion } from 'motion/react';

import { ANCHORS } from '../../constants/scene.js';

// El caballero. Dos poses (sentado y de pie) y un viaje al castillo.
//
// Las partes se reparten en tres tonos —capa, armadura y luz de borde— para
// que la silueta siga leyéndose a tamaño pequeño.

const { x: KX } = ANCHORS.knight;
const GROUND_Y = 735;

const CLOAK = 'var(--scene-knight)';
const ARMOUR = 'var(--scene-knight-lit)';

function Helm({ topY }) {
  return (
    <g>
      <path
        d={`M${KX + 8} ${topY}
            C ${KX + 20} ${topY - 16}, ${KX + 44} ${topY - 14}, ${KX + 54} ${topY + 2}
            L ${KX + 58} ${topY + 30}
            C ${KX + 50} ${topY + 44}, ${KX + 20} ${topY + 44}, ${KX + 10} ${topY + 32} Z`}
        fill={ARMOUR}
        opacity="0.95"
      />

      <rect x={KX + 34} y={topY + 10} width="24" height="6" rx="3" fill="var(--scene-flame-mid)" />
      <rect x={KX + 30} y={topY + 25} width="26" height="4" rx="2" fill={CLOAK} opacity="0.65" />
      <path
        d={`M${KX + 22} ${topY - 12} C ${KX + 26} ${topY - 34}, ${KX + 40} ${topY - 38}, ${KX + 48} ${topY - 28} C ${KX + 40} ${topY - 24}, ${KX + 32} ${topY - 16}, ${KX + 30} ${topY - 8} Z`}
        fill="var(--scene-flame-outer)"
        opacity="0.8"
      />
      <path
        d={`M${KX + 10} ${topY} C ${KX + 22} ${topY - 16}, ${KX + 45} ${topY - 14}, ${KX + 54} ${topY + 2} L ${KX + 58} ${topY + 28}`}
        fill="none"
        stroke="var(--scene-star)"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </g>
  );
}

function SeatedPose() {
  return (
    <g>
      <path
        d={`M${KX - 6} ${GROUND_Y - 118}
            C ${KX - 54} ${GROUND_Y - 96}, ${KX - 84} ${GROUND_Y - 44}, ${KX - 92} ${GROUND_Y + 2}
            C ${KX - 54} ${GROUND_Y + 10}, ${KX - 16} ${GROUND_Y + 8}, ${KX + 6} ${GROUND_Y + 2}
            C ${KX - 4} ${GROUND_Y - 52}, ${KX + 2} ${GROUND_Y - 92}, ${KX - 6} ${GROUND_Y - 118} Z`}
        fill={CLOAK}
      />
      <path
        d={`M${KX - 4} ${GROUND_Y - 30} L ${KX + 74} ${GROUND_Y - 20} L ${KX + 78} ${GROUND_Y + 2} L ${KX - 6} ${GROUND_Y + 2} Z`}
        fill={CLOAK}
      />
      <path
        d={`M${KX - 12} ${GROUND_Y - 16}
            C ${KX - 20} ${GROUND_Y - 66}, ${KX - 10} ${GROUND_Y - 96}, ${KX + 10} ${GROUND_Y - 112}
            L ${KX + 46} ${GROUND_Y - 98}
            C ${KX + 50} ${GROUND_Y - 62}, ${KX + 44} ${GROUND_Y - 30}, ${KX + 36} ${GROUND_Y - 12} Z`}
        fill={ARMOUR}
        opacity="0.62"
      />

      <path
        d={`M${KX + 2} ${GROUND_Y - 22} L ${KX + 66} ${GROUND_Y - 68} L ${KX + 86} ${GROUND_Y - 44} L ${KX + 22} ${GROUND_Y - 2} Z`}
        fill={ARMOUR}
        opacity="0.72"
      />
      <path
        d={`M${KX + 66} ${GROUND_Y - 70} L ${KX + 90} ${GROUND_Y - 48} L ${KX + 84} ${GROUND_Y - 4} L ${KX + 64} ${GROUND_Y - 6} Z`}
        fill={ARMOUR}
        opacity="0.6"
      />
      <path
        d={`M${KX + 62} ${GROUND_Y - 8} L ${KX + 108} ${GROUND_Y - 6} L ${KX + 110} ${GROUND_Y + 3} L ${KX + 60} ${GROUND_Y + 3} Z`}
        fill={CLOAK}
      />
      <path
        d={`M${KX + 26} ${GROUND_Y - 96} L ${KX + 52} ${GROUND_Y - 74} L ${KX + 74} ${GROUND_Y - 56} L ${KX + 62} ${GROUND_Y - 44} L ${KX + 40} ${GROUND_Y - 62} L ${KX + 14} ${GROUND_Y - 84} Z`}
        fill={ARMOUR}
        opacity="0.8"
      />
      <ellipse
        cx={KX + 26}
        cy={GROUND_Y - 100}
        rx="24"
        ry="16"
        fill={ARMOUR}
        opacity="0.9"
        transform={`rotate(-18 ${KX + 26} ${GROUND_Y - 100})`}
      />
      <rect x={KX + 16} y={GROUND_Y - 122} width="22" height="16" rx="6" fill={CLOAK} />
      <Helm topY={GROUND_Y - 158} />

      <g fill="none" stroke="var(--scene-star)" strokeLinecap="round" opacity="0.55">
        <path
          d={`M${KX + 46} ${GROUND_Y - 98} C ${KX + 50} ${GROUND_Y - 62}, ${KX + 45} ${GROUND_Y - 32}, ${KX + 37} ${GROUND_Y - 12}`}
          strokeWidth="2.5"
        />
        <path d={`M${KX + 66} ${GROUND_Y - 68} L ${KX + 88} ${GROUND_Y - 46}`} strokeWidth="3" />
        <path d={`M${KX + 90} ${GROUND_Y - 48} L ${KX + 85} ${GROUND_Y - 8}`} strokeWidth="2.5" />
        <path d={`M${KX + 52} ${GROUND_Y - 74} L ${KX + 74} ${GROUND_Y - 57}`} strokeWidth="2" />
      </g>
    </g>
  );
}

function StandingPose() {
  return (
    <g>
      <path
        d={`M${KX + 6} ${GROUND_Y - 188}
            C ${KX - 42} ${GROUND_Y - 152}, ${KX - 64} ${GROUND_Y - 70}, ${KX - 54} ${GROUND_Y + 2}
            C ${KX - 20} ${GROUND_Y + 8}, ${KX + 10} ${GROUND_Y + 6}, ${KX + 32} ${GROUND_Y + 2}
            C ${KX + 28} ${GROUND_Y - 82}, ${KX + 20} ${GROUND_Y - 152}, ${KX + 6} ${GROUND_Y - 188} Z`}
        fill={CLOAK}
      />

      <path
        d={`M${KX + 2} ${GROUND_Y - 106} L ${KX + 26} ${GROUND_Y - 106} L ${KX + 30} ${GROUND_Y - 4} L ${KX + 8} ${GROUND_Y - 4} Z`}
        fill={ARMOUR}
        opacity="0.5"
      />
      <path
        d={`M${KX + 2} ${GROUND_Y - 16} L ${KX + 40} ${GROUND_Y - 16} L ${KX + 44} ${GROUND_Y + 4} L ${KX - 2} ${GROUND_Y + 4} Z`}
        fill={CLOAK}
      />

      <path
        d={`M${KX + 22} ${GROUND_Y - 106} L ${KX + 48} ${GROUND_Y - 106} L ${KX + 52} ${GROUND_Y - 4} L ${KX + 28} ${GROUND_Y - 4} Z`}
        fill={ARMOUR}
        opacity="0.72"
      />
      <path
        d={`M${KX + 24} ${GROUND_Y - 16} L ${KX + 68} ${GROUND_Y - 16} L ${KX + 72} ${GROUND_Y + 4} L ${KX + 22} ${GROUND_Y + 4} Z`}
        fill={CLOAK}
      />

      <path
        d={`M${KX + 2} ${GROUND_Y - 102}
            C ${KX - 2} ${GROUND_Y - 142}, ${KX + 2} ${GROUND_Y - 172}, ${KX + 12} ${GROUND_Y - 188}
            L ${KX + 46} ${GROUND_Y - 184}
            C ${KX + 52} ${GROUND_Y - 152}, ${KX + 50} ${GROUND_Y - 122}, ${KX + 46} ${GROUND_Y - 102} Z`}
        fill={ARMOUR}
        opacity="0.72"
      />
      <rect x={KX} y={GROUND_Y - 112} width="48" height="11" rx="4" fill={CLOAK} opacity="0.8" />

      <path
        d={`M${KX + 30} ${GROUND_Y - 178} L ${KX + 50} ${GROUND_Y - 142} L ${KX + 52} ${GROUND_Y - 108} L ${KX + 40} ${GROUND_Y - 108} L ${KX + 38} ${GROUND_Y - 142} L ${KX + 18} ${GROUND_Y - 172} Z`}
        fill={ARMOUR}
        opacity="0.85"
      />
      <ellipse
        cx={KX + 30}
        cy={GROUND_Y - 182}
        rx="25"
        ry="16"
        fill={ARMOUR}
        opacity="0.92"
        transform={`rotate(-10 ${KX + 30} ${GROUND_Y - 182})`}
      />
      <rect x={KX + 16} y={GROUND_Y - 200} width="24" height="16" rx="6" fill={CLOAK} />
      <Helm topY={GROUND_Y - 236} />

      <g fill="none" stroke="var(--scene-star)" strokeLinecap="round" opacity="0.55">
        <path
          d={`M${KX + 46} ${GROUND_Y - 184} C ${KX + 52} ${GROUND_Y - 152}, ${KX + 50} ${GROUND_Y - 124}, ${KX + 46} ${GROUND_Y - 104}`}
          strokeWidth="3"
        />
        <path
          d={`M${KX + 50} ${GROUND_Y - 142} L ${KX + 52} ${GROUND_Y - 110}`}
          strokeWidth="2.5"
        />
        <path d={`M${KX + 48} ${GROUND_Y - 104} L ${KX + 52} ${GROUND_Y - 18}`} strokeWidth="2.5" />
        <path
          d={`M${KX + 26} ${GROUND_Y - 16} L ${KX + 70} ${GROUND_Y - 14}`}
          strokeWidth="2.5"
          opacity="0.7"
        />
      </g>
    </g>
  );
}

export function SceneKnight({ animated, standing, walking, shadow = true }) {
  const transition = { duration: animated ? 0.45 : 0, ease: [0.22, 1, 0.36, 1] };

  const journey = walking ? { x: 690, y: -152, scale: 0.46 } : { x: 0, y: 0, scale: 1 };

  return (
    <motion.g
      aria-hidden="true"
      animate={journey}
      transition={{ duration: walking ? 1.15 : 0, ease: 'easeInOut' }}
    >
      {shadow ? (
        <motion.ellipse
          cx={KX + 30}
          cy={GROUND_Y + 6}
          rx="120"
          ry="18"
          fill="var(--scene-knight)"
          animate={{ opacity: standing ? 0.4 : 0.55, rx: standing ? 92 : 120 }}
          transition={transition}
        />
      ) : null}

      <g>
        <line
          x1={KX - 104}
          y1={GROUND_Y + 2}
          x2={KX - 68}
          y2={GROUND_Y - 236}
          stroke={CLOAK}
          strokeWidth="7"
          strokeLinecap="round"
        />
        <line
          x1={KX - 104}
          y1={GROUND_Y + 2}
          x2={KX - 68}
          y2={GROUND_Y - 236}
          stroke={ARMOUR}
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d={`M${KX - 68} ${GROUND_Y - 236} l 8 -28 l 9 27 l -9 7 Z`}
          fill={ARMOUR}
          opacity="0.9"
        />
      </g>

      <g
        className={
          animated && walking
            ? 'scene-knight-step'
            : animated && !standing
              ? 'scene-breathe'
              : undefined
        }
        style={{ transformOrigin: `${KX}px ${GROUND_Y}px` }}
      >
        <AnimatePresence initial={false} mode="sync">
          {standing ? (
            <motion.g
              key="standing"
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 26 }}
              transition={transition}
            >
              <StandingPose />
            </motion.g>
          ) : (
            <motion.g
              key="seated"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={transition}
            >
              <SeatedPose />
            </motion.g>
          )}
        </AnimatePresence>
      </g>
    </motion.g>
  );
}
