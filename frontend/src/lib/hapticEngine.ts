import { DataPoint } from "@/types/sensecanvas";

export interface HapticPulseStep {
  index: number;
  label: string;
  durationMs: number;
  intensity: number; // 0 to 1
  isPeak: boolean;
}

/**
 * Deterministic Haptic Engine using the Device Vibration API (navigator.vibrate)
 * with synchronized visual pulse callbacks so desktop/unsupported devices still
 * demonstrate the exact tactile pattern cleanly.
 */
class HapticEngine {
  private timers: number[] = [];

  public isSupported(): boolean {
    return typeof navigator !== "undefined" && typeof navigator.vibrate === "function";
  }

  public buildPattern(points: DataPoint[]): HapticPulseStep[] {
    if (points.length === 0) return [];
    let min = points[0].value;
    let max = points[0].value;
    for (const p of points) {
      if (p.value < min) min = p.value;
      if (p.value > max) max = p.value;
    }
    const span = max - min;

    return points.map((pt, index) => {
      const intensity = span <= 0 ? 0.5 : (pt.value - min) / span;
      const durationMs = Math.round(50 + intensity * 210);
      return {
        index,
        label: pt.label,
        durationMs,
        intensity,
        isPeak: pt.value === max,
      };
    });
  }

  public stop(): void {
    for (const t of this.timers) {
      window.clearTimeout(t);
    }
    this.timers = [];
    if (this.isSupported()) {
      navigator.vibrate(0);
    }
  }

  public pulsePoint(intensity: number, isPeak = false): void {
    if (!this.isSupported()) return;
    const ms = Math.round(45 + Math.max(0, Math.min(1, intensity)) * 180);
    if (isPeak) {
      navigator.vibrate([ms, 60, Math.round(ms * 0.7)]);
    } else {
      navigator.vibrate(ms);
    }
  }

  public playPattern(
    points: DataPoint[],
    options: {
      onStep?: (step: HapticPulseStep) => void;
      onComplete?: () => void;
    } = {}
  ): HapticPulseStep[] {
    this.stop();
    const steps = this.buildPattern(points);
    if (steps.length === 0) return [];

    // Trigger native vibration pattern as a single timeline on supported Android devices
    if (this.isSupported()) {
      const rawPattern: number[] = [];
      steps.forEach((s, idx) => {
        if (s.isPeak) {
          rawPattern.push(s.durationMs, 65, Math.round(s.durationMs * 0.7));
        } else {
          rawPattern.push(s.durationMs);
        }
        if (idx < steps.length - 1) {
          rawPattern.push(210);
        }
      });
      navigator.vibrate(rawPattern);
    }

    // Mirror step timing visually in the UI
    let elapsed = 0;
    steps.forEach((step, idx) => {
      const t = window.setTimeout(() => {
        options.onStep?.(step);
        if (idx === steps.length - 1) {
          const endTimer = window.setTimeout(() => {
            options.onComplete?.();
          }, step.durationMs + 180);
          this.timers.push(endTimer);
        }
      }, elapsed);
      this.timers.push(t);
      elapsed += step.durationMs + (step.isPeak ? 120 : 0) + 210;
    });

    return steps;
  }
}

export const hapticEngine = new HapticEngine();
