import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  getHeight,
  getOffset,
  getOffsetParent,
  getPosition,
  getScrollbarSize,
  getWidth,
  isOverflowing,
  scrollLeft,
  scrollTop,
} from './index.js';

// jsdom no calcula diseño: los tamaños se simulan y se comprueban además en el navegador.
const element = (parent: Element = document.body) =>
  parent.appendChild(document.createElement('div'));
const rect = (node: Element, box: Partial<DOMRect>) =>
  vi.spyOn(node, 'getBoundingClientRect').mockReturnValue(box as DOMRect);

afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('offset and position', () => {
  it('measures an element in the document', () => {
    const node = element();
    rect(node, { top: 10, left: 20, width: 30, height: 40 });

    expect(getOffset(node)).toEqual({ top: 10, left: 20, width: 30, height: 40 });
    expect(getWidth(node)).toBe(30);
    expect(getHeight(node)).toBe(40);
  });

  it('returns zeros for a detached element', () => {
    expect(getOffset(document.createElement('div'))).toEqual({
      top: 0,
      left: 0,
      width: 0,
      height: 0,
    });
  });

  it('uses the client size when asked, and the window size for the window', () => {
    const node = element();
    vi.spyOn(node, 'clientWidth', 'get').mockReturnValue(7);
    vi.spyOn(node, 'clientHeight', 'get').mockReturnValue(8);

    expect(getWidth(node, true)).toBe(7);
    expect(getHeight(node, true)).toBe(8);
    expect(getWidth(window)).toBe(window.innerWidth);
    expect(getHeight(window)).toBe(window.innerHeight);
  });

  it('gives the position relative to the offset parent, without margins', () => {
    const parent = element();
    const node = element(parent);
    node.style.marginTop = '2px';
    rect(parent, { top: 100, left: 100, width: 200, height: 200 });
    rect(node, { top: 112, left: 105, width: 10, height: 10 });

    expect(getPosition(node, parent)).toMatchObject({ top: 10, left: 5 });
    expect(getPosition(node, parent, false)).toMatchObject({ top: 12, left: 5 });
  });

  it('falls back to the document element as offset parent', () => {
    expect(getOffsetParent(element())).toBe(document.documentElement);
  });
});

describe('scroll and overflow', () => {
  it('reads and writes the scroll of an element', () => {
    const node = element();

    scrollTop(node, 5);
    scrollLeft(node, 6);

    expect(scrollTop(node)).toBe(5);
    expect(scrollLeft(node)).toBe(6);
  });

  it('scrolls the window keeping the other axis', () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});

    scrollTop(window as unknown as Element, 50);
    scrollLeft(window as unknown as Element, 60);

    expect(scrollTo).toHaveBeenNthCalledWith(1, 0, 50);
    expect(scrollTo).toHaveBeenNthCalledWith(2, 60, 0);
  });

  it('detects overflow in an element and in the page', () => {
    const node = element();
    vi.spyOn(node, 'scrollHeight', 'get').mockReturnValue(20);
    vi.spyOn(node, 'clientHeight', 'get').mockReturnValue(10);
    vi.spyOn(document.body, 'clientWidth', 'get').mockReturnValue(window.innerWidth - 15);

    expect(isOverflowing(node)).toBe(true);
    expect(isOverflowing(document.body)).toBe(true);
    expect(isOverflowing(window as unknown as Element)).toBe(true);
  });

  it('measures the scrollbar once unless asked again', () => {
    const offset = vi.spyOn(HTMLElement.prototype, 'offsetWidth', 'get').mockReturnValue(50);
    vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(35);

    expect(getScrollbarSize(true)).toBe(15);
    offset.mockReturnValue(52);
    expect(getScrollbarSize()).toBe(15);
    expect(getScrollbarSize(true)).toBe(17);
    expect(document.body.children).toHaveLength(0);
  });
});
