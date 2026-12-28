import { describe, expect, it } from 'vitest';
import { LONG, RATE, paint } from './ambience';

const decibel = (v: number) => 20 * Math.log10(v + 1e-9);
const rms = (part: Float32Array) => Math.sqrt(part.reduce((sum, v) => sum + v * v, 0) / part.length);
/** Loudness of every quarter of a second. */
const levels = (side: Float32Array) => Array.from({ length: LONG * 4 }, (_, i) => decibel(rms(side.subarray((i * RATE) / 4, ((i + 1) * RATE) / 4))));

describe('the ambient sound', () => {
  const sounds = { day: paint(false), night: paint(true) };

  it.each(Object.entries(sounds))('is soft, never clips and loops without a click: %s', (_, sound) => {
    for (const side of sound) {
      expect(side).toHaveLength(RATE * LONG);
      expect(decibel(side.reduce((most, v) => Math.max(most, Math.abs(v)), 0))).toBeLessThan(-12);
      expect(decibel(rms(side))).toBeGreaterThan(-56);
      expect(Math.abs(side[0] - side.at(-1)!)).toBeLessThan(0.02);
    }
  });

  it('is mostly birds and silence by day: steady air sounds like the sea', () => {
    const quiet = levels(sounds.day[0]).filter((v) => v < -58).length;
    expect(quiet / (LONG * 4)).toBeGreaterThan(0.4);
  });
});
