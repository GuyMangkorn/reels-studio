import {ell, hardFill, inkLine, rectPts, washAt} from '../kit/draw';
import {DEADPAN} from '../kit/faces-edu41';
import {type FaceState, paintHeadFront} from '../kit/head';
import {PEOPLE} from '../kit/people';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {paintStreetSet} from './set-street';
import {CAB, type CabLens, clipPoly, lensAt} from './set-taxi';

// LS-DRIVER-MIRROR / SP52-5 (Boss W5.2 S5, 29 Nov 2026; EDU-EP52-BOARD-R4 B02-SH05a, B03-SH03a, B05-SH02a; brief VD52-12): the rear-view
// mirror close from the back seat. Space Oₜ (set-taxi.ts). Frame, far to near: roof lining, the windscreen with the bright junction beyond
// (SET-STREET painted from Oₛ through the same camera, taxi at the stop line: Oₛ = Oₜ − (2.95, 0, 0)), the dash, the mirror stalk and
// housing, the glass with the driver's reflection (brows to the nose bridge, `man-crop` head, DEADPAN), one value step darker than the
// windscreen with one soft sheen streak, then the jasmine-and-marigold garland swinging below the mirror.
// The reflection is authored in screen space: the mirror flips left and right, so the gaze vectors below are the mirrored screen gaze
// (the face drawing is symmetric, so a pixel flip adds nothing). The mirror is one fixed object for all three shots: its glass faces the
// B02-SH05a start lens (a physical cheat of the board's "angled to reflect the back seat"), so its quad stays a level rounded rectangle.

const DEG = Math.PI / 180;
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: V3, ...v: V3[]): V3 => v.reduce<V3>((m, q) => [m[0] + q[0], m[1] + q[1], m[2] + q[2]], a);
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];
const nrm = (a: V3): V3 => mul(a, 1 / Math.hypot(a[0], a[1], a[2]));
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

/** CAM-MIRROR per shot (BOARD-R4): B02-SH05a yaw 103→101 r 0.40→0.36; B03-SH03a yaw 101→104 r 0.38→0.34; B05-SH02a yaw 103 r 0.36→0.33. */
const MIRROR_BASE = {pivot: [1.4, 1.46, 0] as V3, eye: 1.3, pitch: 20, f: 1100, hy: 640};
export const CAM_MIRROR = {
  'B02-SH05a': {start: {...MIRROR_BASE, yaw: 103, r: 0.4}, end: {yaw: 101, r: 0.36}},
  'B03-SH03a': {start: {...MIRROR_BASE, yaw: 101, r: 0.38}, end: {yaw: 104, r: 0.34}},
  'B05-SH02a': {start: {...MIRROR_BASE, yaw: 103, r: 0.36}, end: {r: 0.33}},
} satisfies Record<string, CabLens>;
export const camMirror = (shot: keyof typeof CAM_MIRROR, t: number): YCam => lensAt(CAM_MIRROR[shot], t);

/** Mirror geometry in Oₜ: centre, glass 0.28 × 0.08 m, corner radius, housing rim, stalk root on the roof; glass normal toward the lens. */
export const MIRROR = {centre: [1.4, 1.46, 0] as V3, w: 0.28, h: 0.08, rad: 0.022, rim: 0.012, root: [1.47, 1.6, 0] as V3,
  housing: '#2b2a2c', housingLit: '#4a484b', glassBase: '#8f877c', rearGlass: '#efe6cf', dash: '#2e2f33', jasmine: '#f4f1e6', jasmineShade: '#cfc8b4',
  marigold: '#e89a2a', marigoldShade: '#b8701a', rose: '#c8344a', ribbon: '#3f8f4e'};
const N = nrm(sub([1.01, 1.3, -0.09], MIRROR.centre)), R = nrm(cross([0, 1, 0], N)), U = cross(N, R);
/** A point on the mirror plane: `a` along the glass width (+ = screen right), `b` up, `d` along the normal (toward the lens). */
const onMirror = (a: number, b: number, d = 0): V3 => add(MIRROR.centre, mul(R, a), mul(U, b), mul(N, d));
const roundRect = (w: number, h: number, rad: number, d: number, n = 5): V3[] => {
  const out: V3[] = [], cs: [number, number, number][] = [[w / 2 - rad, h / 2 - rad, 0], [-w / 2 + rad, h / 2 - rad, 90], [-w / 2 + rad, -h / 2 + rad, 180], [w / 2 - rad, -h / 2 + rad, 270]];
  for (const [cx, cy, a0] of cs) for (let i = 0; i <= n; i++) { const a = (a0 + (90 * i) / n) * DEG; out.push(onMirror(cx + rad * Math.cos(a), cy + rad * Math.sin(a), d)); }
  return out;
};

/** The four eye states (SP52-5), DEADPAN base: `look` is the mirrored screen gaze in head units. */
export type MirrorEyes = 'road' | 'us' | 'browUp' | 'seat';
const DRIVER_FACE: FaceState = {...DEADPAN, brow: 'flat', eyes: 'half', look: [0, 0], mouth: 'flat'} as FaceState;
export const MIRROR_EYES: Record<MirrorEyes, Partial<FaceState>> = {
  // the kit moves the iris only 0.08 / 0.04 head units per unit of `look` (clipped to the eye), so the gaze values run past 1 to read at 270 px
  road: {look: [1.1, 0.8], squint: 1.25},
  us: {look: [0, 0], squint: 1.0},
  browUp: {look: [0, 0], squint: 1.3, brow: 'quirk'},
  seat: {look: [-1.2, 1.2], squint: 1.5},
};
/** The face part way from eye state `a` to `b` (u 0..1, the caller eases it): gaze and lids blend; the brow lift blends through `browMix`. */
export const mirrorFace = (a: MirrorEyes, b: MirrorEyes = a, u = 0): FaceState => {
  const A = {...DRIVER_FACE, ...MIRROR_EYES[a]}, B = {...DRIVER_FACE, ...MIRROR_EYES[b]}, k = Math.min(1, Math.max(0, u));
  const look: Pt = [A.look[0] + (B.look[0] - A.look[0]) * k, A.look[1] + (B.look[1] - A.look[1]) * k];
  const squint = (A.squint ?? 1) + ((B.squint ?? 1) - (A.squint ?? 1)) * k;
  // the brow: `quirk` is a separate line (one brow up), so the lift snaps at the midpoint of a blend
  return {...A, look, squint, brow: k < 0.5 ? A.brow : B.brow};
};

export type MirrorLook = {face: FaceState; /** global frame (garland phase 0 at global 0) */ frame: number; /** garland swing amplitude, degrees */ swing?: number; /** kit blink clock (seconds) */ t: number; seed?: number};

/** The driver as the mirror shows him: `man-crop` with grey temples (BOARD-R4 cast), brows to the nose bridge in the glass. */
const DRIVER_HEAD = {...PEOPLE['man-crop'].head, hair: '#24211f'};

export const paintMirrorShot = (p: Painter, c: YCam, o: MirrorLook) => {
  const s = o.seed ?? 52900;
  // roof lining (the whole frame first), the windscreen with the street, its top tint band, the dash
  hardFill(p, s, CAB.liningShade, rectPts(-40, -40, 1120, 1960));
  washAt(p, s + 1, '#2a2622', 70, rectPts(-40, -40, 1120, 380), 0.3, 0.3);
  const ws: V3[] = [[1.86, 1.03, -0.7], [1.86, 1.03, 0.7], [1.42, 1.58, 0.66], [1.42, 1.58, -0.66]];
  const wq = camPoly(c, ws);
  if (wq.length >= 3) {
    const cp = clipPoly(p, wq);
    paintStreetSet(cp, {...c, x: c.x - 2.95}, {taxi: null, countdown: false, seed: s + 100});
    const band = camPoly(c, [[1.5, 1.48, -0.7], [1.5, 1.48, 0.7], [1.42, 1.58, 0.66], [1.42, 1.58, -0.66]]);
    if (band.length >= 3) washAt(cp, s + 2, '#5f8f8a', 70, band, 0.2, 0.2); // tinted sun strip
    washAt(cp, s + 3, '#ffffff', 22, wq, 0.1, 0.2); // glass sheen
    inkLine(p, s + 4, wq, {closed: true, color: '#1f1d1b', weight: 4});
  }
  const dash = camPoly(c, [[1.6, 0.99, -0.8], [1.6, 0.99, 0.8], [1.9, 1.035, 0.8], [1.9, 1.035, -0.8]]);
  if (dash.length >= 3) hardFill(p, s + 5, MIRROR.dash, dash);
  // stalk from the roof pad to the back of the housing
  const root = camPoint(c, MIRROR.root), back = camPoint(c, onMirror(0, 0.01, -0.03));
  if (root && back) {
    const u = camUnit(c, MIRROR.root);
    hardFill(p, s + 6, MIRROR.housing, ell(root[0], root[1], u * 0.03, u * 0.012, 14));
    const w = u * 0.009, dx = back[0] - root[0], dy = back[1] - root[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * w, ny = dx / L * w;
    hardFill(p, s + 7, MIRROR.housing, [[root[0] + nx, root[1] + ny], [back[0] + nx, back[1] + ny], [back[0] - nx, back[1] - ny], [root[0] - nx, root[1] - ny]]);
  }
  // housing: the back shell (seen from below, it shows under the glass), the rim, its lit top edge
  const shell = camPoly(c, roundRect(MIRROR.w + 2 * MIRROR.rim, MIRROR.h + 2 * MIRROR.rim, MIRROR.rad + MIRROR.rim, -0.02).map((v) => add(v, [0, -0.004, 0])));
  if (shell.length >= 3) hardFill(p, s + 8, MIRROR.housing, shell);
  const rim = camPoly(c, roundRect(MIRROR.w + 2 * MIRROR.rim, MIRROR.h + 2 * MIRROR.rim, MIRROR.rad + MIRROR.rim, 0));
  if (rim.length >= 3) hardFill(p, s + 9, MIRROR.housing, rim);
  const top = camPoly(c, [onMirror(-MIRROR.w / 2, MIRROR.h / 2 + MIRROR.rim * 0.9), onMirror(MIRROR.w / 2, MIRROR.h / 2 + MIRROR.rim * 0.9), onMirror(MIRROR.w / 2, MIRROR.h / 2 + MIRROR.rim * 0.5), onMirror(-MIRROR.w / 2, MIRROR.h / 2 + MIRROR.rim * 0.5)]);
  if (top.length >= 3) hardFill(p, s + 10, MIRROR.housingLit, top);
  // the glass: the cab behind the driver (lining, the bright rear glass beyond his shoulder), his face, then the value step and the sheen
  const glass = camPoly(c, roundRect(MIRROR.w, MIRROR.h, MIRROR.rad, 0.001));
  const gc = camPoint(c, onMirror(0, 0, 0.001)), gt = camPoint(c, onMirror(0, MIRROR.h / 2, 0.001)), gb = camPoint(c, onMirror(0, -MIRROR.h / 2, 0.001));
  if (glass.length >= 3 && gc && gt && gb) {
    const g = clipPoly(p, glass), H = gb[1] - gt[1], xs = glass.map((q) => q[0]), x0 = Math.min(...xs), x1 = Math.max(...xs);
    hardFill(g, s + 20, MIRROR.glassBase, glass);
    hardFill(g, s + 21, MIRROR.rearGlass, [[x0 - 10, gt[1] - 10], [x0 + (x1 - x0) * 0.24, gt[1] - 10], [x0 + (x1 - x0) * 0.2, gt[1] + H * 0.55], [x0 - 10, gt[1] + H * 0.62]]);
    // the head: brows just under the top edge, the nose bridge at the bottom edge (head units: brows ≈ −0.2, eyes 0.05, bridge ≈ 0.3),
    // a little right of the glass centre (the driver sits on +z)
    const K = H / 0.62, cx = gc[0] + 0.05 * (x1 - x0), cy = gc[1] + 22; // EP52 F08: the whole reflection 22 px down, so the raised brow stays inside the glass
    paintHeadFront(g, PEOPLE['man-crop'].seed, cx, cy, K, o.face, DRIVER_HEAD, o.t);
    for (const side of [-1, 1]) { // grey temples over the hair's side edges
      washAt(g, s + 30 + side, '#9b958d', 210, ell(cx + side * 0.95 * K, cy - 0.16 * K, 0.045 * K, 0.13 * K, 14), 0.3, 0.2);
    }
    washAt(g, s + 40, '#2a2622', 60, glass, 0.1, 0.1); // one value step under the windscreen
    const sx = x0 + (x1 - x0) * 0.62;
    washAt(g, s + 41, '#ffffff', 55, [[sx, gt[1] - 10], [sx + H * 0.28, gt[1] - 10], [sx - H * 0.3, gb[1] + 10], [sx - H * 0.58, gb[1] + 10]], 0.4, 0.1);
    inkLine(p, s + 42, glass, {closed: true, color: '#1b1a1c', weight: 2.5});
  }
  paintGarland(p, c, s + 60, o.frame, o.swing ?? 4);
};

/** Phuang malai on the mirror: a jasmine loop with a rose knot and a marigold tassel on a green ribbon, swinging sideways about its hook
 *  (± `swing` degrees, 60-frame period, phase 0 at global frame 0: deterministic, seek-safe). */
const paintGarland = (p: Painter, c: YCam, s: number, frame: number, swing: number) => {
  const th = swing * DEG * Math.sin((2 * Math.PI * frame) / 60), hook = onMirror(-0.03, -MIRROR.h / 2 - MIRROR.rim, -0.01);
  const at = (a: number, b: number): V3 => add(hook, mul(R, a * Math.cos(th) - b * Math.sin(th)), mul(U, a * Math.sin(th) + b * Math.cos(th)));
  const bud = (k: number, q: V3, r: number, col: string, shade: string) => {
    const pt = camPoint(c, q); if (!pt) return; const u = camUnit(c, q);
    hardFill(p, s + k, shade, ell(pt[0], pt[1] + r * u * 0.25, r * u, r * u * 1.1, 10));
    hardFill(p, s + k + 500, col, ell(pt[0] - r * u * 0.15, pt[1] - r * u * 0.1, r * u * 0.8, r * u * 0.85, 10));
  };
  // the loop: two strands of buds from the hook round an oval 0.05 m wide, 0.075 m deep
  for (let i = 0; i <= 22; i++) { const a = (i / 22) * 2 * Math.PI; bud(i, at(0.025 * Math.sin(a), -0.0375 * (1 - Math.cos(a))), 0.0045, MIRROR.jasmine, MIRROR.jasmineShade); }
  const knot = at(0, -0.078), kp = camPoint(c, knot);
  // ribbon tails, marigold tassel, rose knot
  for (const [j, dx] of [-0.008, 0.008].entries()) {
    const a = camPoint(c, knot), b = camPoint(c, at(dx * 1.6, -0.125));
    if (a && b) { const w = camUnit(c, knot) * 0.004; hardFill(p, s + 40 + j, MIRROR.ribbon, [[a[0] - w, a[1]], [a[0] + w, a[1]], [b[0] + w, b[1]], [b[0] - w, b[1]]]); }
  }
  for (let i = 0; i < 4; i++) bud(50 + i, at(0, -0.088 - i * 0.008), 0.0055, MIRROR.marigold, MIRROR.marigoldShade);
  if (kp) { const u = camUnit(c, knot); hardFill(p, s + 70, '#8a1f30', ell(kp[0], kp[1], u * 0.009, u * 0.008, 12)); hardFill(p, s + 71, MIRROR.rose, ell(kp[0] - u * 0.002, kp[1] - u * 0.002, u * 0.0065, u * 0.006, 12)); }
};
