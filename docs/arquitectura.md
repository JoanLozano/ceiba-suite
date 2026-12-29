# Arquitectura de ceiba-suite

Este documento describe cómo está organizado el código de la librería, qué depende de qué y dónde vive cada decisión. Las reglas de estilo y de código están en `docs/principios.md`; las dependencias permitidas, en `docs/dependencias.md`.

## Capas

El código se organiza en capas. Una capa solo depende de las que están por debajo de ella.

```
┌──────────────────────────────────────────────┐
│ components   Button, Modal, Form, Table...   │  API pública
├──────────────────────────────────────────────┤
│ hooks        useDisclosure, useFocusTrap...  │  Estado y comportamiento
├──────────────────────────────────────────────┤
│ primitives   Portal, FocusScope, Positioner  │  Bloques reutilizables sin estilo de marca
├──────────────────────────────────────────────┤
│ utils        Funciones puras, sin React      │  Cálculo, formato, validación
├──────────────────────────────────────────────┤
│ tokens       @theme (generado desde Figma)   │  Colores, espaciado, tipografía, radios, sombras
└──────────────────────────────────────────────┘
```

Regla de dependencias: `components` → `hooks` → `utils`, y `components` → `primitives` → `utils`. Ninguna capa importa desde una capa superior. `tokens` no importa código; se consume como clases de Tailwind y variables CSS.

`providers` puede importar `hooks`, `locales` y `utils`; los componentes pueden importar `providers` y `locales`. `locales` no importa otras capas. `pnpm lint` hace cumplir estas reglas (`eslint.config.js`).

## Estructura de carpetas

```
src/
  tokens/          theme.css (@theme), generado o revisado desde Figma
  utils/           funciones puras con pruebas unitarias
  hooks/           useX, un archivo por hook
  primitives/      bloques de comportamiento: Portal, FocusScope, Positioner...
  providers/       CustomProvider (locale, rtl, colors)
  locales/         enGB.ts (por defecto), esES.ts, ...
  components/
    Button/
      Button.tsx
      Button.test.tsx
      index.ts
    Modal/
      ...
  index.ts         punto de entrada público
docs/
  fases.md, principios.md, dependencias.md, arquitectura.md
```

Reglas de archivos:

- Un componente por carpeta. El nombre de la carpeta, del archivo y del export coinciden.
- Cada componente exporta desde su `index.ts`. El `src/index.ts` reexporta todos los componentes.
- Sin archivos CSS por componente. Los estilos son clases de Tailwind dentro del TSX, con nombres completos, nunca concatenados por partes.
- Las pruebas viven junto al componente (`Button.test.tsx`).

## Tokens y tema

- Los tokens salen de Figma: colección "Primitivos" (escalas de color, espaciado, tipografía, radios, sombras), colección "Semántico" (background, foreground, primary, border, danger, success) y colección "Tipografía".
- En `src/tokens/theme.css` se traducen a `@theme` de Tailwind v4. Los semánticos son los que usan los componentes; los primitivos solo se referencian desde ahí.
- Los nombres son los de Figma aunque difieran de Tailwind v4: `rounded-sm` mide 2 px (en v4, 4 px) y `shadow-sm` es la sombra más suave (en v4, `shadow-xs`).
- Figma todavía no define modo oscuro.
- El modo oscuro cambia los valores de los semánticos (por ejemplo, con un selector de clase en `:root` o `[data-theme]`), no con clases `dark:` en los componentes.
- Configuración por proyecto: `CustomProvider` acepta `colors` y los aplica como variables CSS sobre su contenedor (`display: contents`). Por ahora solo colores. Lo que se monte fuera de ese contenedor, como un portal en `body`, no los hereda: se resuelve con los portales de la Fase 2.
- Movimiento (duraciones y curvas): pendiente de definir como colección en Figma. Mientras tanto, los valores vienen de `docs/principios.md` cuando se agregue esa sección.

## Tipado y distribución

- El código fuente es TypeScript, en modo `strict`. Sin `any`.
- La build publica JavaScript (ESM) y archivos `.d.ts`. Un proyecto en JavaScript importa la librería igual que uno en TypeScript, sin configuración de tipos.

## Props y API pública

- Las props son idénticas a RSuite 6.3.1 (`appearance`, `color`, `size`, `block`, etc.). Las props nuevas usan `variant` o `tone`, y solo cuando RSuite no tiene equivalente.
- Cada componente acepta los atributos nativos del elemento que renderiza y reenvía `ref` como prop (React 19, sin `forwardRef`).
- `as` permite cambiar el elemento renderizado cuando hace falta (por ejemplo, el nivel de `Heading`).
- La API pública se considera estable desde la versión `1.0.0`. Hasta entonces, los cambios incompatibles suben la versión `MINOR` y se documentan en `CHANGELOG.md`.

## Internacionalización

- Los textos visibles por defecto están en inglés, en `locales/enGB.ts`, con la forma del `locale` de RSuite. Cada componente agrega ahí los suyos.
- `CustomProvider` recibe `locale` (por ejemplo `esES`) y reemplaza esos textos. El español es un locale más, no un caso especial.
- Ningún componente tiene textos en español fijos.
- Las fechas y números se formatean con el locale activo. Si se usa `date-fns`, se importan solo los locales necesarios.

## Estado y comportamiento

- El estado vive en hooks. El componente recibe estado controlado o no controlado con el mismo patrón que RSuite (`value` / `defaultValue`, `open` / `defaultOpen`).
- Foco, teclado, atajos y gestión de capas (Modal, Drawer, Popover) se implementan una vez en `primitives` y se reutilizan.
- El posicionamiento de Popover, Tooltip, Dropdown y pickers viene de `primitives/Positioner`. Su implementación depende de la decisión sobre `@floating-ui/react` (ver `docs/dependencias.md`).
- Las animaciones usan transiciones y `keyframes` de CSS, con respaldo sin animación y respeto por `prefers-reduced-motion`. No hay animaciones en JavaScript por defecto.
- El movimiento es provisional hasta que Figma defina sus tokens: `duration-300` y las curvas de Tailwind, con los `keyframes` de RSuite en `src/tokens/motion.css`.
- `Animation` apaga el movimiento desde JavaScript (no con `motion-reduce:`), para que `reduceMotion` pueda imponerse sobre la preferencia del sistema.

## Accesibilidad

- HTML nativo antes que ARIA. Si un componente necesita roles personalizados, se documenta el motivo en su archivo.
- Todo componente es operable con teclado y tiene foco visible.
- Áreas táctiles de 24 px como mínimo y 44 px como objetivo.
- Cada componente pasa una revisión de accesibilidad (WCAG 2.2 AA) antes de su PR.

## Build y publicación

- Gestor de paquetes: pnpm.
- Build: Vite en modo librería, con salida ESM y tipos TypeScript.
- El código publicado usa imports relativos con extensión `.js` (`./Button.js`). `tsc` no traduce el alias `@/` en los `.d.ts`, y sin extensión los tipos no resuelven en proyectos con `moduleResolution: nodenext`.
- `DOMHelper` reemplaza a `dom-lib` con funciones propias en `utils/dom`. Quedan aplazadas `WheelHandler`, `DOMMouseMoveTracker`, `PointerMoveTracker` y `translateDOMPositionXY` hasta que un componente las necesite.
- Los componentes con `as` tipan sus props con `PolymorphicProps` (`utils/polymorphic.ts`): los atributos y la `ref` dependen del elemento elegido.
- `useMediaQuery` usa los breakpoints de Tailwind (`utils/breakpoints.ts`). Son valores fijos: un `--breakpoint-*` cambiado en CSS no llega al hook. `mdDown` incluye el tramo `md`, a diferencia de `max-md:`.
- En `useBreakpointValue`, si todas las claves son breakpoints simples gana el más grande que se cumpla; con rangos o consultas de CSS, la última clave del objeto. RSuite siempre usa el orden del objeto.
- `ceiba-suite/theme.css` publica los tokens, el movimiento y el `@source` de la librería. La aplicación lo importa después de `tailwindcss`.
- Exports por componente (`ceiba-suite/Button`, etc.) para que las aplicaciones solo carguen lo que usan, y un export principal para el resto.
- `react` y `react-dom` son peer dependencies (React 19). Ninguna otra dependencia de runtime se publica sin estar aprobada en `docs/dependencias.md`.
- Navegadores mínimos: Chrome 111, Safari 16.4, Firefox 128.
- Versionado: Semantic Versioning. Cada PR que cambie API o comportamiento incluye un changeset, y `CHANGELOG.md` se genera a partir de ellos.

## Pruebas

- **Comportamiento**: cada componente se prueba como lo usa una persona (teclado, clic, foco, estados), no por detalles de implementación.
- **Accesibilidad**: revisión automática y manual del componente antes del PR.
- **Responsivo**: revisión en 375 px, 768 px y 1280 px.
- **Utilidades**: pruebas unitarias para toda función en `utils`.
- Stack: Vitest con `jsdom` y Testing Library; la preparación está en `src/test/setup.ts`. Comandos: `pnpm test`, `pnpm lint` y `pnpm typecheck`.

## Decisiones pendientes

| Tema | Estado |
| --- | --- |
| Overlays: `@floating-ui/react` o `@headlessui/react` | Pendiente de evaluación (Fase 2) |
| `date-fns` para fechas | Aprobado (Fase 0) |
| `rsuite-table` o alternativa para tablas | Pendiente de evaluación (Fase 5b) |
| Colección de movimiento en Figma | Pendiente |
| Stack de pruebas | Aprobado (Fase 0): Vitest y Testing Library |
| Revisión automática de accesibilidad | Pendiente: `axe-core` es MPL-2.0, fuera de las licencias permitidas |
