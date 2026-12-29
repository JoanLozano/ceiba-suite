import { act, cleanup, renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, expectTypeOf, it, vi } from 'vitest';
import { mockViewport } from '../test/mockViewport.js';
import { useBreakpointValue } from './useBreakpointValue.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const valueAt = (width: number, values: Parameters<typeof useBreakpointValue<string>>[0]) => {
  mockViewport(width);
  const { result, unmount } = renderHook(() => useBreakpointValue(values));
  unmount();

  return result.current;
};

describe('useBreakpointValue', () => {
  it.each([
    [500, 'one'],
    [800, 'two'],
    [1400, 'four'],
  ])('at %ipx returns the value of the largest matching breakpoint', (width, expected) => {
    expect(valueAt(width, { xs: 'one', md: 'two', xl: 'four' })).toBe(expected);
  });

  it('orders plain breakpoint names by size, not by key order', () => {
    expect(valueAt(1400, { lg: 'big', sm: 'small' })).toBe('big');
    expect(valueAt(1600, { '2xl': 'huge', md: 'medium' })).toBe('huge');
  });

  it('keeps key order when a key is a range or a raw query', () => {
    expect(valueAt(800, { md: 'first', mdDown: 'last' })).toBe('last');
    expect(valueAt(1400, { lg: 'first', '(min-width: 100px)': 'last' })).toBe('last');
  });

  it('falls back to the default value, also on the server and when disabled', () => {
    mockViewport(500);
    const options = { defaultValue: 'none' };
    expect(renderHook(() => useBreakpointValue({ md: 'two' }, options)).result.current).toBe('none');
    expect(renderHook(() => useBreakpointValue({ md: 'two' })).result.current).toBeUndefined();

    mockViewport(1600);
    const disabled = { ...options, enabled: false };
    expect(renderHook(() => useBreakpointValue({ md: 'two' }, disabled)).result.current).toBe(
      'none',
    );
    const Probe = () => <>{useBreakpointValue({ md: 'two' }, options)}</>;
    expect(renderToString(<Probe />)).toBe('none');
  });

  it('keeps a falsy value and follows resizes', () => {
    const viewport = mockViewport(500);
    const { result } = renderHook(() =>
      useBreakpointValue({ xs: 0, md: 2 }, { defaultValue: 9 }),
    );
    expect(result.current).toBe(0);

    act(() => viewport.resize(900));
    expect(result.current).toBe(2);
  });

  // Los tipos se comprueban con `pnpm typecheck`.
  it('infers the value type', () => {
    mockViewport(500);
    renderHook(() => {
      expectTypeOf(useBreakpointValue({ md: 2 })).toEqualTypeOf<number | undefined>();
      expectTypeOf(useBreakpointValue({ md: 'row' }, { defaultValue: 'column' })).toEqualTypeOf<
        string
      >();
    });
  });
});
