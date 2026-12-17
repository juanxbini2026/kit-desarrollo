# El ciclo de cada historia (D8)

Cada historia vive en `D8-Construccion/H<n>-<slug>.md` (plantilla en `plantillas/historia.md`), con sus 7 pasos como secciones y un estado por paso. `00-historias.md` es el índice: una fila por historia y una columna por paso.

**Por qué así:** si quien escribe el código escribe los tests después, los tests confirman lo que el código hace, no lo que tendría que hacer (el **test espejo**). El ciclo separa quién escribe los tests de quién implementa, y suma a alguien cuyo trabajo es romper.

## 1 · Arranque
- Rama corta desde la rama de desarrollo (`<clave Jira>-h<n>-<slug>`, o la convención del proyecto).
- Tarjeta de Jira a **En curso** ([jira.md](jira.md)).
- Links a los frames de Figma de la historia.
- Definition of Ready: si algo no se cumple, la historia no arranca y el hueco vuelve al producto.
- Conceptos nuevos que aparecen en la historia, con su ficha.

## 2 · Diseño técnico
- Qué eventos de métricas emite la historia.
- Una ficha por cada clase, servicio de dominio, caso de uso o puerto nuevo (`plantillas/ficha-clase.md`).
- Una ficha por cada componente o hook nuevo (`plantillas/ficha-componente.md`).
- Juan aprueba las fichas **antes** de que exista código.

## 3 · Test en rojo
- Los escribe el agente **`qa`** (o el equivalente del proyecto), leyendo **solo** el Gherkin, los requisitos, las fichas y los contratos. **No ve la implementación.**
- Cada test se nombra con una frase y su ID: `H6-E3 · tocar un plato agotado lo vuelve a la carta`.
- Juan revisa **la lista de nombres** y responde la pregunta de PM: ¿qué caso falta?
- Se corren y **tienen que fallar**. Un test que pasa antes de que exista el código no prueba nada.
- Desde acá los tests quedan **congelados**.

## 4 · Implementación
- De adentro hacia afuera:
  - **Backend:** dominio → caso de uso → adaptadores (repositorio, controlador).
  - **Frontend:** stories de cada componente → hook → pantalla, leyendo el diseño desde Figma.
- Los eventos de métricas se emiten acá, casi siempre desde un evento de dominio.
- **Quien implementa no modifica los tests.** Si cree que uno está mal, lo plantea con su razón y decide Juan.

## 5 · Revisión
Tarjeta de Jira a **En revisión**.
1. **Rompedor.** El agente `rompedor` ataca la historia con la lista de ataques del producto (D6). No arregla: informa cada ataque, si rompió algo y cómo reproducirlo.
2. **Cada ataque que rompe algo** pasa primero a ser un test (que queda en rojo) y después se arregla el código.
3. **Mutation testing** sobre el código nuevo del dominio y los casos de uso. Debajo del umbral, faltan tests: se suman y se vuelve a medir.
4. **Code review** (`code-reviewer` o el del proyecto), y `seguridad` si la historia toca datos personales, permisos o plata.

## 6 · Aceptación
- Demo contra cada escenario Gherkin.
- Cada story comparada con su frame de Figma.
- Una pasada rápida de heurísticas de usabilidad.
- Definition of Done cumplida.

## 7 · Cierre
- Merge con el OK de Juan y tarjeta de Jira a **Hecho**.
- Trazabilidad al día: cada escenario con su test, cada evento con su emisión.
- Fila actualizada en `00-historias.md`, mapa regenerado, bitácora y commit.

## La lista de ataques (base, se adapta en D6)

| Ataque | Qué se prueba |
|---|---|
| Valores límite | 0, negativos, máximos, vacíos, textos enormes |
| Datos inválidos | Campos que faltan, tipos equivocados, valores fuera de la lista |
| Permisos | Un rol sin permiso, un acceso dado de baja, datos de otra empresa o usuario |
| Tiempo | Justo antes y justo después de cada plazo, cambio de día, husos horarios |
| Concurrencia | Dos usuarios haciendo lo mismo al mismo tiempo |
| Red | Sin conexión, respuesta lenta, caída a mitad de una operación, reintentos |
| Seguridad | Inyección SQL, scripts en textos, IDs ajenos en la URL |
