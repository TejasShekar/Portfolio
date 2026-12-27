import { describe, expect, it } from 'vitest';
import { gestures } from './pager';

describe('gestures', () => {
  it('counts one trackpad flick once, momentum included', () => {
    const isNew = gestures();
    const flick = Array.from({ length: 90 }, (_, i) => ({ delta: 60 * 0.96 ** i, time: i * 16 }));
    expect(flick.filter(isNew)).toHaveLength(1);
  });

  it('counts separate wheel notches', () => {
    const isNew = gestures();
    expect([0, 900, 1800].map((time) => isNew({ delta: 120, time }))).toEqual([true, true, true]);
  });

  it('ignores a second notch while the page is still moving', () => {
    const isNew = gestures();
    expect([0, 300].map((time) => isNew({ delta: 120, time }))).toEqual([true, false]);
  });
});
