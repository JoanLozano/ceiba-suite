import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Animation, Bounce, Collapse, Fade, Slide } from './index.js';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

const finish = () => act(() => vi.runAllTimers());
const child = <div>content</div>;
const box = () => screen.getByText('content');

describe('Animation', () => {
  it('groups the components', () => {
    expect(Object.keys(Animation).sort()).toEqual(
      ['Bounce', 'Collapse', 'Fade', 'Slide', 'Transition'].sort(),
    );
  });
});

describe('Fade', () => {
  it('hides the exited content from people and pointer', () => {
    const { rerender } = render(<Fade>{child}</Fade>);
    expect(box()).toHaveClass('invisible', 'opacity-0', 'pointer-events-none');

    rerender(<Fade in>{child}</Fade>);
    finish();

    expect(box()).toHaveClass('opacity-100', 'transition-opacity');
    expect(box()).not.toHaveClass('invisible', 'opacity-0');
  });
});

describe.each([
  ['top', 'animate-slide-in-top', 'animate-slide-out-top'],
  ['bottom', 'animate-slide-in-bottom', 'animate-slide-out-bottom'],
  ['left', 'animate-slide-in-left', 'animate-slide-out-left'],
  ['right', 'animate-slide-in-right', 'animate-slide-out-right'],
] as const)('Slide from the %s', (placement, enter, exit) => {
  it('uses the enter and exit animations', () => {
    const { rerender } = render(<Slide placement={placement}>{child}</Slide>);
    // Cerrado queda sin transformar: desplazado provocaría scroll horizontal.
    expect(box()).toHaveClass('invisible');
    expect(box()).not.toHaveClass(exit);

    rerender(
      <Slide placement={placement} in>
        {child}
      </Slide>,
    );
    expect(box()).toHaveClass(enter);

    rerender(<Slide placement={placement}>{child}</Slide>);
    expect(box()).toHaveClass(exit);
    finish();
    expect(box()).toHaveClass('invisible');
    expect(box()).not.toHaveClass(exit);
  });
});

describe('Slide direction', () => {
  it('mirrors left and right in right-to-left text', () => {
    render(<Slide in>{child}</Slide>);

    expect(box()).toHaveClass('animate-slide-in-right', 'rtl:animate-slide-in-left');
  });

  it('turns the mirrored animation off too with reduced motion', () => {
    render(
      <Slide in reduceMotion>
        {child}
      </Slide>,
    );

    expect(box()).toHaveClass('animate-none', 'rtl:animate-none');
  });
});

describe('Bounce', () => {
  it('uses the bounce animations', () => {
    const { rerender } = render(<Bounce in>{child}</Bounce>);
    expect(box()).toHaveClass('animate-bounce-in');

    rerender(<Bounce in={false}>{child}</Bounce>);
    expect(box()).toHaveClass('animate-bounce-out');
    finish();
    expect(box()).toHaveClass('invisible');
  });
});

describe('Collapse', () => {
  const setScrollSize = (name: 'scrollHeight' | 'scrollWidth', value: number) =>
    vi.spyOn(HTMLElement.prototype, name, 'get').mockReturnValue(value);

  it('grows from zero to its content and then to auto', () => {
    setScrollSize('scrollHeight', 120);
    const { rerender } = render(<Collapse>{child}</Collapse>);
    expect(box()).toHaveClass('hidden');

    rerender(<Collapse in>{child}</Collapse>);
    expect(box().style.height).toBe('120px');
    expect(box()).toHaveClass('overflow-hidden', 'transition-[height]');

    finish();
    expect(box().style.height).toBe('auto');
    expect(box()).not.toHaveClass('hidden', 'overflow-hidden');
  });

  it('shrinks to zero on exit using getDimensionValue', () => {
    const getDimensionValue = vi.fn(() => 80);
    const onExit = vi.fn();
    const view = (open: boolean) => (
      <Collapse in={open} getDimensionValue={getDimensionValue} onExit={onExit}>
        {child}
      </Collapse>
    );
    const { rerender } = render(view(true));

    rerender(view(false));

    expect(getDimensionValue).toHaveBeenCalledWith('height', box());
    expect(onExit).toHaveBeenCalledWith(box());
    expect(box().style.height).toBe('0px');
  });

  it('can collapse the width', () => {
    setScrollSize('scrollWidth', 64);
    const { rerender } = render(<Collapse dimension="width">{child}</Collapse>);

    rerender(
      <Collapse dimension="width" in>
        {child}
      </Collapse>,
    );

    expect(box().style.width).toBe('64px');
    expect(box()).toHaveClass('transition-[width]');
  });
});
