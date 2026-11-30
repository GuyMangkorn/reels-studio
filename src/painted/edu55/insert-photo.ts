import {hardFill, washAt} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import {circle3, filler, lens, yq, zq} from './cast55';

// EDU-EP55-SHORT INSERT-PHOTO (Film W3.1 look pass, 30 Nov 2026; EDU-EP55-BRIEF-R1 "INSERT-PHOTO (Oᶠ)", LF-PHOTO = B04-SH01 start).
// A framed photo of a RED front door with white trim, a brass knob and one pot plant (plainly not Bank's teal door; no number, no text) on
// a calm warm-grey wall under a small brass picture light. Fixed plane: wall at z 0, frame centre (0, 1.50, 0.02), +z toward the lens.
// Quiet and clean for the lead fact (VD55-12: no figure, no study text). Look-defining prototype; Boss hardens it at W5.2.

/** CAM-FRAME start (BOARD-R1 B04-SH01): pos (0.05, 1.50, 0.55), yaw 0, pitch 0, f 1000, hy 760. */
export const CAM_FRAME_0 = lens(0.05, 1.5, 0.55, 0, 0, 1000, 760);
export const PHOTO_PAL = {wall: '#b3aaa0', wallLight: '#d8cbb6', wood: '#4a2f22', woodHi: '#6e4a36', mat: '#f3efe6'};

export type PhotoLook = {cam: YCam; draft?: boolean; seed?: number; neighbours?: boolean};

/** The photo itself, inside the mat opening (x0..x1, y0..y1 on the plane z). */
const photo = (f: ReturnType<typeof filler>['f'], w: ReturnType<typeof filler>['w'], z: number, x0: number, x1: number, y0: number, y1: number, s: number) => {
  const X = (u: number) => x0 + (x1 - x0) * u, Y = (v: number) => y0 + (y1 - y0) * v;
  const q = (u0: number, u1: number, v0: number, v1: number): V3[] => zq(z, X(u0), X(u1), Y(v0), Y(v1));
  f(s, '#e9e1cf', q(0, 1, 0, 1));                 // cream house wall in daylight
  f(s + 1, '#cfc4ad', q(0, 1, 0, 0.1));           // step
  f(s + 2, '#bdb19a', q(0, 1, 0.1, 0.13));
  f(s + 3, '#ffffff', q(0.26, 0.74, 0.12, 0.9));  // white trim
  f(s + 4, '#b52a24', q(0.31, 0.69, 0.13, 0.86)); // red door
  for (const [k, [v0, v1]] of ([[0.2, 0.47], [0.53, 0.8]] as const).entries()) {
    f(s + 5 + k, '#c4362e', q(0.36, 0.64, v0, v1));
    f(s + 7 + k, '#8e1f1b', q(0.36, 0.64, v0, v0 + 0.012));
  }
  f(s + 9, '#d9a531', circle3([X(0.635), Y(0.49), z + 0.0005], (x1 - x0) * 0.018, 'z', 12));
  f(s + 10, '#9a5a3a', [[X(0.8), Y(0.1), z + 0.0005], [X(0.92), Y(0.1), z + 0.0005], [X(0.94), Y(0.22), z + 0.0005], [X(0.78), Y(0.22), z + 0.0005]]);
  w(s + 11, '#4f7a3c', 230, circle3([X(0.86), Y(0.3), z + 0.0006], (x1 - x0) * 0.09, 'z', 14, (y1 - y0) * 0.08));
  w(s + 12, '#6b9a4c', 200, circle3([X(0.88), Y(0.33), z + 0.0007], (x1 - x0) * 0.05, 'z', 10, (y1 - y0) * 0.045));
  w(s + 13, '#a9864f', 70, q(0.31, 0.69, 0.13, 0.3), 0.3, 0.2); // soft shadow at the door foot
};

export const paintPhoto = (p: Painter, o: PhotoLook) => {
  const c = o.cam, P = PHOTO_PAL, S = (o.seed ?? 0) + 58000, F = filler(p, c, S), {f, w, ink} = F;
  hardFill(p, S + 1, P.wall, [[-50, -50], [1130, -50], [1130, 1970], [-50, 1970]]);
  // the picture light's warm pool on the wall, and quiet plaster marks
  w(2, P.wallLight, 200, circle3([0, 1.6, 0], 0.55, 'z', 72, 0.6), 0.5, 0.3);
  w(3, P.wallLight, 120, circle3([0, 1.72, 0], 0.32, 'z', 64, 0.3), 0.5, 0.3);
  if (!o.draft) for (let k = 0; k < 7; k++) w(4 + k, '#a69c91', 60, circle3([-0.9 + k * 0.3, 0.9 + (k % 3) * 0.5, 0], 0.08 + (k % 2) * 0.05, 'z', 10, 0.05), 0.5, 0.5);
  // skirting at the bottom (below the frame at the end lens)
  f(12, '#8f867c', zq(0.001, -3, 3, 0, 0.07));
  f(13, '#c2b8ac', yq(0, -3, 3, 0, 2));
  // neighbouring frames, soft and low in contrast (TH-PHOTO-B)
  if (o.neighbours) for (const [k, x] of [-0.62, 0.62].entries()) {
    w(20 + k, '#8a8078', 150, zq(0.01, x - 0.16, x + 0.16, 1.32 + k * 0.1, 1.68 + k * 0.1), 0.6, 0.3);
    w(22 + k, '#a7a097', 140, zq(0.011, x - 0.12, x + 0.12, 1.36 + k * 0.1, 1.64 + k * 0.1), 0.6, 0.3);
  }
  // frame shadow, dark wood frame (outer 0.40 x 0.50, 0.04 wide), white mat, the photo
  w(30, '#6e665e', 120, zq(0.002, -0.19, 0.23, 1.22, 1.73), 0.4, 0.3);
  f(31, P.wood, zq(0.02, -0.2, 0.2, 1.25, 1.75));
  f(32, P.woodHi, zq(0.021, -0.2, 0.2, 1.71, 1.75));
  f(33, P.mat, zq(0.022, -0.16, 0.16, 1.29, 1.71));
  ink(34, zq(0.023, -0.2, 0.2, 1.25, 1.75), {weight: 1.6, closed: true, color: '#22150f'});
  photo(f, w, 0.023, -0.12, 0.12, 1.34, 1.66, 40);
  ink(60, zq(0.024, -0.12, 0.12, 1.34, 1.66), {weight: 1.1, closed: true, color: '#7a6f62'});
  w(61, '#ffffff', 40, [[-0.12, 1.66, 0.025], [-0.02, 1.66, 0.025], [-0.12, 1.5, 0.025]], 0.2, 0.1); // glass sheen, low (DF-20261030-painted-glass-sheen-veil)
  // the picture light: brass arm and hood at (0, 1.82, 0.10), a warm glow under it
  f(70, '#8f6a1c', zq(0.01, -0.012, 0.012, 1.76, 1.84));
  f(71, '#d9a531', [[-0.13, 1.84, 0.1], [0.13, 1.84, 0.1], [0.11, 1.8, 0.12], [-0.11, 1.8, 0.12]]);
  f(72, '#b88a2a', [[-0.11, 1.8, 0.12], [0.11, 1.8, 0.12], [0.1, 1.79, 0.11], [-0.1, 1.79, 0.11]]);
  w(73, '#fff1c9', 90, circle3([0, 1.74, 0.005], 0.2, 'z', 18, 0.07), 0.6, 0.3);
  const pq = (v: V3) => camPoint(c, v, 0.05);
  return {frame: [pq([-0.2, 1.75, 0.02]), pq([0.2, 1.25, 0.02])] as (Pt | null)[], centre: pq([0, 1.5, 0.02])};
};
void washAt;
