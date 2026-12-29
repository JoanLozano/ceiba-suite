import { describe, expect, it } from 'vitest';
import * as helpers from './index.js';

const NAMES = [
  ['addClass', 'removeClass', 'hasClass', 'toggleClass', 'addStyle', 'getStyle', 'removeStyle'],
  ['on', 'off', 'getAnimationEnd'],
  ['isElement', 'contains', 'nodeName', 'ownerDocument', 'ownerWindow', 'getWindow'],
  ['getContainer', 'canUseDOM', 'isFocusable'],
  ['getWidth', 'getHeight', 'getOffset', 'getOffsetParent', 'getPosition'],
  ['scrollTop', 'scrollLeft', 'getScrollbarSize', 'isOverflowing'],
  ['requestAnimationFramePolyfill', 'cancelAnimationFramePolyfill'],
].flat();

describe('DOMHelper', () => {
  it('publishes the 30 functions, grouped and by name', () => {
    expect(NAMES).toHaveLength(30);
    expect(Object.keys(helpers.DOMHelper).sort()).toEqual([...NAMES].sort());
    for (const name of NAMES) {
      expect(helpers).toHaveProperty(name, helpers.DOMHelper[name as keyof typeof helpers.DOMHelper]);
    }
  });
});
