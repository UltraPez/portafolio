import { HORIZON_Y, SCENE_HEIGHT, SCENE_WIDTH } from '../../constants/scene.js';

// La arboleda del fondo, en tres capas de profundidad con variación por
// árbol para que no se lea como un patrón repetido.

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 1103515245 + 12345) % 2147483648;
    return value / 2147483648;
  };
}

function pinePath(x, baseY, height, width, tiers = 4) {
  const trunkWidth = width * 0.09;
  let d = `M${x - trunkWidth} ${baseY} L${x - trunkWidth} ${baseY - height * 0.16} L${x + trunkWidth} ${baseY - height * 0.16} L${x + trunkWidth} ${baseY} Z`;

  for (let i = 0; i < tiers; i += 1) {
    const tierBase = baseY - height * (0.1 + i * 0.22);
    const tierWidth = width * (1 - i * 0.2);
    const tierTop = tierBase - height * 0.4;
    d += ` M${x - tierWidth / 2} ${tierBase} L${x} ${tierTop} L${x + tierWidth / 2} ${tierBase} Z`;
  }
  return d;
}

function buildLayer({ seed, count, baseY, minHeight, maxHeight, widthRatio, gapStart, gapEnd }) {
  const random = seededRandom(seed);
  const trees = [];

  for (let i = 0; i < count; i += 1) {
    const x = random() * SCENE_WIDTH;
    if (gapStart !== undefined && x > gapStart && x < gapEnd) continue;
    const height = minHeight + random() * (maxHeight - minHeight);
    const treeBase = baseY + random() * 18;
    trees.push({
      id: i,
      x,
      baseY: treeBase,
      height,
      d: pinePath(x, treeBase, height, height * widthRatio),

      shade: 0.74 + random() * 0.26,

      litD: pinePath(
        x + height * widthRatio * 0.12,
        treeBase,
        height * 0.92,
        height * widthRatio * 0.42
      ),

      sways: i % 3 === 0,
      delay: random() * 9,
    });
  }
  return trees;
}

const FAR_TREES = buildLayer({
  seed: 424242,
  count: 90,
  baseY: HORIZON_Y - 26,
  minHeight: 60,
  maxHeight: 120,
  widthRatio: 0.5,
});

const MID_TREES = buildLayer({
  seed: 913377,
  count: 60,
  baseY: HORIZON_Y + 20,
  minHeight: 110,
  maxHeight: 190,
  widthRatio: 0.52,
});

const NEAR_TREES = buildLayer({
  seed: 570193,
  count: 26,
  baseY: HORIZON_Y + 120,
  minHeight: 230,
  maxHeight: 420,
  widthRatio: 0.55,
  gapStart: 190,
  gapEnd: 1420,
});

export function SceneForest({ animated }) {
  return (
    <g aria-hidden="true">
      <path
        d={`M0 ${HORIZON_Y - 10} C 210 ${HORIZON_Y - 74}, 430 ${HORIZON_Y - 4}, 640 ${HORIZON_Y - 40} S 1060 ${HORIZON_Y - 96}, 1290 ${HORIZON_Y - 34} S 1500 ${HORIZON_Y - 62}, ${SCENE_WIDTH} ${HORIZON_Y - 26} L${SCENE_WIDTH} ${SCENE_HEIGHT} L0 ${SCENE_HEIGHT} Z`}
        fill="var(--scene-forest-far)"
      />

      <g fill="var(--scene-forest-far)">
        {FAR_TREES.map((tree) => (
          <path key={tree.id} d={tree.d} opacity={tree.shade * 0.95} />
        ))}
      </g>

      <g fill="var(--scene-forest-mid)">
        {MID_TREES.map((tree) => (
          <path key={tree.id} d={tree.d} opacity={tree.shade} />
        ))}
      </g>

      <g fill="var(--scene-forest-far)" opacity="0.5">
        {MID_TREES.map((tree) => (
          <path key={tree.id} d={tree.litD} />
        ))}
      </g>

      <path
        d={`M0 ${HORIZON_Y + 34} C 300 ${HORIZON_Y + 8}, 620 ${HORIZON_Y + 52}, 900 ${HORIZON_Y + 30} S 1340 ${HORIZON_Y + 6}, ${SCENE_WIDTH} ${HORIZON_Y + 40} L${SCENE_WIDTH} ${SCENE_HEIGHT} L0 ${SCENE_HEIGHT} Z`}
        fill="var(--scene-ground)"
      />

      <g fill="var(--scene-forest-near)">
        {NEAR_TREES.map((tree) => (
          <rect
            key={tree.id}
            x={tree.x - tree.height * 0.028}
            y={tree.baseY - tree.height * 0.2}
            width={tree.height * 0.056}
            height={tree.height * 0.22}
          />
        ))}
      </g>

      <g fill="var(--scene-forest-near)">
        {NEAR_TREES.map((tree) => {
          const canopy = (
            <>
              <path d={tree.d} opacity={tree.shade} />
              <path d={tree.litD} fill="var(--scene-forest-mid)" opacity="0.55" />
            </>
          );
          return animated && tree.sways ? (
            <g key={tree.id} className="scene-sway" style={{ animationDelay: `${tree.delay}s` }}>
              {canopy}
            </g>
          ) : (
            <g key={tree.id}>{canopy}</g>
          );
        })}
      </g>
    </g>
  );
}
