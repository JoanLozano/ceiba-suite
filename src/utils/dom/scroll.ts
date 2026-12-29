import { canUseDOM } from './env.js';
import { getWindow, nodeName, ownerDocument } from './tree.js';

export function scrollTop(node: Element): number;
export function scrollTop(node: Element, value: number): void;
export function scrollTop(node: Element, value?: number): number {
  const win = getWindow(node);
  const current = win ? win.pageYOffset : node.scrollTop;

  if (value !== undefined) {
    if (win) win.scrollTo(win.pageXOffset, value);
    else node.scrollTop = value;
  }

  return current;
}

export function scrollLeft(node: Element): number;
export function scrollLeft(node: Element, value: number): void;
export function scrollLeft(node: Element, value?: number): number {
  const win = getWindow(node);
  const current = win ? win.pageXOffset : node.scrollLeft;

  if (value !== undefined) {
    if (win) win.scrollTo(value, win.pageYOffset);
    else node.scrollLeft = value;
  }

  return current;
}

export function isOverflowing(container: Element): boolean {
  const isPage = !!getWindow(container) || nodeName(container) === 'body';
  if (!isPage) return container.scrollHeight > container.clientHeight;

  const doc = ownerDocument(container);

  return !!doc.body && doc.body.clientWidth < getWindow(doc).innerWidth;
}

let scrollbarSize: number | undefined;

export function getScrollbarSize(recalc?: boolean): number | void {
  if ((scrollbarSize === undefined || recalc) && canUseDOM) {
    const probe = document.createElement('div');
    probe.style.cssText =
      'position:absolute;top:-9999px;width:50px;height:50px;overflow:scroll';
    document.body.appendChild(probe);
    scrollbarSize = probe.offsetWidth - probe.clientWidth;
    probe.remove();
  }

  return scrollbarSize;
}
