import { useSyncExternalStore } from 'react';

import { THEME_ATTRIBUTE, THEME_DEFAULT, THEME_STORAGE_KEY } from '../config/theme.js';

// El tema vive fuera de React, en un store mínimo.
//
// Antes era un useState dentro del hook, y el hook se llama desde App y desde
// cada AppearanceSwitch: eso son varias copias del mismo estado, que solo
// coincidían porque todas releían localStorage al montarse. Con un único
// origen, cualquier componente que llame al hook ve el mismo valor.

// Se lee una sola vez, al importar el módulo. Fuera del navegador —los scripts
// de scripts/ renderizan la escena en Node— se queda con el tema por defecto.
function readInitialTheme() {
  if (typeof window === 'undefined') return THEME_DEFAULT;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch {
    // localStorage bloqueado: se decide por la preferencia del sistema.
  }
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : THEME_DEFAULT;
}

let current = readInitialTheme();
const listeners = new Set();

function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return current;
}

function setTheme(next) {
  if (next !== 'light' && next !== 'dark') return;
  if (next === current) return;
  current = next;

  document.documentElement.setAttribute(THEME_ATTRIBUTE, next);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // En navegación privada localStorage lanza; el tema sigue aplicado en esta sesión.
  }

  listeners.forEach((listener) => listener());
}

export function useTheme() {
  // El servidor y el script anti-parpadeo de index.html coinciden en el valor
  // inicial, así que la instantánea del servidor puede ser la misma.
  const theme = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme(current === 'dark' ? 'light' : 'dark'),
  };
}
