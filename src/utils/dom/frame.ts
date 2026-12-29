// Se llama a la función global en cada uso: guardada y llamada como método, el navegador la
// rechaza ("Illegal invocation"). Sin `requestAnimationFrame` (servidor) se usa un temporizador.
export function requestAnimationFramePolyfill(callback: FrameRequestCallback): number {
  if (typeof requestAnimationFrame === 'function') return requestAnimationFrame(callback);

  return setTimeout(() => callback(Date.now()), 16) as unknown as number;
}

export function cancelAnimationFramePolyfill(handle: number): void {
  if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(handle);
  else clearTimeout(handle);
}
