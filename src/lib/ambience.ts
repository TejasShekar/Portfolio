// The sound of the place, made by the browser: no audio files. By day a breeze in the leaves, small birds and a koel,
// the bird of a Bangalore morning. By night a lower wind, crickets, and an owl far away.
// Each is painted once into a loop of half a minute, so playing it costs almost nothing.
const RATE = 22050;
const LONG = 32; // seconds in the loop
const JOIN = 2; // seconds at the end that fade into the start, so the loop has no seam

type Call = { at: number; long: number; from: number; to: number; loud: number; side: number; shape?: OscillatorType };

/** One note that slides from one pitch to another. */
function sing(ctx: BaseAudioContext, out: AudioNode, { at, long, from, to, loud, side, shape = 'sine' }: Call) {
  const voice = new OscillatorNode(ctx, { type: shape, frequency: from });
  const level = new GainNode(ctx, { gain: 0 });
  voice.frequency.setValueAtTime(from, at);
  voice.frequency.exponentialRampToValueAtTime(to, at + long);
  level.gain.setValueAtTime(0, at);
  level.gain.linearRampToValueAtTime(loud, at + long * 0.25);
  level.gain.linearRampToValueAtTime(0, at + long);
  voice.connect(level).connect(new StereoPannerNode(ctx, { pan: side })).connect(out);
  voice.start(at);
  voice.stop(at + long);
}

/** Air: noise through a filter, rising and falling slowly. */
function wind(ctx: BaseAudioContext, out: AudioNode, type: BiquadFilterType, frequency: number, loud: number, period: number) {
  const air = ctx.createBuffer(1, RATE * 9, RATE);
  const data = air.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const source = new AudioBufferSourceNode(ctx, { buffer: air, loop: true });
  const level = new GainNode(ctx, { gain: loud });
  const gust = new OscillatorNode(ctx, { frequency: 1 / period });
  gust.connect(new GainNode(ctx, { gain: loud * 0.6 })).connect(level.gain);
  source.connect(new BiquadFilterNode(ctx, { type, frequency, Q: 0.6 })).connect(level).connect(out);
  source.start();
  gust.start();
}

function day(ctx: BaseAudioContext, out: AudioNode) {
  wind(ctx, out, 'lowpass', 380, 0.075, 11);
  wind(ctx, out, 'bandpass', 2300, 0.011, 7); // the leaves
  const side = () => Math.random() * 1.6 - 0.8;
  for (const at of [1.5, 8.2, 15.4, 22.8, 28.1]) { // two falling notes
    const [pan, pitch] = [side(), 3300 + Math.random() * 500];
    sing(ctx, out, { at, long: 0.26, from: pitch * 1.12, to: pitch * 1.08, loud: 0.035, side: pan });
    sing(ctx, out, { at: at + 0.34, long: 0.38, from: pitch * 0.96, to: pitch * 0.92, loud: 0.03, side: pan });
  }
  for (const at of [4.6, 12.1, 19.3, 26]) { // a short trill
    const [pan, pitch] = [side(), 4400 + Math.random() * 700];
    for (let i = 0; i < 9; i++) sing(ctx, out, { at: at + i * 0.085, long: 0.055, from: pitch * 1.18, to: pitch, loud: 0.02 + i * 0.001, side: pan });
  }
  for (let i = 0; i < 5; i++) sing(ctx, out, { at: 9.6 + i * 0.95, long: 0.52, from: 880 + i * 45, to: 1380 + i * 75, loud: 0.012 + i * 0.004, side: 0.5 }); // the koel climbs
}

function night(ctx: BaseAudioContext, out: AudioNode) {
  wind(ctx, out, 'lowpass', 240, 0.09, 13);
  for (const [pitch, every, loud, side] of [[4350, 0.62, 0.016, -0.6], [4720, 0.81, 0.011, 0.7], [3980, 1.13, 0.009, 0.1]]) {
    for (let at = every / 2; at < LONG + JOIN - 0.2; at += every) {
      for (let i = 0; i < 3; i++) sing(ctx, out, { at: at + i * 0.034, long: 0.026, from: pitch, to: pitch * 0.99, loud, side });
    }
  }
  for (const at of [7, 21.5]) { // hoo, hoo-hoo
    for (const [later, long] of [[0, 0.42], [0.85, 0.2], [1.12, 0.55]]) sing(ctx, out, { at: at + later, long, from: 372, to: 344, loud: 0.03, side: -0.45 });
  }
}

/** Also what a check can listen to: it returns the finished loop. */
export async function paint(dark: boolean) {
  const ctx = new OfflineAudioContext(2, RATE * (LONG + JOIN), RATE);
  (dark ? night : day)(ctx, ctx.destination);
  const all = await ctx.startRendering();
  const loop = new AudioBuffer({ length: RATE * LONG, numberOfChannels: 2, sampleRate: RATE });
  for (const side of [0, 1]) {
    const from = all.getChannelData(side);
    const to = loop.getChannelData(side);
    to.set(from.subarray(0, to.length));
    for (let i = 0; i < RATE * JOIN; i++) {
      const part = (i / (RATE * JOIN)) * (Math.PI / 2);
      to[i] = from[i] * Math.sin(part) + from[to.length + i] * Math.cos(part);
    }
  }
  return loop;
}

/** Plays one of the two places, and fades from one to the other. */
export function ambience(ctx: AudioContext) {
  const loops = new Map<boolean, Promise<GainNode>>();
  const level = (dark: boolean) => {
    if (!loops.has(dark)) {
      loops.set(dark, paint(dark).then((buffer) => {
        const gain = new GainNode(ctx, { gain: 0 });
        const source = new AudioBufferSourceNode(ctx, { buffer, loop: true });
        source.connect(gain).connect(ctx.destination);
        source.start();
        return gain;
      }));
    }
    return loops.get(dark)!;
  };
  const fade = (gain: GainNode, to: number) => gain.gain.setTargetAtTime(to, ctx.currentTime, 0.5);
  let wanted: boolean | undefined;

  /** `undefined` is silence. */
  return async (dark: boolean | undefined) => {
    wanted = dark;
    for (const [key, loop] of loops) if (key !== dark) loop.then((gain) => { if (wanted !== key) fade(gain, 0); });
    if (dark === undefined) return;
    const gain = await level(dark);
    if (wanted === dark) fade(gain, 1);
  };
}
