import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

import { renderToStaticMarkup } from 'react-dom/server';

import { ANCHORS, SCENE_HEIGHT, SCENE_HOTSPOTS, SCENE_WIDTH } from '../src/constants/scene.js';
import { SceneCampfire } from '../src/components/scene/SceneCampfire.jsx';
import { SceneCastle } from '../src/components/scene/SceneCastle.jsx';
import { SceneForest } from '../src/components/scene/SceneForest.jsx';
import { SceneGrass } from '../src/components/scene/SceneGrass.jsx';
import { SceneHotspot } from '../src/components/scene/SceneHotspot.jsx';
import { SceneKnight } from '../src/components/scene/SceneKnight.jsx';
import { SceneProps } from '../src/components/scene/SceneProps.jsx';
import { Corvid } from '../src/components/scene/SceneRaven.jsx';
import { SECTION_ACCENTS } from '../src/constants/scene.js';
import { SceneSky } from '../src/components/scene/SceneSky.jsx';

const theme = process.argv[2] === 'light' ? 'light' : 'dark';

const body = renderToStaticMarkup(
  <>
    <SceneSky animated={false} />
    <SceneForest animated={false} />
    <SceneCastle animated={false} />
    <SceneGrass animated={false} />
    <SceneProps animated={false} activeId={null} />
    <SceneCampfire animated={false} />

    <g transform={`translate(${ANCHORS.banner.x} ${ANCHORS.banner.y - 176})`}>
      <Corvid accent={SECTION_ACCENTS.contact} />
    </g>
    <SceneKnight animated={false} />
    {SCENE_HOTSPOTS.map((hotspot) => (
      <SceneHotspot key={hotspot.id} hotspot={hotspot} animated={false} onSelect={() => {}} />
    ))}
  </>
);

function collectTokens(css, isLight) {
  const out = {};
  const blocks = /:root(\[data-theme='light'\])?\s*\{([\s\S]*?)\n\}/g;
  let block;
  while ((block = blocks.exec(css))) {
    if (Boolean(block[1]) !== isLight) continue;
    for (const [, name, value] of block[2].matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
      out[name] = value.trim();
    }
  }
  return out;
}

const cssPath = process.env.CSS_PATH ?? resolve(process.cwd(), 'src/styles/globals.css');
const css = readFileSync(cssPath, 'utf8');
const fromStylesheet =
  theme === 'light'
    ? { ...collectTokens(css, false), ...collectTokens(css, true) }
    : collectTokens(css, false);

const resolved = Object.keys(fromStylesheet)
  .sort((a, b) => b.length - a.length)
  .reduce((markup, token) => markup.replaceAll(`var(${token})`, fromStylesheet[token]), body);

const leftovers = [...resolved.matchAll(/var\((--[a-z-]+)\)/g)].map((match) => match[1]);
if (leftovers.length > 0) {
  console.warn('UNRESOLVED — these render black:', [...new Set(leftovers)].join(', '));
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}" width="${SCENE_WIDTH}" height="${SCENE_HEIGHT}">${resolved}</svg>`;

const outDir = resolve(process.cwd(), '.preview');
mkdirSync(outDir, { recursive: true });
const outFile = resolve(outDir, `scene-${theme}.svg`);
writeFileSync(outFile, svg);
console.log(outFile);
