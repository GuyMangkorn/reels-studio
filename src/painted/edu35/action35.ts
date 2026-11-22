import type {FigPose} from '../kit/cast';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter, Pt} from '../kit/painter';

/** Screen-space two-bone arm. Clamp unreachable targets before attaching a carried prop. */
export const reachArm = (shoulder: Pt, target: Pt, unit: number, side: 'right' | 'left', elbowSide: number, shows: 'palm' | 'back' = 'back'): NonNullable<FigPose['rArm']> & {to: Pt} => {
  const dx = target[0] - shoulder[0], dy = target[1] - shoulder[1];
  const distance = Math.hypot(dx, dy);
  const bone = 0.26 * unit, span = Math.min(distance, 1.96 * bone);
  const x = distance > 0 ? dx / distance : 1, y = distance > 0 ? dy / distance : 0;
  const rise = Math.sqrt(bone ** 2 - (span / 2) ** 2) * elbowSide;
  return {
    to: [shoulder[0] + x * span, shoulder[1] + y * span],
    via: [shoulder[0] + x * span / 2 - y * rise, shoulder[1] + y * span / 2 + x * rise],
    exact: true, flatFist: true, fist: mittenThumbSide(side, shows),
  };
};

export const gap = (a: Pt, b: Pt) => Math.round(Math.hypot(a[0] - b[0], a[1] - b[1]));

/** Foreshorten a painted face around a vertical axis without scaling its height. */
export const foreshorten = (p: Painter, center: number, scale: number): Painter => {
  const map = (points: Pt[]): Pt[] => points.map(([x, y]) => [center + (x - center) * scale, y]);
  return {
    ...p,
    flat: (color, points) => p.flat(color, map(points)),
    wash: (color, opacity, points, bleed, texture) => p.wash(color, opacity, map(points), bleed, texture),
    brush: new Proxy(p.brush, {get: (brush, key) => {
      const value = Reflect.get(brush, key, brush);
      if (key === 'polygon' || key === 'spline') return (points: Pt[], ...args: unknown[]) => value.call(brush, map(points), ...args);
      return typeof value === 'function' ? value.bind(brush) : value;
    }}),
    layer: (alpha, seed) => foreshorten(p.layer(alpha, seed), center, scale),
  };
};
