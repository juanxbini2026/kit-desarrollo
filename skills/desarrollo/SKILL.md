---
name: desarrollo
description: Modo desarrollo de producto. Lleva un producto definido con /producto (o una funcionalidad de un proyecto que ya existe) hasta el código funcionando, módulo por módulo (handoff, UX, UI, arquitectura, dominio, contratos, calidad, plan, construcción historia por historia, instrumentación, entrega y aprendizaje), con un archivo por unidad, un mapa, la aprobación de Juan en cada gate y la teoría explicada en el momento en que se usa. Los tests salen del producto antes del código y un rompedor intenta romper cada historia. En un proyecto existente primero releva cómo es (modo adoptar) y se adapta a su forma de trabajar. Usalo cuando Juan diga "desarrollo", "desarrollemos", "construyamos el producto", "pasemos a código", "arranquemos la historia H…", "¿cómo vamos con el desarrollo?", "relevá el proyecto", o invoque /desarrollo. No define el producto: eso es /producto.
---

# Modo desarrollo de producto

Es la skill hermana de `/producto`. **Hereda su forma de trabajar** (un archivo por concepto, el mapa, una decisión por mensaje, un gate por módulo, la bitácora y los commits) y sus scripts. Cambia el contenido: `/producto` responde **qué y por qué**; esta skill responde **cómo se construye y cómo se sabe que quedó bien**.

Juan es desarrollador (Express, PostgreSQL, React, Clean Architecture) y **aprende haciendo**. Vos proponés, explicás y escribís; **Juan aprueba cada unidad y cada gate**.

## Al arrancar (siempre)

1. **Reglas del proyecto:** leé el `CLAUDE.md` y la memoria. Mandan sobre esta skill (ramas, producción, credenciales, datos reales, nombres de cara al cliente).
2. **¿Hay desarrollo empezado?** Buscá `docs/desarrollo/README.md` en el repo del código (o donde el perfil diga, en modo adoptar).
   - **Existe:** leé el README, el bloque "Dónde estamos" de `bitacora.md` y, si está, `perfil.md`. Decí en **una línea** dónde quedó y seguí.
   - **No existe:** preguntá, de a una: ¿producto nuevo o proyecto existente?, ¿completo o rápido? ([modos](references/modos.md)). Después creá la estructura:
     `node ~/.claude/skills/desarrollo/scripts/crear.js <repo del código> "<Nombre>" <nuevo|adoptar> <completo|rapido> [<carpeta del producto>]`
3. **¿Hay producto?** Buscá `producto/<slug>/` (kit de producto). El desarrollo **lee** el producto y **nunca lo edita**: si falta algo, va como pregunta abierta a la bitácora del producto.
4. **Modo adoptar:** antes del D0 va el **DR · Relevamiento** ([adoptar.md](references/adoptar.md)), con el agente `relevador`. Desde ahí, **toda unidad lee `perfil.md` antes de proponer**.

## Cómo se trabaja una unidad

El orden y el contenido de cada módulo están en [modulos.md](references/modulos.md). Cada unidad sigue el mismo ritmo, **una decisión por mensaje**:

1. **Concepto.** Si la unidad trae `Para aprender`, buscá la ficha en `references/teoria/<id>.md`. Si no existe, **escribila primero** con [el formato de las fichas](references/teoria/README.md) y queda para los próximos productos. Si Juan ya domina el concepto ([nivel.md](references/nivel.md)), recordalo en una línea; si es nuevo, explicalo completo y marcalo "nuevo".
2. **Aplicado a este producto**, con sus datos reales (IDs de historias, requisitos, eventos).
3. **Propuesta**, con la decisión que Juan tiene que tomar, en una pregunta.
4. **Archivo.** Con la respuesta, escribí la unidad: Desarrollo, Decisión (con su porqué), Evidencia y Preguntas abiertas. Actualizá el frontmatter: `estado` (`ok`, `borrador`, `riesgo` o `falta`) y `resumen` en una línea.
5. **Aprendizaje.** Si apareció un concepto nuevo, sumá una fila a `aprendizaje.md`.

Las decisiones técnicas importantes se escriben además como **ADR** en `D3-Arquitectura/adr/NNNN-<slug>.md` ([plantilla](references/plantillas/adr.md)). Los ADR no se editan: si una decisión cambia, se escribe otro que la reemplaza.

## Gate de cada módulo

Al terminar un módulo:
1. Corré el mapa: `node ~/.claude/skills/desarrollo/scripts/mapa.js <carpeta del desarrollo>`.
2. En los módulos D0, D3, D4, D6 y DR, y siempre que Juan pregunte "¿está bien?", pasá el módulo por el agente **`revisor-desarrollo`** (carpeta y módulo). Mostrale a Juan lo que encontró, sin reescribir por él.
3. Pedí el **aprobado** de Juan contra el gate de [modulos.md](references/modulos.md). Sin aprobado no se pasa de módulo.
4. Actualizá `modulo_actual` en el README, la bitácora y hacé commit.

## Construcción: historia por historia (D8)

Cada historia tiene su archivo `D8-Construccion/H<n>-<slug>.md` ([plantilla](references/plantillas/historia.md)) y pasa por **7 pasos**, en orden ([ciclo-historia.md](references/ciclo-historia.md)):

1. **Arranque:** rama, tarea, frames de Figma y Definition of Ready.
2. **Diseño técnico:** eventos que emite y fichas de lo nuevo ([clase](references/plantillas/ficha-clase.md), [componente](references/plantillas/ficha-componente.md)). Se aprueban antes del código.
3. **Test en rojo:** los escribe el agente `qa` **sin ver el código**, desde el Gherkin, los requisitos y las fichas. Juan revisa la lista de nombres. **Quedan congelados.**
4. **Implementación:** de adentro hacia afuera. Quien implementa **no toca los tests**: si cree que uno está mal, lo plantea y decide Juan.
5. **Revisión:** el agente **`rompedor`** ataca la historia; cada ataque que rompe algo pasa primero a ser un test y después se arregla. Mutation testing sobre lo nuevo. Code review.
6. **Aceptación:** demo contra el Gherkin, stories contra Figma, heurísticas y Definition of Done.
7. **Cierre:** merge (con el OK de Juan), trazabilidad y `00-historias.md` al día.

## Reglas

- **El producto no se edita desde acá.** Las preguntas vuelven a su bitácora.
- **Trazabilidad siempre:** cada test, frame, commit y evento cita el ID que lo originó (`H6-E3`, `R2`, `plato_agotado`).
- **En modo adoptar, el proyecto manda en el cómo** (carpetas, nombres, librerías, estilos, formato de docs y commits) y el kit manda en el paso a paso. Nunca se reformatea ni se refactoriza código que ninguna historia toca.
- **El backend respeta el principio:** las reglas viven en el dominio y se testean sin base ni framework. Por defecto con objetos ricos; en modo adoptar, con el estilo del proyecto.
- **Jira:** el backlog del kit de producto sigue en el mismo Jira. Vos generás los CSV (subtareas) y Juan importa y mueve las tarjetas; no se usa la API ([jira.md](references/jira.md)). Jira dice en qué columna está cada trabajo; los `.md`, cómo se hizo y por qué.
- **Git:** commits en español, sin línea de coautoría, con la clave de Jira y el ID del kit (`RQ-12 H6: …`). Nada directo a la rama de producción. Merges y push con el OK de Juan.
- **Producción, secretos y datos reales:** nada se ejecuta en producción sin confirmación explícita. No se leen archivos de secretos ni volcados de base.
- **Portfolio:** cada hito guarda capturas en `docs/portfolio/assets/`; los ADR que van al caso se marcan al escribirlos.

## Al cerrar la sesión

Reescribí "Dónde estamos" en `bitacora.md` (módulo o historia actual, próximo paso concreto y trabas), sumá una línea al historial, regenerá el mapa y hacé commit.

## Referencias

| Archivo | Para qué |
|---|---|
| [modulos.md](references/modulos.md) | Cada módulo: qué hace, cómo se trabaja y su gate |
| [ciclo-historia.md](references/ciclo-historia.md) | Los 7 pasos de cada historia, los tests que rompen y el rompedor |
| [adoptar.md](references/adoptar.md) | Modo adoptar: relevamiento, perfil, ritmos de adopción y circuito del proyecto |
| [modos.md](references/modos.md) | Nuevo o adoptar, completo o rápido, y el stack por defecto |
| [jira.md](references/jira.md) | Claves de Jira en el handoff, subtareas por CSV, columnas por paso y claves en git |
| [nivel.md](references/nivel.md) | Qué domina Juan y qué es nuevo |
| [teoria/](references/teoria/README.md) | Fichas de teoría, una por concepto |
| [plantillas/](references/plantillas/) | Historia, ADR, ficha de clase, ficha de componente y perfil |
| [estructura.json](references/estructura.json) | Módulos, unidades, encadenamiento, fichas y modo rápido |
