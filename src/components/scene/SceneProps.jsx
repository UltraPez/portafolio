import { motion } from 'motion/react';

import { ANCHORS } from '../../constants/scene.js';

// Objetos del campamento: tiendas, la herrería, el equipo y el estandarte.
// Cada uno reacciona cuando su punto de interés está abierto.

function Tent({ x, y, width, height, lit, active }) {
  const half = width / 2;
  const apex = y - height;
  return (
    <motion.g
      animate={{ scale: active ? 1.06 : 1 }}
      style={{ transformOrigin: `${x}px ${y}px` }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <ellipse cx={x} cy={y + 4} rx={half + 10} ry="9" fill="var(--scene-knight)" opacity="0.35" />

      <path
        d={`M${x - half} ${y} L${x} ${apex} L${x + half} ${y} Z`}
        fill="var(--scene-ground-lit)"
      />

      <path
        d={`M${x} ${apex} L${x + half} ${y} L${x} ${y} Z`}
        fill="var(--scene-knight)"
        opacity="0.22"
      />

      <g stroke="var(--scene-knight)" strokeWidth="1.2" opacity="0.3">
        <line x1={x} y1={apex} x2={x - half * 0.55} y2={y} />
        <line x1={x} y1={apex} x2={x + half * 0.55} y2={y} />
      </g>

      <path
        d={`M${x - 3} ${y} L${x + 9} ${y - height * 0.62} L${x + 23} ${y} Z`}
        fill={lit ? 'var(--scene-flame-outer)' : 'var(--scene-knight)'}
        opacity={lit ? 0.75 : 0.85}
      />
      {lit && (
        <path
          d={`M${x + 2} ${y} L${x + 10} ${y - height * 0.44} L${x + 17} ${y} Z`}
          fill="var(--scene-flame-core)"
          opacity="0.55"
        />
      )}

      <g stroke="var(--scene-knight)" strokeWidth="3" strokeLinecap="round" opacity="0.85">
        <line x1={x} y1={apex - 12} x2={x} y2={apex + 10} />
        <line x1={x - 12} y1={apex + 4} x2={x + 12} y2={apex + 4} />
      </g>

      <path
        d={`M${x} ${apex} L${x + half} ${y}`}
        stroke="var(--scene-star)"
        strokeWidth="2.5"
        fill="none"
        opacity="0.4"
      />

      <g stroke="var(--scene-knight-lit)" strokeWidth="1.5" opacity="0.55">
        <line x1={x + half} y1={y} x2={x + half + 28} y2={y - 6} />
        <line x1={x + half + 28} y1={y - 6} x2={x + half + 30} y2={y + 3} />
        <line x1={x - half} y1={y} x2={x - half - 24} y2={y - 5} />
        <line x1={x - half - 24} y1={y - 5} x2={x - half - 26} y2={y + 3} />
      </g>
    </motion.g>
  );
}

function Gear({ active }) {
  const { x, y } = ANCHORS.gear;
  return (
    <motion.g
      animate={{ scale: active ? 1.1 : 1, y: active ? -6 : 0 }}
      style={{ transformOrigin: `${x}px ${y + 20}px` }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <ellipse cx={x + 6} cy={y + 20} rx="62" ry="12" fill="var(--scene-knight)" opacity="0.45" />

      <path
        d={`M${x - 34} ${y + 18} C ${x - 42} ${y - 16}, ${x - 26} ${y - 38}, ${x - 2} ${y - 38} C ${x + 22} ${y - 38}, ${x + 34} ${y - 14}, ${x + 28} ${y + 18} Z`}
        fill="var(--scene-knight-lit)"
        opacity="0.75"
      />
      <path
        d={`M${x - 30} ${y - 6} L ${x + 26} ${y - 6}`}
        stroke="var(--scene-knight)"
        strokeWidth="3"
        opacity="0.7"
      />
      <path
        d={`M${x + 6} ${y - 36} C ${x + 26} ${y - 32}, ${x + 33} ${y - 12}, ${x + 29} ${y + 14}`}
        stroke="var(--scene-star)"
        strokeWidth="2.5"
        fill="none"
        opacity="0.45"
      />

      <path
        d={`M${x + 34} ${y - 26} L ${x + 74} ${y - 20} L ${x + 70} ${y + 8} L ${x + 50} ${y + 20} L ${x + 32} ${y + 6} Z`}
        fill="var(--scene-castle-lit)"
      />
      <path
        d={`M${x + 34} ${y - 26} L ${x + 74} ${y - 20}`}
        stroke="var(--scene-star)"
        strokeWidth="2.5"
        opacity="0.6"
      />
      <line
        x1={x + 52}
        y1={y - 24}
        x2={x + 51}
        y2={y + 16}
        stroke="var(--scene-knight)"
        strokeWidth="2"
        opacity="0.5"
      />

      <g transform={`rotate(-8 ${x} ${y + 26})`}>
        <rect
          x={x - 52}
          y={y + 22}
          width="96"
          height="5"
          rx="2.5"
          fill="var(--scene-star)"
          opacity="0.6"
        />
        <rect x={x + 42} y={y + 17} width="7" height="15" rx="3" fill="var(--scene-knight)" />
        <rect x={x + 48} y={y + 21} width="18" height="7" rx="3.5" fill="var(--scene-knight)" />
      </g>
    </motion.g>
  );
}

function Banner({ animated, active }) {
  const { x, y } = ANCHORS.banner;
  const topY = y - 150;
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx="26" ry="8" fill="var(--scene-knight)" opacity="0.4" />
      <line
        x1={x}
        y1={y}
        x2={x}
        y2={topY}
        stroke="var(--scene-knight)"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <line
        x1={x}
        y1={y}
        x2={x}
        y2={topY}
        stroke="var(--scene-knight-lit)"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />

      <motion.g
        className={animated ? 'scene-sway' : undefined}
        style={{
          transformOrigin: `${x}px ${topY + 10}px`,
          animationDuration: active ? '2.2s' : undefined,
        }}
        animate={{ scale: active ? 1.12 : 1 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      >
        <path
          d={`M${x + 3} ${topY + 4}
              L ${x + 66} ${topY + 16}
              L ${x + 52} ${topY + 40}
              L ${x + 66} ${topY + 64}
              L ${x + 3} ${topY + 76} Z`}
          fill="var(--scene-banner)"
        />
        <path
          d={`M${x + 3} ${topY + 4} L ${x + 66} ${topY + 16}`}
          stroke="var(--scene-flame-mid)"
          strokeWidth="3"
          opacity="0.8"
        />
        <path
          d={`M${x + 3} ${topY + 76} L ${x + 66} ${topY + 64}`}
          stroke="var(--scene-flame-mid)"
          strokeWidth="3"
          opacity="0.55"
        />
      </motion.g>
    </g>
  );
}

function Smithy({ animated, active }) {
  const { x, y } = ANCHORS.tentLeft;
  const ground = y + 95;

  return (
    <motion.g
      animate={{ scale: active ? 1.05 : 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: `${x}px ${ground}px` }}
    >
      <path
        d={`M${x - 96} ${ground} L${x - 62} ${ground - 116} L${x + 62} ${ground - 116} L${x + 96} ${ground} Z`}
        fill="var(--scene-tent)"
      />
      <path
        d={`M${x - 96} ${ground} L${x - 62} ${ground - 116} L${x} ${ground - 116} L${x - 18} ${ground} Z`}
        fill="var(--scene-tent-lit)"
        opacity="0.55"
      />
      <path
        d={`M${x - 62} ${ground - 116} L${x + 62} ${ground - 116} L${x + 70} ${ground - 128} L${x - 70} ${ground - 128} Z`}
        fill="var(--scene-tent-lit)"
      />

      {[-90, 90].map((dx) => (
        <rect
          key={dx}
          x={x + dx - 5}
          y={ground - 96}
          width="10"
          height="96"
          rx="4"
          fill="var(--scene-knight)"
        />
      ))}

      <path
        d={`M${x - 36} ${ground} L${x - 24} ${ground - 84} L${x + 24} ${ground - 84} L${x + 36} ${ground} Z`}
        fill="var(--scene-tent-shade)"
      />

      <path
        d={`M${x + 36} ${ground} L${x + 24} ${ground - 84} L${x + 46} ${ground - 78} L${x + 60} ${ground} Z`}
        fill="var(--scene-tent-lit)"
      />
      <ellipse
        cx={x}
        cy={ground - 24}
        rx="34"
        ry="28"
        fill="var(--scene-forge-glow)"
        opacity="0.75"
      />
      <ellipse cx={x} cy={ground - 14} rx="20" ry="9" fill="var(--scene-flame-mid)" />
      <motion.path
        d={`M${x - 14} ${ground - 16} Q ${x - 6} ${ground - 50}, ${x} ${ground - 66}
            Q ${x + 6} ${ground - 50}, ${x + 14} ${ground - 16} Z`}
        fill="var(--scene-flame-outer)"
        style={{ transformOrigin: `${x}px ${ground - 16}px` }}
        animate={animated ? { scaleY: [1, 1.18, 0.92, 1], scaleX: [1, 0.94, 1.06, 1] } : {}}
        transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
      />

      <rect x={x + 44} y={ground - 168} width="20" height="56" rx="5" fill="var(--scene-knight)" />
      {animated
        ? [0, 1, 2].map((i) => (
            <motion.circle
              key={i}
              cx={x + 54}
              cy={ground - 172}
              r={9 + i * 3}
              fill="var(--scene-smoke)"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.5, 0], y: [0, -70], x: [0, 26 + i * 8], scale: [0.6, 2] }}
              transition={{ duration: 4.5, repeat: Infinity, delay: i * 1.5, ease: 'easeOut' }}
            />
          ))
        : null}

      <ellipse
        cx={x + 112}
        cy={ground + 2}
        rx="34"
        ry="7"
        fill="var(--scene-knight)"
        opacity="0.5"
      />
      <path
        d={`M${x + 92} ${ground} L${x + 98} ${ground - 30} L${x + 126} ${ground - 30} L${x + 132} ${ground} Z`}
        fill="var(--scene-knight)"
      />
      <path
        d={`M${x + 92} ${ground} L${x + 98} ${ground - 30} L${x + 108} ${ground - 30} L${x + 104} ${ground} Z`}
        fill="var(--scene-knight-lit)"
        opacity="0.45"
      />

      <path
        d={`M${x + 100} ${ground - 30} L${x + 124} ${ground - 30} L${x + 120} ${ground - 42} L${x + 104} ${ground - 42} Z`}
        fill="var(--scene-knight)"
      />

      <path
        d={`M${x + 88} ${ground - 42} L${x + 134} ${ground - 42} L${x + 156} ${ground - 36}
            L${x + 132} ${ground - 30} L${x + 88} ${ground - 30} Z`}
        fill="var(--scene-knight-lit)"
      />
      <path
        d={`M${x + 88} ${ground - 42} L${x + 134} ${ground - 42} L${x + 134} ${ground - 38} L${x + 88} ${ground - 38} Z`}
        fill="var(--scene-star)"
        opacity="0.35"
      />
    </motion.g>
  );
}

export function SceneProps({ animated, activeId }) {
  const campsActive = activeId === 'camps';
  return (
    <g aria-hidden="true">
      <Smithy animated={animated} active={activeId === 'gear'} />
      <Tent
        x={ANCHORS.tentRight.x}
        y={ANCHORS.tentRight.y + 88}
        width={136}
        height={96}
        lit
        active={campsActive}
      />
      <Gear active={activeId === 'gear'} />
      <Banner animated={animated} active={activeId === 'banner'} />
    </g>
  );
}
