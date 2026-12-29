# Plan de la Fase 0: Fundación

Objetivo: dejar la base de la librería lista para implementar componentes. Al terminar, `Button` está construido con pruebas, accesibilidad y documentación, y sirve como referencia para las demás fases.

Cada tarea sale en su propia rama y su propio PR, con su changeset. El nivel de modelo indica quién la ejecuta (ver "Modelos" en `CLAUDE.md`).

## Estado

Leyenda: `[ ]` pendiente · `[~]` en curso · `[x]` terminada · `[!]` bloqueada

## Tareas

| # | Tarea | Modelo | Criterio de aceptación | Estado |
| --- | --- | --- | --- | --- |
| 0.1 | Crear `package.json` de la librería: nombre `ceiba-suite`, `type: module`, `react` y `react-dom` como peer dependencies (19), `exports` por componente. | Sonnet | `pnpm install` sin errores. Versiones verificadas con `pnpm view`. | [x] |
| 0.2 | Configurar TypeScript en `strict`, sin `any`, con alias `@/*`. | Sonnet | `pnpm tsc --noEmit` pasa sin errores. | [x] |
| 0.3 | Configurar Vite en modo librería: salida ESM y `.d.ts` con `tsc --emitDeclarationOnly`. | Sonnet | `pnpm build` genera `dist/` con JS y `.d.ts`. Un proyecto JavaScript importa el paquete sin error. | [x] |
| 0.4 | Crear `src/tokens/theme.css` con `@theme` (sin `inline`) desde la colección "Semántico" y "Primitivos" de Figma. | Sonnet | Las clases `bg-primary`, `text-foreground`, etc. existen. Ningún valor fuera de los tokens. | [x] |
| 0.5 | Crear `utils/cn.ts` con `clsx` y `tailwind-merge`. | Haiku | Pruebas unitarias: el `className` del consumidor gana sobre la clase base. | [x] |
| 0.6 | Instalar y configurar el stack de pruebas y lint (ESLint con límites como error). | Sonnet | `pnpm test` y `pnpm lint` pasan. El lint rechaza `any`, archivos de más de 200 líneas, complejidad mayor que 10 e imports hacia capas superiores. | [x] |
| 0.7 | Crear `CustomProvider` con `locale` (por defecto inglés), `rtl` y `colors`. | Sonnet | Pruebas: cambia el locale, aplica el color de tema como variable CSS sobre su contenedor. | [x] |
| 0.8 | Utilidades: `Animation`, `DOMHelper`, `VisuallyHidden`, `useMediaQuery`, `useBreakpointValue`. Una por PR. | Sonnet | Pruebas de comportamiento de cada una. Breakpoints de Tailwind. `Animation`, `DOMHelper`, `VisuallyHidden` y `useMediaQuery`: hechas. | [~] |
| 0.9 | Decidir overlays: Headless UI o Floating UI, con pruebas comparativas. Dejar la decisión en `docs/dependencias.md`. | Opus | Decisión documentada con motivo. Sin dependencia nueva sin aprobación de Joan. | [ ] |
| 0.10 | Configurar Changesets y el flujo de `CHANGELOG.md`. | Haiku | `pnpm changeset` crea un archivo válido. | [ ] |
| 0.11 | Implementar `Button` como referencia: props de RSuite, estados (`disabled`, `loading`), foco visible, pruebas de comportamiento, revisión a 375, 768 y 1280 px. | Sonnet | Pruebas en verde. Revisión de accesibilidad registrada en el PR. | [ ] |
| 0.12 | Revisar el PR de `Button` y validar el flujo completo. | Opus | Lista de observaciones resuelta. Se confirma que el flujo sirve para las demás fases. | [ ] |
| 0.13 | Cerrar la fase: actualizar `CHANGELOG.md`, `docs/fases.md` y este plan. | Opus | Todas las tareas anteriores en `[x]`. Versión `0.1.0` lista para publicar cuando Joan lo decida. | [ ] |

## Reglas de la fase

- Una tarea por sesión. Al terminar, `/clear` antes de la siguiente.
- Si una tarea necesita una dependencia nueva, se detiene y pregunta a Joan antes de instalarla.
- Si una tarea cambia la API pública, se detiene y pregunta a Joan antes de cerrarla.
- Las pruebas se escriben antes que la implementación.
