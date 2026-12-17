# Kit de desarrollo

Un método para llevar un producto **de la definición al código funcionando** con Claude Code, módulo por módulo, sin perder el hilo entre lo que se pidió y lo que se construyó.

Es una extensión del **[kit de producto](https://github.com/juanxbini2026/kit-producto)**: arranca donde ese kit termina, con el producto ya definido.

> **Estado: versión 0.1.** La skill `/desarrollo`, sus tres agentes, las plantillas y los scripts ya funcionan. Todavía no se usó en un producto real: se estrena con resto-qr (producto nuevo) y con Turnos 2.0 (modo adoptar). El diseño completo está en [docs/diseno.md](docs/diseno.md).

## Por qué existe

El [kit de producto](https://github.com/juanxbini2026/kit-producto) responde **qué construir y por qué**: problema, validación, estrategia, prioridades, historias de usuario con sus criterios de aceptación, requisitos medibles y métricas. Pero entre ese documento y una app que funciona hay un salto en el que suele perderse información. Un criterio de aceptación que nadie testeó, un requisito de rendimiento que nadie midió o un evento de métricas que nadie implementó.

Este kit cubre ese salto. Responde **cómo se construye y cómo se sabe que quedó bien**, y une las dos partes con un hilo: la **trazabilidad**.

```mermaid
flowchart LR
  P[Kit de producto<br/>qué y por qué] --> H[Handoff]
  H --> UX[UX y UI<br/>en Figma]
  UX --> A[Arquitectura,<br/>dominio y contratos]
  A --> C[Calidad<br/>y plan]
  C --> B[Construcción<br/>historia por historia]
  B --> E[Entrega<br/>y operación]
  E --> L[Aprendizaje]
  L -. resultados reales .-> P
```

## Ideas centrales

**1. Trazabilidad de punta a punta.** Cada historia, criterio de aceptación, requisito y evento del producto tiene un ID que viaja por todo el desarrollo: el frame de Figma, el test, el commit y el evento de métricas lo citan. El mapa de avance muestra la cadena completa, y el verde no lo marca nadie a mano: sale de correr los tests.

**2. Diseño antes que código.** La experiencia se diseña en Figma (flujos, wireframes y los estados de vacío, carga y error), se prueba con usuarios y recién después se construye. Cada componente pasa de Figma a React **con el mismo nombre y con sus variantes como props**, y nace con sus estados en **Storybook**, que funciona a la vez como catálogo, como test y como documentación.

**3. Objetos antes que tablas.** El backend se diseña de adentro hacia afuera con **Clean Architecture y programación orientada a objetos**. Primero se descubren los objetos con tarjetas CRC recorriendo las historias, después se escriben las reglas del dominio y los casos de uso, y la base de datos llega al final. El principio que no se negocia: las reglas viven en el dominio y se testean sin base de datos, sea con objetos ricos o con funciones puras de dominio.

**4. Tests que intentan romper, no que confirman.** Los tests salen del producto y se escriben **antes** del código, por un agente que no ve la implementación, y quedan congelados. Después, un agente **rompedor** ataca cada historia (valores límite, permisos, concurrencia, red, seguridad), y el **mutation testing** le mete errores a propósito al código para comprobar que los tests los detectan.

**5. Aprender mientras se construye.** Cada concepto nuevo (un ADR, un value object, una actualización optimista) se explica en el momento en que se usa: qué es, cómo se aplica a este producto y un ejemplo. La biblioteca de fichas de teoría crece con cada producto.

**6. Proyectos nuevos o existentes.** En un proyecto que ya existe, un agente **relevador** lee primero cómo es: arquitectura, convenciones, dominio, componentes, estilos, tests y los agentes propios del proyecto. Con eso, **el proyecto manda en el cómo y el kit manda en el paso a paso**: lo que el proyecto ya hace bien se conserva con su nombre, el kit se mete dentro del circuito de trabajo del proyecto en lugar de correr al lado, lo existente mejora solo donde una historia lo toca, y nunca se reescribe nada de golpe.

**7. El portfolio se arma solo.** Cada hito guarda capturas y un GIF, y las decisiones importantes se marcan al escribirlas. Al final, el caso del producto (problema, validación, diseño, arquitectura y resultados) se junta desde lo que ya existe.

## Los 12 módulos

| Módulo | Pregunta que responde | Lo que deja |
|---|---|---|
| DR · Relevamiento _(solo en proyectos existentes)_ | ¿Cómo es este proyecto hoy? | El perfil del proyecto y el plan de adopción del kit |
| D0 · Handoff | ¿El producto está listo para construirse? | Inventario de IDs, huecos y Definition of Ready |
| D1 · Experiencia (UX) | ¿Cómo recorre cada persona el producto? | Flujos, wireframes, estados, textos y prueba con usuarios |
| D2 · Interfaz (UI) | ¿Cómo se ve y con qué piezas se arma? | Tokens, componentes, pantallas y prototipo en Figma |
| D3 · Arquitectura | ¿Con qué y cómo se arma? | Stack, diagramas C4 y ADRs (registros de decisiones) |
| D4 · Dominio y datos | ¿Qué objetos hay y qué reglas cumplen? | Tarjetas CRC, entidades, invariantes, eventos de dominio y modelo de datos |
| D5 · Contratos | ¿Cómo se hablan las partes? | API, tiempo real, errores y esquema de eventos |
| D6 · Calidad | ¿Cómo sé que funciona? | Tests de aceptación, no funcionales y de componentes, lista de ataques, mutation testing y Definition of Done |
| D7 · Plan | ¿En qué orden y en qué pedazos? | Esqueleto andante, cortes verticales e hitos |
| D8 · Construcción | El ciclo de cada historia | Un archivo por historia, con 7 pasos: arranque, diseño técnico, test en rojo, implementación, revisión, aceptación y cierre |
| D9 · Instrumentación | ¿Se mide lo que hay que medir? | Cobertura de eventos y tablero de métricas |
| D10 · Entrega y operación | ¿Cómo llega a producción y cómo se cuida? | Entornos, CI/CD, feature flags, monitoreo y runbook |
| D11 · Aprendizaje | ¿Funcionó? | Resultados contra los umbrales, retro y el caso de portfolio |

Hay **dos profundidades**: el modo **completo** y un modo **rápido** para clientes chicos, con menos unidades por módulo. Lo que nunca se recorta: la trazabilidad, los tests de aceptación, las stories de cada componente y los 7 pasos de cada historia.

## Un ejemplo: una historia de punta a punta

Con [resto-qr](https://github.com/juanxbini2026/resto-qr), una carta digital por QR para restaurantes, definida con el kit de producto. La historia es: *«como cocinero, quiero sacar un plato de la carta en un toque cuando se agota, para que el próximo comensal no lo pida»*.

| Etapa | Qué pasa con esa historia |
|---|---|
| Producto | Tiene sus criterios de aceptación (por ejemplo, «el plato deja de verse en 5 segundos o menos») y un evento de métricas, `plato_agotado` |
| UX y UI | Su pantalla en Figma, con los estados normal, sin conexión y error, y la regla de «2 toques como máximo» |
| Dominio | La tarjeta CRC de `Plato` («sabe agotarse», «sabe volver a la carta», «detecta un toque por error») y el caso de uso `AgotarPlato` |
| Arquitectura | Un ADR: por qué SSE para que el cambio llegue a la carta en tiempo real |
| Calidad | Cada criterio de aceptación es un test, escrito antes del código. El rompedor prueba dos puestos agotando el mismo plato al mismo tiempo, y el toque a los 59 y a los 61 segundos. Cada estado es una story de Storybook |
| Construcción | Su archivo de historia, con los 7 pasos y su estado |
| Métricas | El evento de dominio `PlatoAgotado` alimenta a la vez la carta en vivo y el tracking |
| Portfolio | La captura del antes y el después, y el ADR contado para un lector externo |

## Stack por defecto

| Pieza | Elección |
|---|---|
| Backend | Express (Node) con Clean Architecture y POO |
| Frontend | React + Vite, con Storybook |
| Base de datos | PostgreSQL |
| Hosting | Railway, en un solo servicio: Express sirve la API y el build de React |
| Automatizaciones | n8n, como otro servicio del mismo proyecto |
| Diseño | Figma (con un camino para el plan gratuito y otro para el pago) |

Se sale del stack con una decisión registrada: Next.js solo si el producto necesita SEO, y Vercel para proyectos solo de frontend.

## Instalación

**Requisitos**
- [Claude Code](https://claude.com/claude-code)
- Node.js
- El [kit de producto](https://github.com/juanxbini2026/kit-producto) instalado: este kit lee los productos que define y reusa sus scripts
- Opcional: Figma con el conector de Claude (el plan pago permite que Claude dibuje y lea los diseños)

**Pasos**
1. Cloná el repo donde quieras.
2. Corré el instalador. Crea en `~/.claude/` un enlace a la skill y a los agentes, sin pedir permisos de administrador; el repo queda como la única fuente.

```powershell
powershell -ExecutionPolicy Bypass -File instalar.ps1
```

Si el kit de producto no está en `~/.claude/skills/producto`, indicá su carpeta en la variable `KIT_PRODUCTO`.

## Uso

1. **Definí el producto** con `/producto` (kit de producto) hasta cerrar las historias y sus criterios.
2. En el repo del código, escribí **`/desarrollo`**. La skill pregunta si es un producto nuevo o un proyecto existente y si va completo o rápido, lee el producto, arma `docs/desarrollo/` y arranca por el handoff (o por el relevamiento, en un proyecto existente).
3. **Avanzá módulo por módulo.** En cada unidad, Claude explica el concepto, lo aplica al producto y propone; vos decidís y aprobás. Antes de pasar de módulo, el agente revisor lo mira contra su gate.
4. **Construí historia por historia.** Cada historia tiene su archivo y sus 7 pasos, desde el diseño técnico hasta el merge.
5. **Seguí el avance** en `docs/desarrollo/mapa.html`: módulos, tablero de historias, trazabilidad e hitos.
6. **Cerrá con el aprendizaje.** Los resultados reales vuelven al producto, y el caso de portfolio se arma con lo que ya está.

Así queda la documentación de un producto en su repo de código:

```
<producto>-app/
├── server/               Express: dominio, casos de uso, adaptadores
├── web/                  React + Vite + Storybook
└── docs/
    ├── desarrollo/
    │   ├── bitacora.md   dónde estamos y qué sigue
    │   ├── handoff.json  lo que se tomó del producto
    │   ├── mapa.html     el avance visual
    │   ├── D0-Handoff/ … D11-Aprendizaje/   un archivo por unidad
    │   ├── D3-Arquitectura/adr/             una decisión por archivo
    │   └── D8-Construccion/                 un archivo por historia
    └── portfolio/        el caso y sus capturas
```

### Los scripts por su cuenta

```powershell
node ~/.claude/skills/desarrollo/scripts/crear.js <repo del código> "<Nombre>" nuevo completo
```

```powershell
node ~/.claude/skills/desarrollo/scripts/mapa.js <repo del código>/docs/desarrollo
```

`crear.js` acepta `nuevo` o `adoptar` y `completo` o `rapido`. No pisa archivos: se puede correr de nuevo para sumar unidades.

### Qué trae

```
skills/desarrollo/
├── SKILL.md                 cómo conduce Claude cada sesión
├── scripts/                 crear.js, mapa.js (reusan los del kit de producto)
└── references/
    ├── estructura.json      módulos, unidades, encadenamiento y modo rápido
    ├── modulos.md           cada módulo con su gate
    ├── ciclo-historia.md    los 7 pasos de cada historia y la lista de ataques
    ├── adoptar.md           proyectos que ya existen
    ├── modos.md             nuevo o adoptar, completo o rápido, stack por defecto
    ├── jira.md              claves, subtareas por CSV y columnas por paso
    ├── nivel.md             qué se explica completo y qué se recuerda
    ├── teoria/              fichas de teoría (crecen con el uso)
    └── plantillas/          historia, ADR, ficha de clase, ficha de componente, perfil
agents/desarrollo/
├── revisor-desarrollo.md    revisa cada módulo contra su gate
├── rompedor.md              ataca cada historia para encontrar cómo romperla
└── relevador.md             releva un proyecto existente, en solo lectura
```

## Hoja de ruta

- [x] Diseño del kit: módulos, unidades, métodos y decisiones ([docs/diseno.md](docs/diseno.md))
- [x] `estructura.json` con los módulos y el mapa de avance (v0.1)
- [x] Skill `/desarrollo` con todos los módulos, gates y plantillas (v0.1)
- [x] Agente revisor de cada módulo y agente rompedor (v0.1)
- [x] Modo adoptar: agente relevador y plantilla del perfil (v0.1)
- [ ] Modo adoptar probado en un proyecto real: Turnos 2.0
- [ ] Vistas del mapa propias del desarrollo: tablero de historias, trazabilidad e hitos
- [ ] Exportación del producto a `handoff.json` (cambio en el kit de producto)
- [ ] Primeras fichas de teoría, escritas a medida que aparezcan
- [ ] Primer producto construido con el kit: resto-qr
- [ ] Script para armar el caso de portfolio

## La familia de kits

| Kit | Responde |
|---|---|
| [kit-producto](https://github.com/juanxbini2026/kit-producto) | Qué construir y por qué |
| [kit-producto-ia](https://github.com/juanxbini2026/kit-producto-ia) | Cómo automatizarlo con IA (n8n, agentes, RAG) |
| **kit-desarrollo** | Cómo construirlo y cómo saber que quedó bien |

## Historia

Se diseñó el 17 dic 2026, al terminar de definir resto-qr con el kit de producto. La pregunta fue qué necesitaría un equipo técnico para tomar ese producto y construirlo sin perder nada en el camino. La respuesta fue este diseño, armado decisión por decisión.

Lo hace [juanxbini2026](https://github.com/juanxbini2026), desarrollador que se formó en Product Management y une las dos partes: definir el producto y construirlo.

## Licencia

[MIT](LICENSE): se puede usar, copiar y adaptar libremente, citando el origen.
