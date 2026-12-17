# Modos y stack por defecto

## Nuevo o adoptar
- **Nuevo:** un producto que se construye desde cero con el kit. Arranca en el D0.
- **Adoptar:** un proyecto que ya existe. Arranca en el DR · Relevamiento ([adoptar.md](adoptar.md)).

## Completo o rápido
- **Completo:** todas las unidades. Para productos propios, portfolio y clientes con presupuesto.
- **Rápido:** para clientes chicos y funcionalidades acotadas. Mismos módulos y mismo orden, menos unidades (las marcadas `"rapido": false` en `estructura.json` no se crean) y una página por módulo. Se puede pasar a completo en cualquier momento: se corre `crear.js` de nuevo con `completo` y se cambia `profundidad` en el README.
- Nunca se recortan: la trazabilidad, los tests de aceptación, las stories de cada componente y los 7 pasos de cada historia.

## Stack por defecto

| Pieza | Elección |
|---|---|
| Backend | Express (Node) con Clean Architecture y POO |
| Frontend | React + Vite, con Storybook |
| Base de datos | PostgreSQL |
| Hosting | Railway, en un solo servicio: Express sirve la API y el build de React |
| Automatizaciones | n8n, como otro servicio del mismo proyecto |
| Diseño | Figma (plan pago propuesto: Professional con asiento Full o Dev) |

Estructura del repo:
```
<producto>-app/
  server/   Express: dominio, casos de uso, adaptadores e infraestructura
  web/      React + Vite + Storybook
  docs/desarrollo/   docs/portfolio/
```

## Herramientas por defecto (se confirman en el D3, con ADR si cambian)

| Para | Por defecto | Por qué |
|---|---|---|
| Eventos de métricas | Tabla propia en PostgreSQL | Gratis, los datos quedan propios (privacidad) y el funnel sale con SQL. Un servicio como PostHog, solo si se quieren tableros hechos |
| Monitoreo | Endpoint `/health`, monitor externo gratuito que avisa por mail, logs de Railway; panel de desarrollador si el producto tiene login | Lo mínimo para enterarse antes que el cliente |
| Feature flags | Tabla propia (flag por local o empresa) | Prender una funcionalidad solo para el piloto sin volver a desplegar |
| CI | GitHub Actions | Gratis en repos públicos; corre tests y build en cada push |
| Tests | Jest o Vitest, Testing Library, Supertest, Playwright (pocos e2e) | Los de la familia del stack |
| Calidad de tests | Stryker (mutación, umbral 80% en el dominio), fast-check (propiedades) | Que los tests detecten errores de verdad |

**Cuándo se sale del stack** (ADR en el D3): Next.js solo si el producto necesita SEO; Vercel para proyectos con Next.js o solo frontend; servicios separados si frontend y backend se despliegan a ritmos muy distintos. En modo adoptar, manda el stack del perfil.

## Visibilidad del repo del código
Público por defecto (portfolio), privado si el proyecto lo pide. Se pregunta en el D0. Si es público: nada de datos personales, de clientes ni secretos.
