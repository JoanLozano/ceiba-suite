# ceiba-suite

Librería de componentes de React con Tailwind CSS v4 y tokens de diseño de Figma.

> **Estado:** en construcción.

## Basado en RSuite

ceiba-suite es un derivado de [RSuite](https://github.com/rsuite/rsuite) 6.3.1, publicado bajo licencia MIT. Conserva la API de RSuite donde existe y reemplaza sus estilos y dependencias.

## Documentación

- [Fases y componentes](docs/fases.md)
- [Principios de diseño y de código](docs/principios.md)
- [Dependencias](docs/dependencias.md)
- [Historial de cambios](CHANGELOG.md)

## Estilos

La aplicación usa Tailwind CSS v4 e importa los estilos de la librería después de `tailwindcss`:

```css
@import 'tailwindcss';
@import 'ceiba-suite/theme.css';
```

## Requisitos

- React 19
- Chrome 111, Safari 16.4 o Firefox 128 en adelante

## Licencia

[MIT](LICENSE). Conserva el aviso de copyright original de RSuite.
