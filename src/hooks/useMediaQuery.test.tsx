import { act, cleanup, renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { mockViewport } from '../test/mockViewport.js';
import { useMediaQuery } from './useMediaQuery.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const matchesAt = (width: number, query: string) => {
  mockViewport(width);
  const { result, unmount } = renderHook(() => useMediaQuery(query));
  const [matches] = result.current;
  unmount();

  return matches;
};

describe('useMediaQuery', () => {
  it.each([
    ['xs', 639, 640],
    ['sm', 640, 639],
    ['md', 768, 767],
    ['lg', 1024, 1023],
    ['xl', 1280, 1279],
    ['2xl', 1536, 1535],
    ['xxl', 1536, 1535],
    ['xsDown', 639, 640],
    ['mdDown', 1023, 1024],
    ['mdOnly', 768, 1024],
    ['mdOnly', 1023, 767],
    ['smToLg', 640, 1280],
    ['smToLg', 1279, 639],
    ['xlToXxl', 4000, 1279],
    ['xxlOnly', 1536, 1535],
  ])('matches %s at %ipx and not at %ipx', (query, inside, outside) => {
    expect(matchesAt(inside, query)).toBe(true);
    expect(matchesAt(outside, query)).toBe(false);
  });

  it('always matches below the last breakpoint', () => {
    expect(matchesAt(4000, '2xlDown')).toBe(true);
  });

  it('answers several queries in order, raw ones included', () => {
    mockViewport(800, ['(prefers-color-scheme: dark)']);
    const { result } = renderHook(() =>
      useMediaQuery(['md', 'lg', '(prefers-color-scheme: dark)']),
    );

    expect(result.current).toEqual([true, false, true]);
  });

  it('updates on change, keeping the result stable otherwise', () => {
    const viewport = mockViewport(500);
    const { result, rerender, unmount } = renderHook(() => useMediaQuery('md'));
    const first = result.current;
    rerender();
    expect(result.current).toBe(first);

    act(() => viewport.resize(900));
    expect(result.current).toEqual([true]);

    unmount();
    expect(viewport.listeners.size).toBe(0);
  });

  it('follows a new query', () => {
    mockViewport(800);
    const { result, rerender } = renderHook(({ query }) => useMediaQuery(query), {
      initialProps: { query: 'md' },
    });

    rerender({ query: 'lg' });

    expect(result.current).toEqual([false]);
  });

  it('neither listens nor matches when disabled', () => {
    const viewport = mockViewport(1600);
    const { result } = renderHook(() => useMediaQuery(['md', 'lg'], false));

    expect(result.current).toEqual([false, false]);
    expect(viewport.listeners.size).toBe(0);
  });

  it('is false without matchMedia and on the server', () => {
    vi.stubGlobal('matchMedia', undefined);
    expect(renderHook(() => useMediaQuery('xs')).result.current).toEqual([false]);

    mockViewport(1600);
    const Probe = () => <>{String(useMediaQuery(['md', 'lg']))}</>;
    expect(renderToString(<Probe />)).toBe('false,false');
  });
});
