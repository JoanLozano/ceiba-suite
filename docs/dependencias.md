# Dependencias de ceiba-suite

## Política

1. Ninguna dependencia de runtime se agrega sin una entrada en esta tabla.
2. Una dependencia se justifica solo si implementarla por cuenta propia sería más riesgoso: accesibilidad, posicionamiento, fechas, validación.
3. Cada dependencia debe tener licencia compatible con MIT (MIT, BSD, Apache-2.0 o ISC). Verificar antes de aprobarla.
4. Las dependencias de RSuite no se heredan automáticamente. Cada una se revisa aquí.

## Dependencias de RSuite 6.3.1 (runtime)

| Dependencia | Decisión | Fase | Motivo |
| --- | --- | --- | --- |
| `@rsuite/icons` | Eliminar | — | Se reemplaza por `@heroicons/react`. |
| `@babel/runtime` | Eliminar | — | El build lo hace Vite; no hace falta. |
| `@juggle/resize-observer` | Eliminar | — | Los navegadores mínimos ya tienen `ResizeObserver`. |
| `classnames` | Reemplazar por `clsx` | 0 | Misma función, paquete más pequeño. |
| `lodash` | Eliminar | — | Usar funciones nativas. Si falta una función, escribirla. |
| `dom-lib` | Eliminar | — | Usar APIs nativas del DOM. |
| `react-use-set` | Eliminar | — | Si hace falta, un hook propio dentro de `hooks`. |
| `react-textarea-autosize` | Evaluar | 1 | Probablemente se resuelve con lógica propia y `ResizeObserver`. |
| `schema-typed` | Aprobar | 1b | Mantiene la compatibilidad con `Form` y `Schema` de RSuite. |
| `date-fns` | Aprobar | 5a | Manejo de fechas. No se reimplementa el calendario ni el formateo. |
| `@floating-ui/react` | Aprobar | 2 | Posicionamiento de Popover, Tooltip, Dropdown y pickers, con ajuste a los bordes de la ventana. |
| `react-window` | Evaluar | 5b | Tablas virtuales. Decidir al llegar a la fase. |
| `rsuite-table` | Evaluar | 5b | Tablas. Decidir al llegar a la fase, comparando con alternativas. |

## Dependencias nuevas (propias del proyecto)

| Dependencia | Decisión | Fase | Motivo |
| --- | --- | --- | --- |
| `@heroicons/react` | Aprobar | 0 | Iconos. Regla de iconos en `CLAUDE.md`. |
| `clsx` | Aprobar | 0 | Concatenar clases condicionales. |

## Dependencias de desarrollo

| Dependencia | Decisión | Motivo |
| --- | --- | --- |
| Stack de pruebas | Pendiente | Joan compartirá la propuesta. Se agregará aquí al aprobarla. |
