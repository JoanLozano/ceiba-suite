import { vi } from 'vitest';

/**
 * jsdom no trae `matchMedia`. Este doble evalúa `min-width` y `max-width` contra un ancho
 * simulado; cualquier otra consulta vale lo que diga `matching`.
 */
export function mockViewport(initial: number, matching: string[] = []) {
  let width = initial;
  const listeners = new Set<() => void>();
  const evaluate = (query: string) => {
    const limits = [...query.matchAll(/\((min|max)-width: ([\d.]+)px\)/g)];
    if (!limits.length) return query === 'all' || matching.includes(query);

    return limits.every(([, edge, value]) =>
      edge === 'min' ? width >= Number(value) : width <= Number(value),
    );
  };

  vi.stubGlobal('matchMedia', (query: string) => ({
    get matches() {
      return evaluate(query);
    },
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  }));

  return {
    listeners,
    resize(next: number) {
      width = next;
      listeners.forEach((listener) => listener());
    },
  };
}
