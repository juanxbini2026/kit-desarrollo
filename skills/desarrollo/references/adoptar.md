# Modo adoptar: proyectos que ya existen

Un proyecto con historia (arquitectura, estilos, componentes, convenciones y hasta agentes propios) no se reescribe para usar el kit. La regla: **el proyecto manda en el cómo; el kit manda en el paso a paso.**

- **Del proyecto se respeta** cómo se escribe: carpetas, nombres, librerías, estilos, componentes, patrones, formato de commits y ramas, y dónde viven los docs.
- **Del kit no se negocia** el método: trazabilidad, los 7 pasos por historia, el test en rojo escrito por quien no ve el código, el rompedor, las fichas, los gates y la aprobación de Juan.
- **Si algo choca**, no se fuerza: se decide en el ADR-0000 si esa pieza se conserva, se adopta ya, al tocar o nunca.

## DR · Relevamiento

Lo hace el agente **`relevador`**, de solo lectura: describe, no juzga ni cambia nada. **Empieza siempre por el `CLAUDE.md` del proyecto**, que suele resolver más de la mitad.

Las 10 unidades están en `estructura.json` (módulo `dr`). Herramientas que lo ayudan:
- `panel-componentes`: catálogo de componentes de React (unidad 6).
- `panel-agentes`: inventario de agentes, skills y configuración de Claude (unidad 8).
- `Explore`: búsquedas amplias cuando el proyecto es grande.
- Comandos simples para lo mecánico: dependencias de cada `package.json`, árbol de carpetas, `grep` de imports prohibidos en las capas internas (regla de dependencia), conteo de clases de Tailwind o colores del CSS (tokens implícitos), estilo de los últimos commits, ramas y worktrees.

**Reglas del relevamiento**
- **Archivos sensibles:** no se abren tokens, `.env`, credenciales, volcados de base ni backups. Se **señalan** en el perfil (dónde están y si quedan fuera de git).
- **Mediciones con permiso:** cobertura y mutación inicial no son solo lectura (hay que instalar o levantar la base). El relevador dice qué hace falta y Juan aprueba antes.
- **Varios repos:** una sección por repo en el perfil, con su stack y su despliegue.

**Lo que deja**
- `perfil.md` (para leer, con `plantillas/perfil.md`) y `perfil.json` (para la skill). Toda unidad lee el perfil antes de proponer.
- El **ADR-0000 · Adopción del kit**, con la tabla de brecha.
- El perfil se vuelve a relevar al empezar una etapa grande o cuando el código se aleja de lo que dice; el relevador muestra la diferencia y Juan aprueba.

## Ritmos de adopción

| Ritmo | Qué entra |
|---|---|
| **Ya existe: se conserva** | Lo que el proyecto ya hace y cumple el propósito de una pieza del kit. Se usa con su nombre y su formato |
| **Ya** | Lo que falta, para todo lo nuevo |
| **Al tocar** | Mejoras sobre código existente, solo donde una historia lo toca |
| **Nunca, o por decisión** | Lo que funciona y no conviene cambiar |

Reglas:
- No se reformatea ni se refactoriza código que ninguna historia toca.
- Los docs del kit se escriben donde y como el proyecto ya guarda los suyos (por ejemplo, spec, plan y casos de QA por funcionalidad). `docs/desarrollo/` solo guarda lo que no tiene lugar (perfil, mapa, bitácora del kit, aprendizaje).
- Lo que está en curso (ramas congeladas, tramos a mitad de camino, worktrees) no se toca.
- Los umbrales (por ejemplo, el de mutación) aplican al código nuevo.
- Si hay una entrega cerca, se adopta lo mínimo ahora y el resto después.

## El kit se mete dentro del circuito del proyecto

Si el proyecto tiene su propio circuito para llevar una funcionalidad de la idea al merge (skills, agentes, planes con bitácora), el kit **no corre al lado: se mete adentro**.
1. Se mapean los 7 pasos de la historia sobre ese circuito: qué skill o agente ya cubre cada paso.
2. Lo que falta se suma **como un paso más dentro de esas skills** (por ejemplo, el rompedor antes del code review), no como una skill paralela.
3. Los agentes del proyecto hacen el trabajo; el kit les pasa los pasos y las fichas, y solo suma los agentes sin equivalente (`rompedor`, `revisor-desarrollo`).
4. Modificar una skill del proyecto es un cambio en el proyecto: se propone y Juan lo aprueba.

El mapa de equivalencias (paso del kit → pieza del proyecto) queda en el perfil.

## Producto en un proyecto existente
Si hay productos del kit de producto o specs por funcionalidad, el handoff parte de ahí. Si no, cada funcionalidad nueva pasa por `/producto` en modo funcionalidad y rápido, que alcanza para su handoff.
