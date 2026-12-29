import { canUseDOM } from './env.js';

// Bivariante, como en `dom-lib`: admite un listener que declare un evento más concreto.
export type CustomEventListener<T = Event> = { handle(event: T): void }['handle'];

type Listener<K extends keyof DocumentEventMap> =
  | EventListenerOrEventListenerObject
  | CustomEventListener<DocumentEventMap[K]>;

export function off<K extends keyof DocumentEventMap>(
  target: EventTarget,
  eventName: K,
  listener: Listener<K>,
  options: boolean | AddEventListenerOptions = false,
): void {
  target.removeEventListener(eventName, listener as EventListener, options);
}

export function on<K extends keyof DocumentEventMap>(
  target: EventTarget,
  eventType: K,
  listener: Listener<K>,
  options: boolean | AddEventListenerOptions = false,
) {
  target.addEventListener(eventType, listener as EventListener, options);

  return { off: () => off(target, eventType, listener, options) };
}

export function getAnimationEnd(): string | undefined {
  return canUseDOM ? 'animationend' : undefined;
}
