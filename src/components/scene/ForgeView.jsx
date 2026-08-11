import { useRef, useState } from 'react';

import { SECTION_ACCENTS } from '../../constants/scene.js';
import { skillCategories } from '../../data/skills.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { RoomChrome } from './RoomChrome.jsx';
import { SceneForge } from './SceneForge.jsx';
import { ScenePanel } from './ScenePanel.jsx';

// Vista de la herrería: la escena, el panel y la salida.
// Cada banco abre su categoría; el yunque abre lo que se sigue aprendiendo.

const ACCENT = SECTION_ACCENTS.skills;

export function ForgeView({ onExit }) {
  const [openId, setOpenId] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const exitRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const category = skillCategories.find((entry) => entry.id === openId);

  const panelHotspot = openId
    ? {
        id: `forge-${openId}`,
        section: openId === 'forging' ? 'forging' : 'skillCategory',
        focusId: openId,
        label: 'De la herrería',
        title: openId === 'forging' ? 'Sigo forjando' : (category?.name ?? 'Lo que he aprendido'),
        x: 0,
      }
    : null;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[var(--forge-wall)]">
      <SceneForge
        accent={ACCENT}
        activeId={hoveredId}
        animated={!prefersReducedMotion}
        onSelect={setOpenId}
        onHover={setHoveredId}
      />

      <RoomChrome
        accent={ACCENT}
        eyebrow="La herrería"
        title="Lo que he aprendido"
        hint="Cada banco guarda un oficio. Toma uno — o mira lo que sigue al rojo en el yunque."
        onExit={onExit}
        exitRef={exitRef}
      />

      <ScenePanel hotspot={panelHotspot} onClose={() => setOpenId(null)} returnFocusRef={exitRef} />
    </div>
  );
}
