# Jira en el desarrollo

El kit de producto deja el backlog en Jira: una épica por MVP y una historia por user story, importadas desde `producto/<slug>/jira/backlog.csv`. El desarrollo **sigue en ese mismo Jira**: no se arma otro tablero.

**Reglas que se heredan del kit de producto**
- Jira está **en prueba**: al cerrar el primer producto se decide si queda, se ajusta o se saca.
- **No se usa la API de Jira ni se piden credenciales.** Vos generás los CSV; Juan los importa y mueve las tarjetas.
- **Qué vive dónde:** Jira guarda **en qué columna está cada trabajo**; los `.md` de `docs/desarrollo/` guardan **cómo se hizo y por qué** (los 7 pasos, las fichas y los ataques). No se copia un lado en el otro.
- Si el proyecto no usa Jira, el tablero va a `/tablero` (unidad D7 · Tablero).

## D0 · Las claves de Jira en el handoff

Al importar, Jira le da una clave a cada historia (por ejemplo `RQ-12`). En el D0 se arma la correspondencia entre IDs del kit y claves de Jira:
1. Juan exporta las historias del proyecto desde Jira (**Filtros → Exportar → CSV**), o pega la lista de claves y títulos.
2. Se cruza por el `Summary` (por ejemplo `H6 · Sacar un plato`) y se anota en `handoff.json` (`"H6": { "jira": "RQ-12", … }`) y en la tabla de `D0-Handoff/02-inventario-ids.md`.
3. Una historia del alcance sin clave es un hueco: se importa antes de arrancar.

## D7 · Subtareas de cada historia

Los cortes verticales de cada historia se cargan como **subtareas** de su historia en Jira. Generá `docs/desarrollo/jira/subtareas-<hito>.csv`, en UTF-8, separado por comas y con comillas en los campos con comas o saltos de línea:

| Columna | Qué va |
|---|---|
| `Issue Type` | `Sub-task` (o `Subtarea`, según el idioma de Jira) |
| `Summary` | `H6 · Backend: Plato.agotar y caso de uso` |
| `Description` | Qué incluye el corte, los escenarios que cubre (`H6-E1`, `H6-E3`) y el link al archivo de la historia |
| `Parent` | La clave de la historia (`RQ-12`) |
| `Labels` | El hito (`v0.2`) |

Se importa igual que el backlog: **⋯ → Importar issues → CSV**, y en el mapeo `Parent` va al campo "Parent". La primera vez, explicalo en pasos cortos.

## D8 · La tarjeta acompaña los 7 pasos

| Paso de la historia | Columna de Jira |
|---|---|
| 1 · Arranque | **En curso** |
| 5 · Revisión | **En revisión** |
| 7 · Cierre (merge hecho) | **Hecho** |

Al llegar a cada uno de esos pasos, recordale a Juan en una línea que mueva la tarjeta. Si su tablero tiene otras columnas, se ajusta la tabla en el perfil o en el D7.

**La clave de Jira en git.** La rama y los commits llevan la clave, además del ID del kit:
- Rama: `RQ-12-h6-sacar-plato` (o la convención del proyecto con la clave adelante).
- Commit: `RQ-12 H6: Plato sabe agotarse y volver a la carta`.
- Así, si Juan conecta GitHub con Jira (app **GitHub for Jira**, se instala desde el Marketplace de Jira; lo hace él), cada tarjeta muestra sola sus ramas, commits y PRs. Sin la app, la clave igual sirve para buscar.

## D11 · Lo que Jira enseña

En la retro se miran los datos de Jira: cuánto tardó cada historia desde **En curso** hasta **Hecho** (tiempo de ciclo) y qué historias se trabaron. Van a la unidad Retro con su número.
