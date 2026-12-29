import { canUseDOM } from './env.js';

const FOCUSABLE = [
  "input:not([type='hidden']):not([disabled])",
  'select:not([disabled])',
  'textarea:not([disabled])',
  'button:not([disabled])',
  "[contenteditable]:not([contenteditable='false'])",
  'a[href], area[href], [tabindex], iframe, object, embed, audio[controls], video[controls]',
].join(',');

export function isElement(value: unknown): value is HTMLElement {
  const node = value as Partial<Node> | null | undefined;

  return node?.nodeType === 1 && typeof node.nodeName === 'string';
}

export function contains(context: Element, node: Node & ParentNode): boolean {
  return !!node && context.contains(node);
}

export function nodeName(node: Element): string {
  return node?.nodeName?.toLowerCase();
}

export function ownerDocument(node: Element | null): Document {
  return node?.ownerDocument || document;
}

export function ownerWindow(componentOrElement: Element): Window {
  return ownerDocument(componentOrElement).defaultView as Window;
}

/**
 * El tipo es el de `dom-lib`, pero devuelve `null` si `node` no es una ventana ni un documento.
 */
export function getWindow(node: unknown): Window {
  const candidate = node as { window?: unknown; nodeType?: number; defaultView?: Window } | null;
  if (candidate && candidate === candidate.window) return candidate as unknown as Window;

  return (candidate?.nodeType === 9 ? candidate.defaultView : null) as Window;
}

export function getContainer(
  container: Element | null | (() => Element | null),
  defaultContainer?: Element,
): Element {
  const resolved = typeof container === 'function' ? container() : container;

  return (resolved || defaultContainer) as Element;
}

export function isFocusable(element: Element): boolean {
  const { offsetWidth, offsetHeight } = element as HTMLElement;
  const isVisible = offsetWidth > 0 || offsetHeight > 0 || element.getClientRects().length > 0;

  return canUseDOM && isVisible && element.matches(FOCUSABLE);
}
