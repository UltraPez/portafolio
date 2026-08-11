import { Fragment } from 'react';
import { motion } from 'motion/react';

import { SCENE_HEIGHT, SCENE_WIDTH } from '../../constants/scene.js';
import { skillCategories } from '../../data/skills.js';

// La herrería: la sección de habilidades.
//
// Cuatro bancos de herramientas, uno por categoría de skills.js, más el
// yunque, que abre lo que se sigue aprendiendo. Cada uno abre su propio panel.

const GROUND_Y = 690;

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

function Workshop() {
  const random = seededRandom(6161);

  const courses = [];
  for (let y = 150; y < GROUND_Y; y += 34) {
    courses.push(<line key={y} x1="0" y1={y} x2={SCENE_WIDTH} y2={y} />);
  }
  const joints = [];
  for (let y = 150; y < GROUND_Y; y += 34) {
    for (let x = (y / 34) % 2 ? 0 : 46; x < SCENE_WIDTH; x += 92) {
      joints.push(<line key={`${x}-${y}`} x1={x} y1={y} x2={x} y2={y + 34} />);
    }
  }

  return (
    <g>
      <rect width={SCENE_WIDTH} height={SCENE_HEIGHT} fill="var(--forge-wall)" />
      <g stroke="var(--forge-mortar)" strokeWidth="2" opacity="0.55">
        {courses}
        {joints}
      </g>

      <rect x="0" y="0" width={SCENE_WIDTH} height="150" fill="var(--forge-dark)" />
      {[110, 400, 700, 1000, 1300].map((x, i) => (
        <Fragment key={x}>
          <rect x={x} y="86" width="46" height="72" fill="var(--forge-beam)" />
          <rect x={x} y="86" width="14" height="72" fill="var(--forge-beam-lit)" opacity="0.55" />
          {i % 2 === 0 ? (
            <rect x={x - 6} y="150" width="58" height="14" rx="4" fill="var(--forge-beam)" />
          ) : null}
        </Fragment>
      ))}
      <rect x="0" y="76" width={SCENE_WIDTH} height="14" fill="var(--forge-beam)" />

      <rect
        x="0"
        y={GROUND_Y}
        width={SCENE_WIDTH}
        height={SCENE_HEIGHT - GROUND_Y}
        fill="var(--forge-floor)"
      />
      <path
        d={`M0 ${GROUND_Y} Q 420 ${GROUND_Y - 12}, 860 ${GROUND_Y + 4} T 1600 ${GROUND_Y - 6} L1600 ${GROUND_Y + 18} L0 ${GROUND_Y + 18} Z`}
        fill="var(--forge-floor-lit)"
        opacity="0.5"
      />
      <g fill="var(--forge-cinder)">
        {Array.from({ length: 150 }, (_, i) => (
          <ellipse
            key={i}
            cx={random() * SCENE_WIDTH}
            cy={GROUND_Y + 14 + random() * (SCENE_HEIGHT - GROUND_Y - 14)}
            rx={2 + random() * 5}
            ry={1 + random() * 2.4}
            opacity={0.25 + random() * 0.5}
          />
        ))}
      </g>
    </g>
  );
}

function Archway() {
  const x = 1160;
  const w = 400;
  const top = 250;
  return (
    <g>
      <path
        d={`M${x} ${GROUND_Y + 10} L${x} ${top + 110} A ${w / 2} ${w / 2} 0 0 1 ${x + w} ${top + 110} L${x + w} ${GROUND_Y + 10} Z`}
        fill="var(--forge-daylight)"
      />

      <rect x={x} y={GROUND_Y - 130} width={w} height="80" fill="var(--forge-yard-wall)" />
      <rect x={x} y={GROUND_Y - 56} width={w} height="70" fill="var(--forge-yard-grass)" />

      {Array.from({ length: 13 }, (_, i) => {
        const a = Math.PI - (i / 12) * Math.PI;
        const cx = x + w / 2 + Math.cos(a) * (w / 2 + 16);
        const cy = top + 110 - Math.sin(a) * (w / 2 + 16);
        return (
          <rect
            key={i}
            x={cx - 20}
            y={cy - 15}
            width="40"
            height="30"
            rx="3"
            fill={i % 2 ? 'var(--forge-trim)' : 'var(--forge-trim-lit)'}
            transform={`rotate(${90 - (a * 180) / Math.PI} ${cx} ${cy})`}
          />
        );
      })}
      <rect
        x={x - 22}
        y={top + 100}
        width="26"
        height={GROUND_Y - top - 90}
        fill="var(--forge-trim)"
      />
      <rect
        x={x + w - 4}
        y={top + 100}
        width="26"
        height={GROUND_Y - top - 90}
        fill="var(--forge-trim)"
      />
    </g>
  );
}

function Hearth({ animated }) {
  const x = 250;
  const base = GROUND_Y;
  return (
    <g>
      <path
        d={`M${x - 150} 150 L${x + 150} 150 L${x + 96} ${base - 250} L${x - 96} ${base - 250} Z`}
        fill="var(--forge-hood)"
      />
      <path
        d={`M${x - 150} 150 L${x - 20} 150 L${x - 40} ${base - 250} L${x - 96} ${base - 250} Z`}
        fill="var(--forge-hood-lit)"
        opacity="0.45"
      />

      <rect x={x - 130} y={base - 250} width="260" height="46" rx="6" fill="var(--forge-trim)" />
      <rect x={x - 118} y={base - 204} width="236" height={204} fill="var(--forge-hood)" />
      <g stroke="var(--forge-mortar)" strokeWidth="2" opacity="0.5">
        {[base - 166, base - 128, base - 90, base - 52].map((y) => (
          <line key={y} x1={x - 118} y1={y} x2={x + 118} y2={y} />
        ))}
      </g>

      <ellipse cx={x} cy={base - 246} rx="94" ry="22" fill="var(--forge-coal)" />
      <ellipse cx={x} cy={base - 250} rx="72" ry="15" fill="var(--forge-ember)" />
      <motion.g
        style={{ transformOrigin: `${x}px ${base - 250}px` }}
        animate={
          animated ? { scaleY: [1, 1.14, 0.94, 1.08, 1], scaleX: [1, 0.95, 1.05, 0.97, 1] } : {}
        }
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d={`M${x - 62} ${base - 250} Q ${x - 34} ${base - 340}, ${x} ${base - 386}
              Q ${x + 34} ${base - 340}, ${x + 62} ${base - 250} Z`}
          fill="var(--forge-flame-outer)"
          opacity="0.85"
        />
        <path
          d={`M${x - 34} ${base - 250} Q ${x - 16} ${base - 316}, ${x} ${base - 350}
              Q ${x + 16} ${base - 316}, ${x + 34} ${base - 250} Z`}
          fill="var(--forge-flame-mid)"
        />
        <path
          d={`M${x - 15} ${base - 250} Q ${x - 6} ${base - 296}, ${x} ${base - 316}
              Q ${x + 6} ${base - 296}, ${x + 15} ${base - 250} Z`}
          fill="var(--forge-flame-core)"
        />
      </motion.g>

      <motion.g
        style={{ transformOrigin: `${x + 190}px ${base - 150}px` }}
        animate={animated ? { scaleY: [1, 0.74, 1] } : {}}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path
          d={`M${x + 150} ${base - 176} L${x + 262} ${base - 196} L${x + 262} ${base - 104}
              L${x + 150} ${base - 124} Z`}
          fill="var(--forge-leather)"
        />
        <g stroke="var(--forge-leather-dark)" strokeWidth="3" opacity="0.7">
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={x + 172 + i * 22}
              y1={base - 180 - i * 4}
              x2={x + 172 + i * 22}
              y2={base - 120 - i * 4}
            />
          ))}
        </g>
      </motion.g>
      <rect x={x + 116} y={base - 168} width="44" height="26" rx="8" fill="var(--forge-iron)" />
      <rect x={x + 96} y={base - 160} width="34" height="10" rx="5" fill="var(--forge-iron)" />
    </g>
  );
}

function Sparks({ x, y, count, seed, spread, rise }) {
  const random = seededRandom(seed);
  return (
    <g>
      {Array.from({ length: count }, (_, i) => {
        const dx = (random() - 0.5) * spread;
        const delay = random() * 3;
        const size = 1.6 + random() * 2.4;
        return (
          <motion.circle
            key={i}
            cx={x}
            cy={y}
            r={size}
            fill="var(--forge-spark)"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 1, 0],
              x: [0, dx, dx * 1.6],
              y: [0, -rise * 0.6, -rise],
            }}
            transition={{
              duration: 2.2 + random() * 1.4,
              repeat: Infinity,
              delay,
              ease: 'easeOut',
            }}
          />
        );
      })}
    </g>
  );
}

function Anvil({ animated, active, onSelect, onHover }) {
  const x = 720;
  const y = GROUND_Y - 6;
  return (
    <g
      role="button"
      tabIndex={0}
      aria-label="Lo que sigo forjando: lo que estoy aprendiendo ahora"
      className="cursor-pointer outline-none"
      onClick={() => onSelect('forging')}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect('forging');
        }
      }}
      onPointerEnter={() => onHover('forging')}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover('forging')}
      onBlur={() => onHover(null)}
    >
      <motion.ellipse
        cx={x + 40}
        cy={y - 120}
        rx="150"
        ry="110"
        fill="url(#forge-halo)"
        opacity="0"
        initial={{ opacity: 0 }}
        animate={{ opacity: active ? 0.9 : 0 }}
        transition={{ duration: 0.3 }}
      />

      <path
        d={`M${x - 62} ${y} L${x - 50} ${y - 96} L${x + 50} ${y - 96} L${x + 62} ${y} Z`}
        fill="var(--forge-stump)"
      />
      <path
        d={`M${x - 62} ${y} L${x - 50} ${y - 96} L${x - 18} ${y - 96} L${x - 26} ${y} Z`}
        fill="var(--forge-stump-lit)"
        opacity="0.5"
      />

      <path
        d={`M${x - 44} ${y - 96} L${x + 44} ${y - 96} L${x + 30} ${y - 128} L${x - 30} ${y - 128} Z`}
        fill="var(--forge-iron-dark)"
      />
      <rect x={x - 34} y={y - 152} width="68" height="26" fill="var(--forge-iron-dark)" />
      <path
        d={`M${x - 76} ${y - 152} L${x + 88} ${y - 152} L${x + 116} ${y - 140} L${x + 86} ${y - 132} L${x - 76} ${y - 132} Z`}
        fill="var(--forge-iron)"
      />
      <path
        d={`M${x - 76} ${y - 152} L${x + 88} ${y - 152} L${x + 88} ${y - 146} L${x - 76} ${y - 146} Z`}
        fill="var(--forge-iron-lit)"
      />

      <rect x={x - 10} y={y - 166} width="120" height="14" rx="6" fill="var(--forge-billet)" />
      <rect x={x + 46} y={y - 166} width="64" height="14" rx="6" fill="var(--forge-billet-hot)" />

      <Sparks x={x + 70} y={y - 162} count={14} seed={3311} spread={150} rise={190} />

      <motion.g
        style={{ transformOrigin: `${x - 92}px ${y - 150}px` }}
        animate={animated ? { rotate: [-42, -42, 10, -42] } : { rotate: -26 }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          times: [0, 0.45, 0.62, 1],
          ease: 'easeInOut',
        }}
      >
        <rect x={x - 98} y={y - 150} width="13" height="104" rx="6" fill="var(--forge-haft)" />
        <rect
          x={x - 98}
          y={y - 150}
          width="4.5"
          height="104"
          rx="2"
          fill="var(--forge-beam-lit)"
          opacity="0.45"
        />
        <rect x={x - 120} y={y - 166} width="58" height="32" rx="6" fill="var(--forge-iron)" />
        <rect x={x - 120} y={y - 166} width="58" height="9" rx="4" fill="var(--forge-iron-lit)" />
        <rect
          x={x - 120}
          y={y - 143}
          width="58"
          height="9"
          rx="4"
          fill="var(--forge-iron-dark)"
          opacity="0.7"
        />
      </motion.g>

      <motion.g animate={{ opacity: active ? 1 : 0.72 }} transition={{ duration: 0.2 }}>
        <rect
          x={x - 62}
          y={y + 22}
          width="150"
          height="32"
          rx="16"
          fill="var(--forge-plate)"
          stroke="var(--forge-plate-edge)"
          strokeWidth="1.5"
        />
        <text
          x={x + 13}
          y={y + 43}
          textAnchor="middle"
          fontSize="16"
          fontWeight="600"
          fill="var(--forge-plate-text)"
        >
          Sigo forjando
        </text>
      </motion.g>
    </g>
  );
}

// Cada banco lleva su propio juego de herramientas: son cuatro oficios
// distintos y se tienen que distinguir de un vistazo, no solo por el rótulo.
const RACK_TOOLS = [
  ['file', 'chisel', 'file'],

  ['tongs', 'sledge', 'tongs'],

  ['calipers', 'punch', 'calipers'],

  ['chisel', 'sledge', 'punch'],
];

function Hook({ x }) {
  return (
    <g>
      <path
        d={`M${x} -6 q -7 0 -7 7 q 0 7 7 7`}
        fill="none"
        stroke="var(--forge-iron)"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d={`M${x} -6 q -5 0 -5 5`}
        fill="none"
        stroke="var(--forge-iron-lit)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </g>
  );
}

function Tool({ kind, x }) {
  switch (kind) {
    case 'tongs':
      return (
        <g>
          <Hook x={x} />
          <path
            d={`M${x - 3} 8 L${x - 13} 96 L${x - 5} 98 L${x + 4} 12 Z`}
            fill="var(--forge-iron)"
          />
          <path
            d={`M${x + 3} 8 L${x + 13} 96 L${x + 5} 98 L${x - 4} 12 Z`}
            fill="var(--forge-iron-dark)"
          />
          <path
            d={`M${x - 3} 8 L${x - 9} 60 L${x - 6} 60 L${x + 1} 10 Z`}
            fill="var(--forge-iron-lit)"
          />

          <path
            d={`M${x - 15} 92 L${x - 4} 96 L${x - 6} 106 L${x - 17} 100 Z`}
            fill="var(--forge-iron)"
          />
          <path
            d={`M${x + 15} 92 L${x + 4} 96 L${x + 6} 106 L${x + 17} 100 Z`}
            fill="var(--forge-iron-dark)"
          />

          <circle cx={x} cy="34" r="6" fill="var(--forge-iron)" />
          <circle cx={x - 1.5} cy="32.5" r="2.6" fill="var(--forge-iron-lit)" />
        </g>
      );

    case 'sledge':
      return (
        <g>
          <Hook x={x} />
          <rect x={x - 5} y="6" width="11" height="104" rx="5" fill="var(--forge-haft)" />
          <rect
            x={x - 5}
            y="6"
            width="4"
            height="104"
            rx="2"
            fill="var(--forge-beam-lit)"
            opacity="0.45"
          />
          <path
            d={`M${x - 30} 22 L${x + 30} 22 L${x + 24} 56 L${x - 24} 56 Z`}
            fill="var(--forge-iron)"
          />
          <path
            d={`M${x - 30} 22 L${x + 30} 22 L${x + 28} 30 L${x - 28} 30 Z`}
            fill="var(--forge-iron-lit)"
          />
          <path
            d={`M${x - 24} 50 L${x + 24} 50 L${x + 24} 56 L${x - 24} 56 Z`}
            fill="var(--forge-iron-dark)"
          />

          <rect x={x - 6} y="24" width="12" height="30" rx="3" fill="var(--forge-iron-dark)" />
          <rect x={x - 3} y="24" width="6" height="8" rx="2" fill="var(--forge-haft)" />
        </g>
      );

    case 'file':
      return (
        <g>
          <Hook x={x} />
          <path
            d={`M${x - 9} 10 L${x + 9} 10 L${x + 5} 92 L${x - 5} 92 Z`}
            fill="var(--forge-iron)"
          />
          <path
            d={`M${x - 9} 10 L${x - 2} 10 L${x - 1} 92 L${x - 5} 92 Z`}
            fill="var(--forge-iron-lit)"
          />
          <g stroke="var(--forge-iron-dark)" strokeWidth="1.4" opacity="0.75">
            {Array.from({ length: 11 }, (_, i) => (
              <line key={i} x1={x - 8} y1={20 + i * 7} x2={x + 8} y2={14 + i * 7} />
            ))}
          </g>

          <rect x={x - 8} y="92" width="16" height="7" rx="3" fill="var(--forge-iron-lit)" />
          <path
            d={`M${x - 8} 99 L${x + 8} 99 L${x + 5} 124 L${x - 5} 124 Z`}
            fill="var(--forge-haft)"
          />
          <path
            d={`M${x - 8} 99 L${x - 2} 99 L${x - 1} 124 L${x - 5} 124 Z`}
            fill="var(--forge-beam-lit)"
            opacity="0.5"
          />
        </g>
      );

    case 'chisel':
      return (
        <g>
          <Hook x={x} />
          <rect x={x - 9} y="10" width="18" height="66" rx="2" fill="var(--forge-iron)" />
          <rect x={x - 9} y="10" width="6" height="66" fill="var(--forge-iron-lit)" />
          <rect x={x + 4} y="10" width="5" height="66" fill="var(--forge-iron-dark)" />

          <path
            d={`M${x - 11} 10 L${x + 11} 10 L${x + 8} 3 L${x - 8} 3 Z`}
            fill="var(--forge-iron-dark)"
          />

          <path
            d={`M${x - 9} 76 L${x + 9} 76 L${x + 3} 104 L${x - 3} 104 Z`}
            fill="var(--forge-iron)"
          />
          <path
            d={`M${x - 9} 76 L${x - 2} 76 L${x - 1} 104 L${x - 3} 104 Z`}
            fill="var(--forge-iron-lit)"
          />
        </g>
      );

    case 'punch':
      return (
        <g>
          <Hook x={x} />
          <ellipse cx={x} cy="10" rx="11" ry="6" fill="var(--forge-iron-dark)" />
          <path
            d={`M${x - 10} 10 L${x + 10} 10 L${x + 4} 100 L${x - 4} 100 Z`}
            fill="var(--forge-iron)"
          />
          <path
            d={`M${x - 10} 10 L${x - 3} 10 L${x - 1} 100 L${x - 4} 100 Z`}
            fill="var(--forge-iron-lit)"
          />
          <ellipse cx={x} cy="100" rx="4" ry="2.5" fill="var(--forge-iron-dark)" />
        </g>
      );

    default:
      return (
        <g>
          <Hook x={x} />
          <circle cx={x} cy="14" r="7" fill="var(--forge-iron)" />
          <circle cx={x - 2} cy="12" r="3" fill="var(--forge-iron-lit)" />
          <path
            d={`M${x - 2} 20 C ${x - 22} 46, ${x - 20} 78, ${x - 9} 102`}
            fill="none"
            stroke="var(--forge-iron)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d={`M${x + 2} 20 C ${x + 22} 46, ${x + 20} 78, ${x + 9} 102`}
            fill="none"
            stroke="var(--forge-iron-dark)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d={`M${x - 3} 22 C ${x - 20} 46, ${x - 19} 74, ${x - 10} 96`}
            fill="none"
            stroke="var(--forge-iron-lit)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
      );
  }
}

function Rack({ category, index, x, active, onSelect, onHover }) {
  const tools = RACK_TOOLS[index % RACK_TOOLS.length];
  const y = 300;
  const width = (tools.length - 1) * TOOL_GAP + 64;

  return (
    <g
      role="button"
      tabIndex={0}
      aria-label={`${category.name}: ${category.technologies.join(', ')}`}
      className="cursor-pointer outline-none"
      onClick={() => onSelect(category.id)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(category.id);
        }
      }}
      onPointerEnter={() => onHover(category.id)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(category.id)}
      onBlur={() => onHover(null)}
    >
      <rect
        x={x - width / 2}
        y={y + 11}
        width={width}
        height="7"
        rx="3"
        fill="var(--forge-mortar)"
        opacity="0.55"
      />
      <rect x={x - width / 2} y={y} width={width} height="14" rx="6" fill="var(--forge-beam)" />
      <rect
        x={x - width / 2}
        y={y}
        width={width}
        height="5"
        rx="2"
        fill="var(--forge-beam-lit)"
        opacity="0.75"
      />
      {[-1, 1].map((side) => (
        <rect
          key={side}
          x={x + (side * width) / 2 - 7}
          y={y - 6}
          width="14"
          height="26"
          rx="4"
          fill="var(--forge-iron)"
        />
      ))}

      <motion.ellipse
        cx={x}
        cy={y + 60}
        rx={width * 0.8}
        ry="96"
        fill="url(#forge-halo)"
        opacity="0"
        initial={{ opacity: 0 }}
        animate={{ opacity: active ? 0.9 : 0 }}
        transition={{ duration: 0.3 }}
      />
      <motion.g animate={{ y: active ? -5 : 0 }} transition={{ duration: 0.24 }}>
        <g transform={`translate(${x - ((tools.length - 1) * TOOL_GAP) / 2} ${y + 8})`}>
          {tools.map((kind, i) => (
            <Tool key={i} kind={kind} x={i * TOOL_GAP} />
          ))}
        </g>
      </motion.g>

      <motion.g animate={{ opacity: active ? 1 : 0.72 }} transition={{ duration: 0.2 }}>
        <rect
          x={x - (category.name.length * 6 + 30) / 2}
          y={y + 148}
          width={category.name.length * 6 + 30}
          height="32"
          rx="16"
          fill="var(--forge-plate)"
          stroke="var(--forge-plate-edge)"
          strokeWidth="1.5"
        />
        <text
          x={x}
          y={y + 169}
          textAnchor="middle"
          fontSize="16"
          fontWeight="600"
          fill="var(--forge-plate-text)"
        >
          {category.name}
        </text>
      </motion.g>
    </g>
  );
}

const TOOL_GAP = 46;

// Trozo de pared libre: a la izquierda está la campana de la fragua, a la
// derecha empieza la piedra del arco. Los bancos se reparten este hueco y
// nada más.
const WALL_FROM = 356;
const WALL_TO = 1112;

const rackWidth = (tools) => (tools.length - 1) * TOOL_GAP + 64;

// Las posiciones se calculan, no se escriben a mano: antes eran cuatro valores
// fijos y el último banco se metía dentro de la ventana. Así, al añadir una
// categoría en data/skills.js, el reparto se reajusta solo.
function rackLayout(count) {
  const widths = Array.from({ length: count }, (_, i) =>
    rackWidth(RACK_TOOLS[i % RACK_TOOLS.length])
  );
  const occupied = widths.reduce((sum, width) => sum + width, 0);
  const gap = count > 1 ? (WALL_TO - WALL_FROM - occupied) / (count - 1) : 0;

  let cursor = WALL_FROM;
  return widths.map((width) => {
    const center = cursor + width / 2;
    cursor += width + gap;
    return center;
  });
}

export function SceneForge({ accent, activeId, animated, onSelect, onHover }) {
  const rackX = rackLayout(skillCategories.length);

  return (
    <svg
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="group"
      aria-label="La herrería. Cada banco de herramientas es un grupo de tecnologías."
    >
      <defs>
        <radialGradient id="forge-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="var(--forge-flame-mid)" stopOpacity="0.55" />
          <stop offset="100%" stopColor="var(--forge-flame-mid)" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="forge-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
          <stop offset="60%" stopColor={accent} stopOpacity="0.14" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
      </defs>

      <Workshop />
      <Archway />

      <ellipse cx="250" cy={GROUND_Y - 300} rx="620" ry="480" fill="url(#forge-glow)" />

      <Hearth animated={animated} />
      <Sparks x={250} y={GROUND_Y - 260} count={20} seed={9001} spread={220} rise={330} />

      {skillCategories.map((category, index) => (
        <Rack
          key={category.id}
          category={category}
          index={index}
          x={rackX[index]}
          active={activeId === category.id}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}

      <Anvil
        animated={animated}
        active={activeId === 'forging'}
        onSelect={onSelect}
        onHover={onHover}
      />

      <g>
        <rect x="1020" y={GROUND_Y - 96} width="104" height="96" rx="8" fill="var(--forge-stump)" />
        <rect
          x="1020"
          y={GROUND_Y - 96}
          width="30"
          height="96"
          rx="8"
          fill="var(--forge-stump-lit)"
          opacity="0.45"
        />
        <ellipse cx="1072" cy={GROUND_Y - 96} rx="52" ry="13" fill="var(--forge-water)" />
        <rect x="1014" y={GROUND_Y - 70} width="116" height="9" rx="4" fill="var(--forge-iron)" />
        <rect x="1014" y={GROUND_Y - 28} width="116" height="9" rx="4" fill="var(--forge-iron)" />
      </g>

      <g transform="translate(1330 620)">
        <rect x="-90" y="0" width="200" height="16" rx="6" fill="var(--forge-beam)" />
        <path d="M-70 -10 L40 -14 L64 -6 L40 2 L-70 -2 Z" fill="var(--forge-iron-lit)" />
        <rect x="-92" y="-12" width="26" height="12" rx="5" fill={accent} />
      </g>
    </svg>
  );
}
