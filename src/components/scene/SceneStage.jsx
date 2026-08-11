import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';

import { QUERY_FINE_POINTER } from '../../constants/layout.js';
import {
  SCENE_HEIGHT,
  SCENE_HOTSPOTS,
  SCENE_WIDTH,
  SECTION_ACCENTS,
} from '../../constants/scene.js';
import { profile } from '../../data/profile.js';
import { useMediaQuery } from '../../hooks/useMediaQuery.js';
import { useReducedMotion } from '../../hooks/useReducedMotion.js';
import { AppearanceSwitch } from '../ui/AppearanceSwitch.jsx';
import { SceneCampfire } from './SceneCampfire.jsx';
import { SceneCastle } from './SceneCastle.jsx';
import { SceneFireflies } from './SceneFireflies.jsx';
import { SceneForest } from './SceneForest.jsx';
import { SceneGrass } from './SceneGrass.jsx';
import { SceneHotspot } from './SceneHotspot.jsx';
import { SceneKnight } from './SceneKnight.jsx';
import { ScenePanel } from './ScenePanel.jsx';
import { SceneTransition } from './SceneTransition.jsx';
import { ArmouryView } from './ArmouryView.jsx';
import { ForgeView } from './ForgeView.jsx';
import { SceneProps } from './SceneProps.jsx';
import { SceneRaven } from './SceneRaven.jsx';
import { SceneSky } from './SceneSky.jsx';

// Escenario principal: compone las capas de la escena, gestiona el parallax
// del ratón y decide qué vista se muestra (prado, claro de las armas o
// herrería), incluida la transición entre ellas.

// Profundidad del parallax por capa. El orden es lo que crea la sensación de
// fondo; las magnitudes son pequeñas a propósito.
const PARALLAX = { sky: 6, mid: 14, near: 26 };
const SPRING = { stiffness: 90, damping: 20, mass: 0.6 };

const VIEW_BOX = `0 0 ${SCENE_WIDTH} ${SCENE_HEIGHT}`;

function ParallaxLayer({ x, y, enabled, children }) {
  return (
    <motion.div
      className="pointer-events-none absolute inset-0"
      style={enabled ? { x, y, scale: 1.05, willChange: 'transform' } : undefined}
      aria-hidden="true"
    >
      <svg viewBox={VIEW_BOX} preserveAspectRatio="xMidYMid slice" className="h-full w-full">
        {children}
      </svg>
    </motion.div>
  );
}

const RISE_MS = 420;
const WALK_MS = 1150;
const FADE_MS = 340;

export function SceneStage() {
  const [activeHotspot, setActiveHotspot] = useState(null);

  const [view, setView] = useState('outdoor');
  const [travelPhase, setTravelPhase] = useState(null);
  const hotspotOriginRef = useRef(null);
  const frameRef = useRef(0);
  const pendingRef = useRef(null);
  const timersRef = useRef([]);

  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery(QUERY_FINE_POINTER);

  const animated = !prefersReducedMotion;
  const parallaxEnabled = animated && isFinePointer;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, SPRING);
  const smoothY = useSpring(pointerY, SPRING);

  const skyX = useTransform(smoothX, (v) => v * PARALLAX.sky);
  const skyY = useTransform(smoothY, (v) => v * PARALLAX.sky);
  const midX = useTransform(smoothX, (v) => v * PARALLAX.mid);
  const midY = useTransform(smoothY, (v) => v * PARALLAX.mid);
  const nearX = useTransform(smoothX, (v) => v * PARALLAX.near);
  const nearY = useTransform(smoothY, (v) => v * PARALLAX.near);

  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);

  function clearTimers() {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  }
  useEffect(() => clearTimers, []);

  // El viaje al castillo se reproduce siempre; el botón Saltar protege a quien
  // ya lo ha visto.
  function enterTreasury() {
    if (prefersReducedMotion) {
      setView('treasury');
      return;
    }

    clearTimers();
    setActiveHotspot(null);
    setTravelPhase('rise');
    timersRef.current.push(
      setTimeout(() => setTravelPhase('walk'), RISE_MS),
      setTimeout(() => setTravelPhase('fade'), RISE_MS + WALK_MS),
      setTimeout(() => setView('treasury'), RISE_MS + WALK_MS + FADE_MS),
      setTimeout(() => setTravelPhase(null), RISE_MS + WALK_MS + FADE_MS * 2)
    );
  }

  function skipTravel() {
    clearTimers();
    setTravelPhase(null);
    setView('treasury');
  }

  // Salir de cualquier sala: solo el fundido a negro, sin el viaje al revés.
  function leaveRoom() {
    if (prefersReducedMotion) {
      setView('outdoor');
      return;
    }
    clearTimers();
    setTravelPhase('return');
    timersRef.current.push(
      setTimeout(() => setView('outdoor'), FADE_MS),
      setTimeout(() => setTravelPhase(null), FADE_MS + 120)
    );
  }

  function handlePointerMove(event) {
    if (!parallaxEnabled) return;
    pendingRef.current = {
      x: (event.clientX / window.innerWidth) * 2 - 1,
      y: (event.clientY / window.innerHeight) * 2 - 1,
    };
    if (frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const next = pendingRef.current;
      if (!next) return;
      pointerX.set(next.x);
      pointerY.set(next.y);
    });
  }

  const activeId = activeHotspot?.id;

  function enterForge() {
    if (prefersReducedMotion) {
      setView('forge');
      return;
    }
    clearTimers();
    setActiveHotspot(null);
    setTravelPhase('return');
    timersRef.current.push(
      setTimeout(() => setView('forge'), FADE_MS),
      setTimeout(() => setTravelPhase(null), FADE_MS + 120)
    );
  }

  function handleSelect(hotspot, element) {
    if (hotspot.id === 'castle') {
      enterTreasury();
      return;
    }
    if (hotspot.id === 'gear') {
      enterForge();
      return;
    }
    hotspotOriginRef.current = element ?? null;
    setActiveHotspot(hotspot);
  }

  if (view === 'treasury') {
    return (
      <>
        <ArmouryView onExit={leaveRoom} />
        <SceneTransition phase={travelPhase} onSkip={skipTravel} />
      </>
    );
  }

  if (view === 'forge') {
    return (
      <>
        <ForgeView onExit={leaveRoom} />
        <SceneTransition phase={travelPhase} onSkip={skipTravel} />
      </>
    );
  }

  return (
    <div
      className="relative h-[100dvh] w-full overflow-hidden bg-background"
      onPointerMove={handlePointerMove}
    >
      {/* El role="img" va solo sobre las capas pintadas. Puesto en el
          contenedor haría presentacional todo lo que hay dentro —el título, el
          conmutador y los siete puntos de interés— y un lector de pantalla no
          encontraría nada que pulsar. */}
      <div
        className="pointer-events-none absolute inset-0"
        role="img"
        aria-label={`Un caballero descansa junto a una hoguera frente a un castillo. Cada elemento del paisaje abre una sección del portafolio de ${profile.fullName}.`}
      >
        <ParallaxLayer x={skyX} y={skyY} enabled={parallaxEnabled}>
          <SceneSky animated={animated} active={activeId === 'sky'} />
        </ParallaxLayer>

        <ParallaxLayer x={midX} y={midY} enabled={parallaxEnabled}>
          <SceneForest animated={animated} />
          <SceneCastle animated={animated} active={activeId === 'castle'} />
        </ParallaxLayer>

        <ParallaxLayer x={nearX} y={nearY} enabled={parallaxEnabled}>
          <SceneGrass animated={animated} />
          <SceneProps animated={animated} activeId={activeId} />
          <SceneRaven
            active={activeId === 'banner'}
            animated={animated}
            accent={SECTION_ACCENTS.contact}
          />
          <SceneCampfire animated={animated} active={activeId === 'campfire'} />
          <SceneKnight
            animated={animated}
            standing={activeId === 'knight' || travelPhase !== null}
            walking={travelPhase === 'walk' || travelPhase === 'fade'}
          />
          <SceneFireflies animated={animated} />
        </ParallaxLayer>
      </div>

      <svg
        viewBox={VIEW_BOX}
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <g className="pointer-events-auto">
          {SCENE_HOTSPOTS.map((hotspot) => (
            <SceneHotspot
              key={hotspot.id}
              hotspot={hotspot}
              animated={animated}
              onSelect={handleSelect}
            />
          ))}
        </g>
      </svg>

      <header className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-4 p-5 sm:p-8">
        <div className="flex flex-col gap-1 rounded-[var(--radius-large)] border border-border-soft bg-background/85 px-5 py-3 backdrop-blur-sm">
          <h1 className="font-heading text-h3 font-semibold text-text">{profile.fullName}</h1>
          <p className="text-small text-text-secondary">{profile.professionalIdentity}</p>
        </div>

        <div className="pointer-events-auto">
          <AppearanceSwitch />
        </div>
      </header>

      <p className="pointer-events-none absolute inset-x-0 bottom-6 text-center text-small text-text-secondary">
        Explora la escena — cada elemento cuenta una parte de la historia.
      </p>

      <ScenePanel
        hotspot={activeHotspot}
        onClose={() => setActiveHotspot(null)}
        returnFocusRef={hotspotOriginRef}
      />

      <SceneTransition phase={travelPhase} onSkip={skipTravel} />
    </div>
  );
}
