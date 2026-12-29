import { describe, expect, it } from 'vitest';
import { cn } from './cn.js';

describe('cn', () => {
  it('deja que el className del consumidor gane sobre una clase base en conflicto', () => {
    expect(cn('rounded-md px-4', 'rounded-full')).toBe('px-4 rounded-full');
  });

  it('mantiene las clases que no entran en conflicto', () => {
    expect(cn('px-4 py-2', 'text-sm')).toBe('px-4 py-2 text-sm');
  });

  it('acepta condicionales y valores falsy', () => {
    const isActive = false;
    const isDisabled = true;

    expect(cn('font-medium', isActive && 'text-primary', isDisabled && 'opacity-50')).toBe(
      'font-medium opacity-50',
    );
    expect(cn('px-4', null, undefined, false, '', 0)).toBe('px-4');
  });

  it('acepta objetos y arreglos como clsx', () => {
    expect(cn(['px-4', { 'font-bold': true, italic: false }], 'py-2')).toBe('px-4 font-bold py-2');
  });

  it('devuelve cadena vacía sin entradas útiles', () => {
    expect(cn()).toBe('');
    expect(cn(false, null)).toBe('');
  });

  describe('tokens de src/tokens/theme.css', () => {
    it('mantiene text-sm (tamaño) y text-primary (color) a la vez', () => {
      expect(cn('text-sm', 'text-primary')).toBe('text-sm text-primary');
    });

    it('resuelve dos colores de texto en conflicto: gana el último', () => {
      expect(cn('text-foreground', 'text-muted-foreground')).toBe('text-muted-foreground');
    });

    it('resuelve rounded y rounded-sm en conflicto: gana el último', () => {
      expect(cn('rounded', 'rounded-sm')).toBe('rounded-sm');
      expect(cn('rounded-sm', 'rounded')).toBe('rounded');
    });

    it('resuelve shadow y shadow-md en conflicto: gana el último', () => {
      expect(cn('shadow', 'shadow-md')).toBe('shadow-md');
      expect(cn('shadow-md', 'shadow')).toBe('shadow');
    });
  });
});
