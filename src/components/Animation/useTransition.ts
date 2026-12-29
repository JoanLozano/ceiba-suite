import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';

export type TransitionStatus = 'unmounted' | 'exited' | 'entering' | 'entered' | 'exiting';

export interface TransitionEvents {
  onEnter?: (node: HTMLElement) => void;
  onEntering?: (node: HTMLElement) => void;
  onEntered?: (node: HTMLElement) => void;
  onExit?: (node: HTMLElement) => void;
  onExiting?: (node: HTMLElement) => void;
  onExited?: (node: HTMLElement) => void;
}

interface Options {
  isIn: boolean;
  unmountOnExit: boolean;
  transitionAppear: boolean;
  timeout: number;
  animation: boolean;
  isReduced: boolean;
  events: TransitionEvents;
}

function initialStatus({ isIn, unmountOnExit, transitionAppear }: Options): TransitionStatus {
  if (isIn) return transitionAppear ? 'exited' : 'entered';

  return unmountOnExit ? 'unmounted' : 'exited';
}

/** Fuerza el cálculo de estilos para que el navegador tenga un punto de partida que animar. */
export const reflow = (node: HTMLElement) => node.offsetHeight;

interface Step {
  status: TransitionStatus;
  notify?: 'onEnter' | 'onExit';
}

function stepIn(status: TransitionStatus): Step | null {
  if (status === 'unmounted') return { status: 'exited' };
  if (status === 'exited' || status === 'exiting') return { status: 'entering', notify: 'onEnter' };

  return null;
}

function stepOut(status: TransitionStatus, unmountOnExit: boolean): Step | null {
  if (status === 'entering' || status === 'entered') return { status: 'exiting', notify: 'onExit' };
  if (status === 'exited' && unmountOnExit) return { status: 'unmounted' };

  return null;
}

/** Decide el siguiente estado a partir de `in`. */
function useStatus(nodeRef: RefObject<HTMLElement | null>, options: Options) {
  const { isIn, unmountOnExit } = options;
  const [status, setStatus] = useState(() => initialStatus(options));
  const events = useRef(options.events);

  useLayoutEffect(() => {
    events.current = options.events;
  });

  useLayoutEffect(() => {
    const step = isIn ? stepIn(status) : stepOut(status, unmountOnExit);
    if (!step) return;

    const node = nodeRef.current;
    if (node && step.notify) {
      events.current[step.notify]?.(node);
      reflow(node);
    }
    // El DOM ya está montado y medido; el segundo render es el que dispara la transición.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setStatus(step.status);
  }, [isIn, status, unmountOnExit, nodeRef]);

  return [status, setStatus, events] as const;
}

/** Evento que anuncia la llegada a `status`, si corresponde. */
function arrivalEvent(before: TransitionStatus, status: TransitionStatus) {
  if (status === 'entering') return 'onEntering';
  if (status === 'exiting') return 'onExiting';
  if (status === 'entered') return 'onEntered';

  return before === 'exiting' && status === 'exited' ? 'onExited' : undefined;
}

export function useTransition(nodeRef: RefObject<HTMLElement | null>, options: Options) {
  const { animation, timeout, isReduced } = options;
  const [status, setStatus, events] = useStatus(nodeRef, options);
  const previous = useRef(status);

  useLayoutEffect(() => {
    const before = previous.current;
    previous.current = status;
    const node = nodeRef.current;
    const event = before === status ? undefined : arrivalEvent(before, status);
    if (node && event) events.current[event]?.(node);
  }, [status, nodeRef, events]);

  useEffect(() => {
    if (status !== 'entering' && status !== 'exiting') return;

    const node = nodeRef.current;
    const eventName = animation ? 'animationend' : 'transitionend';
    const finish = () => setStatus(status === 'entering' ? 'entered' : 'exited');
    const handleEnd = (event: Event) => {
      if (event.target === node) finish();
    };
    const timer = setTimeout(finish, isReduced ? 0 : timeout);
    node?.addEventListener(eventName, handleEnd);

    return () => {
      clearTimeout(timer);
      node?.removeEventListener(eventName, handleEnd);
    };
  }, [status, animation, timeout, isReduced, nodeRef, setStatus]);

  return status;
}
