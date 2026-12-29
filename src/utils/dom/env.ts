/*
 * Funciones de DOM con los nombres y firmas de `dom-lib` 3.3 (MIT, HYPERS, Inc.), que usa
 * RSuite. Reescritas con APIs nativas para los navegadores mínimos.
 */
export const canUseDOM = !!(typeof window !== 'undefined' && window.document?.createElement);
