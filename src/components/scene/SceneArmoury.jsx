import { Fragment } from 'react';
import { motion } from 'motion/react';

import { armSlot } from '../../constants/armoury.js';
import { ANCHORS, SCENE_HEIGHT, SCENE_WIDTH } from '../../constants/scene.js';
import { SceneKnight } from './SceneKnight.jsx';
import { SceneSky } from './SceneSky.jsx';

// El claro de las armas: la sección de proyectos.
//
// Un arma clavada en un túmulo por proyecto. Al pulsarla, sale de la tierra
// con polvo y un destello, y se abre su panel.

const GROUND_Y = 640;

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

const ARMS = [
  { kind: 'sword', label: 'espada' },
  { kind: 'axe', label: 'hacha' },
  { kind: 'spear', label: 'lanza' },
  { kind: 'hammer', label: 'martillo' },
  { kind: 'sword', label: 'espada' },
];

function Sword({ accent }) {
  return (
    <g>
      <path d="M-9 -178 L0 -196 L0 -6 L-4 4 Z" fill="var(--armoury-steel-lit)" />
      <path d="M9 -178 L0 -196 L0 -6 L4 4 Z" fill="var(--armoury-steel)" />

      <path d="M-2 -172 L2 -172 L2 -24 L-2 -24 Z" fill="var(--armoury-steel-dark)" opacity="0.65" />

      <path
        d="M-44 -186 L44 -186 L38 -198 L-38 -198 Z"
        fill="var(--armoury-brass)"
        stroke="var(--armoury-brass-dark)"
        strokeWidth="1.5"
      />
      <path d="M-44 -186 L44 -186 L44 -190 L-44 -190 Z" fill="var(--armoury-brass-lit)" />

      <rect x="-6" y="-232" width="12" height="36" rx="4" fill="var(--armoury-leather)" />
      {[0, 8, 16, 24].map((dy) => (
        <line
          key={dy}
          x1="-6"
          y1={-228 + dy}
          x2="6"
          y2={-226 + dy}
          stroke="var(--armoury-leather-dark)"
          strokeWidth="1.6"
        />
      ))}

      <circle cx="0" cy="-240" r="11" fill="var(--armoury-brass)" />
      <circle
        cx="0"
        cy="-240"
        r="11"
        fill="none"
        stroke="var(--armoury-brass-dark)"
        strokeWidth="1.5"
      />
      <circle cx="-3" cy="-243" r="3.5" fill="var(--armoury-brass-lit)" />
      <circle cx="0" cy="-240" r="4.5" fill={accent} opacity="0.9" />
    </g>
  );
}

function Axe({ accent }) {
  return (
    <g>
      <rect x="-6" y="-272" width="12" height="276" rx="5" fill="var(--armoury-haft)" />
      <rect x="-6" y="-272" width="4" height="276" fill="var(--armoury-haft-lit)" opacity="0.5" />

      <path d="M-28 -244 L-6 -250 L-6 -190 L-28 -196 Z" fill="var(--armoury-steel-dark)" />
      <path d="M-28 -244 L-6 -250 L-6 -240 L-28 -234 Z" fill="var(--armoury-steel)" />

      <path
        d="M8 -256 L66 -266 Q 92 -240 92 -216 Q 92 -192 62 -166 L8 -176 Z"
        fill="var(--armoury-steel)"
      />

      <path
        d="M66 -266 Q 92 -240 92 -216 Q 92 -192 62 -166 L70 -180 Q 80 -196 80 -216 Q 80 -238 62 -252 Z"
        fill="var(--armoury-steel-lit)"
      />

      <path
        d="M12 -244 L52 -250 L52 -184 L12 -190 Z"
        fill="var(--armoury-steel-dark)"
        opacity="0.45"
      />

      <rect x="-10" y="-260" width="20" height="90" rx="4" fill="var(--armoury-steel-dark)" />
      <rect x="-10" y="-260" width="6" height="90" rx="3" fill="var(--armoury-steel)" />

      <rect x="-13" y="-292" width="26" height="20" rx="6" fill="var(--armoury-brass)" />
      <rect x="-13" y="-292" width="26" height="7" rx="3" fill="var(--armoury-brass-lit)" />
      <circle cx="0" cy="-282" r="5" fill={accent} opacity="0.9" />
    </g>
  );
}

function Spear({ accent }) {
  return (
    <g>
      <rect x="-5" y="-244" width="10" height="248" rx="4" fill="var(--armoury-haft)" />
      <rect x="-5" y="-244" width="3.5" height="248" fill="var(--armoury-haft-lit)" opacity="0.5" />
      <path d="M-13 -246 L0 -300 L13 -246 L0 -236 Z" fill="var(--armoury-steel)" />
      <path d="M-13 -246 L0 -300 L0 -236 Z" fill="var(--armoury-steel-lit)" />
      <path d="M-14 -244 L14 -244 L11 -232 L-11 -232 Z" fill="var(--armoury-brass)" />
      <circle cx="0" cy="-238" r="4" fill={accent} opacity="0.9" />
    </g>
  );
}

function Hammer({ accent }) {
  return (
    <g>
      <rect x="-7" y="-230" width="14" height="234" rx="5" fill="var(--armoury-haft)" />
      <rect x="-7" y="-230" width="4.5" height="234" fill="var(--armoury-haft-lit)" opacity="0.5" />
      <rect x="-38" y="-262" width="76" height="42" rx="6" fill="var(--armoury-steel)" />
      <rect x="-38" y="-262" width="76" height="12" rx="5" fill="var(--armoury-steel-lit)" />
      <rect
        x="-38"
        y="-234"
        width="76"
        height="12"
        rx="5"
        fill="var(--armoury-steel-dark)"
        opacity="0.7"
      />
      <rect x="-42" y="-258" width="8" height="34" rx="3" fill="var(--armoury-brass)" />
      <rect x="34" y="-258" width="8" height="34" rx="3" fill="var(--armoury-brass)" />
      <circle cx="0" cy="-241" r="6" fill={accent} opacity="0.9" />
    </g>
  );
}

const WEAPON_BY_KIND = { sword: Sword, axe: Axe, spear: Spear, hammer: Hammer };

// Zona segura para la placa con el nombre.
//
// El lienzo se muestra con `slice`: se escala hasta llenar la ventana y se
// recorta lo que sobra. Como la ventana de un navegador siempre es más baja
// que 16:9 (barra de pestañas, de direcciones), lo que quede por debajo de
// esta y se pierde. Con 782 la placa aguanta hasta 2,41:1 — cubre 16:9, 16:10
// y los ultrapanorámicos de 21:9.
const PLATE_SAFE_BOTTOM = 782;
const PLATE_HEIGHT = 34;

function Cairn({ seed }) {
  const random = seededRandom(seed);
  const stones = Array.from({ length: 9 }, (_, i) => {
    const a = (i / 9) * Math.PI * 2 + random() * 0.5;
    const spread = 46 + random() * 30;
    return {
      key: i,
      x: Math.cos(a) * spread,
      y: 4 + Math.sin(a) * 9 + random() * 6,
      rx: 15 + random() * 13,
      ry: 10 + random() * 7,
      rot: (random() - 0.5) * 30,
      lit: Math.cos(a) < 0.15,
    };
  });

  return (
    <g>
      <ellipse cx="0" cy="8" rx="96" ry="26" fill="var(--armoury-soil)" />
      <ellipse cx="-10" cy="4" rx="72" ry="18" fill="var(--armoury-soil-lit)" opacity="0.55" />
      {stones.map((s) => (
        <g key={s.key} transform={`translate(${s.x} ${s.y}) rotate(${s.rot})`}>
          <ellipse rx={s.rx} ry={s.ry} fill="var(--armoury-stone)" />
          <ellipse
            cx={-s.rx * 0.18}
            cy={-s.ry * 0.32}
            rx={s.rx * 0.72}
            ry={s.ry * 0.52}
            fill={s.lit ? 'var(--armoury-stone-lit)' : 'var(--armoury-stone)'}
            opacity={s.lit ? 0.9 : 0.4}
          />
        </g>
      ))}
    </g>
  );
}

function Rampart() {
  const random = seededRandom(9091);

  const merlons = [];
  for (let x = -40; x < SCENE_WIDTH + 40; x += 46) {
    merlons.push(<rect key={x} x={x} y={462} width={26} height={26} />);
  }

  const buttresses = [];
  for (let x = 40; x < SCENE_WIDTH; x += 118) {
    buttresses.push(
      <Fragment key={x}>
        <rect x={x} y={476} width={30} height={132} fill="var(--armoury-wall-lit)" opacity="0.5" />
        <rect
          x={x + 22}
          y={476}
          width={8}
          height={132}
          fill="var(--armoury-wall-line)"
          opacity="0.35"
        />
      </Fragment>
    );
  }

  const ivy = [];
  for (let i = 0; i < 34; i += 1) {
    const x = random() * SCENE_WIDTH;
    const drop = 26 + random() * 74;
    ivy.push(
      <path
        key={i}
        d={`M${x} 488 q ${(random() - 0.5) * 16} ${drop * 0.55}, ${(random() - 0.5) * 22} ${drop}`}
        stroke="var(--armoury-ivy)"
        strokeWidth={3 + random() * 3}
        strokeLinecap="round"
        fill="none"
        opacity={0.55 + random() * 0.35}
      />
    );
  }

  return (
    <g>
      <g opacity="0.72">
        <rect x="392" y="196" width="176" height="292" fill="var(--armoury-keep)" />
        <rect
          x="392"
          y="196"
          width="58"
          height="292"
          fill="var(--armoury-keep-lit)"
          opacity="0.55"
        />
        {[368, 546].map((x) => (
          <Fragment key={x}>
            <rect x={x} y="152" width="56" height="336" fill="var(--armoury-keep)" />
            <rect
              x={x}
              y="152"
              width="20"
              height="336"
              fill="var(--armoury-keep-lit)"
              opacity="0.5"
            />
            <path d={`M${x - 12} 152 L${x + 28} 96 L${x + 68} 152 Z`} fill="var(--armoury-roof)" />
          </Fragment>
        ))}
        <g fill="var(--armoury-keep)">
          {Array.from({ length: 7 }, (_, i) => (
            <rect key={i} x={400 + i * 24} y="178" width="14" height="18" />
          ))}
        </g>
        <g fill="var(--armoury-window)" opacity="0.9">
          {[
            [416, 258],
            [470, 300],
            [524, 258],
            [388, 220],
            [560, 232],
            [444, 358],
          ].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="11" height="20" rx="5" />
          ))}
        </g>
      </g>

      <g fill="var(--armoury-treeline)">
        {Array.from({ length: 26 }, (_, i) => {
          const x = -30 + i * 64 + random() * 26;
          const r = 30 + random() * 30;
          return <ellipse key={i} cx={x} cy={470 - r * 0.25} rx={r} ry={r * 0.78} />;
        })}
      </g>

      <rect x="-40" y="486" width={SCENE_WIDTH + 80} height="140" fill="var(--armoury-wall)" />
      <g fill="var(--armoury-wall)">{merlons}</g>
      {buttresses}
      <rect x="-40" y="486" width={SCENE_WIDTH + 80} height="12" fill="var(--armoury-wall-lit)" />

      <g stroke="var(--armoury-wall-line)" strokeWidth="1.5" opacity="0.42">
        {[506, 524, 542, 560, 578, 596].map((y) => (
          <line key={y} x1="-40" y1={y} x2={SCENE_WIDTH + 40} y2={y} />
        ))}
      </g>
      <g stroke="var(--armoury-wall-line)" strokeWidth="1.2" opacity="0.28">
        {Array.from({ length: 46 }, (_, i) => {
          const x = i * 36 + (i % 2 ? 18 : 0);
          return <line key={i} x1={x} y1={506 + (i % 2) * 18} x2={x} y2={524 + (i % 2) * 18} />;
        })}
      </g>

      {ivy}

      <g>
        <path d="M726 610 L726 546 a 74 74 0 0 1 148 0 L874 610 Z" fill="var(--armoury-gate)" />
        <path
          d="M736 610 L736 548 a 64 64 0 0 1 128 0 L864 610 Z"
          fill="var(--armoury-gate-dark)"
        />
        <g stroke="var(--armoury-wall-line)" strokeWidth="2" opacity="0.5">
          {[762, 790, 818, 846].map((x) => (
            <line key={x} x1={x} y1="556" x2={x} y2="610" />
          ))}
        </g>
      </g>

      {[110, 560, 1200, 1520].map((x, i) => {
        const w = 84 + random() * 26;
        const top = 350 + random() * 54;
        return (
          <Fragment key={x}>
            <rect x={x} y={top} width={w} height={620 - top} fill="var(--armoury-wall)" />
            <rect
              x={x}
              y={top}
              width={w * 0.36}
              height={620 - top}
              fill="var(--armoury-wall-lit)"
              opacity="0.5"
            />
            <g stroke="var(--armoury-wall-line)" strokeWidth="1.4" opacity="0.34">
              {Array.from({ length: 9 }, (_, k) => top + 26 + k * 26).map((y) => (
                <line key={y} x1={x} y1={y} x2={x + w} y2={y} />
              ))}
            </g>

            <rect
              x={x - 8}
              y={top - 12}
              width={w + 16}
              height={16}
              fill="var(--armoury-wall-lit)"
            />
            <rect
              x={x - 8}
              y={top + 4}
              width={w + 16}
              height={7}
              fill="var(--armoury-wall-line)"
              opacity="0.4"
            />
            <path
              d={`M${x - 16} ${top - 12} L${x + w / 2} ${top - 74 - i * 10} L${x + w + 16} ${top - 12} Z`}
              fill="var(--armoury-roof)"
            />
            <path
              d={`M${x - 16} ${top - 12} L${x + w / 2} ${top - 74 - i * 10} L${x + w / 2} ${top - 12} Z`}
              fill="#ffffff"
              opacity="0.12"
            />
            <rect
              x={x + w / 2 - 7}
              y={top + 40}
              width="14"
              height="26"
              rx="6"
              fill="var(--armoury-window)"
            />
            <rect
              x={x + w / 2 - 7}
              y={top + 92}
              width="14"
              height="26"
              rx="6"
              fill="var(--armoury-window)"
            />
          </Fragment>
        );
      })}
    </g>
  );
}

function Meadow({ animated }) {
  const random = seededRandom(4711);
  const tufts = Array.from({ length: 520 }, (_, i) => {
    const x = random() * SCENE_WIDTH;
    const y = GROUND_Y - 26 + random() * (SCENE_HEIGHT - GROUND_Y + 10);
    const depth = (y - (GROUND_Y - 26)) / (SCENE_HEIGHT - GROUND_Y + 10);
    const h = 16 + depth * 40 + random() * 18;
    const spread = 5 + depth * 9;
    return {
      key: i,
      d: [
        `M${x} ${y} Q ${x - spread * 0.45} ${y - h * 0.6}, ${x - spread} ${y - h * 0.78}`,
        `M${x} ${y} Q ${x + spread * 0.2} ${y - h * 0.65}, ${x + spread * 0.35} ${y - h}`,
        `M${x} ${y} Q ${x + spread * 0.5} ${y - h * 0.55}, ${x + spread * 0.95} ${y - h * 0.7}`,
      ].join(' '),
      lit: random() > 0.45,
      sway: animated && i % 34 === 0,
      delay: random() * 3,
    };
  });

  return (
    <g strokeLinecap="round" fill="none">
      {tufts.map((t) =>
        t.sway ? (
          <motion.path
            key={t.key}
            d={t.d}
            stroke={t.lit ? 'var(--armoury-grass-lit)' : 'var(--armoury-grass)'}
            strokeWidth="2.4"
            style={{ originX: '0px', originY: '0px' }}
            animate={{ skewX: [0, 5, -3, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: t.delay }}
          />
        ) : (
          <path
            key={t.key}
            d={t.d}
            stroke={t.lit ? 'var(--armoury-grass-lit)' : 'var(--armoury-grass)'}
            strokeWidth="2.4"
          />
        )
      )}
    </g>
  );
}

// Dónde se clava cada arma. La escala está medida contra el caballero: el
// arma principal ronda 0,85 de su altura.
function PlantedArm({ project, index, accent, active, hovered, animated, onSelect, onHover }) {
  const arm = ARMS[index % ARMS.length];
  const Weapon = WEAPON_BY_KIND[arm.kind];
  const slot = armSlot(index);
  const x = slot.x;
  const scale = slot.scale;
  const y = GROUND_Y + slot.dy;

  const lift = active ? -168 : hovered ? -18 : 0;
  const label = project.name.length > 34 ? `${project.name.slice(0, 33)}…` : project.name;

  // La placa cuelga a 44 del suelo del arma, pero el lienzo se recorta por
  // arriba y por abajo: la ventana de un navegador siempre es más baja que
  // 16:9. Sin este tope, la placa del arma más adelantada acababa en y 869 y
  // se quedaba fuera de cuadro — el nombre no aparecía al pasar el ratón.
  const plateY = Math.min(44, (PLATE_SAFE_BOTTOM - y) / scale - PLATE_HEIGHT);

  return (
    <g
      role="button"
      tabIndex={0}
      aria-expanded={active}
      aria-label={`Abrir el proyecto ${project.name}`}
      className="cursor-pointer outline-none"
      onClick={() => onSelect(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          onSelect(project);
        }
      }}
      onPointerEnter={() => onHover(project.id)}
      onPointerLeave={() => onHover(null)}
      onFocus={() => onHover(project.id)}
      onBlur={() => onHover(null)}
      transform={`translate(${x} ${y}) scale(${scale})`}
    >
      <motion.ellipse
        cy="10"
        rx="70"
        ry="17"
        fill="var(--armoury-shadow)"
        animate={{ opacity: active ? 0.2 : 0.38, scaleX: active ? 1.25 : 1 }}
        transition={{ type: 'spring', stiffness: 120, damping: 18 }}
      />

      <Cairn seed={1200 + index * 97} />

      {animated && active
        ? [0, 1, 2].map((i) => (
            <motion.ellipse
              key={i}
              cy="2"
              rx="26"
              ry="10"
              fill="var(--armoury-dust)"
              initial={{ opacity: 0.7, scale: 0.35, x: 0, y: 0 }}
              animate={{ opacity: 0, scale: 3.2, x: (i - 1) * 68, y: -22 }}
              transition={{ duration: 1.1, delay: i * 0.07, ease: 'easeOut' }}
            />
          ))
        : null}

      <motion.g
        animate={{ y: lift, rotate: active ? 0 : 0 }}
        transition={{ type: 'spring', stiffness: 130, damping: 13, mass: 1.1 }}
      >
        <motion.ellipse
          cy="-150"
          rx="150"
          ry="210"
          fill="url(#armoury-halo)"
          opacity="0"
          initial={{ opacity: 0 }}
          animate={{ opacity: active ? 0.85 : hovered ? 0.4 : 0 }}
          transition={{ duration: 0.35 }}
        />

        <Weapon accent={accent} />

        {animated && active ? (
          <motion.rect
            x="-16"
            width="32"
            height="70"
            rx="16"
            fill="var(--armoury-flash)"
            initial={{ y: -240, opacity: 0 }}
            animate={{ y: [-240, 30], opacity: [0, 1, 0] }}
            transition={{ duration: 0.85, delay: 0.12, ease: 'easeOut' }}
          />
        ) : null}
      </motion.g>

      <motion.g
        opacity="0"
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: active || hovered ? 1 : 0, y: active || hovered ? 0 : 6 }}
        transition={{ duration: 0.22 }}
        style={{ pointerEvents: 'none' }}
      >
        <rect
          x={-(label.length * 5.6 + 26) / 2}
          y={plateY}
          width={label.length * 5.6 + 26}
          height={PLATE_HEIGHT}
          rx="17"
          fill="var(--armoury-plate)"
          stroke={accent}
          strokeWidth="1.6"
        />
        <text
          x="0"
          y={plateY + 22}
          textAnchor="middle"
          fontSize="16"
          fontWeight="600"
          fill="var(--armoury-plate-text)"
        >
          {label}
        </text>
      </motion.g>
    </g>
  );
}

// A la izquierda del arma principal: la figura está dibujada mirando a la
// derecha, y el panel se ancla a la derecha.
const KNIGHT_AT = { x: 470, groundY: 812, scale: 1.55 };

export function SceneArmoury({ projects, accent, openId, hoveredId, animated, onSelect, onHover }) {
  return (
    <svg
      viewBox={`0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
      role="group"
      aria-label="El claro de las armas. Cada arma clavada abre un proyecto."
    >
      <defs>
        <radialGradient id="armoury-halo" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor={accent} stopOpacity="0.55" />
          <stop offset="55%" stopColor={accent} stopOpacity="0.16" />
          <stop offset="100%" stopColor={accent} stopOpacity="0" />
        </radialGradient>
        <linearGradient id="armoury-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--armoury-turf-far)" />
          <stop offset="100%" stopColor="var(--armoury-turf-near)" />
        </linearGradient>
      </defs>

      <SceneSky animated={animated} active={false} />

      <Rampart />

      <rect
        x="0"
        y={GROUND_Y - 40}
        width={SCENE_WIDTH}
        height={SCENE_HEIGHT}
        fill="url(#armoury-ground)"
      />

      <path
        d={`M0 ${GROUND_Y - 34} Q 400 ${GROUND_Y - 58}, 800 ${GROUND_Y - 40} T 1600 ${GROUND_Y - 46} L1600 ${GROUND_Y + 20} L0 ${GROUND_Y + 20} Z`}
        fill="var(--armoury-turf-far)"
      />

      <ellipse
        cx={KNIGHT_AT.x + 34}
        cy={KNIGHT_AT.groundY + 4}
        rx="104"
        ry="16"
        fill="var(--armoury-shadow)"
        opacity="0.26"
      />
      <g
        transform={`translate(${KNIGHT_AT.x - ANCHORS.knight.x * KNIGHT_AT.scale} ${KNIGHT_AT.groundY - 735 * KNIGHT_AT.scale}) scale(${KNIGHT_AT.scale})`}
      >
        <SceneKnight animated={animated} standing walking={false} shadow={false} />
      </g>

      <Meadow animated={animated} />

      {projects.map((project, index) => (
        <PlantedArm
          key={project.id}
          project={project}
          index={index}
          accent={accent}
          active={openId === project.id}
          hovered={hoveredId === project.id}
          animated={animated}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </svg>
  );
}
