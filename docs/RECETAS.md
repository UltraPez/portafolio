# Recetas

Cómo hacer las cosas que se hacen a menudo. Pasos, no explicaciones.

---

## Añadir un proyecto

Abre `src/data/projects.js` y añade un objeto al array `projects`:

```js
{
  id: 'geovisor',                      // único, sin espacios
  name: 'Geovisor',
  status: 'Completado',                // o 'En desarrollo'
  businessProblem: 'Qué problema había.',
  solution: 'Qué construiste.',
  impact: 'Qué cambió gracias a ello.',
  technologies: ['JavaScript', 'PostgreSQL'],
  githubUrl: 'https://github.com/UltraPez/geovisor',
  demoUrl: null,                       // null si no hay demo
  learning: {
    intro: 'Frase de apertura.',
    points: ['Lo primero', 'Lo segundo'],
    closing: 'Frase de cierre.',
  },
}
```

**Aparece sola** un arma más clavada en el claro, con su montículo, su etiqueta
y su panel. No hay que tocar ningún componente.

El orden importa: el primer proyecto del array recibe el sitio más grande y
más al frente.

Cada nombre de `technologies` tiene que estar en el mapa de
`src/components/ui/TechIcon.jsx`, escrito exactamente igual. Si falta, el chip
sale sin icono (no se rompe nada, pero se nota junto a los que sí lo tienen).
Hay dos mapas: `BRAND_ICONS` para logos de marca y `CONCEPT_ICONS` para lo que
no tiene logo — Swing, MVC, MapServer y demás.

---

## Añadir una categoría de habilidades

En `src/data/skills.js`, dentro de `skillCategories`:

```js
{
  id: 'devops',
  name: 'DevOps',
  technologies: ['Docker', 'Git'],
}
```

Cuelga un banco más en la herrería y los cuatro existentes se recolocan solos
para hacerle sitio. El juego de herramientas se reparte cíclicamente entre los
cuatro que hay definidos en `RACK_TOOLS`.

Ojo: la pared no es infinita. A partir de unas seis categorías los bancos
empiezan a quedar muy juntos.

---

## Cambiar un dato de contacto

`src/data/social.js`. Los tres campos que se muestran son `email`, `github` y
`linkedin`. No hay campo para el CV: si algún día quieres uno, hay que añadirlo
aquí y pintarlo en `ContactPanel`.

---

## Cambiar un color

Todos están en `src/styles/globals.css`, y **cada uno está definido dos veces**:
una para el tema oscuro y otra para el claro.

| Qué quieres cambiar                 | Busca                                  |
| ----------------------------------- | -------------------------------------- |
| Fondo, texto, bordes de la interfaz | `@theme` y `:root[data-theme='light']` |
| El color de una sección             | `--accent-about`, `--accent-skills`, … |
| El cielo, el bosque, el suelo       | `--scene-*`                            |
| La herrería                         | `--forge-*`                            |
| El claro de las armas               | `--armoury-*`                          |

Si tocas un acento, comprueba el contraste sobre los dos fondos: sobre el claro
tiene que quedar por encima de 4,5:1. Los actuales están entre 4,58 y 9,35.

---

## Mover un elemento del paisaje

Las posiciones de referencia están en `ANCHORS`, en `src/constants/scene.js`.
El punto de interés que va encima está en `SCENE_HOTSPOTS`, y normalmente se
define en relación al ancla:

```js
{ id: 'gear', section: 'skills', label: 'La herrería',
  x: ANCHORS.tentLeft.x + 4, y: ANCHORS.tentLeft.y + 4 }
```

Mueve el ancla y se mueven los dos. Recuerda que el lienzo es 1600×900 y que
los bordes se recortan: no dejes nada importante a menos de ~100 unidades del
borde.

---

## Ver cómo quedó, sin abrir el navegador

```bash
npx vite build --ssr scripts/render-scene-preview.jsx --outDir .tmp
node .tmp/render-scene-preview.js dark
node .tmp/render-scene-preview.js light
```

Salen dos SVG en `.preview/`. Igual con `render-armoury-preview` y
`render-forge-preview`.

Sirve para comprobar composición y colores. **No** sirve para comprobar
animaciones: el render estático dibuja el estado inicial.

---

## Comprobar que no rompiste nada

```bash
npm run lint          # errores de código
npx prettier --check "src/**/*.{js,jsx,css}"
npm run build         # que compile
```

Los tres tienen que pasar antes de dar algo por terminado.

---

## Cambiar el texto de la cabecera o los pies de escena

No están en `data/`, están escritos en los componentes:

| Texto                                       | Archivo                                                       |
| ------------------------------------------- | ------------------------------------------------------------- |
| "Explora la escena — cada elemento cuenta…" | `SceneStage.jsx`                                              |
| Rótulo y pista de las dos salas             | `ArmouryView.jsx` / `ForgeView.jsx` (se pasan a `RoomChrome`) |
| "Volver al campamento"                      | `RoomChrome.jsx`                                              |
| Nombre y rol de la cabecera                 | `data/profile.js`                                             |

---

## Añadir una sección nueva al campamento

Es la receta más larga. Cuatro pasos:

1. **Color.** Añade `--accent-loquesea` en los dos bloques de `globals.css`.
2. **Registro.** Añade la entrada en `SECTION_ACCENTS` (`constants/scene.js`)
   apuntando a `var(--accent-loquesea)`.
3. **Punto de interés.** Añade el objeto a `SCENE_HOTSPOTS` con su `id`,
   `section`, `label`, `hint` y coordenadas.
4. **Cuerpo del panel.** Escribe el componente y regístralo en el objeto
   `BODIES` de `ScenePanelBody.jsx`, con la misma clave que pusiste en
   `section`.

Si el elemento nuevo tiene que verse en el paisaje, además hay que dibujarlo —
normalmente en `SceneProps.jsx`.
