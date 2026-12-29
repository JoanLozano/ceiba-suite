import { scrollLeft, scrollTop } from './scroll.js';
import { getStyle } from './styles.js';
import { contains, getWindow, nodeName, ownerDocument } from './tree.js';

export interface Offset {
  top: number;
  left: number;
  height: number;
  width: number;
}

export function getOffset(node: Element | null): Offset | DOMRect | null {
  const doc = ownerDocument(node);
  const root = doc.documentElement;
  const empty = { top: 0, left: 0, height: 0, width: 0 };

  if (!node || !contains(root, node)) return empty;

  const box = node.getBoundingClientRect();
  const win = getWindow(doc);
  if (!win || (!box.width && !box.height)) return box;

  return {
    top: box.top + win.pageYOffset - root.clientTop,
    left: box.left + win.pageXOffset - root.clientLeft,
    width: box.width,
    height: box.height,
  };
}

export function getWidth(node: Element | Window, client?: Element | boolean): number {
  const win = getWindow(node);
  if (win) return win.innerWidth;

  const element = node as Element;

  return client ? element.clientWidth : (getOffset(element)?.width ?? 0);
}

export function getHeight(node: Element | Window, client?: Element | boolean): number {
  const win = getWindow(node);
  if (win) return win.innerHeight;

  const element = node as Element;

  return client ? element.clientHeight : (getOffset(element)?.height ?? 0);
}

export function getOffsetParent(node: Element): Element {
  let parent = (node as HTMLElement)?.offsetParent as HTMLElement | null;

  while (parent && nodeName(node) !== 'html' && getStyle(parent, 'position') === 'static') {
    parent = parent.offsetParent as HTMLElement | null;
  }

  return parent || ownerDocument(node).documentElement;
}

const pixels = (node: Element, property: string) =>
  parseInt(getStyle(node, property) as string, 10);

/** Origen respecto al que se mide: el padre posicionado, con su borde y su desplazamiento. */
function parentOrigin(parent: Element) {
  const offset = nodeName(parent) === 'html' ? null : getOffset(parent);

  return {
    top: (offset?.top ?? 0) + (pixels(parent, 'borderTopWidth') - scrollTop(parent) || 0),
    left: (offset?.left ?? 0) + (pixels(parent, 'borderLeftWidth') - scrollLeft(parent) || 0),
  };
}

export function getPosition(
  node: Element,
  offsetParent?: Element,
  calcMargin = true,
): Offset | DOMRect | null {
  // Un elemento fijo se mide contra la ventana.
  const isFixed = getStyle(node, 'position') === 'fixed';
  const offset = isFixed ? node.getBoundingClientRect() : getOffset(node);
  if (!offset) return null;

  const origin = isFixed
    ? { top: 0, left: 0 }
    : parentOrigin(offsetParent || getOffsetParent(node));
  const margin = (property: string) => (calcMargin ? pixels(node, property) || 0 : 0);

  return {
    height: offset.height,
    width: offset.width,
    top: offset.top - origin.top - margin('marginTop'),
    left: offset.left - origin.left - margin('marginLeft'),
  };
}
