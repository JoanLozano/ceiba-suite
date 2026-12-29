# Principios de ceiba-suite

Estos principios aplican a todo el código del proyecto. El código va en inglés; esta documentación, en español.

## SOLID aplicado a componentes

- **Responsabilidad única.** El componente presenta. El estado vive en hooks (`useX`) y los cálculos en funciones puras dentro de `utils`.
- **Abierto a extensión.** Se extiende con `appearance`, `color`, `size` y composición (`as`, render props), no con props pensadas para un caso concreto.
- **Sustitución.** Acepta los atributos nativos del elemento que renderiza y reenvía `ref`. Se comporta como ese elemento.
- **Interfaces pequeñas.** Solo las props que el componente usa. Si hay muchos booleanos, dividir el componente o componerlo.
- **Dependencias hacia abajo.** `components` → `primitives` → `utils`; `hooks` → `utils`. Un componente no depende de un hermano sin necesidad.

## Props y API

- Props idénticas a RSuite 6.3.1 (`appearance`, `color`, `size`, `block`, etc.). Se mantienen los nombres de RSuite, sin excepciones.
- `variant` o `tone` solo para props nuevas que RSuite no tiene.

## Clean Code

- Nombres que expresan la intención. Booleanos con `is`, `has` o `can`.
- Funciones cortas, sin efectos ocultos y sin valores mágicos: usar tokens o constantes con nombre.
- Los comentarios explican el porqué, no el qué. Sin código muerto ni comentado.
- Límites de lint como error, no como advertencia: 200 líneas por archivo y complejidad 10.

## DRY sin abstraer antes de tiempo

- Foco, teclado, posicionamiento y capas se escriben una sola vez en `primitives`.
- Colores y medidas salen de los tokens, nunca de valores sueltos.
- Extraer código cuando se repite la misma idea (regla de tres), no solo cuando se parece.

## Tema

- Los tokens semánticos se definen en `@theme` (sin `inline`), para que el valor se pueda redefinir en tiempo de ejecución.
- `CustomProvider` acepta `colors` (por ejemplo `primary`) y lo aplica como variables CSS sobre su contenedor. Así cada proyecto configura sus colores sin tocar la librería.
- Modo oscuro: cambian los valores de los tokens semánticos, no se usan clases `dark:`.

## Mobile first

- Las clases sin prefijo son la base móvil. `sm:`, `md:`, `lg:` y `xl:` solo amplían.
- Pruebas en 375 px, 768 px y 1280 px.
- Área táctil de 24 px como mínimo y 44 px como objetivo.
- Ninguna función depende solo del cursor encima (`hover`).

## Movimiento

- Transiciones con utilidades de Tailwind (`transition`, `duration-*`, `ease-*`) y curvas tipo iOS como tokens.
- Entradas con `starting:` como mejora progresiva; sin soporte, no se anima.
- Todo movimiento va con `motion-safe:`, o se desactiva con `motion-reduce:`. Excepción: `Animation`, que lo apaga desde JavaScript para respetar `reduceMotion`.
- Sin animaciones en JavaScript por defecto.

## Tipado

- TypeScript por defecto, en `strict`.
- La build publica archivos `.d.ts`, así que los proyectos en JavaScript usan la librería sin cambios.
- Sin `any`.

## Buenas prácticas

- HTML nativo antes que ARIA o JavaScript.
- Todo se puede usar con teclado, con foco visible.
- Accesibilidad: WCAG 2.2 AA.
- Iconos: `@heroicons/react` solo para íconos propios de la librería. Los consumidores pasan cualquier ícono como `ReactNode`.
- Fechas: `date-fns`, con formatos de sus tokens.
- Clases de Tailwind completas, nunca concatenadas por partes.
- Navegadores mínimos: Chrome 111, Safari 16.4, Firefox 128.
- React 19 como peer dependency. `ref` llega como prop; no usar `forwardRef`.

## Idioma y textos

- Código, identificadores y commits en inglés.
- Textos visibles por defecto en inglés. Las traducciones llegan por `locale` en `CustomProvider`.
