import { sortBySize } from '../utils/breakpoints.js';
import { useMediaQuery, type Query } from './useMediaQuery.js';

export type BreakpointValues<T> = Partial<Record<Query, T>>;

export interface UseBreakpointValueOptions<T> {
  /** Valor cuando ninguna consulta se cumple, y en el servidor. */
  defaultValue?: T;
  /** Con `false` no se evalúan las consultas. */
  enabled?: boolean;
}

/**
 * Devuelve el valor de la consulta que se cumple. Si se cumplen varias gana el breakpoint más
 * grande; con rangos o consultas de CSS, la última clave del objeto.
 */
export function useBreakpointValue<T>(
  breakpoints: BreakpointValues<T>,
  options: UseBreakpointValueOptions<T> & { defaultValue: T },
): T;
export function useBreakpointValue<T>(
  breakpoints: BreakpointValues<T>,
  options?: UseBreakpointValueOptions<T>,
): T | undefined;
export function useBreakpointValue<T>(
  breakpoints: BreakpointValues<T>,
  { defaultValue, enabled }: UseBreakpointValueOptions<T> = {},
): T | undefined {
  const queries = sortBySize(Object.keys(breakpoints));
  const index = useMediaQuery(queries, enabled).lastIndexOf(true);

  return index === -1 ? defaultValue : breakpoints[queries[index] as Query];
}
