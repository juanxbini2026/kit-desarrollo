# Módulos: qué hace cada uno, cómo se trabaja y su gate

Las unidades de cada módulo, su definición y su encadenamiento están en `estructura.json`. Acá va lo que la skill necesita para conducirlos. El **gate** es el checklist que Juan aprueba antes de pasar al módulo siguiente. Con el revisor (`revisor-desarrollo`) se revisan siempre DR, D0, D3, D4 y D6.

En **modo rápido** se trabajan solo las unidades sin `"rapido": false`. Nunca se recortan: la trazabilidad, los tests de aceptación, las stories de cada componente y los 7 pasos de cada historia.

---

## DR · Relevamiento (solo modo adoptar)
Ver [adoptar.md](adoptar.md). Lo hace el agente `relevador`, de solo lectura.

**Gate:** las 10 unidades completas · `perfil.md` y `perfil.json` escritos (una sección por repo) · archivos sensibles señalados, no leídos · el ADR-0000 de adopción aprobado por Juan, pieza por pieza.

## D0 · Handoff
**Entrada:** el producto (`producto/<slug>/`), sobre todo M5 (alcance y backlog), M6 (historias, Gherkin, requisitos, blueprint y preguntas abiertas) y M7 (eventos). En modo adoptar, también el perfil.
- **IDs estables:** cada historia (`H#`), cada escenario (`H#-E#`), cada requisito (`R#`) y cada evento tienen un ID. Si los escenarios del producto no tienen ID, se numeran en el orden en que aparecen y se anota.
- `handoff.json` guarda las listas de IDs, la clave de Jira de cada historia ([jira.md](jira.md)) y el commit del repo de producto del que salieron.
- **Huecos:** todo lo que falta para construir se escribe como pregunta abierta en la bitácora del producto, nunca se inventa.

**Gate:** todas las historias del alcance con ID y con al menos un escenario de error · cero preguntas bloqueantes sin respuesta · Definition of Ready escrita · `handoff.json` generado · si el proyecto usa Jira, cada historia con su clave.

## D1 · Experiencia (UX)
**Entrada:** el blueprint del M6 (FigJam), las historias y los actores.
- Se trabaja en Figma, en un archivo por producto con páginas `01 Flujos`, `02 Wireframes`, `03 Sistema de diseño`, `04 Pantallas` y `05 Prototipo`. Cada frame lleva el ID que muestra (`H4 · Carta · vacío`).
- **Plan de Figma:** con plan pago, Claude dibuja con el conector y Juan comenta. Con el plan gratuito, Juan dibuja o Claude arma los wireframes en HTML, y lee capturas.
- Los estados de vacío, carga y error salen de los escenarios borde del Gherkin, uno por uno.
- La revisión heurística usa las 10 heurísticas de Nielsen; la prueba con usuarios mide si completan la tarea, el tiempo y dónde dudan.

**Gate:** cada historia con su flujo · cada escenario borde con su estado dibujado · textos escritos para el usuario · (completo) heurísticas revisadas y prueba con usuarios hecha o con fecha.

## D2 · Interfaz (UI)
**Entrada:** los wireframes aprobados. En modo adoptar, los tokens implícitos del perfil.
- **Tokens primero**, como variables de Figma; después se generan al código (CSS o tema de Tailwind), nunca a mano.
- Cada componente de Figma tiene su componente de React **con el mismo nombre**, y sus variantes son props. El mapa queda en `componentes.md`.
- **Figma listo para código:** todo con auto layout, colores y textos solo desde variables, componentes con variantes, nombres iguales a los del código, frames con ID.

**Gate:** tokens definidos · componentes con todas sus variantes y estados · pantallas principales en alta fidelidad · checklist de Figma listo para código cumplido · (completo) accesibilidad contra el requisito correspondiente.

## D3 · Arquitectura
**Entrada:** los requisitos no funcionales (drivers) y el stack por defecto ([modos.md](modos.md)) o el real del perfil.
- Solo se escribe lo que cambia respecto del stack de partida, y cada cambio va en un ADR.
- **Frontend:** dónde vive cada tipo de estado (local, del servidor, global, en la URL, de formulario, derivado) y la regla de componente visual más hook con la lógica.
- **Backend:** capas de Clean Architecture, regla de dependencia (cada capa conoce solo a las de adentro), dónde se conectan las piezas.
- Herramientas por defecto que se confirman acá, con su ADR si cambian: eventos de métricas en una tabla propia de PostgreSQL, monitoreo con `/health` + monitor externo + logs, feature flags en una tabla propia, CI con GitHub Actions.

**Gate:** cada requisito no funcional atado a una decisión · ADRs escritos para todo lo que se aparta del stack · reglas de frontend y backend escritas · (completo) C4 niveles 1 y 2 y spikes de los riesgos técnicos.

## D4 · Dominio y datos
**Entrada:** las historias, el Gherkin y los eventos. En modo adoptar, el dominio existente y su estilo.
- **Los objetos antes que las tablas.** Tarjetas CRC (responsabilidades y colaboradores), recorridas en voz alta contra cada escenario: si ningún objeto se hace cargo de un paso, falta una tarjeta; si una aparece en todos, hay que partirla; si nunca se usa, sobra.
- **El principio:** las reglas viven en el dominio y se testean sin base ni framework. Por defecto con objetos ricos (`plato.agotar(...)`); en modo adoptar se respeta el estilo del proyecto (por ejemplo, funciones puras en servicios de dominio). Nunca reglas en el controlador o solo en el SQL.
- Entidad (identidad), value object (valor inmutable que se valida al crearse), agregado (lo que se guarda junto).
- Los eventos de dominio alimentan a la vez el tiempo real y las métricas.
- Las tablas se derivan de los objetos.

**Gate:** cada escenario recorrido con las tarjetas · cada invariante escrita y con su test previsto · tablas derivadas del dominio · (completo) roles, privacidad y eventos de dominio definidos.

## D5 · Contratos
**Entrada:** las historias, el dominio y los eventos del producto.
- Endpoints por historia con entrada, salida y permisos (OpenAPI generado, no escrito a mano).
- Los errores usan los mensajes exactos del Gherkin.
- El esquema de eventos fija nombre, campos y tipos de cada evento de métricas.

**Gate:** cada historia con sus endpoints · cada escenario de error con su código y su mensaje · (completo) esquema de eventos y comportamiento ante la caída de cada integración.

## D6 · Calidad
**Entrada:** Gherkin, requisitos, invariantes y contratos. Ver [ciclo-historia.md](ciclo-historia.md) para cómo se usan en cada historia.
- Pirámide: muchos unitarios, algunos de integración, pocos de punta a punta.
- **Tests que rompen:** los escribe quien no ve el código, antes del código. La lista de ataques del producto (límites, datos inválidos, permisos, tiempo, concurrencia, red, seguridad) se arma acá, con ejemplos del producto.
- Mutation testing con Stryker sobre el dominio y los casos de uso. Umbral por defecto: **80%** sobre el código nuevo.
- Pruebas de propiedades con fast-check para las invariantes.
- La cobertura no alcanza: el número que importa es el de mutación.

**Gate:** cada escenario con su test previsto (nombre con ID) · lista de ataques del producto · umbral de mutación fijado · Definition of Done escrita, que incluye ataques resueltos, mutación sobre el umbral, stories por componente, fichas por clase, eventos emitidos y trazabilidad al día.

## D7 · Plan de construcción
- **Esqueleto andante primero:** el recorrido mínimo de punta a punta, desplegado, con tests, Storybook configurado (estilos, providers como decorators y MSW) y CI. Es la versión `v0.1.0`.
- Cortes verticales: cada historia atraviesa todas las capas.
- Orden según dependencias del M5 y riesgo.
- Los cortes verticales van a Jira como subtareas de su historia, por CSV ([jira.md](jira.md)); si el proyecto no usa Jira, a `/tablero`. Hitos con demo y versión (`v0.x`), cada uno con capturas y un GIF en `docs/portfolio/assets/`.

**Gate:** esqueleto desplegado y en verde · orden de historias aprobado · (completo) hitos con fecha y tablero cargado.

## D8 · Construcción
Ver [ciclo-historia.md](ciclo-historia.md). `00-historias.md` es el índice con el estado de los 7 pasos de cada historia; cada historia tiene su archivo. La tarjeta de Jira acompaña: En curso, En revisión y Hecho ([jira.md](jira.md)).

**Gate:** todas las historias del alcance cerradas (paso 7) con la Definition of Done cumplida.

## D9 · Instrumentación
Cada evento se emite dentro de la historia que lo dispara (paso 4). Este módulo revisa lo transversal.

**Gate:** cada evento del esquema con la historia que lo emite (los que no tienen, son un hueco) · (completo) eventos verificados con sus campos y tablero de métricas con North Star, funnel y guardias.

## D10 · Entrega y operación
- Entornos con sus variables (nunca secretos en el repo).
- CI: tests (incluidos los de Storybook) y build en cada push; el Storybook se publica en cada versión.
- Feature flags para el piloto, monitoreo de los requisitos y las guardias, runbook de una página.
- Auditoría previa con los agentes `seguridad` y `auditor-externo` antes de abrir a usuarios.

**Gate:** despliegue reproducible · CI en verde · runbook escrito · (completo) flags, monitoreo con alertas y auditoría hecha.

## D11 · Aprendizaje
- Resultados reales contra los umbrales del producto (M3 y M7).
- Lo aprendido vuelve a la bitácora del producto.
- El caso de portfolio se arma desde lo que ya existe (problema, validación, qué entró y qué no, diseño, arquitectura, calidad, resultados y qué se aprendió), sin datos de clientes ni códigos internos.

**Gate:** resultados escritos · vuelta al producto hecha · caso de portfolio (al menos el README del repo).
