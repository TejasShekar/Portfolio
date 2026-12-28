// The sound of the place, made by the browser: no audio files. By day small birds and a koel,
// the bird of a Bangalore morning, with a light breeze now and then. By night crickets, a lower breeze, and an owl far away.
// Each is computed once into a loop of 48 seconds. Plain numbers, not hundreds of audio nodes: those took seconds to render.
export const RATE = 22050;
export const LONG = 48; // seconds in the loop
const JOIN = 2; // seconds at the end that fade into the start, so the loop has no seam
const BEGIN = 3; // where it starts the first time: just before a bird, so the tap is answered at once

type Sound = [left: Float32Array, right: Float32Array];
type Call = { at: number; long: number; from: number; to: number; loud: number; side: number };

const any = (from: number, to: number) => from + Math.random() * (to - from);
/** How much of a sound at `side` (-1 left, 1 right) each ear gets. */
const ears = (side: number) => [Math.cos(((side + 1) * Math.PI) / 4), Math.sin(((side + 1) * Math.PI) / 4)];

/** One note that slides from one pitch to another. `echoes` are the traces it leaves among the trees. */
function sing(out: Sound, { at, long, from, to, loud, side }: Call, echoes: { late: number; loud: number; side: number }[] = []) {
  const length = Math.round(long * RATE);
  const slide = (to / from) ** (1 / length);
  const note = new Float32Array(length);
  let pitch = from;
  let turn = 0;
  for (let i = 0; i < length; i++) {
    const part = i / length;
    note[i] = Math.sin(turn) * loud * (part < 0.25 ? part * 4 : (1 - part) / 0.75);
    turn += (2 * Math.PI * pitch) / RATE;
    pitch *= slide;
  }
  for (const e of [{ late: 0, loud: 1, side }, ...echoes]) {
    const start = Math.round((at + e.late) * RATE);
    ears(e.side).forEach((ear, i) => {
      const end = Math.min(length, out[i].length - start);
      for (let n = 0; n < end; n++) out[i][start + n] += note[n] * e.loud * ear;
    });
  }
}

/**
 * One soft whoosh of air that passes by. Its pitch glides up and back down, and it moves from one side to the other.
 * What turns it into the sea: wide noise, a low rumble, or a swell of five seconds and more.
 */
export function whoosh(out: Sound, { at, long, low, high, loud }: { at: number; long: number; low: number; high: number; loud: number }) {
  const start = Math.round(at * RATE);
  const length = Math.min(Math.round(long * RATE), out[0].length - start);
  const way = Math.random() < 0.5 ? -1 : 1;
  out.forEach((ear, e) => { // each ear hears its own noise: that makes it wide and airy
    const held = [0, 0, 0, 0];
    for (let i = 0; i < length; i++) {
      const part = i / length;
      const swell = Math.sin(Math.PI * part ** 0.85) ** 2; // no corners: it comes from nothing and goes back to nothing
      const g = Math.tan((Math.PI * low * (high / low) ** swell) / RATE);
      let v = Math.random() * 2 - 1;
      for (const n of [0, 2]) { // the same band twice: nothing is left of the rumble below it and the hiss above it
        const band = (g * (v - held[n + 1]) + held[n]) / (1 + g * (g + 1));
        const under = held[n + 1] + g * band;
        held[n] = 2 * band - held[n];
        held[n + 1] = 2 * under - held[n + 1];
        v = band;
      }
      ear[start + i] += v * swell * loud * ears(way * (part * 1.2 - 0.6))[e];
    }
  });
}

function day(out: Sound) {
  const trees = Array.from({ length: 26 }, (_, i) => ({ late: 0.03 + i * 0.024 + any(0, 0.02), loud: 0.13 * Math.exp(-i / 8), side: any(-1, 1) }));
  const bird = (call: Call) => sing(out, call, trees);
  // each bird keeps its own voice and its own place
  const whistler = { pitch: any(3000, 3400), side: any(-0.8, -0.3) };
  const bulbul = { pitch: any(2100, 2400), side: any(0.2, 0.7) };
  const sparrow = { pitch: any(4000, 4600), side: any(-0.3, 0.3) };
  const warbler = { pitch: any(4600, 5200), side: any(-0.9, 0.9) };

  for (const start of [1.2, 14.5, 25.8, 39]) { // two falling notes
    const at = start + any(0, 1.5);
    bird({ at, long: 0.26, from: whistler.pitch * 1.12, to: whistler.pitch * 1.08, loud: 0.03, side: whistler.side });
    bird({ at: at + 0.34, long: 0.38, from: whistler.pitch * 0.96, to: whistler.pitch * 0.92, loud: 0.026, side: whistler.side });
  }
  for (const start of [5.4, 18.6, 30.5, 43]) { // a few round, quick notes, never the same tune
    let at = start + any(0, 1.5);
    for (let i = 0; i < 5; i++) {
      const pitch = bulbul.pitch * [1, 1.26, 1.12, 1.42, 1.19][(i + Math.floor(any(0, 3))) % 5];
      bird({ at, long: 0.13, from: pitch * 0.93, to: pitch * 1.07, loud: any(0.02, 0.032), side: bulbul.side });
      at += any(0.15, 0.23);
    }
  }
  for (const start of [3.2, 11, 21.5, 28.4, 36.2, 45]) { // chip, chip
    let at = start + (start < BEGIN + 1 ? 0 : any(0, 1.2));
    const times = 2 + Math.floor(any(0, 4));
    for (let i = 0; i < times; i++) {
      bird({ at, long: 0.07, from: sparrow.pitch * 1.2, to: sparrow.pitch * 0.85, loud: any(0.01, 0.018), side: sparrow.side });
      at += any(0.28, 0.5);
    }
  }
  for (const start of [9, 23.6, 34]) { // a short trill, far away
    const at = start + any(0, 1);
    for (let i = 0; i < 9; i++) bird({ at: at + i * 0.085, long: 0.055, from: warbler.pitch * 1.18, to: warbler.pitch, loud: 0.008 + i * 0.0006, side: warbler.side });
  }
  for (let i = 0; i < 5; i++) bird({ at: 15.8 + i * 0.95, long: 0.52, from: 880 + i * 45, to: 1380 + i * 75, loud: 0.01 + i * 0.0035, side: 0.5 }); // the koel climbs

  for (const at of [any(7, 10), any(31, 36)]) whoosh(out, { at, long: any(2.6, 3.2), low: 450, high: any(1300, 1600), loud: 0.05 });
}

function night(out: Sound) {
  for (const at of [any(11, 14), any(27, 31)]) whoosh(out, { at, long: any(2.8, 3.4), low: 350, high: any(900, 1100), loud: 0.05 });
  for (const [pitch, every, loud, side] of [[4350, 0.62, 0.016, -0.6], [4720, 0.81, 0.011, 0.7], [3980, 1.13, 0.009, 0.1]]) {
    for (let at = every / 2; at < LONG + JOIN; at += every) {
      for (let i = 0; i < 3; i++) sing(out, { at: at + i * 0.034, long: 0.026, from: pitch, to: pitch * 0.99, loud, side });
    }
  }
  for (const at of [7, 21.5, 38]) { // hoo, hoo-hoo
    for (const [later, long] of [[0, 0.42], [0.85, 0.2], [1.12, 0.55]]) sing(out, { at: at + later, long, from: 372, to: 344, loud: 0.03, side: -0.45 });
  }
}

export function paint(dark: boolean): Sound {
  const all: Sound = [new Float32Array(RATE * (LONG + JOIN)), new Float32Array(RATE * (LONG + JOIN))];
  (dark ? night : day)(all);
  return all.map((from) => {
    const loop = from.slice(0, RATE * LONG);
    for (let i = 0; i < RATE * JOIN; i++) {
      const part = (i / (RATE * JOIN)) * (Math.PI / 2);
      loop[i] = from[i] * Math.sin(part) + from[loop.length + i] * Math.cos(part);
    }
    return loop;
  }) as Sound;
}

/** Plays one of the two places, and fades from one to the other. */
export function ambience(ctx: AudioContext) {
  const loops = new Map<boolean, GainNode>();
  const level = (dark: boolean) => {
    let gain = loops.get(dark);
    if (!gain) {
      const buffer = new AudioBuffer({ length: RATE * LONG, numberOfChannels: 2, sampleRate: RATE });
      paint(dark).forEach((side, i) => buffer.getChannelData(i).set(side));
      gain = new GainNode(ctx, { gain: 0 });
      const source = new AudioBufferSourceNode(ctx, { buffer, loop: true });
      source.connect(gain).connect(ctx.destination);
      source.start(0, BEGIN);
      loops.set(dark, gain);
    }
    return gain;
  };
  const fade = (gain: GainNode, to: number) => gain.gain.setTargetAtTime(to, ctx.currentTime, to ? 0.15 : 0.5);

  /** `undefined` is silence. */
  return (dark: boolean | undefined) => {
    for (const [key, gain] of loops) if (key !== dark) fade(gain, 0);
    if (dark !== undefined) fade(level(dark), 1);
  };
}
