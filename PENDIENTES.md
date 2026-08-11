# Pendientes

Dónde me quedé y qué sigue. Actualiza este archivo antes de cerrar el editor:
son cinco minutos ahora que te ahorran media hora de releer código después.

Última actualización: **9 de agosto de 2026**

---

## Estado

El proyecto está **terminado y funcionando**. Lint, formato y build limpios.
Control de calidad hecho: accesibilidad, contraste en los dos temas, revisión
visual de las tres escenas.

Falta subirlo a GitHub.

---

## Lo siguiente

### Contenido — es lo que más falta

- [ ] **Añadir el geovisor a `src/data/projects.js`.** Ahora mismo el claro de
      las armas tiene una sola espada clavada, y el escenario está construido
      para cinco. Es la mejora más barata que queda: un objeto en el array y
      el arma aparece sola. Receta en `docs/RECETAS.md`.
- [ ] **Publicar los repositorios en GitHub.** El perfil enlazado desde el
      panel de contacto está vacío. El enlace funciona; lo que hay al otro
      lado, no.
- [ ] **Enlaces de los proyectos.** Los dos tienen `githubUrl: null`, así que
      el panel no muestra ningún botón. En cuanto publiques cada repositorio,
      pon la URL y el botón "Ver repositorio" aparece solo. Lo mismo con
      `demoUrl` si algún día hay demo. Si quieres explicar por qué todavía no
      hay enlace, escribe una frase en `githubNote`: se pinta debajo.

### Repositorio

- [ ] Primer commit y subida. Todo está en el _staging_ de git.

---

## Limitaciones conocidas

No son errores; son decisiones. Están explicadas en `docs/DECISIONES.md`.

| Limitación                                                              | Ficha |
| ----------------------------------------------------------------------- | ----- |
| Solo escritorio, sin diseño móvil                                       | 12    |
| Más de 5 proyectos: los extra van a una segunda fila más pequeña        | 9     |
| Más de ~6 categorías de skills: los bancos quedan muy juntos            | 9     |
| Ventanas de menos de 1164 px: el panel puede tapar lo que está centrado | 10    |
| Sin pruebas automatizadas                                               | —     |

---

## Ideas que no llegaron

Sin compromiso, por si algún día apetece:

- Que el caballero reaccione al elemento sobre el que está el ratón, no solo
  al que se abre.
- Sonido ambiente (fuego, viento) con un interruptor para silenciarlo.
- Una cuarta escena: la biblioteca, para la sección de trayectoria.
- Que el cuervo se vaya volando con un mensaje al pulsar el correo.

---

## Cómo retomar

```bash
npm install
npm run dev
```

Y lee, en este orden:

1. `README.md` — qué es esto
2. `docs/ARQUITECTURA.md` — dónde está cada cosa
3. `docs/RECETAS.md` — cómo tocarlo

`docs/DECISIONES.md` se consulta cuando vayas a cambiar algo y quieras saber
por qué está así. `docs-archive/` es material viejo de otra arquitectura: no lo
uses como referencia.
