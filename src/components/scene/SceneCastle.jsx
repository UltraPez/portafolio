import { motion } from 'motion/react';

import { HORIZON_Y } from '../../constants/scene.js';

// El castillo del horizonte. Torres, ventanas y almenas derivan de una tabla
// de cinco números por torre, así que se reproporciona editando solo esa tabla.

const BASE_Y = HORIZON_Y - 22;

const TOWERS = [
  { x: 1096, width: 54, top: 392, roof: 62, lit: false },
  { x: 1156, width: 66, top: 336, roof: 70, lit: true },
  { x: 1228, width: 80, top: 268, roof: 86, lit: true },
  { x: 1314, width: 60, top: 344, roof: 68, lit: false },
  { x: 1380, width: 48, top: 404, roof: 56, lit: false },
];

const WINDOWS = [
  { x: 1114, y: 440, w: 8, h: 14 },
  { x: 1114, y: 486, w: 8, h: 14 },
  { x: 1176, y: 386, w: 9, h: 16 },
  { x: 1198, y: 432, w: 9, h: 16 },
  { x: 1176, y: 478, w: 9, h: 16 },
  { x: 1248, y: 318, w: 10, h: 18 },
  { x: 1248, y: 372, w: 10, h: 18 },
  { x: 1272, y: 424, w: 10, h: 18 },
  { x: 1226, y: 424, w: 10, h: 18 },
  { x: 1248, y: 486, w: 10, h: 18 },
  { x: 1332, y: 396, w: 9, h: 15 },
  { x: 1332, y: 446, w: 9, h: 15 },
  { x: 1394, y: 452, w: 8, h: 13 },
];

function crenellations(startX, endX, y, size = 13) {
  const merlons = [];
  for (let x = startX; x < endX - size; x += size * 2) {
    merlons.push(<rect key={x} x={x} y={y - size} width={size} height={size} />);
  }
  return merlons;
}

function courses(x, width, top, bottom, spacing = 15) {
  const lines = [];
  for (let y = top + spacing; y < bottom; y += spacing) {
    lines.push(<line key={y} x1={x} y1={y} x2={x + width} y2={y} />);
  }
  return lines;
}

const ARROW_SLITS = [
  { x: 1104, y: 500 },
  { x: 1136, y: 508 },
  { x: 1300, y: 502 },
  { x: 1352, y: 510 },
  { x: 1210, y: 496 },
  { x: 1282, y: 496 },
];

export function SceneCastle({ animated, active }) {
  return (
    <g aria-hidden="true">
      <defs>
        <linearGradient id="scene-castle-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--scene-castle)" />
          <stop offset="60%" stopColor="var(--scene-castle-lit)" />
          <stop offset="100%" stopColor="var(--scene-castle)" />
        </linearGradient>
        <radialGradient id="scene-window-glow">
          <stop offset="0%" stopColor="var(--scene-window)" stopOpacity="0.32" />
          <stop offset="100%" stopColor="var(--scene-window)" stopOpacity="0" />
        </radialGradient>
      </defs>

      <path
        d={`M1044 ${BASE_Y + 26} C 1090 ${BASE_Y - 16}, 1150 ${BASE_Y + 6}, 1240 ${BASE_Y - 8} S 1390 ${BASE_Y + 4}, 1452 ${BASE_Y + 30} L1452 ${BASE_Y + 70} L1044 ${BASE_Y + 70} Z`}
        fill="var(--scene-castle)"
        opacity="0.55"
      />

      <g fill="url(#scene-castle-body)">
        <rect x="1084" y="470" width="316" height={BASE_Y - 470} />
        {crenellations(1084, 1400, 470)}
      </g>

      <g fill="var(--scene-castle-lit)" opacity="0.4">
        {[1128, 1196, 1296, 1364].map((x) => (
          <rect key={x} x={x} y="486" width="13" height={BASE_Y - 486} />
        ))}
      </g>

      <g stroke="var(--scene-knight)" strokeWidth="1" opacity="0.22">
        {courses(1084, 316, 470, BASE_Y)}
      </g>

      <g fill="var(--scene-knight)" opacity="0.55">
        {ARROW_SLITS.map((slit) => (
          <rect key={`${slit.x}-${slit.y}`} x={slit.x} y={slit.y} width="4" height="17" rx="2" />
        ))}
      </g>

      {TOWERS.map((tower) => {
        const roofTop = tower.top - tower.roof;
        const left = tower.x;
        const right = tower.x + tower.width;
        const mid = tower.x + tower.width / 2;
        return (
          <g key={tower.x}>
            <rect
              x={left}
              y={tower.top}
              width={tower.width}
              height={BASE_Y - tower.top}
              fill={tower.lit ? 'var(--scene-castle-lit)' : 'var(--scene-castle)'}
            />

            <rect
              x={mid + tower.width * 0.16}
              y={tower.top}
              width={tower.width * 0.34}
              height={BASE_Y - tower.top}
              fill="var(--scene-knight)"
              opacity="0.16"
            />
            <g stroke="var(--scene-knight)" strokeWidth="1" opacity="0.2">
              {courses(left, tower.width, tower.top, BASE_Y, 13)}
            </g>

            <path
              d={`M${left - 7} ${tower.top} L${mid} ${roofTop} L${right + 7} ${tower.top} Z`}
              fill="var(--scene-castle)"
            />
            <path
              d={`M${left - 7} ${tower.top} L${mid} ${roofTop} L${mid} ${tower.top} Z`}
              fill="var(--scene-castle-lit)"
              opacity="0.45"
            />

            <line
              x1={mid}
              y1={roofTop}
              x2={mid}
              y2={roofTop - 26}
              stroke="var(--scene-castle-lit)"
              strokeWidth="2"
            />
            <g
              className={animated ? 'scene-sway' : undefined}
              style={{ transformOrigin: `${mid}px ${roofTop - 24}px` }}
            >
              <path
                d={`M${mid} ${roofTop - 26} L${mid + 22} ${roofTop - 19} L${mid} ${roofTop - 12} Z`}
                fill="var(--scene-window)"
                opacity="0.75"
              />
            </g>
          </g>
        );
      })}

      <path
        d={`M1226 ${BASE_Y} L1226 ${BASE_Y - 40} A 18 18 0 0 1 1262 ${BASE_Y - 40} L1262 ${BASE_Y} Z`}
        fill="var(--scene-knight)"
        opacity="0.7"
      />

      <g style={{ opacity: 'var(--scene-window-opacity)' }}>
        <ellipse
          cx="1244"
          cy={BASE_Y + 4}
          rx="54"
          ry="18"
          fill="var(--scene-window)"
          opacity="0.16"
        />
        <path
          d={`M1232 ${BASE_Y} L1232 ${BASE_Y - 36} A 12 12 0 0 1 1256 ${BASE_Y - 36} L1256 ${BASE_Y} Z`}
          fill="var(--scene-window)"
          opacity="0.45"
        />
      </g>

      <g style={{ opacity: 'var(--scene-window-opacity)' }} className="scene-tint">
        {WINDOWS.map((w, index) => (
          <motion.g
            key={`${w.x}-${w.y}`}
            animate={{ opacity: active ? 1 : 0.82 }}

            transition={{ duration: animated ? 0.4 : 0, delay: animated ? index * 0.035 : 0 }}
          >
            <motion.circle
              cx={w.x + w.w / 2}
              cy={w.y + w.h / 2}
              r="26"
              fill="url(#scene-window-glow)"
              animate={{ scale: active ? 1.9 : 1 }}
              style={{ transformOrigin: `${w.x + w.w / 2}px ${w.y + w.h / 2}px` }}
              transition={{ duration: animated ? 0.45 : 0, delay: animated ? index * 0.035 : 0 }}
            />
            <rect
              x={w.x}
              y={w.y}
              width={w.w}
              height={w.h}
              rx={w.w / 2}
              fill="var(--scene-window)"
            />
          </motion.g>
        ))}
      </g>
    </g>
  );
}
