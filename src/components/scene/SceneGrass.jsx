import { ANCHORS, HORIZON_Y, SCENE_HEIGHT, SCENE_WIDTH } from '../../constants/scene.js';

// El prado. Cientos de matas dibujadas, unas pocas animadas.
//
// El detalle estático es gratis; cada nodo animado obliga a repintar el SVG
// en el hilo principal, así que solo se mueve una de cada N.

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

function tuftPath(x, baseY, height, spread) {
  const blade = (dx, h) =>
    `M${x} ${baseY} Q ${x + dx * 0.45} ${baseY - h * 0.6}, ${x + dx} ${baseY - h}`;
  return [
    blade(-spread, height * 0.78),
    blade(spread * 0.35, height),
    blade(spread * 0.95, height * 0.7),
  ].join(' ');
}

const FIRELIGHT_RADIUS = 330;

function buildTufts({ seed, count, minY, maxY, minHeight, maxHeight, swayEvery }) {
  const random = seededRandom(seed);
  return Array.from({ length: count }, (_, index) => {
    const x = random() * SCENE_WIDTH;
    const y = minY + random() * (maxY - minY);

    const depth = (y - minY) / (maxY - minY);
    const height = (minHeight + random() * (maxHeight - minHeight)) * (0.55 + depth * 0.9);
    const distanceToFire = Math.hypot(x - ANCHORS.campfire.x, (y - ANCHORS.campfire.y) * 1.7);

    return {
      id: index,
      d: tuftPath(x, y, height, 7 + random() * 9),
      lit: distanceToFire < FIRELIGHT_RADIUS,
      width: 2 + depth * 1.6,
      sways: swayEvery > 0 && index % swayEvery === 0,
      delay: random() * 4.5,
      duration: 3.6 + random() * 3,
    };
  });
}

const BACK_TUFTS = buildTufts({
  seed: 7781,
  count: 190,
  minY: HORIZON_Y + 30,
  maxY: HORIZON_Y + 130,
  minHeight: 10,
  maxHeight: 20,
  swayEvery: 0,
});

const FRONT_TUFTS = buildTufts({
  seed: 33179,
  count: 150,
  minY: HORIZON_Y + 140,
  maxY: SCENE_HEIGHT - 10,
  minHeight: 16,
  maxHeight: 34,
  swayEvery: 3,
});

const SCATTER = (() => {
  const random = seededRandom(60451);
  const blooms = [];
  const stones = [];

  for (let i = 0; i < 46; i += 1) {
    const x = random() * SCENE_WIDTH;
    const y = HORIZON_Y + 60 + random() * (SCENE_HEIGHT - HORIZON_Y - 80);
    const depth = (y - HORIZON_Y) / (SCENE_HEIGHT - HORIZON_Y);
    blooms.push({ id: i, x, y, r: 1.6 + depth * 2.6 });
  }

  for (let i = 0; i < 18; i += 1) {
    const x = random() * SCENE_WIDTH;
    const y = HORIZON_Y + 90 + random() * (SCENE_HEIGHT - HORIZON_Y - 110);
    const depth = (y - HORIZON_Y) / (SCENE_HEIGHT - HORIZON_Y);
    stones.push({ id: i, x, y, rx: 3 + depth * 7, ry: 2 + depth * 4 });
  }

  return { blooms, stones };
})();

function Tufts({ tufts, animated }) {
  return tufts.map((tuft) => {
    const path = (
      <path
        d={tuft.d}
        fill="none"
        stroke={tuft.lit ? 'var(--scene-grass-lit)' : 'var(--scene-grass)'}
        strokeWidth={tuft.width}
        strokeLinecap="round"
      />
    );

    if (!animated || !tuft.sways) {
      return <g key={tuft.id}>{path}</g>;
    }

    return (
      <g
        key={tuft.id}
        className="scene-blade"
        style={{ animationDelay: `${tuft.delay}s`, animationDuration: `${tuft.duration}s` }}
      >
        {path}
      </g>
    );
  });
}

export function SceneGrass({ animated }) {
  return (
    <g aria-hidden="true">
      <path
        d={`M0 ${HORIZON_Y + 30} C 320 ${HORIZON_Y + 6}, 640 ${HORIZON_Y + 48}, 920 ${HORIZON_Y + 26} S 1350 ${HORIZON_Y + 4}, ${SCENE_WIDTH} ${HORIZON_Y + 36} L${SCENE_WIDTH} ${SCENE_HEIGHT} L0 ${SCENE_HEIGHT} Z`}
        fill="var(--scene-grass)"
        opacity="0.75"
        className="scene-tint"
      />
      <Tufts tufts={BACK_TUFTS} animated={animated} />

      <g fill="var(--scene-ground-lit)" opacity="0.5" className="scene-tint">
        {SCATTER.stones.map((stone) => (
          <ellipse key={stone.id} cx={stone.x} cy={stone.y} rx={stone.rx} ry={stone.ry} />
        ))}
      </g>

      <Tufts tufts={FRONT_TUFTS} animated={animated} />

      <g fill="var(--scene-bloom)" className="scene-tint">
        {SCATTER.blooms.map((bloom) => (
          <circle key={bloom.id} cx={bloom.x} cy={bloom.y} r={bloom.r} />
        ))}
      </g>
    </g>
  );
}
