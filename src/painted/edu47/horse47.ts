import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camUnit, type YCam} from '../kit/ycam';
import {W} from './set';

// EDU-EP47 B02-SH01 horse, FALLBACK crop (VD47-10 fallback, Boss W3.1, 26 Nov 2026). No filed horse reference photo exists in the store and
// downloading one needs the user's OK (AQ06), so the full `new: horse-bay` is not posed: only the forehand enters from screen left (the body
// is off frame), the two front legs standing straight and weight-bearing, the neck lowered and the head hanging muzzle-down over the wig.
// Facing +x (screen right from the STREET camera). Bay coat, black mane, white blaze, bridle. Ambient ear flick and tail swish are W5.2 work.

const COAT = '#8a4a26', COAT_D = '#5e301a', MANE = '#1c1412', HOOF = '#2a2420', INK = '#2a1810';

export type HorseOpts = {at: V3; /** Ear flick 0..1 (ambient clock). */ ear?: number; seed?: number; /** B02-SH01: 1 = head raised (0.24 m up, the neck end with it), 0 = lowered toward the count (the approved LF-QUAY). */ lift?: number};
/** Points in the horse's frame: x forward (+x world), y up, z across (near side +z). `at` = ground under the near front hoof. */
export const paintHorseForehand = (p: Painter, c: YCam, o: HorseOpts) => {
  const s = o.seed ?? 6100, [ax, , az] = o.at;
  const P = (x: number, y: number, z = 0): Pt => W(c, [ax + x, y, az + z]);
  const u = camUnit(c, o.at), lw = Math.max(0.8, 0.008 * u), lf = o.lift ?? 0;
  const H = (x: number, y: number, z = 0): Pt => P(x - 0.05 * lf, y + 0.24 * lf, z);
  const poly = (id: number, col: string, pts: Pt[], ink = true) => { hardFill(p, id, col, pts); if (ink) inkLine(p, id + 1, pts, {weight: lw, color: INK}); };
  // Contact shadows under both front hooves.
  for (const [dx, dz] of [[0.0, 0.05], [0.1, -0.2]]) { const g = P(dx + 0.02, 0.002, dz); hardFill(p, s + 60 + dz * 10, '#3b3226', ell(g[0], g[1], 0.12 * u, 0.025 * u, 12)); }
  // Far front leg (half a step ahead), darker: elbow at the chest underline, knee (carpus) straight, cannon, fetlock, pastern, hoof.
  const leg = (id: number, dx: number, dz: number, col: string) => {
    const x = dx;
    poly(id, col, [P(x - 0.1, 0.92, dz), P(x + 0.08, 0.9, dz), P(x + 0.06, 0.52, dz), P(x + 0.045, 0.2, dz), P(x + 0.06, 0.1, dz), P(x - 0.02, 0.1, dz), P(x - 0.035, 0.22, dz), P(x - 0.05, 0.52, dz), P(x - 0.11, 0.7, dz)]);
    hardFill(p, id + 3, mixColor(col, '#000000', 0.25), [P(x - 0.045, 0.53, dz), P(x + 0.055, 0.53, dz), P(x + 0.05, 0.46, dz), P(x - 0.04, 0.46, dz)]);
    poly(id + 5, HOOF, [P(x - 0.045, 0.1, dz), P(x + 0.07, 0.1, dz), P(x + 0.09, 0.0, dz), P(x - 0.05, 0.0, dz)]);
  };
  leg(s, 0.1, -0.2, COAT_D);
  // Body: chest and barrel from off frame left; belly underline at 0.92, withers at 1.45.
  poly(s + 10, COAT, [P(-1.6, 0.95), P(-0.25, 0.9), P(0.12, 0.98), P(0.22, 1.12), P(0.12, 1.3), P(-0.1, 1.42), P(-0.35, 1.47), P(-1.6, 1.42)]);
  // Form shading (fix pass: the flat coat read as a cut-out): belly and chest underside in shade, a sheen along the back and shoulder.
  washAt(p, s + 14, COAT_D, 55, [P(-1.6, 0.95), P(-0.25, 0.9), P(0.12, 0.98), P(0.16, 1.1), P(-0.3, 1.08), P(-1.6, 1.12)], 0.3, 0.3);
  washAt(p, s + 15, '#c98a5a', 30, [P(-1.6, 1.36), P(-0.35, 1.41), P(-0.12, 1.36), P(-0.4, 1.3), P(-1.6, 1.3)], 0.3, 0.3);
  washAt(p, s + 16, COAT_D, 35, [P(-0.05, 1.3), P(0.12, 1.25), P(0.18, 1.05), P(0.0, 1.0), P(-0.12, 1.15)], 0.3, 0.3);
  leg(s + 20, 0.0, 0.05, COAT);
  // Neck lowered to the poll (throat behind the jaw), mane along the top.
  const neck: Pt[] = [P(-0.35, 1.47), P(-0.05, 1.36), P(0.25, 1.08 + 0.12 * lf), H(0.45, 0.82), H(0.55, 0.74), H(0.48, 0.6), H(0.32, 0.66), P(0.2, 0.86 + 0.12 * lf), P(0.12, 1.0), P(0.12, 1.25)];
  poly(s + 30, COAT, neck);
  washAt(p, s + 33, COAT_D, 50, [P(0.48, 0.6), P(0.32, 0.66), P(0.2, 0.86), P(0.12, 1.0), P(0.12, 1.2), P(0.22, 1.0), P(0.34, 0.78)], 0.3, 0.3);
  inkLine(p, s + 32, [P(-0.4, 1.5, 0.02), P(-0.05, 1.4, 0.02), P(0.24, 1.12, 0.02), P(0.46, 0.85, 0.02), P(0.56, 0.77, 0.02)], {closed: false, weight: 0.05 * u, color: MANE, curve: 0.5});
  // Head hanging muzzle-down: poll -> forehead -> nose -> muzzle -> chin -> round cheek -> throat.
  const head: Pt[] = [H(0.5, 0.8, 0.05), H(0.62, 0.73, 0.05), H(0.66, 0.42, 0.05), H(0.67, 0.29, 0.05), H(0.6, 0.24, 0.05), H(0.53, 0.3, 0.05), H(0.43, 0.5, 0.05), H(0.42, 0.62, 0.05)];
  poly(s + 40, COAT, head);
  washAt(p, s + 41, COAT_D, 45, [H(0.53, 0.3, 0.05), H(0.43, 0.5, 0.05), H(0.42, 0.62, 0.05), H(0.5, 0.6, 0.05), H(0.56, 0.4, 0.05)], 0.3, 0.3);
  hardFill(p, s + 42, '#3e2618', [H(0.53, 0.3, 0.06), H(0.66, 0.31, 0.06), H(0.67, 0.27, 0.06), H(0.6, 0.24, 0.06)]);
  hardFill(p, s + 43, '#f3eadb', [H(0.6, 0.71, 0.06), H(0.635, 0.7, 0.06), H(0.655, 0.36, 0.06), H(0.64, 0.33, 0.06)]);
  const eye = H(0.56, 0.6, 0.06); hardFill(p, s + 44, '#140d0a', ell(eye[0], eye[1], 0.022 * u, 0.016 * u, 10));
  const nos = H(0.645, 0.32, 0.06); hardFill(p, s + 45, '#1e120c', ell(nos[0], nos[1], 0.012 * u, 0.02 * u, 8));
  // Ears at the poll (flick: the near ear swings back).
  const ef = o.ear ?? 0;
  poly(s + 46, COAT_D, [H(0.47, 0.8, 0.03), H(0.5 + 0.06 - 0.14 * ef, 0.97, 0.03), H(0.55, 0.8, 0.03)]);
  poly(s + 48, COAT, [H(0.5, 0.79, 0.07), H(0.58 - 0.1 * ef, 0.95, 0.07), H(0.6, 0.77, 0.07)]);
  // Bridle: cheek strap, noseband, rein hanging from the bit.
  inkLine(p, s + 50, [H(0.52, 0.78, 0.07), H(0.5, 0.55, 0.07), H(0.55, 0.38, 0.07)], {closed: false, weight: 0.018 * u, color: '#3a2216'});
  inkLine(p, s + 51, [H(0.53, 0.42, 0.07), H(0.665, 0.4, 0.07)], {closed: false, weight: 0.018 * u, color: '#3a2216'});
  inkLine(p, s + 52, [H(0.57, 0.33, 0.07), H(0.4, 0.4, 0.07), H(0.2, 0.62, 0.07), H(0.0, 0.95, 0.07)], {closed: false, weight: 0.012 * u, color: '#3a2216', curve: 0.6});

};
