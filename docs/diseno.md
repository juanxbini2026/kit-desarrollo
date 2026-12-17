# Kit de desarrollo — diseño (borrador)

_Empezado el 2026-12-17. Es el diseño: la skill, el agente y los scripts se construyen a partir de acá._

**Idea**: tomar lo que deja el kit de producto (`producto/<slug>/`) y llevarlo a código funcionando, módulo por módulo, con un gate y la aprobación de Juan en cada uno. El kit de producto responde **qué y por qué**; este responde **cómo, y cómo sé que quedó bien**.

**Hilo conductor: la trazabilidad.** Los IDs del producto (historias H#, escenarios, requisitos R#, eventos) atraviesan todo: cada test, tarea, commit y evento cita el ID que lo originó. El mapa muestra la cadena historia → escenario → test → código → evento.

**Regla de propiedad.** Este kit **lee** el producto y nunca lo edita. Si al construir falta algo, va como pregunta abierta a la bitácora del producto.

## Stack por defecto

_Decidido el 2026-12-17._

| Pieza | Elección | Por qué |
|---|---|---|
| Backend | **Express** (Node) con Clean Architecture y POO | Es lo que Juan domina (Turnos 2.0) y donde el método «Del producto a los objetos» encaja natural |
| Frontend | **React + Vite**, con Storybook | El método «De Figma a React» y Storybook con el builder de Vite |
| Base de datos | **PostgreSQL** | La de Turnos 2.0 |
| Hosting | **Railway**, en **un solo servicio**: Express sirve la API y el build de React | Un despliegue, un dominio y sin CORS |
| Automatizaciones | **n8n**, como otro servicio del mismo proyecto de Railway | Para lo que no es parte del producto: avisos, integraciones y reportes |

**Estructura del repo**

```
<producto>-app/
  server/   Express: dominio, casos de uso, adaptadores e infraestructura
  web/      React + Vite + Storybook
  docs/desarrollo/
```

Express sirve `web/dist` como archivos estáticos y devuelve `index.html` para toda ruta que no sea de la API. En Railway, `npm run build` compila el frontend y después arranca Express.

**Cuándo se sale del stack** (se decide en el D3, con un ADR):
- **Next.js**: solo si el producto necesita SEO o renderizado en el servidor (una web pública que tiene que aparecer en Google). El dominio y los casos de uso son los mismos; cambian los adaptadores.
- **Vercel**: para un proyecto que use Next.js o que sea solo frontend.
- **Servicios separados** (API y web aparte): si el frontend y el backend escalan o se despliegan a ritmos muy distintos.

## Dos profundidades: completo y rápido

_Decidido el 2026-12-17._ Igual que en el kit de producto. El **modo rápido** es para clientes chicos y funcionalidades acotadas: mismos módulos y mismo orden, pero con menos unidades y una página por módulo. Se elige en el D0 y se puede pasar a completo en cualquier momento.

| Módulo | Completo | Rápido |
|---|---|---|
| D0 · Handoff | Las 4 unidades | Huecos y Definition of Ready |
| D1 · Experiencia | Las 7 unidades | Flujos, wireframes con sus estados y textos |
| D2 · Interfaz | Las 6 unidades | Tokens y componentes; pantallas solo las principales. Sin prototipo |
| D3 · Arquitectura | Las 7 unidades | Stack por defecto y ADRs solo de lo que cambia |
| D4 · Dominio y datos | Las 8 unidades | Tarjetas CRC, entidades e invariantes, y persistencia |
| D5 · Contratos | Las 5 unidades | API y errores |
| D6 · Calidad | Las 9 unidades | Tests de aceptación, ataques, stories y Definition of Done. Mutation testing solo sobre el dominio |
| D7 · Plan | Las 5 unidades | Esqueleto andante y orden |
| D8 · Construcción | Los 7 pasos por historia | Los mismos 7 pasos: no se recortan |
| D9 · Instrumentación | Las 3 unidades | Solo los eventos que miden el éxito acordado con el cliente |
| D10 · Entrega | Las 6 unidades | Entornos, CI/CD y un runbook de una página |
| D11 · Aprendizaje | Las 7 unidades | Resultados, vuelta al producto y el caso de portfolio en versión corta (README) |

Lo que **nunca** se recorta: la trazabilidad, los tests de aceptación, las stories de cada componente y los 7 pasos de cada historia.

## Proyectos que ya existen: modo adoptar

_Agregado el 2026-12-17._ El kit tiene que servir también en un proyecto con historia, como Turnos 2.0: con su arquitectura, sus estilos, sus componentes, sus convenciones y hasta sus propios agentes. Se entra en **modo adoptar**, con la misma regla que `/iniciar`: **lo que existe manda**.

**La regla de fondo: el proyecto manda en el cómo; el kit manda en el paso a paso.**
- **Del proyecto se respeta** todo lo que define cómo se escribe: carpetas, nombres, librerías, estilos, componentes, patrones, formato de commits y ramas, dónde vive la documentación.
- **Del kit no se negocia** el método: trazabilidad, historia por historia con sus 7 pasos, test en rojo escrito por quien no ve el código, rompedor, fichas de diseño técnico, gates y aprobación de Juan.
- Si algo del proyecto choca con el método (por ejemplo, no hay tests), no se fuerza: se decide con un ADR si se adopta ya, al tocar o nunca.

### DR · Relevamiento — ¿Cómo es este proyecto hoy?

Un módulo que solo existe en modo adoptar y va **antes del D0**. Es de solo lectura: describe, no juzga ni cambia nada. Lo hace un agente nuevo, `relevador`, apoyado en scripts que sacan lo mecánico (dependencias, árbol de carpetas, rutas, migraciones, regla de dependencia, colores y tipografías usados en el CSS, estilo de los commits). **Empieza siempre por el `CLAUDE.md` del proyecto**: en la prueba resolvió más de la mitad del relevamiento.

_Validado con una prueba sobre Turnos 2.0 el 17/12/2026: las unidades 2, 9 y las reglas de abajo salen de esa prueba._

| # | Unidad | Qué releva | Para qué lo usa el kit |
|---|---|---|---|
| 1 | Inventario técnico | **Cada repo** con su stack y versiones, sus scripts y cómo se levanta, se testea y se despliega (puede haber varios repos y despliegues separados) | D3 · se parte de lo real, no del stack por defecto |
| 2 | Trabajo en curso | Ramas abiertas y congeladas, worktrees, tramos con bitácora, entregas cercanas | Qué no se toca y cuándo conviene adoptar |
| 3 | Arquitectura real | Capas, carpetas, cómo viaja un pedido de punta a punta, si se cumple la regla de dependencia y dónde se conectan las piezas. Diagrama C4 generado | D3 · las fichas y la implementación siguen esta forma |
| 4 | Convenciones | Nombres, estilo de código, idioma del código y de los comentarios, formato de commits, ramas, PRs, dónde van los docs | Todo lo que el kit escribe usa estas convenciones |
| 5 | Dominio existente | Entidades, tablas, reglas ya implementadas, su vocabulario y **el estilo del dominio**: objetos con comportamiento, o datos más servicios de dominio con funciones puras | D4 · lo nuevo sigue el estilo del proyecto (ver «Del producto a los objetos») |
| 6 | Interfaz existente | Componentes, librería de UI, forma de escribir estilos, **tokens implícitos** (los colores, tipografías y espaciados que se repiten), cómo se piden los datos | D2 · los diseños nuevos se parecen a lo que ya hay |
| 7 | Calidad existente | Tests y frameworks, cuántos hay, cuáles fallan desde antes, CI y **las prácticas que ya existen** (por ejemplo, casos de prueba escritos desde la spec) | D6 · se parte de lo que hay |
| 8 | Herramientas de Claude y circuito de trabajo | `CLAUDE.md`, skills, agentes, hooks y memoria, y sobre todo **el circuito con el que el proyecto lleva una funcionalidad** de la idea al merge | El kit se mete dentro de ese circuito (ver abajo) |
| 9 | Producto existente | Si hay productos definidos con el kit de producto, specs o planes por funcionalidad | D0 · el handoff parte de ahí |
| 10 | Brecha y plan de adopción | Pieza por pieza del kit: ¿ya existe y se conserva?, ¿se adopta ya, al tocar o nunca? | Queda como el **ADR-0000 · Adopción del kit** |

**Mediciones con permiso.** La cobertura y la mutación inicial no entran en el relevamiento, porque exigen instalar herramientas o levantar una base de test, y eso ya no es solo lectura. Son un paso aparte y opcional: el relevador dice qué hace falta instalar o correr, y Juan aprueba antes.

**Archivos sensibles.** El relevador **no abre** archivos de secretos, tokens, `.env`, volcados de base de datos ni backups. Solo los **señala** en el perfil (dónde están y si quedan fuera de git), para que Juan decida.

**Lo que deja:** `perfil.md` (para leer) y `perfil.json` (para la skill), con una sección por repo si hay varios. **Toda unidad del kit lee el perfil antes de proponer**: así una ficha de componente usa la librería de UI del proyecto, un caso de uso sigue la forma de los que ya existen y un commit respeta el formato del repo.

**El perfil se mantiene vivo.** Se vuelve a relevar al empezar una etapa grande o cuando el código se aleja de lo que dice (por ejemplo, entró una librería nueva). El relevador muestra la diferencia y Juan aprueba.

### Adopción gradual: nunca una reescritura

| Ritmo | Qué entra | Ejemplo |
|---|---|---|
| **Ya existe: se conserva** | Lo que el proyecto ya hace y cumple el propósito de una pieza del kit. Se usa **con su nombre y su formato**, no se duplica | Un proyecto que ya escribe sus casos de prueba desde la spec sin mirar el código: esa es su versión del «test en rojo» |
| **Ya** | Lo que falta, para todo lo nuevo | El rompedor y el mutation testing sobre el código nuevo |
| **Al tocar** | Lo que el kit pide sobre código existente, solo donde una historia lo toca (la regla del boy scout: dejarlo un poco mejor de lo que estaba) | Un componente que se modifica suma sus stories; los tokens implícitos pasan al tema con la primera pantalla nueva |
| **Nunca, o por decisión** | Lo que no conviene cambiar | Una librería de datos propia que funciona, un despliegue en dos servicios, la forma de conectar las piezas |

Reglas:
- **No se reformatea ni se refactoriza** código que ninguna historia toca.
- **Las convenciones del proyecto ganan** sobre las del kit. Los docs del kit se escriben **en el lugar y con el formato** donde el proyecto ya guarda los suyos (por ejemplo, spec, plan y casos de QA por funcionalidad); `docs/desarrollo/` solo se crea para lo que no tiene lugar.
- **Lo que está en curso no se toca**: ramas congeladas, tramos a mitad de camino y worktrees quedan como están.
- **Los umbrales aplican al código nuevo.** La línea de base (si se midió) muestra cómo mejora el resto con el tiempo, y es material de portfolio.
- **El momento importa**: si el proyecto tiene una entrega cerca, se adopta lo mínimo ahora y el resto después.

### El kit se mete dentro del circuito del proyecto

Si el proyecto ya tiene su circuito para llevar una funcionalidad de la idea al merge (skills propias, agentes, planes con bitácora), el kit **no corre al lado: se mete adentro**.
1. **Se mapean los 7 pasos** de la historia sobre el circuito existente: qué skill o agente del proyecto ya cubre cada paso.
2. **Lo que falta se suma como un paso más dentro de esas skills**, no como una skill paralela. Por ejemplo, el rompedor entra después de los tests del proyecto y antes de su code review.
3. **Los agentes del proyecto hacen el trabajo**, porque conocen el código. El kit les pasa los pasos y las fichas, y solo suma los agentes que no tienen equivalente (`rompedor`, `revisor-desarrollo`).
4. Modificar una skill del proyecto es un cambio en el proyecto: **se propone y Juan lo aprueba**, como cualquier otro.

El mapa de equivalencias (paso del kit → pieza del proyecto) queda en el perfil.

### Producto en un proyecto existente

Si el proyecto ya tiene productos definidos con el kit de producto, o specs por funcionalidad, el handoff parte de ahí (unidad 9). Si no, no hace falta definir el producto entero: cada funcionalidad nueva pasa por `/producto` en modo **funcionalidad** y en modo rápido. Eso alcanza para el handoff de esa funcionalidad.

### Herramientas que ya existen y se reusan
- **`panel-componentes`**: ya cataloga los componentes de un proyecto React con su ficha y un mock visual. Alimenta la unidad 6.
- **`panel-agentes`**: ya inventaría agentes, skills y configuración de Claude. Alimenta la unidad 8.
- **`Explore`**: búsquedas amplias de solo lectura cuando el proyecto es grande.
- **`auditor-externo`**: no releva, juzga. Puede usarse después del relevamiento para una opinión independiente de la arquitectura.

## Módulos y unidades

Cada módulo es una carpeta y cada unidad es un archivo, con el mismo formato del kit de producto. Los niveles van de arriba hacia abajo: cada unidad sale de la anterior.

### D0 · Handoff — ¿Está listo para construirse?
Empieza preguntando si el proyecto es **nuevo** o **existente**. Si es existente, antes va el DR · Relevamiento (ver «Proyectos que ya existen»).

| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Lectura técnica | El producto en una página, mirado por quien lo va a construir: qué, para quién, qué entra en el MVP | M1 · línea, M5 · must, M6 · alcance |
| 2 | Inventario de IDs | Historias, escenarios, R# y eventos con un ID estable. Se genera `handoff.json` | M6 · historias y Gherkin, M7 · eventos |
| 3 | Huecos | Lo que falta definir para poder construir; vuelve al producto como pregunta | M6 · preguntas abiertas |
| 4 | Definition of Ready | Checklist para que una historia pueda arrancar | — |

### D1 · Experiencia (UX) — ¿Cómo recorre cada persona el producto?
Se hace en Figma **antes de desarrollar**. Parte del blueprint del M6 (que ya está en FigJam) y termina en wireframes validados. Cada frame cita la historia y el escenario que muestra (`H4 · Carta · vacío`): es la trazabilidad, ahora en el diseño.
| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Flujos | El recorrido de cada actor, paso por paso, por historia | M6 · blueprint, historias |
| 2 | Mapa de pantallas | Qué pantallas hay, cómo se llega a cada una y quién las ve | M1 · actores, M6 · historias |
| 3 | Wireframes | Baja fidelidad, en gris: estructura y contenido, sin estilo | M6 · historias |
| 4 | Estados | Cada pantalla con sus estados de vacío, carga y error, uno por escenario borde | M6 · Gherkin (bordes) |
| 5 | Textos de la interfaz | Botones, avisos y mensajes de error escritos para el usuario, no para el programador | M6 · Gherkin (los mensajes) |
| 6 | Revisión heurística | Los wireframes revisados contra las 10 heurísticas de usabilidad de Nielsen, antes de mostrarlos a nadie | — |
| 7 | Prueba con usuarios | Un test corto sobre el prototipo: ¿completan la tarea?, ¿en cuánto tiempo?, ¿dónde dudan? | M3 · supuesto riesgoso (en resto-qr, mayores de 50) |

### D2 · Interfaz (UI) — ¿Cómo se ve y con qué piezas se arma?
Puede avanzar en paralelo con la arquitectura y los datos (D3 y D4). Lo que sale de acá llega al código por el camino de la sección «De Figma a React».

| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Tokens | Color, tipografía, espaciado y radios, como variables de Figma; después pasan al código. En un proyecto existente salen al revés: de los tokens implícitos que encontró el relevamiento | Identidad del producto, DR · interfaz existente |
| 2 | Componentes | Botones, tarjetas, campos y avisos, con sus variantes y estados. En el código, cada uno nace con sus stories en Storybook | D1 · wireframes |
| 3 | Pantallas | Alta fidelidad, mobile first donde el usuario está en el celular | D1 · wireframes |
| 4 | Prototipo | Navegable, para la demo al cliente y para la prueba con usuarios | — |
| 5 | Accesibilidad | Contraste, tamaño de texto y áreas táctiles, controladas contra los R# | R# de accesibilidad |
| 6 | Entrega a desarrollo | Checklist de «Figma listo para código», assets y el mapa de componentes Figma ↔ React | — |

**Dos caminos según el plan de Figma** (verificado el 17/12/2026; los límites cambian, revisarlos en la documentación de Figma al empezar)

| | Estándar (Figma gratis, Starter) | Pago (Professional con asiento Full o Dev) |
|---|---|---|
| Conector de Figma para Claude | Muy pocas llamadas por mes: no alcanza para trabajar | Unas 200 llamadas por día: alcanza para dibujar y leer |
| Quién dibuja | Juan dibuja en Figma, o Claude arma los wireframes en HTML o React y Juan los pasa a Figma si quiere | Claude dibuja con el conector y Juan corrige y comenta |
| Cómo lee Claude el diseño | Desde capturas que exporta Juan (PNG por frame) y la lista de tokens escrita a mano | Directo del frame: estructura, variables y captura |
| Dev Mode (medidas, specs y assets) | No | Sí |
| Mapa de componentes | `componentes.md` escrito a mano: componente de Figma → archivo React | El mismo `componentes.md`, que Claude mantiene leyendo Figma |
| Code Connect oficial | No | No: pide el plan Organization. Para un freelance alcanza con `componentes.md` |

El D0 pregunta qué plan hay y el kit sigue el camino que corresponde. Las unidades son las mismas; cambia quién dibuja y cómo se lee el diseño.

**Cómo se trabaja en Figma**
- **Un archivo por producto**, con una página por etapa: `01 Flujos` (con link al FigJam del blueprint), `02 Wireframes`, `03 Sistema de diseño`, `04 Pantallas` y `05 Prototipo`.
- **Claude arma y Juan decide.** Con el conector de Figma, Claude dibuja los flujos, wireframes, tokens y pantallas a partir de los archivos del producto. Juan revisa y deja comentarios en Figma; Claude los lee y los resuelve. Cada unidad se aprueba igual que en el kit de producto.
- **El archivo de cada unidad** (`D1-Experiencia/03-wireframes.md`) guarda la decisión, el porqué y el link al frame. Figma tiene el dibujo; el repo tiene el porqué.
- **En la construcción (D8)**, el paso de arranque de cada historia trae sus frames. La implementación lee el diseño desde Figma, y la aceptación compara una captura de la pantalla construida contra el frame.

### D3 · Arquitectura — ¿Con qué y cómo se arma?
| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Drivers | Lo que condiciona la arquitectura: los R#, el presupuesto, el equipo y los plazos | M6 · no funcionales, M5 · estimación |
| 2 | Stack | Se parte del stack por defecto (ver «Stack por defecto») y se anota solo lo que cambia para este producto, con su ADR | — |
| 3 | Contexto y contenedores | Diagrama C4 en sus niveles 1 y 2: el sistema, sus usuarios, sus partes y los servicios externos | M1 · actores |
| 4 | ADRs | Una decisión por archivo: contexto, opciones, decisión y consecuencias. Cada una atada a un R# | M6 · no funcionales |
| 5 | Spikes | Riesgos técnicos que se prueban antes de comprometerse, con su umbral | M1 · riesgos técnicos |
| 6 | Arquitectura del frontend | Las reglas para todos los componentes: dónde vive cada tipo de estado y con qué herramienta, cómo se separa la vista de la lógica y cómo se organizan las carpetas. Ver «Lo que Figma no dibuja» | M6 · no funcionales |
| 7 | Arquitectura del backend | Las capas de Clean Architecture, la regla de dependencia, las carpetas y cómo se conectan las piezas (inyección de dependencias). Ver «Del producto a los objetos» | M6 · no funcionales |

### D4 · Dominio y datos — ¿Qué objetos hay, qué reglas cumplen y qué se guarda?
Es el corazón del backend: se diseñan **los objetos antes que las tablas**. Ver «Del producto a los objetos».

| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Lenguaje del dominio | Las palabras del producto y su nombre en el código: el mismo nombre en la charla, en las clases y en las tablas | Glosario, M6 · historias |
| 2 | Tarjetas CRC | Cada objeto candidato con su **responsabilidad** y sus **colaboradores**, en una tarjeta. Sirve para descubrir los objetos antes de escribir código | M6 · historias |
| 3 | Entidades y value objects | Las clases del dominio: cuáles tienen identidad (entidades), cuáles son valores sin identidad (value objects) y cuáles se guardan juntas (agregados). Diagrama de clases | M6 · historias |
| 4 | Invariantes y estados | Las reglas que un objeto nunca deja romper y su ciclo de vida (plato disponible → agotado → reactivado) | M6 · Gherkin, blueprint |
| 5 | Eventos de dominio | Lo que pasa y a alguien le interesa (`PlatoAgotado`): de ahí salen el tiempo real y el tracking | M7 · eventos, R# de tiempo real |
| 6 | Modelo de persistencia | Las tablas y el diagrama ERD, derivados de los objetos, y cómo se pasa de una fila a un objeto | — |
| 7 | Roles y permisos | Quién puede hacer qué | M1 · actores, M6 · historias |
| 8 | Privacidad y retención | Qué no se guarda, qué se anonimiza y cuánto tiempo se conserva | M4 · boundaries, R# de privacidad |

### D5 · Contratos — ¿Cómo se hablan las partes?
| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | API | Endpoints por historia: entrada, salida y permisos (OpenAPI) | M6 · historias |
| 2 | Tiempo real | Mensajes push, WebSocket o SSE, si un R# lo pide | R# de tiempo real |
| 3 | Errores y validaciones | Códigos de error y los mensajes que ve el usuario, tal como los escribe el Gherkin | M6 · Gherkin (casos de error) |
| 4 | Esquema de eventos | Nombre, campos y tipos de cada evento de tracking | M7 · eventos |
| 5 | Integraciones | Servicios externos: qué se usa, límites y qué pasa si se caen | M1 · terceros |

### D6 · Calidad — ¿Cómo sé que funciona?
Los tests tienen que **intentar romper el código**, no confirmar lo que ya hace. Ver «Tests que intentan romper».

| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Estrategia de tests | Qué se prueba en cada nivel (unitario, integración, e2e) | — |
| 2 | Tests de aceptación | Cada escenario Gherkin se convierte en un test | M6 · Gherkin |
| 3 | Tests no funcionales | Cada R# se convierte en una prueba con su número: rendimiento, accesibilidad, seguridad | M6 · no funcionales |
| 4 | Tests de componentes | Las stories de Storybook como tests: de interacción, de accesibilidad y visuales | D2 · componentes, M6 · Gherkin |
| 5 | Ataques | La lista de ataques del rompedor para este producto: valores límite, datos inválidos, permisos, tiempo, concurrencia, red y seguridad, aplicada a sus reglas | M6 · Gherkin, R#, D4 · invariantes |
| 6 | Pruebas de propiedades | Las reglas del dominio que se prueban con cientos de datos al azar (property-based testing) | D4 · invariantes |
| 7 | Mutation testing | La herramienta (Stryker), dónde se corre y el umbral mínimo de mutantes detectados | — |
| 8 | Datos de prueba | Seeds y fixtures, con casos de vacío, error y carga | M6 · Gherkin (bordes) |
| 9 | Definition of Done | Checklist para dar una historia por terminada: tests en verde, ataques del rompedor resueltos, mutation testing sobre el umbral, cada componente con sus stories, cada clase con su ficha, eventos emitidos y trazabilidad al día | — |

### D7 · Plan de construcción — ¿En qué orden y en qué pedazos?
| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Esqueleto andante | El recorrido mínimo de punta a punta, desplegado, antes de cualquier funcionalidad. Incluye las herramientas: tests, Storybook configurado y CI | — |
| 2 | Cortes verticales | Cada historia partida en tareas que atraviesan todas las capas | M6 · historias |
| 3 | Orden | Secuencia según las dependencias y el riesgo | M5 · dependencias, roadmap |
| 4 | Hitos | Iteraciones que terminan en una demo. Cada hito guarda su evidencia para el portfolio (capturas y un GIF corto) | M5 · roadmap |
| 5 | Tablero | Las tareas a `/tablero` o a Jira (CSV) | M5 · backlog |

### D8 · Construcción — el ciclo de cada historia
**Decidido (17/12): un archivo por historia** (`D8-Construccion/H4-carta-comensal.md`), con los 7 pasos como secciones y un estado por paso. Es lo más práctico: una historia se abre, se trabaja y se cierra en un solo lugar, y el mapa muestra el avance por historia. Cada archivo trae también **los conceptos nuevos que aparecen en esa historia** (por ejemplo, SSE en la historia de disponibilidad en tiempo real).

| # | Paso (sección del archivo) | Qué es |
|---|---|---|
| 1 | Arranque | Rama, tarea en el tablero, links a los frames de Figma de la historia y chequeo de la Definition of Ready |
| 2 | Diseño técnico | Los eventos de tracking que emite la historia y las fichas de lo nuevo: casos de uso y clases del backend (ver «Del producto a los objetos») y componentes y hooks del frontend (ver «Lo que Figma no dibuja»), aprobadas antes de escribir código |
| 3 | Test en rojo | El agente `qa` escribe los tests desde el Gherkin, los R# y las fichas, **sin ver código**. Juan revisa la lista de nombres en castellano («¿qué caso falta?»). Los tests quedan **congelados** y en rojo |
| 4 | Implementación | De adentro hacia afuera, con los agentes constructores. Backend: dominio → caso de uso → adaptadores (repositorio, controlador). Frontend: stories de cada componente → hook → pantalla, leyendo el diseño desde Figma |
| 5 | Revisión | El **rompedor** ataca lo implementado; cada ataque que rompe algo pasa a ser un test y se arregla el código. Mutation testing sobre lo nuevo. Code review, y seguridad cuando toca datos o permisos |
| 6 | Aceptación | Demo contra el Gherkin, cada story comparada con su frame de Figma (lado a lado en Storybook), una pasada de heurísticas de UX y chequeo de la Definition of Done |
| 7 | Cierre | Merge y actualización de la trazabilidad |

### D9 · Instrumentación — ¿Se mide lo que hay que medir?
**Decidido (17/12): repartida.** Cada evento se emite dentro de la historia que lo dispara (D8, paso de implementación), casi siempre desde un evento de dominio. Este módulo queda para lo transversal: revisar que estén todos y armar el tablero.

| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Cobertura de eventos | Cada evento del esquema, con la historia que lo emite. Los que no tienen historia son un hueco | M7 · eventos |
| 2 | Verificación | Prueba de que cada evento llega con sus campos | — |
| 3 | Tablero de métricas | North Star, funnel, KPIs y guardias, con datos reales | M4 · North Star y guardias, M7 · funnel |

### D10 · Entrega y operación — ¿Cómo llega a producción y cómo se cuida?
| # | Unidad | Qué es | Sale del producto |
|---|---|---|---|
| 1 | Entornos | Desarrollo, staging y producción, con sus variables | — |
| 2 | CI/CD | Qué corre en cada push (tests, incluidos los de Storybook) y cómo se despliega. El Storybook se publica en cada versión | — |
| 3 | Feature flags y piloto | Quién ve qué durante el piloto | M3 · experimento |
| 4 | Monitoreo y alertas | Los R# y las guardias, vigilados | M4 · guardias, M6 · no funcionales |
| 5 | Runbook | Qué hacer cuando algo se rompe | — |
| 6 | Auditoría previa | Seguridad y revisión externa antes de abrirlo a usuarios | — |

### D11 · Aprendizaje — ¿Funcionó?
| # | Unidad | Qué es | Vuelve al producto |
|---|---|---|---|
| 1 | Go / no-go | Checklist de lanzamiento | — |
| 2 | Resultados | Métricas reales contra los umbrales | M3 · umbral, M7 · funnel |
| 3 | Experiencia real | Cómo vivieron el producto los usuarios: tareas completadas, dónde abandonan, qué dicen. Del tracking y de 3 a 5 charlas cortas | D1 · prueba con usuarios, M7 · funnel |
| 4 | Deuda técnica | Lo que quedó pendiente a propósito y cuándo se paga | — |
| 5 | Retro | Qué salió bien y qué se cambia en el proceso | — |
| 6 | Vuelta al producto | Lo aprendido, a la bitácora del producto | Bitácora del producto |
| 7 | Caso de portfolio | El producto contado para mostrarlo: problema, decisiones, diseño, arquitectura y resultados. Ver «Portfolio» | Todo el kit de producto y el de desarrollo |

## De Figma a React

El método, en orden. La idea central es **de abajo hacia arriba**: primero las piezas chicas, y las pantallas se arman con ellas.

1. **Tokens primero.** Las variables de Figma (colores, tipografía, espaciado) pasan a variables CSS o al tema de Tailwind, generadas desde Figma y nunca escritas a mano. En el código no hay un color suelto: si cambia el naranja, cambia en un solo lugar.
2. **Componentes de abajo hacia arriba** (atomic design): átomos (botón, etiqueta) → moléculas (tarjeta de plato) → organismos (lista de una categoría) → pantallas. Cada componente de Figma tiene su componente React **con el mismo nombre**, y **las variantes de Figma son las props**: la variante `estado=agotado` en Figma es `<TarjetaPlato estado="agotado" />` en React.
3. **Cada componente se ve suelto en Storybook**, con una historia por estado. Los estados del D1 (vacío, carga, error) quedan visibles y probados antes de existir la pantalla.
4. **Auto layout es flexbox.** Lo que en Figma es auto layout se traduce casi uno a uno: la dirección es `flex-direction`, el espacio entre elementos es `gap`, el relleno es `padding`, «fill» es `flex: 1` y «hug» es el ancho del contenido. Si el diseño usa auto layout en todos lados, el código sale directo.
5. **Pantallas con datos de prueba.** La pantalla se arma con los componentes y con los fixtures del D6, sin API. Recién cuando se ve igual al frame se conecta a la API real.
6. **Claude lee el frame, no copia código.** Con el conector, Claude toma el frame (estructura, tokens y captura) y lo arma **con los componentes que ya existen en el proyecto**, siguiendo `componentes.md`. El código que genera Figma es una referencia, no el resultado.
7. **Verificación visual.** Una captura de la pantalla construida se compara con la captura del frame, en el paso de aceptación de cada historia. Más adelante se puede automatizar con capturas de Playwright.

**Figma listo para código** (checklist del gate del D2): todo con auto layout, colores y textos solo desde variables, componentes con variantes en lugar de copias sueltas, nombres iguales a los del código y frames con el ID de historia y escenario.

## Lo que Figma no dibuja: el comportamiento

Figma define **cómo se ve** un componente. **Cómo se comporta** (estado, datos, efectos, eventos) sale de otro lado: de los Gherkin, de los R# y de los contratos. Se resuelve en dos niveles.

**1. Reglas para todo el frontend** (D3 · unidad 6, una vez por producto). Cada tipo de estado tiene un lugar y una herramienta:

| Tipo de estado | Qué es | Dónde vive | Ejemplo en resto-qr |
|---|---|---|---|
| Local | Lo que solo le importa a un componente | `useState` / `useReducer` | El selector del motivo, abierto o cerrado |
| Del servidor | Datos que vienen de la API: se cachean, se recargan y pueden fallar | Una librería de datos (por ejemplo TanStack Query), nunca `useEffect` + `fetch` suelto | La carta del local |
| Global de la app | Lo que necesitan muchas pantallas | Context, y solo si hace falta | La sesión y el puesto que entró |
| En la URL | Lo que se tiene que poder compartir o recargar | El router | El local que abrió el QR |
| De formulario | Valores, errores y envío | Una librería de formularios o un hook propio | Cargar un plato |
| Derivado | Lo que se calcula a partir de otro estado | Se calcula al renderizar; **no se guarda** | Las categorías con al menos un plato disponible |

Y una regla de separación: **componente visual puro + hook con la lógica**. El componente sale de Figma, recibe props y se ve en Storybook. El hook (`useCartaEnVivo`, `useAgotarPlato`) trae los datos, maneja los efectos y sale de los contratos. La pantalla los une. Es la misma idea de Clean Architecture que en el backend de Turnos 2.0.

**2. Ficha de cada componente** (D8 · paso 2, por historia). Antes de escribir código, cada componente o hook nuevo tiene su ficha. La ficha es también **el checklist de lo que se suele olvidar**:

| Aspecto | Pregunta | De dónde sale |
|---|---|---|
| Props | ¿Qué recibe? Las variantes de Figma son props | Figma |
| Estado | ¿Qué recuerda y de qué tipo es (según la tabla de arriba)? | Gherkin |
| Datos | ¿Qué hook de datos usa y contra qué endpoint? | D5 · API |
| Eventos | ¿Qué avisa hacia arriba (`onAgotar`, `onReintentar`)? | Gherkin |
| Efectos | ¿Se suscribe a algo, usa timers o reintentos? ¿Qué limpia al desmontarse? | R# (tiempo real, sin conexión) |
| Estados visuales | Vacío, carga, error y éxito | D1 · estados |
| Actualización optimista | ¿Se muestra el cambio antes de que el servidor confirme? ¿Qué pasa si falla? | R# de uso en pleno servicio |
| Validación | ¿Qué no se puede enviar y qué mensaje se muestra? | Gherkin (casos de error) |
| Permisos | ¿Qué cambia según el rol? | D4 · roles |
| Accesibilidad | Foco, teclado, etiquetas (`aria`) y tamaño táctil | R# de accesibilidad |
| Formato | Precios, fechas, plurales | Producto |
| Tracking | ¿Qué evento emite y cuándo? | D5 · esquema de eventos |
| Rendimiento | ¿Hace falta carga diferida o memo? Solo si un R# lo pide | R# de rendimiento |
| Errores inesperados | ¿Qué ve el usuario si el componente se rompe? (error boundary) | — |
| Tests | ¿Qué escenarios Gherkin lo cubren? | D6 |

**Ejemplo: sacar un plato en resto-qr (H6)**
- `TarjetaPlatoPanel` (visual, sale de Figma). Props: `plato`, `estado`, `onAgotar`. Estado local: el selector del motivo, abierto o cerrado.
- `useAgotarPlato` (lógica). Llama al endpoint de disponibilidad con **actualización optimista**: el plato se ve agotado al instante, para cumplir los 2 toques. Sin conexión **reintenta cada 10 segundos** y avisa al minuto (R4). Emite `plato_agotado` con el puesto y la respuesta.
- `useCartaEnVivo` (lado del comensal). Se suscribe por SSE para que el cambio llegue en 5 segundos o menos (R2) y **cierra la suscripción al desmontarse**.
- Los tests salen de los escenarios de H6. Los estados de error y sin conexión tienen su historia en Storybook.

Las fichas de teoría de este tramo (estado, efectos y limpieza, custom hooks, estado del servidor, actualización optimista, error boundaries) entran por la primera historia que los necesita.

## Storybook: el catálogo vivo de la interfaz

Storybook es una herramienta de código abierto que corre al lado de la app (`localhost:6006`) y muestra **cada componente real, suelto, en todos sus estados**. Una *story* es un estado guardado: el componente con unas props. No llega a producción: se instala como dependencia de desarrollo.

**Dónde aparece en el kit** (para sacarle el mayor provecho):

| Módulo | Para qué se usa |
|---|---|
| D2 · Interfaz | Cada componente de Figma **nace con sus stories**: una por variante y una por estado. Una página de tokens muestra colores, tipografía y espaciado tal como quedaron en el código |
| D6 · Calidad | **Las stories son tests**, de tres tipos. **De interacción**: una función `play` hace clic, escribe y verifica el resultado, así que un escenario Gherkin se prueba a nivel componente. **De accesibilidad**: el complemento a11y revisa contraste y etiquetas en cada story (sirve para el R# de WCAG). **Visuales**: se saca una captura de cada story y se avisa si algo cambió sin querer |
| D7 · Esqueleto andante | Se instala y se configura una sola vez: CSS global, tokens, fuentes, los providers como decorators (sesión, router, datos) y **MSW** para simular la API |
| D8 · Construcción | La implementación de cada historia **empieza por las stories** de sus componentes y recién después arma la pantalla. En la aceptación, el complemento de diseño muestra **el frame de Figma al lado de la story** para compararlos |
| D10 · Entrega | Los tests de Storybook corren en CI. El Storybook se **publica como sitio estático** en cada versión, con un link para el cliente |
| Mapa | Cada historia del tablero enlaza sus stories |
| Documentación | Storybook genera la documentación de cada componente (props, variantes y ejemplos) desde el código. Es la documentación de la interfaz y no se escribe a mano |

**Regla:** un componente sin stories no está terminado. La Definition of Done lo pide.

## La UX a lo largo del kit

La UX (experiencia de usuario) no es solo cómo se siente el usuario: es **si puede hacer lo que vino a hacer, rápido, sin errores y sin pensar de más**. Se mide con preguntas concretas: ¿completa la tarea?, ¿cuánto tarda?, ¿dónde duda o se equivoca?, ¿vuelve? Por eso no es una etapa: aparece en cinco momentos.

| Momento | Qué se hace | Pregunta de UX |
|---|---|---|
| D1 · Experiencia | Flujos, wireframes, estados, textos, revisión heurística y prueba con usuarios | ¿El recorrido tiene sentido antes de dibujarlo lindo? |
| D2 · Interfaz | Feedback visible en cada acción, áreas táctiles grandes y accesibilidad | ¿Se entiende qué pasó después de cada toque? |
| D8 · Aceptación | Una pasada rápida de heurísticas sobre lo construido | ¿Lo construido respeta lo que se diseñó? |
| D9 · Instrumentación | Los eventos muestran dónde abandona la gente | ¿Dónde se traba en la realidad? |
| D11 · Aprendizaje | Experiencia real: datos más 3 a 5 charlas cortas | ¿Cómo lo vivieron de verdad? |

**Conceptos que entran sobre la marcha** (con su ficha de teoría): usabilidad, las 10 heurísticas de Nielsen (por ejemplo «que el sistema muestre siempre qué está pasando» y «prevenir errores antes que explicarlos»), carga cognitiva, feedback, affordance (que un botón parezca un botón), ley de Fitts (lo que se toca seguido, grande y cerca: en resto-qr son los 2 toques del R3), ley de Hick (menos opciones, decisión más rápida) y accesibilidad.

## Del producto a los objetos (backend con POO y Clean Architecture)

**El principio** (no se negocia): las reglas del negocio viven **en el dominio**, se pueden **testear sin base de datos ni framework**, y nunca terminan sueltas en un controlador o escondidas en el SQL. Hay **dos estilos válidos** para cumplirlo:
- **Objetos con comportamiento** (POO rica): la entidad sabe hacer y se protege sola. Es el estilo **por defecto** en un producto nuevo, y el que se describe abajo.
- **Datos más servicios de dominio**: las entidades son formas de datos y las reglas viven en funciones puras y máquinas de estados del dominio. Es igual de válido; en modo adoptar se respeta si el proyecto ya lo usa.

Lo que no vale en ninguno de los dos: reglas en el controlador, en la pantalla o solo en el SQL.

Es el método equivalente a «De Figma a React», del lado del servidor. Los objetos salen del producto (historias, Gherkin y reglas), no de las tablas. Se diseña **de adentro hacia afuera**: primero el dominio, después los casos de uso y al final la base de datos y la API.

**Las capas** (la regla de dependencia: cada capa conoce solo a las de adentro, nunca a las de afuera):

| Capa | Qué tiene | Sale de | Ejemplo en resto-qr |
|---|---|---|---|
| Dominio | Entidades, value objects, invariantes, eventos de dominio y errores de dominio. Sin Express, sin SQL | D4 · dominio | `Plato`, `Precio`, `Motivo`, `PlatoAgotado` |
| Casos de uso | Una clase por acción de una historia. Orquesta el dominio y habla con el exterior solo por **puertos** (interfaces) | M6 · historias | `AgotarPlato`, `ReactivarPlato`, `CargarPlato` |
| Adaptadores | Implementan los puertos: repositorios PostgreSQL, controladores Express, el publicador SSE y el tracker | D5 · contratos | `PlatoRepositoryPostgres`, `PlatoController` |
| Infraestructura | Servidor, conexión a la base, configuración y la **raíz de composición** (donde se conectan las piezas con inyección de dependencias) | D3 · arquitectura | `server.js`, `container.js` |

**El método, en orden:**
1. **Lenguaje del dominio.** Se acuerdan los nombres: «plato», «agotar», «puesto» se llaman igual en la charla, en las clases y en las tablas.
2. **Tarjetas CRC.** Por cada objeto candidato: nombre, responsabilidades (qué sabe y qué hace) y colaboradores (a quién necesita). Se recorren las historias en voz alta con las tarjetas. Si un objeto hace demasiado, se parte; si no hace nada, sobra.
3. **Entidades y value objects.** La **entidad** tiene identidad y cambia con el tiempo (`Plato`). El **value object** es un valor sin identidad, inmutable y que se valida al crearse (`Precio` no puede ser negativo; `Motivo` es uno de una lista). Un **agregado** es el grupo que se guarda y se modifica junto, con una entidad raíz.
4. **Comportamiento en los objetos, no afuera.** Las reglas viven en la entidad: `plato.agotar(motivo, puesto, ahora)` y no un `plato.estado = 'agotado'` suelto en el controlador. Un objeto que solo tiene datos («modelo anémico») es una señal de alarma **si las reglas terminaron en el controlador o en el SQL**. Si viven en servicios de dominio puros, es el otro estilo válido.
5. **Invariantes.** Lo que el objeto nunca deja romper. Ejemplo: un plato solo se agota si estaba disponible (tocarlo de nuevo lo vuelve a la carta, como pide el Gherkin), y una reactivación dentro del minuto cuenta como toque por error. Se testean sin base de datos.
6. **Eventos de dominio.** Cuando pasa algo importante, la entidad lo registra (`PlatoAgotado`). El caso de uso lo publica, y de ese mismo evento salen el SSE de la carta (R2) y el evento de tracking `plato_agotado`. Así, una sola fuente alimenta el tiempo real y las métricas.
7. **Casos de uso con puertos.** `AgotarPlato` recibe un DTO de entrada, busca el plato por un `PlatoRepository` (interfaz), llama a `plato.agotar(...)`, lo guarda, publica los eventos y devuelve un DTO de salida. No sabe si atrás hay PostgreSQL o memoria.
8. **Persistencia al final.** Las tablas se derivan de los objetos, y el repositorio traduce fila ↔ objeto. El ERD es una consecuencia, no el punto de partida.
9. **Errores de dominio.** `AccesoDadoDeBaja` o `PrecioInvalido` son clases propias. El controlador las traduce al código HTTP y al mensaje que pide el Gherkin.

**Ficha de cada clase** (D8 · paso 2, por historia), con el mismo espíritu que la ficha de componente:

| Aspecto | Pregunta |
|---|---|
| Responsabilidad | ¿Cuál es su única razón para cambiar? (una sola: es la S de SOLID) |
| Tipo | ¿Entidad, value object, servicio de dominio (funciones puras), caso de uso, puerto o adaptador? ¿En qué capa? |
| Datos | ¿Qué sabe? |
| Comportamiento | ¿Qué métodos tiene y qué reglas aplican? |
| Invariantes | ¿Qué nunca deja que pase? |
| Colaboradores | ¿A quién necesita, y por qué puerto? |
| Eventos | ¿Qué eventos de dominio registra? |
| Errores | ¿Qué errores de dominio lanza? |
| Tests | ¿Qué escenarios Gherkin la cubren y en qué nivel? |

**Cómo se testea cada capa:**
- **Dominio**: tests unitarios puros, rápidos, sin base ni red. Cada invariante es un test.
- **Casos de uso**: con **fakes** (un repositorio en memoria). El camino feliz y los casos borde del Gherkin se prueban acá.
- **Adaptadores**: tests de integración contra PostgreSQL real (en un contenedor o una base de test) y contra el endpoint HTTP.
- **De punta a punta**: pocos, solo los caminos críticos.

**Diagramas** (se generan, no se dibujan a mano): diagrama de clases del dominio en Mermaid, ERD y el diagrama de capas (C4 nivel 3).

**Conceptos que entran sobre la marcha**: tarjetas CRC, entidad y value object, agregado, modelo anémico contra modelo rico, invariante, evento de dominio, puertos y adaptadores, inyección de dependencias, DTO y los principios SOLID. Lo que ya usás en Turnos 2.0 (capas, casos de uso y repositorios) se repasa en una línea; lo nuevo se explica completo.

Los agentes `backend-dev` y `code-reviewer` de Turnos 2.0 ya trabajan con Clean Architecture: se generalizan para cualquier producto y se les suma la ficha de clase como entrada.

## Tests que intentan romper

_Agregado el 2026-12-17._ **El problema:** si quien escribe el código escribe los tests después, los tests confirman lo que el código hace, no lo que tendría que hacer. Si el código tiene un error, el test lo copia y pasa en verde igual (el **test espejo**). El kit se defiende con cinco reglas.

**1. El test sale del producto, no del código.** Cada escenario Gherkin, cada R# y cada invariante del dominio es un test, y se escribe **antes** del código (D8 · paso 3). Un test que ya está en rojo antes de que exista el código prueba algo real.

**2. Quien escribe los tests no escribe el código.**
- El agente `qa` escribe los tests leyendo solo el Gherkin, los R#, las fichas de diseño técnico y los contratos. **No ve la implementación.**
- Los tests quedan **congelados**: el agente que implementa no los puede modificar. Si cree que un test está mal, lo plantea con su razón y decide Juan.
- Cada test se nombra con una frase y con el ID de lo que prueba (`H6-E3 · tocar un plato agotado lo vuelve a la carta`). Así Juan revisa la lista sin leer código y responde la pregunta de PM: ¿qué caso falta?

**3. Un agente rompedor.** Después de implementar, un agente nuevo, `rompedor`, tiene un solo objetivo: encontrar cómo romper la historia. Trabaja con la lista de ataques del producto (D6 · 5):

| Ataque | Ejemplo en resto-qr |
|---|---|
| Valores límite | Precio 0, un nombre de 500 caracteres, una carta sin platos |
| Datos inválidos | Campos que faltan, texto donde va un número, una categoría que no existe |
| Permisos | Cocina que edita precios, un acceso dado de baja, el local de otro dueño |
| Tiempo | El toque a los 59 y a los 61 segundos del «toque por error», el cambio de día |
| Concurrencia | Dos puestos agotan el mismo plato al mismo tiempo |
| Red | Sin conexión, una respuesta lenta, el servidor que se cae a mitad de una operación |
| Seguridad | Inyección SQL, un script dentro del nombre de un plato |

Cada ataque que rompe algo se convierte **primero en un test** (que queda en rojo) y **después** se arregla el código. El rompedor no arregla: solo ataca e informa.

**4. Mutation testing: tests que vigilan a los tests.** Stryker le mete errores a propósito al código (cambia un `>` por `>=`, borra una línea, invierte un `if`) y corre los tests. Si algún test falla, detectó el error. Si todos siguen en verde, ese error pasaría desapercibido y falta un test. El resultado es el **porcentaje de mutantes detectados**.
- Se corre sobre el dominio y los casos de uso, donde están las reglas. En la interfaz alcanza con las stories y los e2e.
- El umbral se fija en el D6 (por ejemplo, 80% en el dominio) y forma parte de la Definition of Done.
- **La cobertura no alcanza**: un test puede ejecutar todo el código sin verificar nada. El número que importa es el de mutación.

**5. Pruebas de propiedades para las reglas.** Con fast-check, en vez de un caso se generan cientos de datos al azar y se verifica que la regla se cumpla siempre: «ningún `Precio` creado es negativo», «agotar y volver a tocar deja el plato como estaba». Encuentra los casos raros que a nadie se le ocurren.

**La pirámide.** Muchos tests unitarios (dominio y casos de uso, en milisegundos), algunos de integración (PostgreSQL y HTTP reales) y pocos de punta a punta (Playwright, solo los caminos críticos). Las stories de Storybook cubren los componentes.

**En el mapa**, la vista de trazabilidad muestra por historia: escenarios cubiertos, ataques del rompedor (encontrados y resueltos) y el porcentaje de mutación.

**Fichas de teoría que entran acá**: pirámide de tests, TDD y test en rojo, test espejo, valores límite, mutation testing, property-based testing y fakes contra mocks.

## Ver el avance

Una sola página, `mapa.html`, que lee los archivos del kit, el resultado de los tests y Git, y se regenera al cerrar cada unidad o historia. También se enlaza desde el hub para verla en el celular. Tiene cuatro vistas, de lo general a lo particular:

1. **Mapa de módulos.** El mismo formato del mapa de producto: D0 a D11 con sus unidades, en pendiente, en curso o aprobado, y el porcentaje total. Responde "¿en qué etapa estamos?".
2. **Tablero de historias** (la vista principal durante D8). Una fila por historia y una columna por paso: diseño (D1/D2) → arranque → diseño técnico → test en rojo → implementación → revisión → aceptación → cierre. Cada celda tiene su color, y cada historia muestra la miniatura de su pantalla en Figma. Responde "¿qué falta para el MVP?".
3. **Trazabilidad.** Por historia, sus escenarios Gherkin con el estado real del test (pasa, falla o no existe), sus R# y eventos, los ataques del rompedor y el porcentaje de mutación. El verde **no lo marca nadie a mano: sale de correr los tests**. Responde "¿lo que construimos hace lo que el producto pidió?".
4. **Hitos.** Una línea de tiempo con las versiones (`v0.1.0` el esqueleto, `v0.x` las demos, `v1.0.0` el piloto) y qué historias entran en cada una. Es la vista que se le muestra al cliente.

## Teoría: aprender sobre la marcha

Es el mismo modo que en las pre-entregas: Juan no leyó el módulo, pero antes de arrancar sabe qué se va a construir y qué conceptos aparecen, y la teoría llega en cada unidad, en el momento en que se usa.

**1. Base de teoría propia.** No hay curso detrás, así que el kit trae `references/teoria/`: **una ficha por concepto**. **Decidido (17/12): cada ficha se escribe la primera vez que aparece su concepto** y queda para los próximos productos; la biblioteca crece con lo que se usa. Cada ficha va escrita con palabras propias y con fuentes para profundizar (documentación oficial, Martin Fowler, Simon Brown para C4, Michael Nygard para ADRs, Alistair Cockburn para el esqueleto andante). Formato de cada ficha:
- **Qué es**, en 2 o 3 líneas.
- **Para qué sirve**: qué problema evita.
- **Ejemplo genérico**, fuera del producto.
- **Errores comunes**.
- **Para profundizar**: 1 o 2 lecturas.

Cada unidad de `estructura.json` trae `teoria: [...]` con las fichas que usa, igual que en `producto-ia`.

**2. Nivel de Juan.** `references/nivel.md` dice qué conceptos ya domina como desarrollador (Express, PostgreSQL, React, Git, Clean Architecture) y cuáles son nuevos. Los conocidos se recuerdan en una línea; los nuevos se explican completos y se marcan "nuevo".

**3. Ritmo de cada módulo** (como una pre-entrega):
1. **Apertura**: qué vamos a construir en el módulo, qué unidades tiene y qué conceptos aparecen, marcando cuáles son nuevos. Es la "consigna".
2. **En cada unidad**: concepto (de la ficha) → cómo se aplica a este producto → la decisión de Juan → el archivo.
3. **Cierre**: repaso de 5 líneas, conceptos nuevos al glosario y qué leer para profundizar.

En D8, cada historia abre con sus conceptos nuevos antes del primer paso.

**4. Registro de lo aprendido.** `desarrollo/<slug>/aprendizaje.md` guarda los conceptos vistos, en qué unidad o historia aparecieron y un link a la ficha. Sirve de glosario y de portfolio: muestra qué se aprendió construyendo.

## Versionado

**Repos**
- **Producto**: el repo de producto, sin cambios.
- **Código**: un repo propio por producto (por ejemplo `resto-qr-app`), **público por defecto** y privado si el proyecto lo pide (se decide en el D0). Si es público, rige lo mismo que en el de producto: nada de datos personales ni secretos. La documentación de desarrollo vive **adentro del repo del código** (`docs/desarrollo/`), porque las decisiones técnicas cambian junto con el código y tienen que versionarse con él.
- **Enganche**: `handoff.json` guarda el commit del repo de producto del que salió. Si el producto cambia después, el kit lo detecta y muestra qué historias, escenarios o R# cambiaron.

**Ramas**: trunk-based. `main` siempre se puede desplegar. Hay una rama corta por historia (`h4-carta-comensal`) que se mergea cuando la historia cierra.

**Commits**: Conventional Commits en español, citando el ID: `feat(H4): la carta oculta las categorías sin platos`. Sin la línea de coautoría.

**Pull requests**: uno por historia, con una plantilla que lista los escenarios cubiertos, los R# tocados, los eventos emitidos y el checklist de la Definition of Done. Aunque trabaje solo, el PR es el registro de qué entró y por qué.

**Versiones**: SemVer con un tag por hito:
- `v0.1.0`: el esqueleto andante.
- `v0.x`: cada hito con demo.
- `v1.0.0`: la versión que entra al piloto.

**CHANGELOG**: se genera desde los commits. Para el cliente, el aviso en lenguaje no técnico sale de `/avisos`.

## Documentación

Cada archivo guarda una sola cosa:

| Capa | Dónde | Responde | Cómo se mantiene |
|---|---|---|---|
| Por qué y cómo se decidió | `docs/desarrollo/D0…D11/` | Arquitectura, datos, contratos, plan | Con `/desarrollo`, unidad por unidad |
| Decisiones | `docs/desarrollo/D3-Arquitectura/adr/` | Una decisión por archivo | **No se edita**: si cambia, se escribe un ADR nuevo que la reemplaza |
| Cómo se corre | `README.md` del repo | Instalar, correr, testear y desplegar | Se actualiza cuando cambia un comando |
| Lo que se genera | OpenAPI, ERD, diagrama de clases, Storybook publicado, mapa de trazabilidad | El estado real | Lo generan scripts, nunca se escribe a mano |
| La especificación viva | Los tests | Qué hace el sistema | El nombre del test lleva el ID: `H4-E3 · la categoría sin platos no aparece` |
| Dónde estamos | `docs/desarrollo/bitacora.md` | Último paso, próximo paso y trabas | Se reescribe al cerrar cada sesión |
| Qué cambió | `CHANGELOG.md` y avisos al cliente | Para usuarios y cliente | Desde los commits |

## Portfolio

_Agregado el 2026-12-17._ El producto terminado también se **muestra**: a un cliente nuevo, en una entrevista o en LinkedIn. Lo que distingue a Juan es que hizo **las dos partes**, el producto (por qué y qué) y el desarrollo (cómo). El caso tiene que mostrar las dos, con el hilo que las une.

**Qué se muestra: el caso, en este orden**

| # | Sección | Qué cuenta | Sale de |
|---|---|---|---|
| 1 | Portada | El producto en una línea, un GIF de 10 segundos y los links: demo, Storybook, repo del código y repo del producto | M1 · línea, D7 · hitos |
| 2 | El problema | Con números: qué perdía el cliente y por qué | M2 |
| 3 | Cómo se validó | El experimento, el umbral y el veredicto antes de construir | M3 |
| 4 | Qué se construyó y qué no | El MVP y lo que quedó afuera a propósito: muestra criterio | M5, M6 · alcance y fuera de alcance |
| 5 | Diseño | Del flujo al wireframe y a la pantalla final, lado a lado | D1, D2 |
| 6 | Arquitectura | El diagrama de capas y 2 o 3 decisiones contadas como ADR (por ejemplo, por qué SSE) | D3, D4 |
| 7 | Calidad | Escenarios cubiertos por tests, accesibilidad y Storybook publicado | D6, mapa de trazabilidad |
| 8 | Resultados | Métricas reales contra los umbrales, o «piloto en curso» si todavía no hay | D11 · resultados |
| 9 | Qué aprendí | Lo que haría distinto y los conceptos nuevos | D11 · retro, `aprendizaje.md` |

**En qué formatos**
- **README del repo del código**: la versión corta del caso (portada, problema en dos líneas, stack, arquitectura y links). Es lo que ve quien llega desde GitHub.
- **Página del caso**: el caso completo, generado desde los dos kits. Se publica con un link para compartir.
- **Demo pública**: la app corriendo en Railway con **datos de ejemplo** (un local inventado), nunca con datos del cliente.
- **Storybook publicado**: el catálogo de componentes, que muestra el trabajo de interfaz por sí solo.
- **Para redes**: un post de LinkedIn y, si se quiere, un video corto, con el circuito de video que ya existe (guion, grabación, edición y distribución).

**Cómo se arma: sobre la marcha, no al final**
- Cada hito del D7 guarda sus capturas y un GIF corto en `docs/portfolio/assets/`. Así, la evolución (esqueleto → primera demo → piloto) ya queda registrada.
- Cada ADR se marca si «va al portfolio» al escribirlo.
- La unidad 7 del D11 **arma** el caso desde lo que ya existe: no se escribe desde cero. Un script (`armar-portfolio.js`) junta las piezas de los dos kits en `docs/portfolio/caso.md` y genera la página.

**Reglas**
- Nada de datos personales, de clientes ni secretos: la demo usa datos inventados.
- Si el producto es de un cliente, se le pide permiso para mostrarlo. Si no lo da, el caso se cuenta anonimizado («una cadena de restaurantes») y sin capturas de su marca.
- Sin códigos internos: las historias, los R# y los módulos se nombran por lo que son, para un lector externo.

## Piezas

- **Skill `/desarrollo`**: la orquestadora. Reusa los scripts del kit de producto (`crear-producto.js` y `mapa-producto.js` ya leen otra estructura con `KIT_ESTRUCTURA`), con su propio `estructura.json`.
- **Agentes**: se generalizan los de Turnos 2.0 (`spec-analyst`, `orchestrator`, `backend-dev`, `ui-builder`, `qa`, `code-reviewer`, `seguridad`, `auditor-externo`). Se suman tres: `revisor-desarrollo`, que mira cada módulo contra su gate, `rompedor`, que ataca cada historia implementada, y `relevador`, que en modo adoptar describe el proyecto existente. `qa` pasa a ser el único autor de los tests, sin ver el código.
- **Scripts nuevos**: `exportar-handoff.js` (producto → `handoff.json`), la matriz de trazabilidad en el mapa y los de relevamiento (dependencias, carpetas, rutas, migraciones y tokens implícitos del CSS).

## Cambios que pide en el kit de producto
1. Un ID estable en cada escenario Gherkin (por ejemplo `H4-E3`).
2. La exportación a `handoff.json`.
3. Un gate de handoff al cerrar el M6: cero preguntas bloqueantes y al menos un escenario de error por historia.

## Preguntas abiertas
1. ~~**D8 es un ciclo.**~~ Decidido: un archivo por historia.
2. ~~**Dónde vive.**~~ Decidido (17/12): en `docs/desarrollo/` del repo del código.
3. ~~**Stack.**~~ Decidido (17/12): Express + React/Vite + PostgreSQL en un solo servicio de Railway, n8n aparte, y Next.js solo si hace falta SEO. Ver «Stack por defecto».
4. ~~**Dos profundidades.**~~ Decidido (17/12): sí. Ver «Dos profundidades: completo y rápido».
5. ~~**D9 aparte o dentro de D8.**~~ Decidido (17/12): repartida. Cada evento en su historia; el D9 revisa la cobertura y arma el tablero.
6. ~~**Visibilidad del repo del código.**~~ Decidido (17/12): **público por defecto**, y se decide por proyecto. Se pregunta en el D0; un proyecto de cliente puede ir privado.
7. ~~**Fichas de teoría.**~~ Decidido (17/12): cada una la primera vez que aparece su concepto.
8. ~~**Herramienta de diseño.**~~ Decidido (17/12): Figma con dos caminos, estándar y pago. Decidido: contratar Professional con asiento Full o Dev. Code Connect queda afuera (pide Organization) y lo reemplaza `componentes.md`.
9. ~~**Eventos de métricas.**~~ Decidido (17/12): por defecto, una tabla propia `eventos` en PostgreSQL (gratis, datos propios, funnel con SQL). Un servicio como PostHog, solo si se quieren tableros hechos; se decide en el D3 con ADR.
10. ~~**Monitoreo.**~~ Decidido (17/12): depende del proyecto. Por defecto, endpoint `/health` + monitor externo gratuito que avisa por mail + logs de Railway; si el producto tiene login, un panel de desarrollador.
11. ~~**Feature flags.**~~ Decidido (17/12): por defecto, una tabla propia (flag por local o empresa) para prender funcionalidades solo en el piloto sin volver a desplegar.
12. ~~**CI.**~~ Decidido (17/12): GitHub Actions. Turnos 2.0 no tiene CI hoy: en modo adoptar entra como pieza «ya».
13. ~~**Umbral de mutación.**~~ Decidido (17/12): 80% sobre el código nuevo del dominio y los casos de uso (de cada 10 errores sembrados, los tests detectan al menos 8).
14. ~~**Licencia del kit.**~~ Decidido (17/12): MIT.
15. ~~**Estreno.**~~ Decidido (17/12): con resto-qr (producto nuevo) y con Turnos 2.0 (modo adoptar).

## Construcción v0.1 (17/12)
- La skill reusa `lib.js` y `mapa-producto.js` del kit de producto con `KIT_ESTRUCTURA`. Para eso `lib.js` suma dos filtros opcionales, sin efecto en `/producto`: `KIT_MODO` (el DR solo entra en modo adoptar) y `KIT_PROFUNDIDAD=rapido` (salen las unidades con `"rapido": false`).
- `crear.js` es propio (no inicializa git porque vive dentro del repo del código, y escribe bitácora con "Dónde estamos" y `aprendizaje.md`). `mapa.js` lee el modo y la profundidad del README del desarrollo.
- Probado en el scratchpad en tres combinaciones: nuevo completo (71 archivos), nuevo rápido (36) y adoptar completo (81).
- **Jira (17/12):** el desarrollo sigue en el mismo Jira del backlog del kit de producto, con sus reglas (en prueba, CSV, sin API). D0 cruza los IDs con las claves de Jira en `handoff.json`; D7 genera las subtareas por CSV (la unidad Tablero pasa a entrar también en modo rápido); D8 mueve la tarjeta a En curso, En revisión y Hecho; rama y commits llevan la clave para que GitHub for Jira los muestre en la tarjeta. Jira dice en qué columna está cada trabajo; los `.md`, cómo se hizo. Ver `skills/desarrollo/references/jira.md`.
- Pendiente para la v0.2: las vistas propias del mapa (tablero de historias, trazabilidad e hitos), `handoff.json` exportado desde el kit de producto e IDs por escenario, scripts de relevamiento y de portfolio.
