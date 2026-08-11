import { useRef, useState } from 'react';

import { armSlot } from '../../constants/armoury.js';
import { SECTION_ACCENTS } from '../../constants/scene.js';
import { projects } from '../../data/projects.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { RoomChrome } from './RoomChrome.jsx';
import { SceneArmoury } from './SceneArmoury.jsx';
import { ScenePanel } from './ScenePanel.jsx';

// Vista del claro de las armas: la escena, el panel y la salida.

const ACCENT = SECTION_ACCENTS.projects;

export function ArmouryView({ onExit }) {
  const [openProject, setOpenProject] = useState(null);
  const [hoveredId, setHoveredId] = useState(null);
  const exitRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  function handleSelect(project) {
    setOpenProject((current) => (current?.id === project.id ? null : project));
  }

  // El panel se abre en el lado contrario al arma, así que necesita su x real
  // (ver utils/panelSide.js).
  const openIndex = projects.findIndex((entry) => entry.id === openProject?.id);

  const panelHotspot = openProject
    ? {
        id: `arm-${openProject.id}`,
        section: 'project',
        projectId: openProject.id,
        label: 'Del arma',
        title: openProject.name,
        x: armSlot(openIndex).x,
      }
    : null;

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-[var(--armoury-sky-mid)]">
      <SceneArmoury
        projects={projects}
        accent={ACCENT}
        openId={openProject?.id ?? null}
        hoveredId={hoveredId}
        animated={!prefersReducedMotion}
        onSelect={handleSelect}
        onHover={setHoveredId}
      />

      <RoomChrome
        accent={ACCENT}
        eyebrow="El claro de las armas"
        title="Lo que he construido"
        hint={
          projects.length === 1
            ? 'Saca el arma de la tierra para ver el proyecto.'
            : 'Cada arma clavada es un proyecto. Sácala de la tierra para verlo.'
        }
        onExit={onExit}
        exitRef={exitRef}
      />

      <ScenePanel
        hotspot={panelHotspot}
        onClose={() => setOpenProject(null)}
        returnFocusRef={exitRef}
      />
    </div>
  );
}
