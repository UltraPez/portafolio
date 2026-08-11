import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';

import { SceneArmoury } from '../src/components/scene/SceneArmoury.jsx';
import { SECTION_ACCENTS } from '../src/constants/scene.js';
import { projects } from '../src/data/projects.js';

import { readFileSync } from 'node:fs';

function collect(css, isLight) {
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
const base = collect(css, false);
const lightOverrides = collect(css, true);

const theme = process.argv[2] === 'light' ? 'light' : 'dark';
const drawn = process.argv[3] === 'drawn';

// Los proyectos reales, para que el preview muestre la composición que se ve
// de verdad. Con PROJECTS=5 se rellena con copias para probar los cinco sitios.
const wanted = Number(process.env.PROJECTS) || projects.length;
const sample = Array.from({ length: wanted }, (_, i) => ({
  ...projects[i % projects.length],
  id: `${projects[i % projects.length].id}-${i}`,
}));

let markup = renderToStaticMarkup(
  <SceneArmoury
    projects={sample}
    accent={SECTION_ACCENTS.projects}
    openId={drawn ? sample[0].id : null}
    hoveredId={drawn ? sample[1].id : null}
    animated={false}
    onSelect={() => {}}
    onHover={() => {}}
  />
);

const tokens = theme === 'light' ? { ...base, ...lightOverrides } : base;

Object.keys(tokens)
  .sort((a, b) => b.length - a.length)
  .forEach((name) => {
    markup = markup.split(`var(${name})`).join(tokens[name]);
  });
markup = markup.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"');
const leftover = markup.match(/var\(--[a-z-]+\)/g);
if (leftover) console.warn('unresolved tokens:', [...new Set(leftover)].join(', '));

const out = resolve(process.cwd(), '.preview');
mkdirSync(out, { recursive: true });
const file = resolve(out, `armoury-${theme}${drawn ? '-drawn' : ''}.svg`);
writeFileSync(file, markup);
console.log(file);
