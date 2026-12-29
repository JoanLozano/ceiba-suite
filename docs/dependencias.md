# Dependencias de ceiba-suite

## Política

1. Ninguna dependencia de runtime se agrega sin una entrada en esta tabla.
2. Una dependencia se justifica solo si implementarla por cuenta propia sería más riesgoso: accesibilidad, posicionamiento, fechas, validación.
3. Cada dependencia debe tener licencia compatible con MIT (MIT, BSD, Apache-2.0 o ISC). Verificar antes de aprobarla.
4. Las dependencias de RSuite no se heredan automáticamente. Cada una se revisa aquí.
5. La librería no importa íconos de ningún conjunto para uso público; ver "Íconos" abajo.

## Dependencias de RSuite 6.3.1 (runtime)

| Dependencia | Decisión | Fase | Motivo |
| --- | --- | --- | --- |
| `@rsuite/icons` | Eliminar | — | Se reemplaza por la política de íconos de abajo. |
| `@babel/runtime` | Eliminar | — | El build lo hace Vite; no hace falta. |
| `@juggle/resize-observer` | Eliminar | — | Los navegadores mínimos ya tienen `ResizeObserver`. |
| `classnames` | Reemplazar por `clsx` | 0 | Misma función, paquete más pequeño. |
| `lodash` | Eliminar | — | Usar funciones nativas. Si falta una función, escribirla. |
| `dom-lib` | Eliminar | — | Usar APIs nativas del DOM. |
| `react-use-set` | Eliminar | — | Si hace falta, un hook propio dentro de `hooks`. |
| `react-textarea-autosize` | Evaluar | 1 | Probablemente se resuelve con lógica propia y `ResizeObserver`. |
| `schema-typed` | Aprobar | 1b | Mantiene la compatibilidad con `Form` y `Schema` de RSuite. |
| `date-fns` | Aprobar | 0 | Fechas. RSuite lo usa y sus props de formato dependen de sus tokens. Tree-shakeable: se importa función por función. |
| `@floating-ui/react` | Evaluar contra Headless UI | 2 | Posicionamiento de Popover, Tooltip y Dropdown. Ver "Overlays" abajo. |
| `@headlessui/react` | Evaluar | 2 | Posicionamiento, foco y portales en overlays, en una sola dependencia. |
| `react-window` | Evaluar | 5b | Tablas virtuales. Decidir al llegar a la fase. |
| `rsuite-table` | Evaluar | 5b | Tablas. Comparar con TanStack Table y Virtual antes de decidir. |

## Dependencias nuevas (propias del proyecto)

| Dependencia | Decisión | Fase | Motivo |
| --- | --- | --- | --- |
| `clsx` | Aprobar | 0 | Concatenar clases condicionales. |
| `tailwind-merge` | Aprobar | 0 | Permite que el `className` del consumidor gane sobre las clases base del componente. Función `cn` en `utils`. |
| `@heroicons/react` | Aprobar | 0 | Íconos propios de la librería (por ejemplo, cerrar). Uso interno. |
| `motion` | Diferir | Posterior | Solo si hace falta para gestos o animaciones interrumpibles. Ver `docs/principios.md`, sección Movimiento. |

## Íconos

- La librería no depende de un conjunto de íconos para su API pública.
- Los componentes aceptan cualquier ícono como `ReactNode` en props como `startIcon` y `endIcon`. Así conviven Heroicons, Lucide u otros.
- Heroicons se usa solo dentro de la librería, en íconos propios.
- Documentación: se recomienda usar un solo conjunto por aplicación para mantener el mismo trazo y tamaño.

## Fechas

- `date-fns` es la librería de fechas de la librería. Las props que reciben fechas aceptan `Date`.
- Los formatos siguen los tokens de `date-fns`, igual que en RSuite.
- Las aplicaciones pueden seguir usando `dayjs` para hablar con su backend; no hay conflicto entre ambas.

## Overlays

Modal, Drawer, Popover, Tooltip y Dropdown comparten foco, teclado, portales y posicionamiento. Se evalúan dos opciones en la Fase 2:

- `@floating-ui/react` más un `FocusScope` propio en `primitives`.
- `@headlessui/react`, que ya incluye esas piezas.

La decisión se toma con pruebas de comportamiento contra la API de RSuite. Cualquiera de las dos debe quedar detrás de `primitives`, para que los componentes no dependan de ella directamente.

## Dependencias de desarrollo

| Dependencia | Decisión | Motivo |
| --- | --- | --- |
| TypeScript | Aprobar | Tipado por defecto; la build publica `.d.ts`. Fijado en `~6.0`: `typescript-eslint` aún no admite 6.1 ni 7. Licencia Apache-2.0. |
| `@types/react` | Aprobar | Tipos de React 19 (MIT). |
| `@types/react-dom` | Aprobar | Tipos de React DOM 19 (MIT). |
| Vite | Aprobar | Build en modo librería (ver `docs/arquitectura.md`). Licencia MIT. |
| Tailwind CSS | Aprobar | Estilos y tokens (`@theme`), versión 4. Licencia MIT. |
| `vitest` | Aprobar | Ejecuta las pruebas; reutiliza la configuración de Vite (MIT). |
| `jsdom` | Aprobar | DOM para las pruebas (MIT). |
| `@testing-library/react` y `@testing-library/dom` | Aprobar | Pruebas de comportamiento de componentes (MIT). |
| `@testing-library/user-event` | Aprobar | Simula teclado y clic como lo hace una persona (MIT). |
| `@testing-library/jest-dom` | Aprobar | Aserciones sobre el DOM (MIT). |
| `eslint` y `@eslint/js` | Aprobar | Lint, con los límites como error (MIT). |
| `typescript-eslint` | Aprobar | Lint de TypeScript; prohíbe `any` (MIT). |
| `eslint-plugin-react-hooks` | Aprobar | Reglas de hooks (MIT). |
| `eslint-plugin-boundaries` | Aprobar | Regla de dependencias entre capas. Resuelve imports con `eslint.resolver.js`, propio (MIT). |
