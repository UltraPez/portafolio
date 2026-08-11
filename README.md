# Portafolio — Jhoan Alexander Guevara Adrada

Un portafolio que no se desplaza. En lugar de secciones apiladas, hay **un paisaje**:
un caballero junto a una hoguera, un castillo en el horizonte, una herrería en el
campamento. Cada elemento del dibujo abre una sección, y algunos llevan a su propia
escena.

Todo el arte está **dibujado en código** con SVG. No hay imágenes ni modelos: lo que
ves son formas generadas por los componentes de `src/components/scene/`.

---

## Cómo ejecutarlo

Necesitas **Node 20.19+ o 22.12+**.

```bash
npm install     # instala las dependencias (crea node_modules/)
npm run dev     # arranca en http://localhost:5173
```

| Comando           | Qué hace                                       |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente |
| `npm run build`   | Compila a `dist/`, listo para publicar         |
| `npm run preview` | Sirve `dist/` para comprobar la compilación    |
| `npm run lint`    | Pasa ESLint por todo el proyecto               |

> `node_modules/` y `dist/` no están en el repositorio a propósito: los genera
> `npm install` y `npm run build`. Es normal que no aparezcan al clonar.

---

## Cómo está organizado

```
src/
├── App.jsx                 monta la escena
├── components/
│   ├── scene/              el paisaje, sus vistas y los paneles
│   └── ui/                 botón, tarjeta, chips, iconos, tema
├── data/                   ← el contenido del portafolio
├── constants/scene.js      geometría del paisaje y mapa elemento → sección
├── hooks/                  tema, media queries, reduced-motion
└── styles/globals.css      todos los colores, como variables CSS
```

**Para cambiar el contenido no hace falta tocar ningún componente.** Todo el texto
vive en `src/data/`: `profile.js`, `about.js`, `skills.js`, `projects.js`,
`timeline.js`, `future.js` y `social.js`. Añadir un proyecto a `projects.js` hace
aparecer un arma más en el claro; añadir una categoría a `skills.js` cuelga otro
banco de herramientas en la herrería.

### Las tres escenas

| Escena                    | Se entra por              | Contiene                                 |
| ------------------------- | ------------------------- | ---------------------------------------- |
| **El campamento**         | pantalla inicial          | siete puntos de interés, uno por sección |
| **El claro de las armas** | el castillo               | un arma clavada por proyecto             |
| **La herrería**           | la tienda de la izquierda | un banco por categoría de habilidades    |

---

## Decisiones que conviene conocer

**El paisaje es la navegación.** No hay menú ni barra. Cada elemento pulsable es un
botón real con foco, teclado y etiqueta, no un `div` con un `onClick`.

**Todo el color son variables CSS.** `globals.css` define dos paletas —clara y
oscura— y ningún componente sabe qué tema está activo: el conmutador solo cambia un
atributo en `<html>`. Así el cambio día/noche es una fundida y no un intercambio de
elementos.

**La densidad es gratis; la animación no.** El SVG no da capa de composición propia a
cada nodo, así que cada elemento animado obliga a repintar el dibujo en el hilo
principal. Por eso hay cientos de matas de hierba dibujadas y solo unas pocas
moviéndose, y el parallax se aplica a `<div>` contenedores y no a grupos SVG.

**Se respeta `prefers-reduced-motion`.** Con esa preferencia activa las escenas
siguen siendo navegables: las transiciones se cortan, no se bloquea nada.

**Es un portafolio de escritorio.** No hay diseño móvil, fue una decisión explícita.

---

## Verificación del arte

`scripts/` contiene tres renderizadores que dibujan las escenas a un SVG estático
para poder inspeccionarlas como imagen, sin navegador:

```bash
npx vite build --ssr scripts/render-scene-preview.jsx --outDir .tmp
node .tmp/render-scene-preview.js dark    # o light
```

Leen los colores directamente de `globals.css`, así que nunca mienten sobre la
paleta. La salida va a `.preview/`, ignorada por git.

---

## Documentación

Cuatro archivos cortos, cada uno con un trabajo distinto. No se repiten entre
ellos.

| Archivo                | Responde                                              |
| ---------------------- | ----------------------------------------------------- |
| `docs/ARQUITECTURA.md` | ¿dónde está cada cosa y cómo viaja un clic?           |
| `docs/RECETAS.md`      | ¿cómo añado un proyecto, cambio un color, muevo algo? |
| `docs/DECISIONES.md`   | ¿por qué está así y qué se rompe si lo cambio?        |
| `PENDIENTES.md`        | ¿en qué punto se quedó y qué sigue?                   |

---

## `docs-archive/`

Las especificaciones originales, de cuando el portafolio era una página con
secciones y scroll. **Describen una arquitectura que ya no existe**; se conservan
por la dirección creativa. Ver `docs-archive/README.md`.

---

## Stack

React 19 · Vite · Tailwind CSS v4 · `motion/react` para animación ·
`lucide-react` y `simple-icons` para iconografía.
