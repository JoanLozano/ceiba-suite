# ceiba-suite

Derivado de RSuite 6.3.1 (MIT), con Tailwind CSS v4 y React 19.

Documentos de referencia:

- Fases y componentes: `docs/fases.md`
- Principios de diseño y de código: `docs/principios.md`
- Arquitectura de la librería: `docs/arquitectura.md`
- Dependencias permitidas: `docs/dependencias.md`
- Historial de cambios: `CHANGELOG.md`

## Idioma

- Código, identificadores, nombres de archivos, commits, ramas y PRs: **inglés**.
- Documentación (`docs/`, `README.md`) y comentarios de explicación: **español**.
- Textos visibles por defecto: **inglés**. Las traducciones se entregan mediante `locale` en `CustomProvider`; el español es un locale más.

## Reglas de implementación

- Tailwind v4 con `@theme`. Los tokens vienen de Figma: colores, espaciado, tipografía, radios y sombras. Nunca usar valores fuera de los tokens.
- Props y tipos idénticos a RSuite 6.3.1 (`appearance`, `color`, `size`, etc.). Usar `variant` o `tone` solo para props nuevas que RSuite no tiene.
- Modo oscuro mediante tokens semánticos reasignados en `@theme`, no con clases `dark:` en los componentes.
- Mobile first: las clases sin prefijo son la base móvil. Breakpoints de Tailwind v4: `sm` 640 px, `md` 768 px, `lg` 1024 px, `xl` 1280 px. Revisar cada componente en 375 px, 768 px y 1280 px.
- Área táctil: mínimo 24 × 24 px (WCAG 2.2 AA, 2.5.8); objetivo recomendado 44 px.
- Accesibilidad: WCAG 2.2 AA. HTML nativo antes que ARIA. Todo debe poder usarse con teclado.
- Cada componente lleva pruebas de comportamiento y revisión de accesibilidad.
- Navegadores mínimos (los de Tailwind v4): Chrome 111, Safari 16.4, Firefox 128.
- React 19 como peer dependency. `ref` llega como prop; no usar `forwardRef`.
- Sin `any`.
- Iconos de `@heroicons/react`: `24/outline` por defecto; `16/solid` por debajo de 20 px.
- Clases de Tailwind completas, nunca concatenadas por partes.
- Solo dependencias aprobadas en `docs/dependencias.md`. Una dependencia nueva requiere agregarla ahí antes de usarla.

## Versionado y publicación

- Semantic Versioning: `MAJOR.MINOR.PATCH`.
- Mientras el paquete esté en `0.x`, un cambio incompatible sube `MINOR`.
- Cada PR que cambie API o comportamiento incluye un changeset (`.changeset/`) con el tipo de cambio.
- `CHANGELOG.md` se genera a partir de los changesets y sigue el formato Keep a Changelog.
- La publicación sale de la rama `produccion` con el tag `vX.Y.Z`.

## Flujo de trabajo

- Una rama y un PR por componente.
- Cada issue de componente pertenece al milestone de su fase.
- Antes de abrir un PR: pruebas en verde, revisión en las tres medidas, revisión de accesibilidad y changeset.

## Pendiente

- Stack de pruebas: pendiente de definir.
