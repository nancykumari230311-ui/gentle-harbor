// Synthesised calming sounds, generated in the browser with the Web Audio API.
// Nothing here runs until the person explicitly taps a sound.

export type SoundId = "rain" | "brown" | "wind" | "ocean";

type Voice = { gain: GainNode; nodes: AudioScheduledSourceNode[] };

function fillNoise(buffer: AudioBuffer, kind: "white" | "brown") {
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < data.length; i++) {
    const white = Math.random() * 2 - 1;
    if (kind === "white") {
      data[i] = white * 0.5;
    } else {
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
  }
}

export class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private buffers: Partial<Record<"white" | "brown", AudioBuffer>> = {};
  private voices = new Map<SoundId, Voice>();
  private volume = 0.5;

  private ensure() {
    if (!this.ctx) {
      this.ctx = new AudioContext();
      this.master = this.ctx.createGain();
      this.master.gain.value = this.volume;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return { ctx: this.ctx, master: this.master as GainNode };
  }

  private noise(ctx: AudioContext, kind: "white" | "brown") {
    let buffer = this.buffers[kind];
    if (!buffer) {
      buffer = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      fillNoise(buffer, kind);
      this.buffers[kind] = buffer;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    return src;
  }

  private lfo(ctx: AudioContext, rate: number, depth: number, target: AudioParam) {
    const osc = ctx.createOscillator();
    osc.frequency.value = rate;
    const amount = ctx.createGain();
    amount.gain.value = depth;
    osc.connect(amount).connect(target);
    return osc;
  }

  start(id: SoundId) {
    if (this.voices.has(id)) return;
    const { ctx, master } = this.ensure();
    const gain = ctx.createGain();
    gain.gain.value = 0;
    gain.connect(master);
    const nodes: AudioScheduledSourceNode[] = [];

    if (id === "brown") {
      const src = this.noise(ctx, "brown");
      const level = ctx.createGain();
      level.gain.value = 0.7;
      src.connect(level).connect(gain);
      nodes.push(src);
    } else if (id === "rain") {
      const hiss = this.noise(ctx, "white");
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 900;
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 6500;
      const hissLevel = ctx.createGain();
      hissLevel.gain.value = 0.32;
      hiss.connect(hp).connect(lp).connect(hissLevel).connect(gain);
      const body = this.noise(ctx, "brown");
      const bodyLp = ctx.createBiquadFilter();
      bodyLp.type = "lowpass";
      bodyLp.frequency.value = 450;
      const bodyLevel = ctx.createGain();
      bodyLevel.gain.value = 0.3;
      body.connect(bodyLp).connect(bodyLevel).connect(gain);
      nodes.push(hiss, body);
    } else if (id === "wind") {
      const src = this.noise(ctx, "white");
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.value = 480;
      bp.Q.value = 0.9;
      const level = ctx.createGain();
      level.gain.value = 0.55;
      src.connect(bp).connect(level).connect(gain);
      nodes.push(
        src,
        this.lfo(ctx, 0.07, 220, bp.frequency),
        this.lfo(ctx, 0.11, 0.22, level.gain),
      );
    } else {
      const src = this.noise(ctx, "brown");
      const lp = ctx.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = 520;
      const level = ctx.createGain();
      level.gain.value = 0.5;
      src.connect(lp).connect(level).connect(gain);
      nodes.push(
        src,
        this.lfo(ctx, 0.09, 0.38, level.gain),
        this.lfo(ctx, 0.09, 180, lp.frequency),
      );
    }

    for (const node of nodes) node.start();
    gain.gain.linearRampToValueAtTime(1, ctx.currentTime + 1.5);
    this.voices.set(id, { gain, nodes });
  }

  stop(id: SoundId) {
    const voice = this.voices.get(id);
    if (!voice || !this.ctx) return;
    this.voices.delete(id);
    const now = this.ctx.currentTime;
    voice.gain.gain.cancelScheduledValues(now);
    voice.gain.gain.setValueAtTime(voice.gain.gain.value, now);
    voice.gain.gain.linearRampToValueAtTime(0, now + 0.8);
    for (const node of voice.nodes) node.stop(now + 0.9);
    window.setTimeout(() => voice.gain.disconnect(), 1000);
  }

  stopAll() {
    for (const id of [...this.voices.keys()]) this.stop(id);
  }

  setVolume(value: number) {
    this.volume = Math.min(1, Math.max(0, value));
    if (this.ctx && this.master) {
      this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.1);
    }
  }
}
