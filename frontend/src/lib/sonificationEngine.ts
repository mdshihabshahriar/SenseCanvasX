import { DataPoint } from "@/types/sensecanvas";

/**
 * Deterministic Web Audio API Sonification Engine (works 100% offline).
 * Maps numeric data values -> musical pitch (240Hz to 840Hz)
 * Maps x-axis position -> time & stereo panning (-0.75 left to +0.75 right)
 * Adds gentle gain accent for peak / sudden-change points.
 */
class SonificationEngine {
  private ctx: AudioContext | null = null;
  private timers: number[] = [];
  private activeOscillators: OscillatorNode[] = [];
  private isPlaying = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public valueToFrequency(value: number, min: number, max: number): number {
    const span = max - min;
    const norm = span <= 0 ? 0.5 : (value - min) / span;
    // Smooth logarithmic pitch mapping between C4 (261.6Hz) and A5 (880Hz)
    return Math.round(261.63 * Math.pow(3.36, Math.max(0, Math.min(1, norm))));
  }

  public stop(): void {
    for (const t of this.timers) {
      window.clearTimeout(t);
    }
    this.timers = [];
    for (const osc of this.activeOscillators) {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // oscillator already stopped
      }
    }
    this.activeOscillators = [];
    this.isPlaying = false;
  }

  public playSinglePoint(
    point: DataPoint,
    min: number,
    max: number,
    index: number,
    total: number,
    isPeak = false,
    durationMs = 340
  ): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const freq = this.valueToFrequency(point.value, min, max);
    const pan = total <= 1 ? 0 : -0.75 + (index / (total - 1)) * 1.5;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const panner = typeof ctx.createStereoPanner === "function" ? ctx.createStereoPanner() : null;

    osc.type = isPeak ? "triangle" : "sine";
    osc.frequency.setValueAtTime(freq, now);

    const peakGain = isPeak ? 0.28 : 0.2;
    const durSec = durationMs / 1000;
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durSec);

    if (panner) {
      panner.pan.setValueAtTime(pan, now);
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(ctx.destination);
    } else {
      osc.connect(gain);
      gain.connect(ctx.destination);
    }

    osc.start(now);
    osc.stop(now + durSec + 0.02);
    this.activeOscillators.push(osc);
  }

  public playSeries(
    allPoints: DataPoint[],
    options: {
      startIndex?: number;
      stepMs?: number;
      calmMode?: boolean;
      onStep?: (index: number) => void;
      onComplete?: () => void;
    } = {}
  ): void {
    this.stop();
    if (allPoints.length === 0) return;

    const startIndex = Math.max(0, options.startIndex ?? 0);
    const stepMs = options.calmMode ? Math.max(580, options.stepMs ?? 580) : (options.stepMs ?? 440);

    let min = allPoints[0].value;
    let max = allPoints[0].value;
    for (const p of allPoints) {
      if (p.value < min) min = p.value;
      if (p.value > max) max = p.value;
    }

    this.isPlaying = true;
    const slice = allPoints.slice(startIndex);

    slice.forEach((pt, offset) => {
      const globalIdx = startIndex + offset;
      const t = window.setTimeout(() => {
        if (!this.isPlaying) return;
        const isPeak = pt.value === max;
        this.playSinglePoint(pt, min, max, globalIdx, allPoints.length, isPeak, stepMs * 0.78);
        options.onStep?.(globalIdx);
        if (offset === slice.length - 1) {
          const endTimer = window.setTimeout(() => {
            this.isPlaying = false;
            options.onComplete?.();
          }, stepMs);
          this.timers.push(endTimer);
        }
      }, offset * stepMs);
      this.timers.push(t);
    });
  }

  public playCue(kind: "confirm" | "step" | "reward"): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const freqs = kind === "reward" ? [523.25, 659.25, 783.99] : kind === "confirm" ? [440, 554.37] : [392];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(f, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.14, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.16);
    });
  }
}

export const sonificationEngine = new SonificationEngine();
