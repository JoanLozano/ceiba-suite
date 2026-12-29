/*
 * Consultas con nombre de `useMediaQuery`, con los nombres de RSuite 6.3.1 y los breakpoints
 * de Tailwind v4. Un proyecto que cambie `--breakpoint-*` en CSS no cambia estos valores.
 */

/** De menor a mayor. `xxl` es un alias de `2xl`. */
const NAMES = ['xs', 'sm', 'md', 'lg', 'xl', 'xxl', '2xl'] as const;

export type Breakpoint = (typeof NAMES)[number];

const MIN_WIDTH: Record<Breakpoint, number> = {
  xs: 0,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  xxl: 1536,
  '2xl': 1536,
};

type Ranges<T extends readonly string[]> = T extends readonly [
  infer First extends string,
  ...infer Rest extends string[],
]
  ? `${First}To${Capitalize<Rest[number]>}` | Ranges<Rest>
  : never;

export type BreakpointQuery =
  | Breakpoint
  | `${Breakpoint}Down`
  | `${Breakpoint}Only`
  | Ranges<typeof NAMES>;

const min = (name: Breakpoint) => `(min-width: ${MIN_WIDTH[name]}px)`;

/** Límite superior del tramo de `name`; `undefined` en el último, que no lo tiene. */
function max(name: Breakpoint): string | undefined {
  const next = NAMES.map((other) => MIN_WIDTH[other]).find((width) => width > MIN_WIDTH[name]);

  // 0.02px evita que el redondeo del navegador incluya el breakpoint siguiente.
  return next === undefined ? undefined : `(max-width: ${next - 0.02}px)`;
}

const between = (from: Breakpoint, to: Breakpoint) =>
  [min(from), max(to)].filter(Boolean).join(' and ');

const capitalize = (name: string) => name.charAt(0).toUpperCase() + name.slice(1);

function entries(name: Breakpoint, index: number): [string, string][] {
  return [
    // `xs` es la base móvil: solo por debajo de `sm`.
    [name, name === 'xs' ? (max(name) as string) : min(name)],
    [`${name}Down`, max(name) ?? 'all'],
    [`${name}Only`, between(name, name)],
    ...NAMES.slice(index + 1).map((to): [string, string] => [
      `${name}To${capitalize(to)}`,
      between(name, to),
    ]),
  ];
}

const QUERIES = new Map(NAMES.flatMap(entries));

/** Convierte un nombre en su consulta; cualquier otro texto se toma como consulta de CSS. */
export function toMediaQuery(query: string): string {
  return QUERIES.get(query) ?? query;
}

const isBreakpoint = (query: string): query is Breakpoint => Object.hasOwn(MIN_WIDTH, query);

/**
 * Ordena de menor a mayor si todas las consultas son breakpoints simples. Con rangos o
 * consultas de CSS no hay un tamaño que comparar y se conserva el orden recibido.
 */
export function sortBySize(queries: string[]): string[] {
  if (!queries.every(isBreakpoint)) return queries;

  return [...queries].sort((a, b) => MIN_WIDTH[a] - MIN_WIDTH[b]);
}
