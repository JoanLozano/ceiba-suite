import { act, fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { mockReducedMotion } from '../../test/mockReducedMotion.js';
import { CustomProvider } from '../../providers/CustomProvider.js';
import { Transition, type TransitionProps } from './Transition.js';

const classes = {
  enteringClassName: 'entering',
  enteredClassName: 'entered',
  exitingClassName: 'exiting',
  exitedClassName: 'exited',
};

const events = () => {
  const log: string[] = [];
  const track = (name: string) => () => log.push(name);

  return {
    log,
    handlers: {
      onEnter: track('enter'),
      onEntering: track('entering'),
      onEntered: track('entered'),
      onExit: track('exit'),
      onExiting: track('exiting'),
      onExited: track('exited'),
    },
  };
};

const view = (props: TransitionProps) => (
  <Transition {...classes} {...props}>
    <div className="box">content</div>
  </Transition>
);
const box = () => screen.getByText('content');
// Con movimiento reducido la transición termina en el siguiente turno del reloj.
const tick = () => act(() => vi.advanceTimersByTime(0));

beforeEach(() => vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('Transition', () => {
  it('runs enter and exit in order and ends on transitionend', () => {
    const { log, handlers } = events();
    const { rerender } = render(view({ ...handlers }));
    expect(box()).toHaveClass('box', 'exited');

    rerender(view({ ...handlers, in: true }));
    expect(box()).toHaveClass('entering');
    fireEvent.transitionEnd(box());
    expect(box()).toHaveClass('entered');

    rerender(view({ ...handlers, in: false }));
    expect(box()).toHaveClass('exiting');
    fireEvent.transitionEnd(box());
    expect(box()).toHaveClass('exited');
    expect(log).toEqual(['enter', 'entering', 'entered', 'exit', 'exiting', 'exited']);
  });

  it('ends after the timeout when no end event arrives', () => {
    const { rerender } = render(view({ timeout: 50 }));

    rerender(view({ timeout: 50, in: true }));
    act(() => vi.advanceTimersByTime(49));
    expect(box()).toHaveClass('entering');
    act(() => vi.advanceTimersByTime(1));
    expect(box()).toHaveClass('entered');
  });

  it('ignores end events bubbling from children and waits for animationend when asked', () => {
    const { rerender } = render(view({ animation: true }));

    rerender(view({ animation: true, in: true }));
    fireEvent.transitionEnd(box());
    expect(box()).toHaveClass('entering');
    fireEvent.animationEnd(box());
    expect(box()).toHaveClass('entered');
  });

  it('can be reversed before it finishes', () => {
    const { log, handlers } = events();
    const { rerender } = render(view({ ...handlers }));

    rerender(view({ ...handlers, in: true }));
    rerender(view({ ...handlers, in: false }));
    act(() => vi.runAllTimers());

    expect(box()).toHaveClass('exited');
    expect(log).not.toContain('entered');
  });

  it('mounts and unmounts with unmountOnExit', () => {
    const { rerender } = render(view({ unmountOnExit: true }));
    expect(screen.queryByText('content')).not.toBeInTheDocument();

    rerender(view({ unmountOnExit: true, in: true }));
    act(() => vi.runAllTimers());
    expect(box()).toHaveClass('entered');

    rerender(view({ unmountOnExit: true, in: false }));
    act(() => vi.runAllTimers());
    expect(screen.queryByText('content')).not.toBeInTheDocument();
  });

  it('animates on mount only with transitionAppear', () => {
    const still = render(view({ in: true }));
    expect(box()).toHaveClass('entered');
    still.unmount();

    render(view({ in: true, transitionAppear: true }));
    expect(box()).toHaveClass('entering');
  });

  it('passes ref, className and extra props to the child', () => {
    const ref = createRef<HTMLElement>();
    const childRef = createRef<HTMLDivElement>();

    render(
      <Transition ref={ref} className="extra" {...{ 'data-testid': 'target' }}>
        <div ref={childRef}>content</div>
      </Transition>,
    );

    expect(ref.current).toBe(screen.getByTestId('target'));
    expect(childRef.current).toBe(ref.current);
    expect(box()).toHaveClass('extra');
  });

  it('supports a render function child', () => {
    render(
      <Transition in exitedClassName="exited" enteredClassName="entered">
        {(props, ref) => (
          <section {...props} ref={ref}>
            content
          </section>
        )}
      </Transition>,
    );

    expect(box()).toHaveClass('entered');
  });
});

describe('Transition with reduced motion', () => {
  const enter = (props: TransitionProps) => {
    const { rerender } = render(view(props));
    rerender(view({ ...props, in: true }));
  };

  it('finishes at once and turns CSS motion off when the system asks', () => {
    mockReducedMotion(true);
    enter({});
    tick();

    expect(box()).toHaveClass('entered', 'transition-none', 'animate-none');
  });

  it('follows the reduceMotion prop over the system preference', () => {
    mockReducedMotion(true);
    enter({ reduceMotion: false });

    expect(box()).toHaveClass('entering');
    expect(box()).not.toHaveClass('transition-none');
  });

  it('follows reduceMotion from CustomProvider', () => {
    const { rerender } = render(<CustomProvider reduceMotion>{view({})}</CustomProvider>);
    rerender(<CustomProvider reduceMotion>{view({ in: true })}</CustomProvider>);
    tick();

    expect(box()).toHaveClass('entered', 'transition-none');
  });

  it('finishes a running transition when the preference changes', () => {
    const setReduced = mockReducedMotion(false);
    enter({});
    expect(box()).toHaveClass('entering');

    act(() => setReduced(true));
    tick();
    expect(box()).toHaveClass('entered');
  });
});
