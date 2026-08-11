export const SCENE_WIDTH = 1600;

// Geometría y navegación de la escena.
//
// Todas las coordenadas de components/scene viven en este espacio de 1600x900
// y se escalan con el viewBox, así que la composición nunca necesita cálculos
// por punto de ruptura.
export const SCENE_HEIGHT = 900;

export const HORIZON_Y = 600;

export const ANCHORS = {
  campfire: { x: 745, y: 700 },
  knight: { x: 560, y: 615 },
  castle: { x: 1235, y: 330 },
  tentLeft: { x: 250, y: 585 },
  tentRight: { x: 1010, y: 575 },
  gear: { x: 405, y: 715 },

  moon: { x: 1006, y: 142 },
  banner: { x: 1440, y: 640 },
};

// Apuntan a tokens CSS, no a hex: el acento tiene que oscurecerse en el tema
// claro para seguir siendo legible como texto (ver globals.css). Al ser una
// variable, el conmutador de tema lo cambia solo, sin pasar por React.
export const SECTION_ACCENTS = {
  about: 'var(--accent-about)',
  philosophy: 'var(--accent-philosophy)',
  skills: 'var(--accent-skills)',
  projects: 'var(--accent-projects)',
  journey: 'var(--accent-journey)',
  future: 'var(--accent-future)',
  contact: 'var(--accent-contact)',
};

export const SCENE_HOTSPOTS = [
  {
    id: 'knight',
    section: 'about',
    label: 'El caballero',
    hint: 'Quién soy',
    title: 'Quién soy',
    x: ANCHORS.knight.x + 20,

    y: ANCHORS.knight.y - 108,
  },
  {
    id: 'campfire',
    section: 'philosophy',
    label: 'La hoguera',
    hint: 'Mi filosofía',
    title: 'Mi filosofía',
    x: ANCHORS.campfire.x,

    y: ANCHORS.campfire.y - 178,
  },
  {
    id: 'gear',
    section: 'skills',
    label: 'La herrería',
    hint: 'Lo que he aprendido',
    title: 'Lo que he aprendido',
    x: ANCHORS.tentLeft.x + 4,
    y: ANCHORS.tentLeft.y + 4,
  },
  {
    id: 'castle',
    section: 'projects',
    label: 'El castillo',
    hint: 'Lo que he construido',
    title: 'Lo que he construido',
    x: ANCHORS.castle.x + 10,
    y: ANCHORS.castle.y - 20,
  },
  {
    id: 'camps',
    section: 'journey',
    label: 'El campamento',
    hint: 'Mi trayectoria',
    title: 'Trayectoria',
    x: ANCHORS.tentRight.x + 5,
    y: ANCHORS.tentRight.y - 35,
  },
  {
    id: 'sky',
    section: 'future',
    label: 'El cielo',
    hint: 'Hacia dónde voy',
    title: 'Hacia dónde voy',
    x: ANCHORS.moon.x,
    y: ANCHORS.moon.y,
  },
  {
    id: 'banner',
    section: 'contact',
    label: 'El estandarte',
    hint: 'Hablemos',
    title: 'Hablemos',
    x: ANCHORS.banner.x,
    y: ANCHORS.banner.y - 80,
  },
];
