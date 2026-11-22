// Space L props, in metres, except the phone which follows a projected mitten.
import type {Quad} from '../../scenes/quadText';
import {drawAnimal} from '../kit/animals';
import {inkLine, washAt} from '../kit/draw';
import {hash} from '../kit/hash';
import {clamp01, lerp, ring, rot, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {flatCircle, paintBox, qz, wFill, wInk, wWash} from '../kit/world';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {KHAOTU} from './cast';

export const COUNTER_PLATE_AT: V3 = [2.45, 0.90, 0.95];
export const VASE_AT: V3 = [1.2, 1.30, -0.88];
export const CAMERA_M: V3 = [-2.9, 2.45, 3.3];
export const STOOL_AT: V3 = [-2.55, 0, 3.05];
export const POSTER_AT: V3 = [2.65, 1.25, -0.34];
const TAIL_AT: V3 = [0.95, 0.024, 0.5];
const SHARDS_AT: V3 = [1.2, 0.026, -0.4];

/** Paint a chalk outline by arc length, so its drawing speed is continuous at corners. */
export const paintChalk = (p: Painter, c: YCam, id: number, points: readonly V3[], progress: number) => {
  if (progress <= 0) return;
  const loop = [...points, points[0]];
  const lens = loop.slice(1).map(([x, , z], i) => Math.hypot(x - loop[i][0], z - loop[i][2]));
  let remaining = lens.reduce((total, len) => total + len, 0) * clamp01(progress);
  const mark = [loop[0]];
  for (const [i, len] of lens.entries()) {
    const a = loop[i], b = loop[i + 1];
    const fraction = Math.min(1, remaining / len);
    mark.push([lerp(a[0], b[0], fraction), a[1], lerp(a[2], b[2], fraction)]);
    remaining -= len;
    if (remaining <= 0) break;
  }
  wInk(p, c, id, progress >= 1 ? [...points] : mark, {color: '#cfc9b6', weight: 1.35, closed: progress >= 1});
};

const DIGIT_STROKES: Record<1 | 2 | 3, Pt[]> = {
  1: [[0.39, 0.37], [0.51, 0.24], [0.51, 0.78]],
  2: [[0.34, 0.36], [0.44, 0.24], [0.62, 0.25], [0.66, 0.38], [0.59, 0.51], [0.34, 0.78], [0.68, 0.78]],
  3: [[0.34, 0.25], [0.65, 0.25], [0.51, 0.48], [0.65, 0.50], [0.68, 0.65], [0.61, 0.77], [0.36, 0.78]],
};

export const paintEvidenceTag = (p: Painter, c: YCam, id: number, [x, y, z]: V3, number: 1 | 2 | 3, scale: number, flat = true) => {
  const s = clamp01(scale);
  if (s === 0) return;
  if (flat) {
    // The same 8 × 5.5 cm card lies on the floor, with its top away from the camera (yaw snapped to a quarter turn so it never swims).
    const quarter = Math.round(c.yaw / (Math.PI / 2)) * (Math.PI / 2), sin = Math.round(Math.sin(quarter)), cos = Math.round(Math.cos(quarter));
    const point = (u: number, v: number): V3 => {
      const along = (0.5 - v) * 0.055 * s, across = (u - 0.5) * 0.08 * s;
      return [x + along * sin + across * cos, y + 0.005, z - along * cos + across * sin];
    };
    wFill(p, c, id + 2, '#d8c383', [point(0, 0), point(1, 0), point(1, 1), point(0, 1)]);
    wInk(p, c, id + 3, DIGIT_STROKES[number].map(([u, v]) => point(u, v)), {color: '#322b24', weight: 1.25 * s, closed: false});
    return;
  }
  // Folded card. At scale 1 the 8 cm face is 5.5 cm tall, centred at the supplied floor mark.
  const tagPoint = (u: number, v: number): V3 => [x + (u - 0.5) * 0.08 * s, y + (0.06 - v * 0.055) * s, z + (-0.035 + v * 0.04) * s];
  const tl = tagPoint(0, 0), tr = tagPoint(1, 0), br = tagPoint(1, 1), bl = tagPoint(0, 1);
  washAt(p, id, '#34322b', 130, flatCircle(c, [x, y + 0.003, z], 0.06 * s), 0.09, 0.1);
  wFill(p, c, id + 1, '#a9955b', [[bl[0], bl[1], z - 0.072 * s], [br[0], br[1], z - 0.072 * s], tr, tl]);
  wFill(p, c, id + 2, '#d8c383', [tl, tr, br, bl]);
  wInk(p, c, id + 3, DIGIT_STROKES[number].map(([u, v]) => tagPoint(u, v)), {color: '#322b24', weight: 1.25 * s, closed: false});
};

/** Oval ceramic dish, r 0.12 m, rocking about the counter top rather than sliding on it. */
export const paintCounterPlate = (p: Painter, c: YCam, rock = 0, withFish = false) => {
  const [x, y, z] = COUNTER_PLATE_AT;
  washAt(p, 35100, '#544d47', 115, flatCircle(c, [x, y + 0.001, z], 0.12), 0.15, 0.1);
  const rim = (r: number, lift: number) => Array.from({length: 24}, (_, i): V3 => {
    const a = i * Math.PI / 12;
    const dx = r * Math.cos(a);
    return [x + dx, y + lift + dx * Math.sin(rock), z + r * Math.sin(a)];
  });
  wWash(p, c, 35101, '#8c9c9d', 255, rim(0.12, 0.012));
  wWash(p, c, 35102, '#e3e2d8', 255, rim(0.117, 0.023));
  wWash(p, c, 35103, '#a2acaa', 255, rim(0.086, 0.020));
  wWash(p, c, 35104, '#d9dcd5', 255, rim(0.077, 0.021));
  if (withFish) paintFloorFish(p, c, [x, y + 0.025, z], 0.13, 'whole');
};

const TUNA_BODY: Pt[] = [[-0.092, 0.003], [-0.074, -0.020], [-0.038, -0.034], [0.012, -0.027], [0.053, -0.008],
  [0.06, 0.008], [0.011, 0.025], [-0.039, 0.033], [-0.075, 0.021]];
const TUNA_TAIL: Pt[] = [[0.048, -0.008], [0.089, -0.029], [0.081, -0.003], [0.092, 0.025], [0.045, 0.009]];
const TAIL_ONLY: Pt[] = [[-0.042, -0.012], [-0.013, -0.010], [0.040, -0.031], [0.028, -0.001], [0.043, 0.031],
  [-0.011, 0.010], [-0.043, 0.013]];

const fishFrom = (p: Painter, c: YCam, map: (v: Pt) => V3, variant: 'whole' | 'tail') => {
  const whole = variant === 'whole';
  wWash(p, c, 35114, '#657e81', 255, (whole ? TUNA_TAIL : TAIL_ONLY).map(map));
  wInk(p, c, 35115, (whole ? TUNA_TAIL : TAIL_ONLY).map(map), {color: '#465e64', weight: 0.75});
  if (!whole) {
    wWash(p, c, 35116, '#bc9893', 255, [[-0.044, -0.012], [-0.034, -0.009], [-0.034, 0.009], [-0.044, 0.013]].map((v) => map(v as Pt)));
    return;
  }
  wWash(p, c, 35118, '#a8b9b8', 255, TUNA_BODY.map(map));
  wWash(p, c, 35119, '#567784', 240, [[-0.09, 0], [-0.067, -0.021], [-0.033, -0.032], [0.027, -0.020],
    [0.053, -0.006], [-0.021, -0.008]].map((v) => map(v as Pt)));
  wWash(p, c, 35120, '#d9d9bd', 240, [[-0.074, 0.014], [0.027, 0.012], [0.048, 0.015],
    [-0.037, 0.030], [-0.065, 0.025]].map((v) => map(v as Pt)));
  wInk(p, c, 35121, TUNA_BODY.map(map), {color: '#465b60', weight: 0.66});
  const eye = camPoint(c, map([-0.072, -0.005]));
  if (eye) washAt(p, 35122, '#262d34', 255, ring(eye[0], eye[1], Math.max(1, 0.004 * camUnit(c, map([0, 0]))), undefined, 7));
};

/** Suspended fish; rooted at the mouth (mid-body), with the fork far from the face. */
export const paintFish = (p: Painter, c: YCam, at: V3, angle = 0, variant: 'whole' | 'tail' = 'whole') => {
  const [x, y, z] = at;
  const sy = Math.sin(c.yaw), cy = Math.cos(c.yaw);
  const map = rot(0, 0, 1, angle);
  fishFrom(p, c, (v) => {
    const [r, d] = map(v);
    return [x + r * cy, y - d, z + r * sy];
  }, variant);
};

const paintFloorFish = (p: Painter, c: YCam, at: V3, angle: number, variant: 'whole' | 'tail', lift = 0) => {
  const [x, y, z] = at;
  const map = rot(x, z, 1, angle);
  fishFrom(p, c, (v) => {
    const [u, d] = map(v);
    return [u, y + lift * (v[0] + 0.045) / 0.09, d];
  }, variant);
};

export const paintFishTailEvidence = (p: Painter, c: YCam, {chalk = 1, tag = 1, flop = 0, flatTag = true} = {}) => {
  const [x, y, z] = TAIL_AT;
  const trace: V3[] = [[x - 0.16, y, z - 0.06], [x - 0.09, y, z - 0.12], [x + 0.12, y, z - 0.11],
    [x + 0.16, y, z], [x + 0.1, y, z + 0.10], [x - 0.15, y, z + 0.08]];
  paintChalk(p, c, 35131, trace, chalk);
  washAt(p, 35132, '#312e2b', 100, flatCircle(c, TAIL_AT, 0.064), 0.1, 0.1);
  paintFloorFish(p, c, TAIL_AT, -0.24 + 0.25 * flop, 'tail', 0.045 * flop);
  paintEvidenceTag(p, c, 35133, [1.2, 0.021, 0.7], 2, tag, flatTag);
};

export const paintVaseEvidence = (p: Painter, c: YCam, {chalk = 1, tag = 1} = {}) => {
  const [x, y, z] = SHARDS_AT;
  const trace: V3[] = [[x - 0.25, y, z - 0.22], [x - 0.08, y, z - 0.30], [x + 0.09, y, z - 0.23],
    [x + 0.22, y, z - 0.26], [x + 0.24, y, z - 0.12], [x + 0.14, y, z - 0.07], [x + 0.23, y, z + 0.11],
    [x + 0.13, y, z + 0.29], [x - 0.12, y, z + 0.32], [x - 0.29, y, z + 0.15], [x - 0.31, y, z - 0.05]];
  paintChalk(p, c, 35140, trace, chalk);
  const shardColors = ['#88a49a', '#9cbaa6', '#628580', '#c0c8ad'];
  for (let i = 0; i < 11; i++) {
    const a = hash(35141 + i) * Math.PI * 2;
    const r = 0.30 * Math.sqrt(hash(35185 + i));
    const size = 0.028 + hash(35205 + i) * 0.051;
    const sx = x + Math.cos(a) * r, sz = z + Math.sin(a) * r;
    const shard: V3[] = [[sx - size, y, sz], [sx - size * 0.4, y + size * 0.48, sz - size * 0.45],
      [sx + size * 0.5, y + size * 0.32, sz - size * 0.58], [sx + size, y, sz + size * 0.3],
      [sx - size * 0.2, y + size * 0.1, sz + size * 0.23]];
    washAt(p, 35150 + i, '#363c36', 130, flatCircle(c, [sx, y - 0.002, sz], size), 0.13, 0.1);
    wWash(p, c, 35165 + i, shardColors[i % shardColors.length], 255, shard);
    wInk(p, c, 35180 + i, shard, {color: '#506a62', weight: 0.8});
  }
  paintEvidenceTag(p, c, 35199, [0.85, 0.021, -0.25], 3, tag, true);
};

export const paintDustRing = (p: Painter, c: YCam) => {
  const [x, y, z] = VASE_AT;
  washAt(p, 35241, '#a18b73', 255, flatCircle(c, [x, y + 0.003, z], 0.101), 0.09, 0.18);
  washAt(p, 35242, '#735b50', 255, flatCircle(c, [x, y + 0.004, z], 0.090), 0.06, 0.09);
};

/** y is the vase base; rotation tips it around that contact line. */
export const paintVase = (p: Painter, c: YCam, at: V3 = VASE_AT, rotation = 0, surveillance = false, replacement = false) => {
  const [x, y, z] = at;
  const outline: Pt[] = [[-.052, 0], [-.078, .075], [-.079, .16], [-.052, .24], [-.038, .27], [-.04, .32],
    [.04, .32], [.038, .27], [.052, .24], [.079, .16], [.078, .075], [.052, 0]];
  const intoWorld = (v: Pt, dz = 0): V3 => {
    const [u, h] = rot(x, y, 1, rotation)(v);
    return [u, h, z + dz];
  };
  wWash(p, c, 33551, surveillance ? '#dce8e1' : replacement ? '#8fa69b' : '#89a59a', 255, outline.map((v) => intoWorld(v)));
  const shine: Pt[] = [[-.045, .08], [-.025, .07], [-.04, .25], [-.055, .19]];
  wWash(p, c, 33552, surveillance ? '#ffffff' : '#d0d6b8', 110, shine.map((v) => intoWorld(v, 0.006)));
  if (surveillance || replacement) {
    const rim: Pt[] = [[-.04, .32], [.04, .32]];
    const foot: Pt[] = [[-.05, .03], [.05, .03]];
    wInk(p, c, 33553, rim.map((v) => intoWorld(v)), {color: '#526b70', weight: 3, closed: false});
    wInk(p, c, 33554, foot.map((v) => intoWorld(v, 0.005)), {color: '#687a7e', weight: 2, closed: false});
  }
};

const posterQuad = (z: number, x0: number, x1: number, low: number, high: number): V3[] =>
  [[x0, high, z], [x1, high, z], [x1, low, z], [x0, low, z]];
export const posterHeader = (c: YCam): Quad | undefined => {
  const [a, b, d, e] = posterQuad(-0.328, 2.52, 2.78, 1.37, 1.43).map((v) => camPoint(c, v));
  return a && b && d && e ? [a, b, d, e] : undefined;
};

export const POSTER_MAGNETS: [V3, V3] = [[2.523, 1.437, -.326], [2.777, 1.437, -.326]];
export const paintWantedPoster = (p: Painter, c: YCam, magnets = 2) => {
  const [x, y, z] = POSTER_AT;
  wFill(p, c, 35250, '#6d737c', qz(z, x - .145, x + .152, y - .217, y + .208));
  wFill(p, c, 35251, '#e9dcc0', qz(z + .004, x - .1485, x + .1485, y - .21, y + .21));
  const photo = qz(z + 0.009, x - 0.105, x + 0.105, y - 0.172, y + 0.101);
  wWash(p, c, 35252, '#8b9396', 255, photo);
  const at: V3 = [x, y - 0.155, z + 0.012];
  const feet = camPoint(c, at);
  if (feet) {
    drawAnimal(p, 35253, KHAOTU, feet, camUnit(c, at) * 0.29,
      {view: 'front', state: 'sit', seatedFinish: true, guilt: 1}, 0);
  }
  for (const [[mx, my, mz], color] of POSTER_MAGNETS.slice(0, magnets).map((point, i) =>
    [point, ['#94514c', '#707c98'][i]] as const)) {
    const q = camPoint(c, [mx, my, mz]);
    if (!q) continue;
    const r = 0.014 * camUnit(c, [mx, my, mz]);
    washAt(p, 35254 + Math.round(mx * 10), color, 255, ring(q[0], q[1], r, r, 9), 0.06, 0.11);
  }
};

export const paintHomeCamera = (p: Painter, c: YCam, led = false) => {
  const [x, y, z] = CAMERA_M;
  paintBox(p, c, 35270, {x0: x - .062, x1: x + .061, y0: y - .023, y1: y + .05, z0: z + .009, z1: 3.395}, '#b1b4b8');
  const q = camPoint(c, [x, y, z]);
  if (!q) return;
  const [u, v] = q;
  const r = camUnit(c, CAMERA_M) * 0.052;
  washAt(p, 35276, '#d2d1ca', 255, ring(u, v + r * .25, r, r * .73, 14), 0.11, 0.1);
  washAt(p, 35277, '#354353', 255, ring(u + r * .03, v + r * .41, r * .48, r * .46, 10), 0.07, 0.1);
  washAt(p, 35278, '#899aac', 255, ring(u - r * .12, v + r * .26, r * .12, r * .1, 8), 0.07, 0.1);
  if (led) {
    washAt(p, 35279, '#5cafff', 62, ring(u + r * .63, v + r * .16, r * .45, r * .38, 12), 0.3, 0.13);
    washAt(p, 35280, '#b2e1ff', 255, ring(u + r * .63, v + r * .16, r * .12, r * .12, 8), 0.11, 0.1);
  }
};

export const paintStepStool = (p: Painter, c: YCam) => {
  const [x, y, z] = STOOL_AT;
  washAt(p, 35290, '#202733', 140, flatCircle(c, [x, y + .01, z], 0.28), 0.15, 0.1);
  for (const [i, [dx, dz]] of [[-.19, .12], [.19, .12], [-.19, -.12], [.19, -.12]].entries()) {
    paintBox(p, c, 35300 + i * 12, {x0: x + dx - .023, x1: x + dx + .023, y0: y, y1: y + .425,
      z0: z + dz - .023, z1: z + dz + .023}, '#7e7361');
  }
  paintBox(p, c, 35350, {x0: x - .24, x1: x + .24, y0: y + .403, y1: y + .45, z0: z - .165, z1: z + .165}, '#aaa087');
};

/** Paint the handset and its screen surfaces. The supplied anchor is the projected centre, in pixels. */
export const paintPhone = (p: Painter, [x, y]: Pt, unit: number, angle = 0, thumbnail = true) => {
  const map = rot(x, y, unit, angle);
  const shape = (r: number, h: number): Pt[] => [[-r*.78, -h], [r*.78, -h], [r, -h*.92], [r, h*.92],
    [r*.78, h], [-r*.78, h], [-r, h*.92], [-r, -h*.92]].map((v) => map(v as Pt));
  const shell = shape(.042, .078);
  washAt(p, 35365, '#363d48', 255, shell);
  inkLine(p, 35366, shell, {color: '#202831', weight: 1.05});
  washAt(p, 35367, '#808985', 255, shape(.035, .066));
  if (!thumbnail) return;
  const bounds = (u: number, v: number, w: number, h: number) =>
    [[u, v], [u + w, v], [u + w, v + h], [u, v + h]].map((q) => map(q as Pt));
  washAt(p, 35368, '#536264', 255, bounds(-.034, -.008, .068, .051));
  washAt(p, 35369, '#b5b9b6', 241, bounds(-.022, -.026, .045, .030));
  for (const [i, ex] of [-.010, .010].entries()) {
    const [sx, sy] = map([ex, -.014]);
    washAt(p, 35370 + i, '#fff9e7', 255, ring(sx, sy, unit * .003, unit * .002, 7));
  }
};
