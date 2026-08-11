# Arquitectura

Dónde está cada cosa y cómo viaja un clic. Para consultar, no para leer de corrido.

---

## La idea en una frase

No hay páginas ni scroll. Hay **un paisaje**, y cada elemento del paisaje es un
botón que abre una sección. Tres elementos, además, cambian de escena entera.

---

## Las tres escenas

| Escena                | Componente    | Se entra por              | Se sale por                  |
| --------------------- | ------------- | ------------------------- | ---------------------------- |
| El campamento         | `SceneStage`  | pantalla inicial          | —                            |
| El claro de las armas | `ArmouryView` | el castillo               | botón "Volver al campamento" |
| La herrería           | `ForgeView`   | la tienda de la izquierda | botón "Volver al campamento" |

`SceneStage` es el jefe: guarda en qué escena estás (`view`) y devuelve una u
otra. Las otras dos no saben que existe; solo reciben un `onExit`.

---

## El recorrido de un clic

```
El usuario pulsa la hoguera
        │
        ▼
SceneHotspot          → llama a onSelect(hotspot, elemento)
        │
        ▼
SceneStage.handleSelect
        │
        ├─ ¿es 'castle'?  → enterTreasury()  → cambia a ArmouryView
        ├─ ¿es 'gear'?    → enterForge()     → cambia a ForgeView
        └─ cualquier otro → setActiveHotspot(hotspot)
                                   │
                                   ▼
                            ScenePanel        (el diálogo: foco, Escape, cierre)
                                   │
                                   ▼
                            ScenePanelBody    (elige el cuerpo según la sección)
                                   │
                                   ▼
                            AboutPanel / PhilosophyPanel / ...  → lee src/data/
```

El segundo argumento de `onSelect` es el elemento del DOM que se pulsó. Se
guarda para devolverle el foco cuando el panel se cierra.

---

## Los siete puntos del campamento

Definidos en `src/constants/scene.js`, en `SCENE_HOTSPOTS`.

| id         | Elemento      | Sección      | Qué hace                     |
| ---------- | ------------- | ------------ | ---------------------------- |
| `knight`   | El caballero  | `about`      | abre panel                   |
| `campfire` | La hoguera    | `philosophy` | abre panel                   |
| `gear`     | La herrería   | `skills`     | **cambia de escena**         |
| `castle`   | El castillo   | `projects`   | **cambia de escena**         |
| `camps`    | El campamento | `journey`    | abre panel                   |
| `sky`      | El cielo      | `future`     | abre panel                   |
| `banner`   | El estandarte | `contact`    | abre panel + llega el cuervo |

**Cuidado con los dos que cambian de escena.** `gear` y `castle` llevan un
campo `section`, pero no se usa para abrir nada: `handleSelect` los intercepta
antes. Su `section` solo sirve para elegir el color de acento. Si escribes un
panel para `skills` o para `projects`, no se mostrará nunca.

---

## Carpetas

```
src/
├── main.jsx               punto de entrada: monta SceneStage
│
├── components/scene/      19 archivos: el paisaje, las 3 vistas y los paneles
├── components/ui/          9 archivos: botón, tarjeta, chips, iconos, tema
│
├── data/                  ← EL CONTENIDO. Es lo único que se toca a diario
│
├── constants/scene.js     geometría del paisaje y el mapa elemento → sección
├── constants/armoury.js   dónde se clava cada arma
├── constants/layout.js    la media query del puntero fino
├── constants/motion.js    duraciones para motion/react
├── config/theme.js        clave de almacenamiento y tema por defecto
│
├── hooks/                 useTheme · useMediaQuery · useReducedMotion · useViewportSize
├── utils/                 cn (clases) · alpha (transparencia) · panelSide (lado del panel)
└── styles/globals.css     TODOS los colores, como variables
```

---

## El sistema de coordenadas

Todo el paisaje se dibuja sobre un lienzo fijo de **1600 × 900**
(`SCENE_WIDTH` / `SCENE_HEIGHT`). No importa el tamaño de la ventana: el SVG
usa `preserveAspectRatio="xMidYMid slice"`, que llena la pantalla recortando
los bordes.

**Consecuencia práctica:** nada importante puede ir cerca del borde, porque en
pantallas anchas se recorta arriba y abajo, y en pantallas altas se recorta a
los lados.

La ventana de un navegador **siempre** es más baja que 16:9 —barra de pestañas,
barra de direcciones—, así que la franja de abajo se pierde en todos los casos.
Zona segura por abajo, según la proporción de la ventana:

| Proporción                    | Última y visible |
| ----------------------------- | ---------------- |
| 16:9 sin recorte              | 900              |
| 16:9 con barras del navegador | ~855             |
| 16:10 / 4:3                   | 825–870          |
| 21:9                          | ~785             |

Por eso la placa con el nombre del proyecto tiene un tope (`PLATE_SAFE_BOTTOM`
en `SceneArmoury.jsx`): sin él, la del arma más adelantada acababa en y 869 y
no se veía al pasar el ratón.

Las posiciones de referencia están en `ANCHORS`:

| Ancla                    | x, y      |
| ------------------------ | --------- |
| `knight`                 | 560, 615  |
| `campfire`               | 745, 700  |
| `castle`                 | 1235, 330 |
| `tentLeft` (la herrería) | 250, 585  |
| `tentRight`              | 1010, 575 |
| `banner`                 | 1440, 640 |
| `moon`                   | 1006, 142 |

---

## Las capas

`SceneStage` apila cuatro `<svg>` superpuestos. El orden es el que crea la
sensación de profundidad:

| Capa | Contenido                                                | Parallax |
| ---- | -------------------------------------------------------- | -------- |
| 1    | cielo, sol/luna, estrellas, nubes                        | 6 px     |
| 2    | bosque, castillo                                         | 14 px    |
| 3    | hierba, tiendas, cuervo, hoguera, caballero, luciérnagas | 26 px    |
| 4    | los siete puntos de interés                              | —        |

El parallax mueve el `<div>` contenedor, no los grupos SVG de dentro. Es
deliberado: un `<div>` con `transform` va a la GPU, un `<g>` no.

---

## Los datos

Siete archivos en `src/data/`. Ningún componente tiene texto escrito dentro.

| Archivo       | Exporta                                                                           | Lo consume            |
| ------------- | --------------------------------------------------------------------------------- | --------------------- |
| `profile.js`  | `profile`                                                                         | cabecera de la escena |
| `about.js`    | `about`                                                                           | panel del caballero   |
| `skills.js`   | `skillCategories` (4), `currentlyLearning`, `exploring`, `artificialIntelligence` | la herrería           |
| `projects.js` | `projects` (2)                                                                    | el claro de las armas |
| `timeline.js` | `timeline`                                                                        | panel del campamento  |
| `future.js`   | `future`                                                                          | panel del cielo       |
| `social.js`   | `social`                                                                          | panel del estandarte  |

**Dos de ellos cambian el dibujo, no solo el texto:**

- cada objeto en `projects` planta un arma más en el claro;
- cada objeto en `skillCategories` cuelga un banco más en la herrería.

Las posiciones se recalculan solas en los dos casos.

---

## El tema

No es estado de React repartido por ahí. Es un dato con un solo dueño:

1. `index.html` lleva un script que aplica `data-theme` **antes** del primer
   pintado, para que no se vea el destello del tema equivocado.
2. `globals.css` define los mismos nombres de variable dos veces: en `@theme`
   (oscuro) y en `:root[data-theme='light']` (claro).
3. `useTheme` es un store fuera de React (`useSyncExternalStore`). Cualquier
   componente que lo llame ve el mismo valor.

Ningún componente pregunta qué tema hay puesto. Solo usa las variables.

---

## Verificar el dibujo sin navegador

`scripts/` tiene tres renderizadores que pintan cada escena a un SVG estático:

```bash
npx vite build --ssr scripts/render-scene-preview.jsx --outDir .tmp
node .tmp/render-scene-preview.js dark     # o light
```

Salen en `.preview/`. Leen los colores directamente de `globals.css`, así que
nunca mienten sobre la paleta.
