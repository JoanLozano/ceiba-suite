import { useCallback, useMemo, useSyncExternalStore } from 'react';
import { toMediaQuery, type BreakpointQuery } from '../utils/breakpoints.js';

/** Un nombre de breakpoint o una consulta de CSS. */
export type Query = BreakpointQuery | (string & {});

const isSupported = () => typeof window !== 'undefined' && !!window.matchMedia;

/**
 * Indica si se cumple cada consulta, en el mismo orden. En el servidor y con `enabled` en
 * `false` todas valen `false`.
 */
export function useMediaQuery(query: Query | Query[], enabled = true): boolean[] {
  // Un texto como dependencia permite pasar un arreglo nuevo en cada render.
  const key = JSON.stringify((Array.isArray(query) ? query : [query]).map(toMediaQuery));
  const queries = useMemo(() => JSON.parse(key) as string[], [key]);

  const subscribe = useCallback(
    (onChange: () => void) => {
      const lists = enabled && isSupported() ? queries.map((q) => window.matchMedia(q)) : [];
      lists.forEach((list) => list.addEventListener('change', onChange));

      return () => lists.forEach((list) => list.removeEventListener('change', onChange));
    },
    [queries, enabled],
  );

  // La instantánea es un texto ("101"): se compara por valor y el resultado queda estable.
  const none = () => '0'.repeat(queries.length);
  const snapshot = useSyncExternalStore(
    subscribe,
    () =>
      enabled && isSupported()
        ? queries.map((q) => (window.matchMedia(q).matches ? '1' : '0')).join('')
        : none(),
    none,
  );

  return useMemo(() => Array.from(snapshot, (bit) => bit === '1'), [snapshot]);
}
