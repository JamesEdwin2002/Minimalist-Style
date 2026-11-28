// Minimalist generative ambient harmonic player inspired by Music for Airports
// Uses Web Audio API cleanly with zero external media dependencies.

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private oscillators: OscillatorNode[] = [];
  private lfo: OscillatorNode | null = null;
  private isPlaying = false;

  public start(): boolean {
    if (this.isPlaying) return true;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return false;

      const ctx = new AudioCtx();
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.0001, ctx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.055, ctx.currentTime + 1.4);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, ctx.currentTime);
      filter.Q.setValueAtTime(0.7, ctx.currentTime);

      filter.connect(masterGain);
      masterGain.connect(ctx.destination);

      // Warm Fmaj9 ambient chord frequencies (Hz)
      const freqs = [174.61, 220.0, 261.63, 329.63, 392.0];
      const oscs: OscillatorNode[] = [];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const voiceGain = ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        // Subtle natural detune for warm tape drift
        osc.detune.setValueAtTime((idx - 2) * 2.8, ctx.currentTime);
        voiceGain.gain.setValueAtTime(0.18 / freqs.length + (idx === 0 ? 0.08 : 0), ctx.currentTime);
        osc.connect(voiceGain);
        voiceGain.connect(filter);
        osc.start();
        oscs.push(osc);
      });

      // Slow breathing filter modulation
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.type = 'sine';
      lfo.frequency.setValueAtTime(0.08, ctx.currentTime);
      lfoGain.gain.setValueAtTime(140, ctx.currentTime);
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      this.ctx = ctx;
      this.masterGain = masterGain;
      this.oscillators = oscs;
      this.lfo = lfo;
      this.isPlaying = true;
      return true;
    } catch {
      return false;
    }
  }

  public stop(): void {
    if (!this.isPlaying || !this.ctx || !this.masterGain) return;
    const ctx = this.ctx;
    const gain = this.masterGain;
    const oscs = this.oscillators;
    const lfo = this.lfo;

    try {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(Math.max(gain.gain.value, 0.001), now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.5);

      window.setTimeout(() => {
        oscs.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {
            // ignore already stopped
          }
        });
        try {
          lfo?.stop();
          lfo?.disconnect();
        } catch {
          // ignore
        }
        ctx.close().catch(() => {});
      }, 550);
    } catch {
      // ignore cleanup errors
    }

    this.ctx = null;
    this.masterGain = null;
    this.oscillators = [];
    this.lfo = null;
    this.isPlaying = false;
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.stop();
      return false;
    }
    return this.start();
  }
}

export const ambientEngine = new AmbientAudioEngine();
