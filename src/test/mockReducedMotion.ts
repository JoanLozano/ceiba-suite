import { vi } from 'vitest';

/** jsdom no trae `matchMedia`; devuelve una función para cambiar la preferencia en caliente. */
export function mockReducedMotion(initial: boolean) {
  let matches = initial;
  const listeners = new Set<() => void>();

  vi.stubGlobal('matchMedia', () => ({
    get matches() {
      return matches;
    },
    addEventListener: (_: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_: string, listener: () => void) => listeners.delete(listener),
  }));

  return (next: boolean) => {
    matches = next;
    listeners.forEach((listener) => listener());
  };
}
