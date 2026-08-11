# Decisiones

Por qué el proyecto está así y no de otra forma. Una ficha por decisión.

Si vas a cambiar algo de aquí, lee primero la ficha: casi todas se tomaron
después de probar la alternativa y ver que no funcionaba.

---

## 1. El paisaje es la navegación

**Decisión.** No hay menú, ni barra, ni scroll. Cada elemento del dibujo abre
una sección.

**Por qué.** El portafolio se presentó en una competencia interna sobre uso de
IA. Una página con secciones y scroll es el resultado por defecto de pedirle un
portafolio a cualquier herramienta, así que no habría distinguido nada.

**Si lo cambias.** No queda proyecto. Todo lo demás —las tres escenas, los
paneles, el arte— existe para sostener esta idea.

---

## 2. El arte va en SVG dibujado a mano, no en imágenes

**Decisión.** Cada árbol, piedra y llama es un `<path>` generado por un
componente. No hay ni un PNG.

**Por qué.** Se adapta a cualquier resolución sin pesar, cambia de color con el
tema sin exportar dos versiones, y se puede animar por partes.

**Si lo cambias.** Perderías el cambio día/noche gratis: una imagen no se
repinta sola cuando cambian las variables CSS.

---

## 3. Se probó 3D con three.js y se retiró

**Decisión.** Hubo una versión en 3D — campamento en el valle y terraza del
castillo. Está borrada; `three` ya no es dependencia.

**Por qué.** La escena ilustrada resultó más bonita. El 3D costaba ~600 kB, un
bucle de render permanente y horas de encuadre de cámara, para verse peor.

**Si vuelves a intentarlo.** Recuerda que el problema no fue técnico sino de
resultado: funcionaba, pero era feo.

---

## 4. Los acentos de sección son variables CSS, no hex

**Decisión.** `SECTION_ACCENTS` guarda `var(--accent-about)`, no `#f5a524`.

**Por qué.** Los siete colores se eligieron sobre el fondo casi negro. Sobre el
fondo claro caían a 1,73:1 de contraste — el rótulo de cada panel era
prácticamente invisible. Ahora cada acento tiene variante clara y el peor caso
es 5,65:1.

**Si lo cambias.** No puedes volver a pegarle dos dígitos de transparencia al
final (`${accent}33`): sobre un `var()` eso no significa nada. Usa
`alpha(accent, 20)` de `src/utils/alpha.js`.

---

## 5. Detalle estático sí, animación no

**Decisión.** Cientos de matas de hierba dibujadas, una docena moviéndose.

**Por qué.** El SVG no le da capa de composición propia a cada nodo. Un
elemento quieto es casi gratis; uno animado obliga a repintar en el hilo
principal. Una versión anterior animaba ~477 elementos y se arrastraba.

**Si lo cambias.** Antes de animar algo nuevo, quita otra cosa.

---

## 6. El parallax mueve `<div>`, no grupos SVG

**Decisión.** Cada capa del paisaje es un `<div>` con su propio `<svg>` dentro.
El `transform` va en el `<div>`.

**Por qué.** Un `<div>` con `transform` sube a la GPU; un `<g>` con `transform`
no. Con los grupos, mover el ratón repintaba el paisaje completo.

**Si lo cambias.** También el ratón está limitado a un cuadro por frame con
`requestAnimationFrame`; sin eso se disparan decenas de eventos por segundo.

---

## 7. `role="img"` va sobre las capas pintadas, no sobre la página

**Decisión.** El contenedor de la escena no lleva rol. Lo lleva un `<div>`
interno que solo envuelve el dibujo.

**Por qué.** `role="img"` convierte en decorativo **todo** lo que hay dentro.
Cuando estaba en el contenedor, un lector de pantalla no encontraba ni el
título, ni el conmutador de tema, ni los siete botones.

**Si lo cambias.** Es de las cosas que no dan ningún síntoma visible y rompen
la página entera para quien no ve.

---

## 8. El panel se ata al `id`, no al objeto

**Decisión.** El efecto de `ScenePanel` depende de `hotspot?.id`, y `onClose`
se guarda en una `ref`.

**Por qué.** Las vistas construyen su `hotspot` y su `onClose` nuevos en cada
render. Con ellos como dependencias, el efecto se rearmaba cada vez que movías
el ratón sobre la escena, y devolvía el foco al título a media navegación por
teclado.

**Si lo cambias.** Volverás a ese bug, y solo se nota navegando con Tab.

---

## 9. Las posiciones se calculan, no se escriben a mano

**Decisión.** Los bancos de la herrería y las armas del claro reciben su
posición de una función, no de una lista fija.

**Por qué.** Con la lista fija, el cuarto banco se metía dentro de la ventana y
el sexto proyecto habría caído en el hoyo del primero.

**Si lo cambias.** Los límites de la pared están en `WALL_FROM` / `WALL_TO` de
`SceneForge.jsx`. Si mueves el arco, mueve también `WALL_TO`.

---

## 10. El lado del panel se calcula en píxeles de pantalla

**Decisión.** `panelSide()` (`src/utils/panelSide.js`) traduce la x del lienzo a
la x real de la pantalla y elige el lado que deja libre el elemento.

**Por qué.** La regla anterior era `x < 800 ? derecha : izquierda`: comparaba
coordenadas del lienzo contra su punto medio, sin mirar ni el tamaño de la
ventana ni el ancho del panel. Cualquier elemento cerca del centro quedaba
debajo de su propio panel.

**Si lo cambias.** Comprobado para los diez sitios del claro y los siete puntos
del campamento. Por debajo de **1164 px de ancho** no hay solución: el panel
mide 608 px y un elemento centrado no cabe al lado en ninguna de las dos
opciones. `PANEL_WIDTH` tiene que seguir a `max-w-xl` si cambias el ancho del
panel.

---

## 11. El tema se aplica antes de que React arranque

**Decisión.** Un script en `index.html` pone `data-theme` en el `<html>` de
forma síncrona.

**Por qué.** Si esperas a React, se ve un destello del tema oscuro antes de
cambiar al claro.

**Si lo cambias.** La clave `'portfolio-appearance'` está escrita dos veces a
propósito: en `index.html` y en `src/config/theme.js`. El HTML no puede
importar del módulo. Si cambia, cámbiala en los dos sitios.

---

## 12. Solo escritorio

**Decisión.** No hay diseño móvil y se quitó la barra de navegación táctil.

**Por qué.** Decisión explícita para la competencia. Mantener dos composiciones
del paisaje habría duplicado el trabajo de arte.

**Si lo cambias.** No es cuestión de media queries: el lienzo de 1600×900 en
vertical recorta el 60 % del ancho. Haría falta otra composición.

---

## 13. Ningún texto vive dentro de un componente

**Decisión.** Todo el contenido está en `src/data/`.

**Por qué.** Actualizar el portafolio no debería obligar a abrir un componente
de dibujo de 700 líneas.

**Si lo cambias.** Cada texto que escribas dentro de un componente deja de
estar en `data/`, y a partir de ahí ya no sabes dónde buscar cuando quieras
actualizar algo. Las únicas excepciones actuales están listadas en
`docs/RECETAS.md`.

---

## Lo que se descartó por el camino

| Se probó                            | Por qué se fue                                                                      |
| ----------------------------------- | ----------------------------------------------------------------------------------- |
| Página con scroll y secciones       | Ficha 1                                                                             |
| Mundo 3D con three.js               | Ficha 3                                                                             |
| Sala del tesoro cerrada             | Interior sin ninguna abertura al exterior; quedaba oscuro y sin referencia de fuera |
| Cofres por proyecto                 | Un cofre cerrado se ve igual para cualquier proyecto; un arma distinta, no          |
| Un solo panel para las 4 categorías | Los cuatro bancos de la herrería abrían el mismo contenido                          |
| Formulario de contacto              | Requería servidor de correo para algo que resuelve un enlace `mailto:`              |
| Cursor personalizado                | No aportaba información y tapaba parte del dibujo                                   |
