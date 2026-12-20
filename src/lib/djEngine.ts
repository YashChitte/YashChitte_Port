/** Small Web Audio DJ engine: two generative decks, a crossfader, per-deck filter and one-shot pads. */

type Deck = { input: GainNode; lp: BiquadFilterNode; hp: BiquadFilterNode; out: GainNode };

const BASS_A = [[55, 55, 65.41, 49], [55, 55, 82.41, 73.42]];
const CHORD_A = [220, 261.63, 329.63, 392];
const ARP_B = [440, 523.25, 659.25, 523.25, 440, 392, 329.63, 392, 440, 523.25, 659.25, 783.99, 659.25, 523.25, 440, 392];

export const PAD_NAMES = ["Air horn", "Siren", "Laser", "Riser", "Impact", "Scratch", "Bleeps", "Rewind"] as const;

export class DJEngine {
  ctx!: AudioContext;
  analyser!: AnalyserNode;
  private master!: GainNode;
  private noise!: AudioBuffer;
  private decks: Deck[] = [];
  playing = [false, false];
  bpm = 124;
  private timer = 0;
  private next = 0;
  private step = 0;
  private lastScratch = 0;

  init() {
    if (this.ctx) { void this.ctx.resume(); return; }
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    this.ctx = ctx;
    this.master = ctx.createGain(); this.master.gain.value = 0.85;
    const comp = ctx.createDynamicsCompressor();
    this.analyser = ctx.createAnalyser(); this.analyser.fftSize = 128; this.analyser.smoothingTimeConstant = 0.78;
    this.master.connect(comp).connect(this.analyser).connect(ctx.destination);
    this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const d = this.noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    for (let i = 0; i < 2; i++) {
      const input = ctx.createGain(); const lp = ctx.createBiquadFilter(); const hp = ctx.createBiquadFilter(); const out = ctx.createGain();
      lp.type = "lowpass"; lp.frequency.value = 18000; hp.type = "highpass"; hp.frequency.value = 20;
      input.connect(hp).connect(lp).connect(out).connect(this.master);
      this.decks.push({ input, lp, hp, out });
    }
    this.setCrossfade(0.5);
    this.next = ctx.currentTime + 0.08;
    this.timer = window.setInterval(() => this.schedule(), 25);
    void ctx.resume();
  }

  dispose() { clearInterval(this.timer); void this.ctx?.close(); }

  setPlaying(i: number, on: boolean) { this.playing[i] = on; }
  setBpm(b: number) { this.bpm = b; }

  /** x: 0 = deck A only, 1 = deck B only. Equal power curve. */
  setCrossfade(x: number) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime;
    this.decks[0].out.gain.setTargetAtTime(Math.cos((x * Math.PI) / 2), t, 0.015);
    this.decks[1].out.gain.setTargetAtTime(Math.sin((x * Math.PI) / 2), t, 0.015);
  }

  /** k: -1 (low pass sweep) .. 0 (open) .. +1 (high pass sweep). */
  setFilter(i: number, k: number) {
    if (!this.ctx) return;
    const t = this.ctx.currentTime; const d = this.decks[i];
    d.lp.frequency.setTargetAtTime(k < 0 ? Math.max(180, 18000 * Math.pow(1 + k, 3)) : 18000, t, 0.02);
    d.hp.frequency.setTargetAtTime(k > 0 ? 20 + Math.pow(k, 3) * 5000 : 20, t, 0.02);
  }

  levels(buf: Uint8Array) { this.analyser?.getByteFrequencyData(buf); }

  private schedule() {
    const { ctx } = this;
    while (this.next < ctx.currentTime + 0.12) {
      if (this.playing[0]) this.deckA(this.step, this.next);
      if (this.playing[1]) this.deckB(this.step, this.next);
      this.next += 60 / this.bpm / 4;
      this.step = (this.step + 1) % 32;
    }
  }

  private deckA(s: number, t: number) {
    const o = this.decks[0].input; const b = s % 16; const bar = s >> 4;
    if (b % 4 === 0) this.kick(o, t);
    if (b === 4 || b === 12) this.clap(o, t);
    if (b % 4 === 2) this.hat(o, t, true); else if (b % 2 === 0) this.hat(o, t, false, 0.18);
    if (b % 4 === 2) this.bass(o, t, BASS_A[bar][b >> 2]);
    if (b === 6 || b === 14 || (bar === 1 && b === 11)) CHORD_A.forEach((f) => this.pluck(o, t, f, 0.1, 0.22));
  }

  private deckB(s: number, t: number) {
    const o = this.decks[1].input; const b = s % 16; const bar = s >> 4;
    if (b === 0 || b === 6 || b === 10 || (bar === 1 && b === 3)) this.kick(o, t);
    if (b === 4 || b === 12) this.snare(o, t, 0.8);
    if (b === 15 && bar === 1) this.snare(o, t, 0.3);
    this.hat(o, t, false, b % 2 === 0 ? 0.22 : 0.1);
    if (b % 2 === 0) this.pluck(o, t, ARP_B[b] * (bar ? 1.122 : 1), 0.22, 0.2);
  }

  // ---- voices ----
  private env(g: GainNode, t: number, peak: number, dur: number) { g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); }
  private kick(d: AudioNode, t: number) {
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain();
    o.frequency.setValueAtTime(165, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.13);
    this.env(g, t, 1, 0.4); o.connect(g).connect(d); o.start(t); o.stop(t + 0.42);
  }
  private noiseHit(d: AudioNode, t: number, type: BiquadFilterType, f: number, q: number, peak: number, dur: number) {
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const fl = this.ctx.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q;
    const g = this.ctx.createGain(); g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    s.connect(fl).connect(g).connect(d); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  }
  private clap(d: AudioNode, t: number) { [0, 0.011, 0.024].forEach((x) => this.noiseHit(d, t + x, "bandpass", 1600, 0.9, 0.55, x === 0.024 ? 0.2 : 0.03)); }
  private hat(d: AudioNode, t: number, open: boolean, peak = 0.26) { this.noiseHit(d, t, "highpass", 7500, 0.7, peak, open ? 0.26 : 0.05); }
  private snare(d: AudioNode, t: number, peak: number) {
    this.noiseHit(d, t, "highpass", 1800, 0.7, peak, 0.17);
    const o = this.ctx.createOscillator(); const g = this.ctx.createGain(); o.type = "triangle"; o.frequency.setValueAtTime(220, t); o.frequency.exponentialRampToValueAtTime(130, t + 0.08);
    g.gain.setValueAtTime(peak * 0.6, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1); o.connect(g).connect(d); o.start(t); o.stop(t + 0.12);
  }
  private bass(d: AudioNode, t: number, f: number) {
    const o = this.ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f;
    const fl = this.ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(900, t); fl.frequency.exponentialRampToValueAtTime(180, t + 0.18);
    const g = this.ctx.createGain(); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    o.connect(fl).connect(g).connect(d); o.start(t); o.stop(t + 0.26);
  }
  private pluck(d: AudioNode, t: number, f: number, dur: number, peak: number) {
    [-6, 6].forEach((c) => {
      const o = this.ctx.createOscillator(); o.type = "sawtooth"; o.frequency.value = f; o.detune.value = c;
      const fl = this.ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.setValueAtTime(3500, t); fl.frequency.exponentialRampToValueAtTime(500, t + dur);
      const g = this.ctx.createGain(); g.gain.setValueAtTime(peak * 0.4, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      o.connect(fl).connect(g).connect(d); o.start(t); o.stop(t + dur + 0.02);
    });
  }

  // ---- pads and scratch (straight to master) ----
  pad(i: number) {
    if (!this.ctx) return; const ctx = this.ctx; const t = ctx.currentTime + 0.005; const d = this.master;
    const osc = (type: OscillatorType, f: number, dur: number, peak: number, sweepTo?: number) => {
      const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = type; o.frequency.setValueAtTime(f, t);
      if (sweepTo) o.frequency.exponentialRampToValueAtTime(sweepTo, t + dur);
      g.gain.setValueAtTime(peak, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur); o.connect(g).connect(d); o.start(t); o.stop(t + dur + 0.02);
    };
    if (i === 0) [466, 554, 698].forEach((f) => { osc("sawtooth", f, 0.9, 0.18); osc("square", f * 1.005, 0.9, 0.08); });
    if (i === 1) { const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = "sine"; const c = new Float32Array(64).map((_, k) => 760 + 380 * Math.sin((k / 63) * Math.PI * 2 * 2)); o.frequency.setValueCurveAtTime(c, t, 1.6); g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 1.6); o.connect(g).connect(d); o.start(t); o.stop(t + 1.7); }
    if (i === 2) { osc("sawtooth", 2400, 0.28, 0.3, 70); osc("sawtooth", 3200, 0.2, 0.15, 90); }
    if (i === 3) { const s = ctx.createBufferSource(); s.buffer = this.noise; s.loop = true; const f = ctx.createBiquadFilter(); f.type = "bandpass"; f.Q.value = 3; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(7000, t + 2); const g = ctx.createGain(); g.gain.setValueAtTime(0.01, t); g.gain.exponentialRampToValueAtTime(0.7, t + 1.9); g.gain.linearRampToValueAtTime(0, t + 2.05); s.connect(f).connect(g).connect(d); s.start(t); s.stop(t + 2.1); }
    if (i === 4) { osc("sine", 95, 0.9, 1, 28); this.noiseHit(d, t, "lowpass", 900, 0.5, 0.7, 0.7); }
    if (i === 5) this.scratch(1, true);
    if (i === 6) [880, 1175, 1568, 1319].forEach((f, k) => { const tt = t + k * 0.07; const o = ctx.createOscillator(); const g = ctx.createGain(); o.type = "square"; o.frequency.value = f; g.gain.setValueAtTime(0.14, tt); g.gain.exponentialRampToValueAtTime(0.001, tt + 0.09); o.connect(g).connect(d); o.start(tt); o.stop(tt + 0.1); });
    if (i === 7) { const s = ctx.createBufferSource(); s.buffer = this.noise; const f = ctx.createBiquadFilter(); f.type = "highpass"; f.frequency.setValueAtTime(5000, t); f.frequency.exponentialRampToValueAtTime(250, t + 0.75); const g = ctx.createGain(); g.gain.setValueAtTime(0.5, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.8); s.connect(f).connect(g).connect(d); s.start(t); s.stop(t + 0.85); osc("sawtooth", 900, 0.75, 0.2, 60); }
  }

  /** speed ~ 0..3. Throttled so dragging a jog wheel sounds like a scratch. */
  scratch(speed: number, force = false) {
    if (!this.ctx) return; const now = this.ctx.currentTime;
    if (!force && now - this.lastScratch < 0.05) return; this.lastScratch = now;
    const f = 500 + Math.min(speed, 3) * 1400;
    const s = this.ctx.createBufferSource(); s.buffer = this.noise;
    const bp = this.ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 4; bp.frequency.setValueAtTime(f * 0.6, now); bp.frequency.linearRampToValueAtTime(f, now + 0.06); if (force) { bp.frequency.linearRampToValueAtTime(f * 0.5, now + 0.14); bp.frequency.linearRampToValueAtTime(f * 1.3, now + 0.24); }
    const g = this.ctx.createGain(); const dur = force ? 0.28 : 0.09; g.gain.setValueAtTime(0.42, now); g.gain.exponentialRampToValueAtTime(0.001, now + dur);
    s.connect(bp).connect(g).connect(this.master); s.start(now, Math.random() * 0.5); s.stop(now + dur + 0.02);
  }
}
