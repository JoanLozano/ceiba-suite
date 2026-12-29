import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  addClass,
  addStyle,
  cancelAnimationFramePolyfill,
  canUseDOM,
  contains,
  getAnimationEnd,
  getContainer,
  getStyle,
  getWindow,
  hasClass,
  isElement,
  isFocusable,
  nodeName,
  off,
  on,
  ownerDocument,
  ownerWindow,
  removeClass,
  removeStyle,
  requestAnimationFramePolyfill,
  toggleClass,
} from './index.js';

const element = (tag = 'div') => document.body.appendChild(document.createElement(tag));

afterEach(() => {
  document.body.innerHTML = '';
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe('classes', () => {
  it('adds, checks, toggles and removes, returning the element', () => {
    const node = element();

    expect(addClass(node, 'a')).toBe(node);
    expect(hasClass(node, 'a')).toBe(true);
    expect(toggleClass(node, 'a').className).toBe('');
    expect(toggleClass(node, 'a').className).toBe('a');
    expect(removeClass(node, 'a').className).toBe('');
  });

  it('ignores an empty class name', () => {
    const node = element();

    expect(addClass(node, '').className).toBe('');
    expect(hasClass(node, '')).toBe(false);
  });
});

describe('styles', () => {
  it('adds one property or several, in camel or kebab case', () => {
    const node = element();

    addStyle(node, 'marginTop', '4px');
    addStyle(node, { backgroundColor: 'red', opacity: 0 });

    expect(node.style.marginTop).toBe('4px');
    expect(node.style.backgroundColor).toBe('red');
    expect(node.style.opacity).toBe('0');
  });

  it('removes a property given an empty value, or by name', () => {
    const node = element();
    addStyle(node, { marginTop: '4px', color: 'red', width: '1px' });

    addStyle(node, { marginTop: '' });
    removeStyle(node, ['color']);
    removeStyle(node, 'width');

    expect(node.getAttribute('style')).toBe('');
  });

  it('requires a value for a single property', () => {
    expect(() => addStyle(element(), 'color', undefined as unknown as string)).toThrow(
      'value is undefined',
    );
  });

  it('reads inline and computed styles', () => {
    const sheet = document.head.appendChild(document.createElement('style'));
    sheet.textContent = 'p { display: inline-block }';
    const node = element('p');
    node.style.marginTop = '2px';

    expect(getStyle(node, 'margin-top')).toBe('2px');
    expect(getStyle(node, 'display')).toBe('inline-block');
    expect(getStyle(node)).toBe(node.style);
    sheet.remove();
  });
});

describe('events', () => {
  it('listens until off', () => {
    const node = element('button');
    const listener = vi.fn();

    const subscription = on(node, 'click', listener);
    node.click();
    subscription.off();
    node.click();
    on(node, 'click', listener);
    off(node, 'click', listener);
    node.click();

    expect(listener).toHaveBeenCalledTimes(1);
  });

  it('names the animation end event', () => {
    expect(getAnimationEnd()).toBe('animationend');
  });
});

describe('tree and window', () => {
  it('identifies elements and relations', () => {
    const parent = element();
    const child = parent.appendChild(document.createElement('span'));

    expect(isElement(child)).toBe(true);
    expect(isElement(child.ownerDocument)).toBe(false);
    expect(isElement(null)).toBe(false);
    expect(contains(parent, child)).toBe(true);
    expect(contains(child, parent)).toBe(false);
    expect(nodeName(child)).toBe('span');
  });

  it('finds documents, windows and containers', () => {
    const node = element();

    expect(canUseDOM).toBe(true);
    expect(ownerDocument(node)).toBe(document);
    expect(ownerDocument(null)).toBe(document);
    expect(ownerWindow(node)).toBe(window);
    expect(getWindow(window)).toBe(window);
    expect(getWindow(document)).toBe(window);
    expect(getWindow(node)).toBeNull();
    expect(getContainer(() => node)).toBe(node);
    expect(getContainer(null, node)).toBe(node);
  });

  it('treats only visible, focusable elements as focusable', () => {
    const button = element('button');
    expect(isFocusable(button)).toBe(false);

    vi.spyOn(button, 'offsetWidth', 'get').mockReturnValue(10);
    expect(isFocusable(button)).toBe(true);

    button.setAttribute('disabled', '');
    expect(isFocusable(button)).toBe(false);
  });
});

describe('animation frames', () => {
  it('requests and cancels a frame, also when called as a method', () => {
    vi.useFakeTimers();
    const kept = vi.fn();
    const cancelled = vi.fn();
    const helpers = { requestAnimationFramePolyfill, cancelAnimationFramePolyfill };

    helpers.requestAnimationFramePolyfill(kept);
    helpers.cancelAnimationFramePolyfill(helpers.requestAnimationFramePolyfill(cancelled));
    vi.advanceTimersByTime(20);

    expect(kept).toHaveBeenCalledOnce();
    expect(cancelled).not.toHaveBeenCalled();
  });

  it('falls back to timers without requestAnimationFrame', () => {
    vi.useFakeTimers();
    vi.stubGlobal('requestAnimationFrame', undefined);
    const callback = vi.fn();

    requestAnimationFramePolyfill(callback);
    vi.advanceTimersByTime(16);

    expect(callback).toHaveBeenCalledOnce();
  });
});
