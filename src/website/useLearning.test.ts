import { describe, expect, it } from 'vitest';
import { allIds, randomOther, stepIn } from './useLearning';

describe('navigation', () => {
  it('follows shelf order and wraps at both ends', () => {
    expect(allIds).toHaveLength(40);
    expect(stepIn(allIds, allIds[0], 1)).toBe(allIds[1]);
    expect(stepIn(allIds, allIds[39], 1)).toBe(allIds[0]);
    expect(stepIn(allIds, allIds[0], -1)).toBe(allIds[39]);
  });

  it('steps through a kept-only deck in its own order', () => {
    expect(stepIn([55, 0, 12], 55, 1)).toBe(0);
    expect(stepIn([55, 0, 12], 55, -1)).toBe(12);
  });

  it('lucky dip never returns the current phrase when another exists', () => {
    expect(randomOther([1, 2], 1, () => 0)).toBe(2);
    expect(randomOther([1, 2, 3], 2, () => 0.99)).toBe(3);
    expect(randomOther([7], 7)).toBe(7);
  });
});
