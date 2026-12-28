import { describe, expect, it } from 'vitest';
import { LONG, RATE, paint, whoosh } from './ambience';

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

  it('has a breeze without the rumble and the hiss of the sea', () => {
    const only: [Float32Array, Float32Array] = [new Float32Array(RATE * 4), new Float32Array(RATE * 4)];
    whoosh(only, { at: 0.5, long: 3, low: 450, high: 1500, loud: 0.09 });
    const all = rms(only[0]);
    let deep = 0;
    const rumble = only[0].map((v) => (deep += (1 - Math.exp((-2 * Math.PI * 120) / RATE)) * (v - deep)));
    expect(all).toBeGreaterThan(0.001);
    expect(decibel(rms(rumble)) - decibel(all)).toBeLessThan(-14);
    const hiss = only[0].map((v, i) => v - (only[0][i - 1] ?? 0)); // the higher the sound, the bigger its steps
    expect(decibel(rms(hiss)) - decibel(all)).toBeLessThan(-5);
  });
});
