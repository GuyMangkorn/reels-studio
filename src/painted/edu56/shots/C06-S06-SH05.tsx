// EDU-EP56-LONG C06-S06-SH05 [18103, 18282), SET04-D, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH05.md).
// Boss G14 (30 Nov 2026). L130: the phone screen fills the frame (screen space, push 1.00 -> 1.04 about the picture centre): the selfie
// camera view, Jo grinning (kneeling inside the bubble, seen from the phone at his arm's end: a 0.6 m lens, f 640, from above, cropped at the chest), his RIGHT
// arm running out of the frame's lower left toward the lens; behind his LEFT shoulder (screen right) the bag floats outside the glass and
// drifts further into view from f97. f6 shutter flash (cue -a, A7 `selfieChrome56`); his RIGHT thumb (five fingers, `Hands3D`, kit
// `hold-phone` grip: the fingers wrap the phone's back, hidden behind the screen plane by a depth slab) comes in from the right edge at
// f128, hovers, and presses the post button (`POST_BUTTON56`) at f162 (cue -b), then lifts a little. Jo's face and the bag stay inside
// `VIEW_BOX56` and left of x 1330.
// Hand line: JO RIGHT hand, hold-phone grip, thumb pad down on the screen, thumb pointing screen-left/up; we see the thumb's nail side.
// Shared with SH06: `paintSelfie`, `thumbAt`.
import {inkLine, washAt} from '../../kit/draw';
import {handFacing} from '../../kit/hand-gestures';
import {LANDMARKS, specHand, toneFromSkin} from '../../kit/hand-place';
import {frameOf, type Frame3} from '../../kit/hand-props';
import {macroSkeleton, type HandMacro} from '../../kit/hands';
import type {Painter, Pt} from '../../kit/painter';
import {add3, scale3, sub3, type V3} from '../../kit/space';
import {camPoint, type YCam} from '../../kit/ycam';
import {circle3, filler, jo, lens56, paintHalo, W56} from '../cast56';
import {paintParticles, paintWater} from '../column';
import {paintBag, paintFloor} from '../set-floor';
import {easeIO, easeOut, mix, mixV, seg, type Pic56, type Vec56} from '../shots56';
import {POST_BUTTON56, selfieChrome56} from '../ui56';
import {JO6, Z6} from './C06-S03-SH01';
import {JO_KNEEL, kneelPose, paintJo} from './C06-S06-SH02';

const N = 179;
/** The selfie lens: the phone in Jo's right hand, 0.6 m in front of his face, above it, looking down 12 deg. */
const SELFIE: YCam = lens56(JO_KNEEL[0] + 0.08, 1.58, JO_KNEEL[2] + 0.62, -6, 640, -14);

/**
 * The selfie picture (the phone's camera view): Z6 water and the lit ooze through the glass, the bag outside behind Jo's left shoulder at
 * `bagX` (picture px), the glass and its brass band from inside, Jo kneeling, grinning, his RIGHT arm out of the frame toward the lens.
 * `push` scales the picture about its centre (screen-space push). Returns Jo's anchors.
 */
export const paintSelfie = (p: Painter, t: number, bagX: number, push = 1, log: (q: object) => void = () => undefined) => {
  const c: YCam = {...SELFIE, f: SELFIE.f * push}, F = filler(p, c, 62000);
  paintWater(p, Z6, 62100);
  paintFloor(p, c, t, 62200, {mound: false});
  F.w(0, '#fff0d6', 70, circle3([JO_KNEEL[0], 0.01, JO_KNEEL[2]], 2.2, 'y', 36)); // the lamp's pool on the ooze below
  paintParticles(p, c, Z6, {n: 70, t, box: [[-3, 0.1, -5], [3, 3, -1.2]], lit: {at: [0, 2.25, 0], reach: 2.5, col: '#efe6d2'}}, 62300);
  const bs = push, bc: Pt = [960 + (bagX - 960) * bs, 540 + (400 - 540) * bs];
  paintBag(p, bc, 250 * bs, t, 62400);
  // from inside the glass: a warm tint, the lamp's glow at the top, the brass band and two highlight arcs
  washAt(p, 62500, '#3a3428', 70, [[-20, -20], [W56 + 20, -20], [W56 + 20, 1100], [-20, 1100]], 0.05, 0.1);
  paintHalo(p, 62510, [960 + (900 - 960) * bs, 540 + (40 - 540) * bs], 520 * bs, '#ffe2b0', 90, 5, 0.6);
  const arc = (y0: number, sag: number): Pt[] => Array.from({length: 24}, (_, i) => { const x = -40 + (i / 23) * 2000; return [960 + (x - 960) * bs, 540 + (y0 + sag * (1 - ((x - 960) / 1000) ** 2) - 540) * bs]; });
  inkLine(p, 62520, arc(905, -120), {closed: false, weight: 26 * bs, color: Z6.brass, curve: 0.4, still: true});
  inkLine(p, 62521, arc(890, -120), {closed: false, weight: 5 * bs, color: '#f2d08a', curve: 0.4, still: true});
  inkLine(p, 62530, arc(150, 90).slice(14), {closed: false, weight: 7 * bs, color: '#f4ead2', curve: 0.4, still: true});
  // Jo, front, grinning; RIGHT arm runs down-left out of the frame toward the lens (the phone is the lens), LEFT arm hangs to the thigh
  const at = JO_KNEEL, base = kneelPose(c, at, 'P01', 'P01', 0, 'front');
  const sh = camPoint(c, [at[0] - 0.2, 1.25, at[2]]) ?? [800, 800];
  const fig = {...base, rArm: {to: [sh[0] - 296 * push, sh[1] + 394 * push] as Pt, via: [sh[0] - 170 * push, sh[1] + 170 * push] as Pt, exact: true, noHand: true}, nod: [0, 0.06] as Pt};
  return paintJo(p, c, fig, {view: 'front', face: 'happy', t, log});
};

// ---- the thumb (Hands3D): a camera looking straight at the screen plane z = 0 (picture px = 960 + F x / D, 540 - F y / D)
const D = 0.12, F = (1920 * D) / 0.15;
export const THUMB_CAM: YCam = lens56(0, 0, D, 0, F);
const px2w = ([x, y]: Pt, z: number): V3 => [((x - 960) * (D - z)) / F, ((540 - y) * (D - z)) / F, z];
const TONE = toneFromSkin(jo().head.skin, '#c8302c');
/** G01's `hold-phone` spec turned so its phone frame lies in the screen plane (long side along x, screen +z), held at the right end. */
const ORIENT = (() => {
  const g = specHand({gesture: 'hold-phone', side: 'right', size: 1.45, forward: [-1, 0.25, -0.45], back: [0, -1, -0.25], wrist: [0, 0, 0], tone: TONE, base: 4600});
  const sk = macroSkeleton(g), face = scale3(sk.normal, -1), ph = frameOf(sk.palmCentre, sub3(sk.fingers.index.joints[0], sk.fingers.little.joints[0]), face);
  const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const hd = Math.sign(dot([ph.x[1] * ph.y[2] - ph.x[2] * ph.y[1], ph.x[2] * ph.y[0] - ph.x[0] * ph.y[2], ph.x[0] * ph.y[1] - ph.x[1] * ph.y[0]], ph.z)) || 1;
  // a rotation, never a mirror (hand-drawing s.5): the target frame keeps the source frame's handedness `hd`
  const R = (v: V3, s: number): V3 => add3(add3(scale3([0, -s * hd, 0], dot(v, ph.x)), scale3([s, 0, 0], dot(v, ph.y))), scale3([0, 0, 1], dot(v, ph.z)));
  const pick = (s: number) => ({forward: R([-1, 0.25, -0.45], s), back: R([0, -1, -0.25], s)});
  const test = (s: number) => { const h = specHand({gesture: 'hold-phone', side: 'right', size: 1.45, ...pick(s), put: {landmark: LANDMARKS.thumbTip, at: [0.04, -0.014, 0.01]}, tone: TONE, base: 4600});
    return macroSkeleton(h).palmCentre[0]; };
  return pick(test(1) > test(-1) ? 1 : -1);
})();
/** Thumb size (F24: width at most 55 % of the first build's 1.45) and the turn about the screen normal that brings it in from the lower right. */
const SIZE = 0.78, TURN = (-36 * Math.PI) / 180;
const rz = (v: V3): V3 => [v[0] * Math.cos(TURN) - v[1] * Math.sin(TURN), v[0] * Math.sin(TURN) + v[1] * Math.cos(TURN), v[2]];
/** The press target and the approach: off the lower right corner (f < 128), hover over the button (f150), pad on the glass at f162, lift by f175. */
export const thumbAt = (local: number): V3 => {
  const press = px2w(POST_BUTTON56.at, 0.009), hover = add3(press, [0.012, -0.006, 0.022]), off = add3(press, [0.052, -0.046, 0.028]);
  if (local < 128) return off;
  if (local < 150) return mixV(off, hover, seg(local, 128, 150, easeIO));
  if (local < 162) return mixV(hover, press, seg(local, 150, 162, (x) => x * x));
  return mixV(press, add3(press, [0.004, -0.002, 0.008]), seg(local, 164, 175, easeOut));
};
export const thumbHand = (tip: V3): HandMacro => specHand({gesture: 'hold-phone', side: 'right', size: SIZE, forward: rz(ORIENT.forward), back: rz(ORIENT.back), put: {landmark: LANDMARKS.thumbTip, at: tip}, tone: TONE, base: 4600});
/** The nail and the joint crease on the thumb (the Hands3D mesh draws neither): vectors over the hand, projected from its own skeleton. */
export const thumbMarks = (h: HandMacro): Vec56[] => {
  const t = macroSkeleton(h).fingers.thumb, a = camPoint(THUMB_CAM, t.joints[2]), b = camPoint(THUMB_CAM, t.joints[3]), c = camPoint(THUMB_CAM, t.joints[1]);
  if (!a || !b || !c) return [];
  const r = (t.radii[3] * F) / (D - t.joints[3][2]), ri = (t.radii[2] * F) / (D - t.joints[2][2]);
  const len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, x: Pt = [(b[0] - a[0]) / len, (b[1] - a[1]) / len], y: Pt = [-x[1], x[0]];
  const at = (o: Pt, u: number, v: number): Pt => [Math.round(o[0] + x[0] * u + y[0] * v), Math.round(o[1] + x[1] * u + y[1] * v)];
  // nail: a rounded plate over the outer half of the end bone, free edge just short of the tip
  const L = Math.max(r * 1.6, len * 0.62), W = r * 0.7, mid: Pt = at(b, r * 0.5 - L / 2, 0);
  const nail = (kx: number, ky: number, du = 0): Pt[] => Array.from({length: 28}, (_, i) => { const q = (i / 28) * Math.PI * 2, cs = Math.cos(q), sn = Math.sin(q);
    return at(mid, du + Math.sign(cs) * Math.abs(cs) ** 0.8 * (L / 2) * kx, Math.sign(sn) * Math.abs(sn) ** 0.8 * W * ky); });
  const crease = (u: number, k: number, bow: number): Pt[] => Array.from({length: 9}, (_, i) => { const v = (i / 8) * 2 - 1; return at(a, u - bow * v * v * ri, v * ri * k); });
  return [
    {pts: nail(1, 1), fill: '#c08a72', stroke: '#4a2a20', w: 5},
    {pts: nail(0.5, 0.34, L * 0.04), fill: '#d8a892'},
    {pts: crease(0, 0.78, 0.35), closed: false, stroke: '#4a2a20', w: 5},
    {pts: crease(-ri * 0.28, 0.55, 0.35), closed: false, stroke: '#4a2a20', w: 3.5},
  ];
};
/** Hands3D layer for the thumb: the hand, its forearm out of the lower right behind the screen, and the depth slab of the phone. */
export const thumbLayer = (local: number, tip: V3 = thumbAt(local)) => {
  const h = thumbHand(tip), elbow = add3(h.wrist, [0.12, -0.18, -0.12]);
  const slab: Frame3 = {o: [0, 0, -0.03], x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1]};
  return {h, layer: {cam: THUMB_CAM, arms: [{hand: h, elbow, sleeve: '#c8302c'}], occluders: [{frame: slab, half: [2, 2, 0.0295] as V3}]}};
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, push = mix(1, 1.04, easeIO(local / (N - 1))), bagX = mix(1120, 1230, seg(local, 80, 125, easeIO));
  const shutter = Math.max(0, 1 - Math.abs(local - 7) / 4) * (local >= 4 ? 1 : 0), press = seg(local, 158, 164);
  const {h, layer} = thumbLayer(local), log: Record<string, unknown> = {};
  return {paper: Z6.bottom, vec: [...selfieChrome56({shutter, press}), ...thumbMarks(h)], hands3d: layer, log,
    paint: (p) => {
      const L: Record<string, unknown> = {}, lg = (q: object) => Object.assign(L, q);
      paintSelfie(p, t, bagX, push, lg);
      const tip = camPoint(THUMB_CAM, macroSkeleton(h).fingers.thumb.joints[3]);
      Object.assign(log, {thumb: tip?.map(Math.round), facing: handFacing(THUMB_CAM, h), bagX: Math.round(bagX), push: Math.round(push * 1000) / 1000, def: JO6.height});
      return L;
    }};
};
