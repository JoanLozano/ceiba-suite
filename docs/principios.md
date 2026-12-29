# Principios de ceiba-suite

Estos principios aplican a todo el código del proyecto. El código va en inglés; esta documentación, en español.

## SOLID aplicado a componentes

- **Responsabilidad única.** El componente presenta. El estado vive en hooks (`useX`) y los cálculos en funciones puras dentro de `utils`.
- **Abierto a extensión.** Se extiende con `appearance`, `color`, `size` y composición (`as`, `render*`), no con props pensadas para un caso concreto.
- **Sustitución.** Acepta los atributos nativos del elemento que renderiza y reenvía `ref`. Se comporta como ese elemento.
- **Interfaces pequeñas.** Solo las props que el componente usa. Si hay muchos booleanos, dividir el componente o componerlo.
- **Dependencias hacia abajo.** `components` → `primitives` → `utils`; `hooks` → `utils`. Un componente no depende de un hermano sin necesidad.

## Clean Code

- Nombres que expresan la intención.
- Funciones cortas, sin efectos ocultos y sin valores mágicos: usar tokens o constantes con nombre.
- Los comentarios explican el porqué, no el qué. Sin código muerto ni comentado.

## DRY sin abstraer antes de tiempo

- Foco, teclado, posicionamiento y capas se escriben una sola vez en `primitives`.
- Colores y medidas salen de los tokens, nunca de valores sueltos.
- Extraer código cuando se repite la misma idea (regla de tres), no solo cuando se parece.

## Mobile first

- Las clases sin prefijo son la base móvil. `sm:`, `md:`, `lg:` y `xl:` solo amplían.
- Pruebas en 375 px, 768 px y 1280 px.
- Área táctil de 24 px como mínimo y 44 px como objetivo.
- Ninguna función depende solo del cursor encima (`hover`).

## Buenas prácticas

- HTML nativo antes que ARIA o JavaScript.
- Todo se puede usar con teclado.
- Accesibilidad: WCAG 2.2 AA.
- SEO: el contenido va en el HTML renderizado por el servidor. La navegación usa `<a href>`. El nivel del encabezado lo elige quien usa el componente (`as` en `Heading`).
- Sin `any`, sin clases `dark:`, sin `forwardRef`.
- Iconos de `@heroicons/react`.
- Navegadores mínimos: Chrome 111, Safari 16.4, Firefox 128.

## Idioma y textos

- Código, identificadores y commits en inglés.
- Textos visibles por defecto en inglés. Las traducciones llegan por `locale` en `CustomProvider`.
