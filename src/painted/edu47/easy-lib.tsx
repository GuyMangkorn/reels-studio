import type {Camera} from '../kit/camera';
import {cameraTransform} from '../kit/camera';
import {ell, hardFill, inkLine} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';

// EDU-EP47-SHORT W5.2 easy batch helpers (Boss second pin, 2026-11-26): shot-local timing, a sleeve-and-mitten arm for hands laid over a
// counter, and the DOM prop lettering (the painter has no text). Used only by the edu47 easy shot files.

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
/** Linear 0..1 over local frames [a, b]. */
export const lin = (f: number, a: number, b: number) => clamp01((f - a) / (b - a));
/** Sine ease in-out 0..1 over [a, b]. */
export const ease = (f: number, a: number, b: number) => 0.5 - 0.5 * Math.cos(Math.PI * lin(f, a, b));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;

const seg = (a: Pt, b: Pt, w0: number, w1: number): Pt[] => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  return [[a[0] + nx * w0, a[1] + ny * w0], [b[0] + nx * w1, b[1] + ny * w1], [b[0] - nx * w1, b[1] - ny * w1], [a[0] - nx * w0, a[1] - ny * w0]];
};

export type ArmLook = {sleeve: string; cuff: string; skin?: string; ink?: string};
/**
 * A sleeve (shoulder -> elbow -> wrist, picture px) ending in a turned-back cuff and a mitten past the wrist along the forearm. `u` px per
 * metre. `thumb` +1 / -1: the thumb lobe on the clockwise / counter-clockwise side of wrist -> fingers (kit `mittenThumbSide`). `fist`: a
 * shorter closed mitten. Returns the mitten tip (picture px).
 */
export const sleeveArm = (p: Painter, seed: number, sh: Pt, el: Pt, wr: Pt, u: number, o: ArmLook, thumb: 1 | -1, fist: boolean): Pt => {
  const skin = o.skin ?? '#e0b48c', ink = o.ink ?? '#120f11';
  for (const [i, pts] of [seg(sh, el, 0.062 * u, 0.056 * u), seg(el, wr, 0.056 * u, 0.046 * u)].entries()) { hardFill(p, seed + i * 2, o.sleeve, pts); inkLine(p, seed + i * 2 + 1, pts, {weight: 0.9, color: ink}); }
  hardFill(p, seed + 4, o.sleeve, ell(el[0], el[1], 0.055 * u, 0.055 * u, 12));
  const dx = wr[0] - el[0], dy = wr[1] - el[1], l = Math.hypot(dx, dy) || 1, ax = dx / l, ay = dy / l;
  const cuff = seg([wr[0] - ax * 0.035 * u, wr[1] - ay * 0.035 * u], wr, 0.052 * u, 0.052 * u);
  hardFill(p, seed + 6, o.cuff, cuff); inkLine(p, seed + 7, cuff, {weight: 0.8, color: mixColor(o.cuff, ink, 0.6)});
  const f: Pt = [wr[0] + ax * 0.05 * u, wr[1] + ay * 0.05 * u], mit = ell(f[0], f[1], (fist ? 0.045 : 0.058) * u, 0.04 * u, 14, Math.atan2(dy, dx));
  hardFill(p, seed + 8, skin, mit); inkLine(p, seed + 9, mit, {weight: 0.9, color: '#5a3a24'});
  const t: Pt = [f[0] - thumb * ay * 0.04 * u - ax * 0.012 * u, f[1] + thumb * ax * 0.04 * u - ay * 0.012 * u], th = ell(t[0], t[1], 0.018 * u, 0.028 * u, 10, Math.atan2(dy, dx) + 1.35);
  hardFill(p, seed + 10, skin, th); inkLine(p, seed + 11, th, {weight: 0.8, color: '#5a3a24'});
  return [f[0] + ax * 0.045 * u, f[1] + ay * 0.045 * u];
};

/** DOM prop lettering centred at (x, y) picture px, inside the shot camera `camera` (Latin only: MUMIA jar, "mumia" tag). */
export const PropText = ({camera, x, y, size, text, color = '#2c3e66', opacity = 1, rotate = 0}: {camera: Camera; x: number; y: number; size: number; text: string; color?: string; opacity?: number; rotate?: number}) => (
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position: 'absolute', inset: 0, opacity, pointerEvents: 'none'}}>
    <g transform={cameraTransform(camera)}>
      <text x={x} y={y} transform={rotate ? `rotate(${rotate} ${x} ${y})` : undefined} textAnchor="middle" dominantBaseline="central" fontFamily="Georgia, serif" fontStyle="italic" fontWeight={700} fontSize={size} fill={color} letterSpacing={1}>{text}</text>
    </g>
  </svg>
);
