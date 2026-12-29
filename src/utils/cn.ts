import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Une clases condicionales y resuelve conflictos de Tailwind.
 * Las entradas se procesan en orden: lo que llega al final (normalmente el
 * `className` del consumidor) reemplaza a la clase base en conflicto.
 * Uso interno: no se exporta desde `src/index.ts`.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
