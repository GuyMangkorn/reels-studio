/**
 * Photo-animal motions and cartoon-eye timing as pure functions of the frame (no timers, no random), so a seek and a
 * render give the same picture. Lengths are in PNG pixels of the view unless named otherwise.
 */

export type MotionSpec =
  | 'idle' | 'push-in' | 'hop' | 'shake'
  /** Pendulum sway: `deg` either side at `hz` (about the PhotoAnimal pivot). */
  | {type: 'sway'; deg?: number; hz?: number; phase?: number}
  | {type: 'idle'; period?: number; amount?: number}
  /** Slow camera zoom from 1 to `to` between frames `from` and `until` (eased), about the face. */
  | {type: 'push-in'; from?: number; until?: number; to?: number}
  /** One hop per start frame in `at`, `frames` long, `height` in PNG px. */
  | {type: 'hop'; at?: readonly number[]; frames?: number; height?: number}
  /** Fear tremble between `from` and `until`; `amount` in PNG px. */
  | {type: 'shake'; from?: number; until?: number; amount?: number};

/** Body transform about the ground point (PNG px and degrees); `zoom` is the camera push-in about the face. */
export type MotionPose = {dx: number; dy: number; sx: number; sy: number; rot: number; zoom: number; lift: number};

const clamp01 = (u: number) => Math.min(1, Math.max(0, u));
const easeInOut = (u: number) => (u < 0.5 ? 2 * u * u : 1 - (-2 * u + 2) ** 2 / 2);

const spec = (m: MotionSpec) => (typeof m === 'string' ? {type: m} : m) as Exclude<MotionSpec, string>;

/** Combines the motions at `frame` (fps 30 defaults). `size` is the view's height in PNG px, used for default amounts. */
export const motionPose = (motions: MotionSpec[], frame: number, size: number, fps = 30): MotionPose => {
  const p: MotionPose = {dx: 0, dy: 0, sx: 1, sy: 1, rot: 0, zoom: 1, lift: 0};
  for (const raw of motions) {
    const m = spec(raw);
    if (m.type === 'idle') {
      // Breathing: the body swells upward from the ground line, about one cycle per 2.4 s.
      const period = m.period ?? 2.4 * fps, a = m.amount ?? 0.014;
      const b = Math.sin((2 * Math.PI * frame) / period);
      p.sy *= 1 + a * b;
      p.sx *= 1 - a * 0.4 * b;
    } else if (m.type === 'sway') {
      p.rot += (m.deg ?? 3) * Math.sin(2 * Math.PI * (m.hz ?? 0.5) * (frame / fps) + (m.phase ?? 0));
    } else if (m.type === 'push-in') {
      const from = m.from ?? 0, until = m.until ?? from + 3 * fps, to = m.to ?? 1.18;
      p.zoom *= 1 + (to - 1) * easeInOut(clamp01((frame - from) / Math.max(1, until - from)));
    } else if (m.type === 'hop') {
      const frames = m.frames ?? 16, height = m.height ?? size * 0.12;
      for (const at of m.at ?? [0]) {
        const t = frame - at;
        if (t < 0 || t > frames) continue;
        const crouch = 3, land = 3, air = frames - crouch - land;
        if (t < crouch) { const k = Math.sin((Math.PI / 2) * (t / crouch)); p.sy *= 1 - 0.08 * k; p.sx *= 1 + 0.05 * k; }
        else if (t <= crouch + air) {
          const u = (t - crouch) / air;
          p.lift += height * 4 * u * (1 - u);
          p.sy *= 1 + 0.06 * Math.sin(Math.PI * u);
          p.sx *= 1 - 0.03 * Math.sin(Math.PI * u);
        } else { const k = Math.sin(Math.PI * ((t - crouch - air) / land)); p.sy *= 1 - 0.07 * k; p.sx *= 1 + 0.045 * k; }
      }
    } else if (m.type === 'shake') {
      const from = m.from ?? 0, until = m.until ?? Number.POSITIVE_INFINITY, a = m.amount ?? size * 0.008;
      if (frame >= from && frame <= until) {
        // Two incommensurate sines: an irregular tremble that is still a pure function of the frame.
        p.dx += a * (Math.sin(frame * 2.9) * 0.7 + Math.sin(frame * 5.3 + 1.1) * 0.3);
        p.rot += 0.6 * Math.sin(frame * 3.7 + 0.4);
      }
    }
  }
  p.dy = p.lift ? -p.lift : 0;
  return p;
};

/** Blink lid closure 0..1 at `frame` for blinks starting at `at` (about 6 frames: 2 closing, 1 shut, 3 opening). */
export const blinkAmount = (at: readonly number[], frame: number, frames = 6): number => {
  let c = 0;
  for (const s of at) {
    const t = frame - s;
    if (t < 0 || t > frames) continue;
    // 6-frame blink: 2 closing, 1 shut, 3 opening; a slow blink (more frames) is symmetric, fully shut at its middle.
    const close = frames <= 6 ? frames / 3 : (frames - 1) / 2;
    c = Math.max(c, t <= close ? t / close : t <= close + 1 ? 1 : Math.max(0, 1 - (t - close - 1) / (frames - close - 1)));
  }
  return c;
};

/** Pupil centre offset (as a fraction of the free travel) for a look direction, clamped to the unit circle. */
export const pupilOffset = (look: {x: number; y: number}): {x: number; y: number} => {
  const d = Math.hypot(look.x, look.y);
  return d > 1 ? {x: look.x / d, y: look.y / d} : {x: look.x, y: look.y};
};
