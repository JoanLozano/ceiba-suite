# Roadmap de ceiba-suite

Este documento ubica cada fase, sus dependencias y las decisiones que debe resolver. El plan detallado de cada fase se escribe al terminar la anterior, con lo que realmente quedó hecho (ver `CLAUDE.md`, sección Flujo de trabajo).

La lista de componentes de cada fase está en `docs/fases.md`.

## Orden y dependencias

```
0 ─┬─ 1 ─┬─ 1b
   │     ├─ 2 ─┬─ 2b
   │     │     ├─ 3
   │     │     ├─ 4a ─┬─ 4b ── 4c
   │     │     │      └─ 5a
   │     │     └─ 5b
   │     └─ 5c
   └─ (utilidades usadas por todas)
```

- **0** es prerrequisito de todo.
- **1** y **1b** pueden cerrarse antes de empezar 2.
- **2** necesita overlays (Modal, Popover) para 2b, 3, 4a, 4b y 5a.
- **4b** depende de 4a porque los pickers comparten entradas, etiquetas y árboles.
- **5b** y **5c** dependen de 1 y 2; pueden hacerse en paralelo con 3 o 4.

## Fases

| Fase | Nombre | Componentes | Depende de | Decisiones abiertas | Versión al cerrar |
| --- | --- | --- | --- | --- | --- |
| 0 | Fundación | 6 | — | Headless UI o Floating UI (0.9). Stack de pruebas (0.6). | 0.1.0 |
| 1 | Base de UI | 21 | 0 | Qué hace `Form` por dentro (Form Control) sin dependencias de terceros. | 0.2.0 |
| 1b | Integración de formularios | 5 | 1 | `schema-typed` (aprobación). Formik y React Hook Form: ¿adaptadores o dependencias de la librería? | 0.3.0 |
| 2 | Feedback y overlays | 14 | 0, 1 | Overlays: Headless UI o Floating UI (si no quedó en 0.9). `CommandPalette`: alcance. | 0.4.0 |
| 2b | Hooks de feedback | 4 | 2 | Alcance de `useToaster` frente a `Notification` y `Message`. | 0.5.0 |
| 3 | Navegación | 12 | 1, 2 | Comportamiento de `Nav` y `Navbar` frente a `Sidenav`. | 0.6.0 |
| 4a | Entrada avanzada | 13 | 1, 2 | `react-textarea-autosize` (evaluar). Árboles: un solo componente base para `Tree`, `CheckTree` y cascadas. | 0.7.0 |
| 4b | Pickers | 9 | 4a, 2 | Reutilización de `InputPicker` y `SelectPicker` entre pickers. | 0.8.0 |
| 4c | Búsqueda y locale | 2 | 4b | Forma de `useAsyncSearch` y `useLocaleSearch` (hooks o utilidades). | 0.9.0 |
| 5a | Fechas | 7 | 4b, 2 | `date-fns` (ya aprobado en Fase 0). Alcance de `Calendar` y locales. | 0.10.0 |
| 5b | Tablas | 6 | 1, 2 | `rsuite-table`, `react-window`, o TanStack Table y Virtual. Comparar antes de decidir. | 0.11.0 |
| 5c | Datos y media | 12 | 1 | `Charts`: librería de gráficas (dependencia nueva, requiere aprobación). `Carousel` y `Uploader` (accesibilidad de gestos). | 0.12.0 |

Versión `1.0.0`: al cerrar todas las fases y con la API estable. Antes, cada fase sube `MINOR`.

## Criterios de salida de una fase

Una fase está terminada cuando se cumple todo lo siguiente:

- Todos sus componentes tienen pruebas de comportamiento en verde.
- Cada componente tiene revisión de accesibilidad registrada en su PR.
- Cada componente se revisó a 375, 768 y 1280 px.
- Cada PR tiene su changeset.
- `CHANGELOG.md` está actualizado.
- Sus props coinciden con RSuite 6.3.1, o la diferencia está documentada.
- Las decisiones abiertas de la fase están resueltas en `docs/dependencias.md` o en `docs/arquitectura.md`.
- El reviewer (Opus) revisó el cierre, y Joan aprobó el paso a la siguiente fase.

## Cómo se escribe el plan de cada fase

1. Al cerrar una fase, el reviewer deja un resumen: qué quedó, qué cambió respecto al plan y qué decisiones se tomaron.
2. Joan revisa ese resumen en el chat de planeación.
3. Se escribe `docs/plan-fase-N.md` con tareas, modelo, criterio de aceptación y estado, igual que `docs/plan-fase-0.md`.
4. Se actualiza este roadmap si cambió alguna dependencia o decisión.
