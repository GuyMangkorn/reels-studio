import type {V3} from '../kit/space';
import {panLensAt, type PanLens, camFrontWu, CAM_FRONT_CLOSE, CAM_FRONT_LEAN, type NonLook} from './set-taxi';
import {NON, NON_PALE, NON_SKIN, nonDef} from './cast52';
import {b02sh03Lean, b02sh04Pattern, b02sh05aMirror, b03Gut} from './shots-hard';
import {TAXI_AT} from './set-street';
import {
  cabLook, clamp01, easeIn, easeOut, GAZE, labelOn, leanEnd, lens, mirrorLook, mix, mixP, mixV, NON_LEAN, NON_PALE0, NON_SIT, rangeOf, seg,
  type Shot52, type ShotFn, talking,
} from './shots52';

// EDU-EP52-SHORT W5.2 easy batch (boss-apply, 29 Nov 2026; BOARD-R6 "Boss batches" easy row, 13 shots; VOICE-R2). One function per shot,
// local frame → Look. Values come from each block's Staging and Camera lines; deviations are commented `dev:` and listed in build-notes.
// Reuses the hard builders (`shots-hard.ts`, never edited) and the shared clocks and looks (`shots52.ts`).

const g0 = (s: Shot52) => rangeOf(s).start;
const face = (n: NonLook, fs: NonLook['faceState'], o: Partial<NonLook> = {}): NonLook => ({...n, ...o, faceState: {...n.faceState, ...fs}});
/** Linear 0..1 through [a, b], held outside. */
const wave = (l: number, a: number, b: number) => seg(l, a, b, clamp01);

// ------------------------------------------------------------------ gut board
export const b01sh03: ShotFn = (l) => {
  const u = seg(l, 4, 60);
  return b03Gut(g0('B01-SH03') + l, {win: {cx: mix(650, 540, u), cy: mix(400, 760, u), zoom: mix(2.2, 1.15, u)}, colonLit: 0, dispatcher: 'off', ripple: l <= 12 ? l / 12 : undefined});
};

export const b03sh03: ShotFn = (l) => {
  const u = seg(l, 0, 40), d = wave(l, 40, 97);
  const ring = l >= 40 && l < 55 ? 12 * Math.sin(((l - 40) / 6) * 2 * Math.PI) : 0;
  return b03Gut(g0('B03-SH03') + l, {
    win: {cx: mix(620, 560, u), cy: mix(640, 720, u), zoom: l <= 40 ? mix(2.0, 1.25, u) : mix(1.25, 1.22, d)}, colonLit: 1, lever: -20, dispatcher: 'yank',
    spark: l >= 6 && l <= 40 ? wave(l, 6, 40) : undefined, bell: ring, squeeze: l >= 68 ? mix(0.6, 0.9, seg(l, 68, 92)) : undefined,
  });
};

export const b03sh04: ShotFn = (l) => {
  const u = seg(l, 64, 84), nudge = 20 * seg(l, 108, 116, easeOut);
  return b03Gut(g0('B03-SH04') + l, {
    win: {cx: mix(650, 580, u), cy: mix(420, 1360, u), zoom: mix(2.4, 2.2, u)}, colonLit: 1, lever: 30, dispatcher: 'idle', parcel: true, nudge,
    ripple: l >= 31 && l <= 45 ? (l - 31) / 14 : undefined, squeeze: l >= 104 && l <= 118 ? mix(0.76, 0.83, wave(l, 104, 118)) : undefined,
  });
};

export const b04sh05: ShotFn = (l) => {
  const u = seg(l, 58, 90), yawn = l >= 28 && l <= 44 ? Math.sin(Math.PI * (l - 28) / 16) : 0;
  const ring = l >= 78 && l < 93 ? 12 * Math.sin(((l - 78) / 6) * 2 * Math.PI) : 0;
  return b03Gut(g0('B04-SH05') + l, {
    win: {cx: mix(700, 560, u), cy: mix(380, 700, u), zoom: mix(2.2, 1.3, u)}, colonLit: 1, decafTag: true, sleepy: true, yawn,
    lever: mix(30, -20, seg(l, 58, 64)), dispatcher: l >= 60 ? 'yank' : 'idle',
    spark: l >= 60 && l <= 76 ? wave(l, 60, 76) : undefined, bell: ring, squeeze: l >= 99 ? mix(0.6, 0.9, seg(l, 99, 119)) : undefined,
  });
};

// ------------------------------------------------------------------ mirror
export const b03sh03a: ShotFn = (l) => mirrorLook('B03-SH03a', l / 75, g0('B03-SH03a') + l, 'us', 'browUp', seg(l, 21, 27), 1);
// the B02-SH05a eye slide with one slide only: the way back is set past the shot's end
export const b05sh02a: ShotFn = (l) => {
  const look = b02sh05aMirror('B05-SH02a', l, 30, g0('B05-SH02a') + l, 4, 10, 99, 100);
  return {...look, mirror: {...look.mirror!, swing: 0, eyes: ['road', 'seat', seg(l, 4, 10)]}};
};

// ------------------------------------------------------------------ B02-SH05 (tighter front close: strangled whisper)
export const b02sh05: ShotFn = (l) => {
  const talk = talking(l, [[5, 70]]), crouch = seg(l, 22, 28);
  const n: NonLook = {...NON_PALE0, face: 'whisper', nod: [0, 0.08 * crouch], faceState: {brow: 'worry', eyes: 'half', squint: 1.4, look: GAZE.driver, mouth: talk ? 'clench' : 'wavy', sweat: true, bags: 0.45}};
  const tremble = l >= 5 ? 0.0015 * Math.sin(((l - 5) / 30) * 8 * 2 * Math.PI) : 0;
  const cupGrip: V3 = [NON_LEAN.cupGrip[0], NON_LEAN.cupGrip[1] + tremble, NON_LEAN.cupGrip[2]];
  return cabLook(lens(CAM_FRONT_CLOSE, l / 73), g0('B02-SH05') + l, n, {rig: {lean: 1, cupGrip}, bead: 12 * wave(l, 30, 60)});
};

// ------------------------------------------------------------------ B03-SH01 (belly push, dissolve into the board)
const BELLY_PAN: PanLens = {cam: [0.718, 1.12, -0.09], keys: [
  {at: 0, k: {yaw: -68, r: 0.72, pitch: -6, f: 1440, hy: 1014}},
  {at: 44, k: {yaw: -60.9, r: 0.72, pitch: -6, f: 3456, hy: -222}, ease: 'in'},
]};
export const b03sh01: ShotFn = (l) => {
  const G = g0('B03-SH01') + l;
  const gut = b03Gut(G, {win: {cx: 560, cy: 700, zoom: mix(1.4, 1.5, seg(l, 40, 115))}, colonLit: seg(l, 50, 67), lever: 30, dispatcher: 'idle',
    squeeze: l >= 92 && l <= 112 ? mix(0.62, 0.82, seg(l, 92, 112)) : undefined});
  if (l >= 50) return gut;
  const press = seg(l, 8, 14);
  const belly: V3 = [NON_SIT.belly[0] - 0.01 * press, NON_SIT.belly[1], NON_SIT.belly[2]];
  const n = face(NON_PALE0, {look: mixP(GAZE.lens, GAZE.belly, seg(l, 0, 6))});
  const cab = cabLook(panLensAt(BELLY_PAN, l), G, n, {rig: {belly}});
  return l < 40 ? cab : {...cab, dissolve: {to: gut, u: (l - 40 + 1) / 11}};
};

// ------------------------------------------------------------------ B03-SH03b (answers the mirror, then baffled)
export const b03sh03b: ShotFn = (l) => {
  const talk = talking(l, [[5, 39], [50, 81]]), knot = seg(l, 50, 56), tilt = seg(l, 50, 58);
  // dev: the kit front head has no roll: the 6 degree tilt toward his RIGHT shoulder is a head nod sideways (screen left) and a little down
  const n = face(NON_PALE0, {look: GAZE.mirror, mouth: talk ? 'talk' : 'clench', brow: 'worry', browTo: 'angry', browMix: 0.7 * knot}, {nod: [-0.07 * tilt, 0.02 * tilt]});
  return cabLook(camFrontWu(l / 85, 'long'), g0('B03-SH03b') + l, n);
};

// ------------------------------------------------------------------ B04-SH02 (day 2: stroll, the DECAF cup up, a tap)
const STREET_CAM = {pivot: [-23.6, 0.95, -2.4] as V3, yaw: 104, r: 4.3, eye: 1.4, pitch: -3, f: 1350, hy: 860};
// dev: the board's (-23.15, 1.68, -2.80) projected onto the face in this profile; 0.16 m further forward and 0.06 lower, clear of the face
const CUP_UP: V3 = [-23.21, 1.62, -2.65];
export const b04sh02: ShotFn = (l) => {
  const u = seg(l, 0, 71), cam = {...STREET_CAM, yaw: mix(104, 102, u), r: mix(4.3, 4.0, u)};
    // EP52 R3: the moved kerb stop (TAXI_AT.kerb), as B02-SH01: same taxi place on both days
    const kx = TAXI_AT.kerb[0], tx = l < 30 ? -26.0 + (kx + 26.0) * (1 - (1 - l / 30) ** 2) : kx;
  const A: V3 = [-22.4, 0.15, -3.9], B: V3 = [-22.9, 0.15, -2.9], d = Math.hypot(B[0] - A[0], B[2] - A[2]);
  const t = Math.min(1, l / 40), uu = t < 0.75 ? t : 0.75 + 0.25 * easeOut((t - 0.75) / 0.25);
  const raise = seg(l, 40, 50), tap = Math.min(seg(l, 44, 51, easeIn), 1 - seg(l, 51, 58));
  // dev: the profile view is kept (approved street walk), so the head does not turn to the lens at 44-52; the smug face and a lifted chin
  const non = {def: NON, at: mixV(A, B, uu), facing: [-0.35, 0.94] as [number, number], view: 'right' as const, walk: 0.25 + (d * uu) / 1.4,
    stride: 0.9 * (1 - seg(l, 33, 40)), face: 'smug' as const, faceState: {mouth: 'smirk' as const}, rRaise: CUP_UP, rRaiseU: raise, decaf: true,
    lReach: [CUP_UP[0], CUP_UP[1] - 0.13, CUP_UP[2]] as V3, lReachU: tap};
  return {paper: '#cfe0ea', label: labelOn(g0('B04-SH02') + l), street: {cam, taxi: [tx, -0.95], non}};
};

// ------------------------------------------------------------------ B04-SH04 (the gurgle: freeze and drain)
const LERP = (a: string, b: string, u: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - u) + parseInt(b.slice(i, i + 2), 16) * u).toString(16).padStart(2, '0')).join('');
const skinAt = (u: number) => { const d = nonDef(false); return {...d, head: {...d.head, skin: LERP(NON_SKIN.normal, NON_SKIN.pale, u)}}; };
export const b04sh04: ShotFn = (l) => {
  const grip = seg(l, 10, 14), eyes = seg(l, 20, 28), base = seg(l, 22, 40), sweep = wave(l, 12, 34);
  const belly: V3 = [NON_SIT.belly[0] - 0.008 * grip, NON_SIT.belly[1], NON_SIT.belly[2]];
  const pale = l >= 14;
  const n: NonLook = {def: base >= 1 ? NON_PALE : skinAt(base), legs: false, face: pale ? 'worried' : 'happy',
    faceState: {mouth: 'smirk', eyes: pale ? 'wide' : 'dot', look: mixP(GAZE.lens, GAZE.belly, eyes), sweat: l >= 30, bags: 0.45 * base}};
  // the forehead drains first: the paler skin painted again above a row that sweeps head top → below the chin
  // four soft steps, the palest highest, so the front does not read as one hard line
  const drain = l >= 12 && base < 1 ? [1, 2, 3, 4].map((i) => ({def: skinAt(Math.min(1, base + 0.11 * i)), v: 1.15 * sweep - 0.09 * (i - 1)})) : undefined;
  return cabLook(camFrontWu(l / 63, 'long'), g0('B04-SH04') + l, n, {decaf: true, rig: {belly}, drain});
};

// ------------------------------------------------------------------ B05-SH01a (day-2 lean, mouth open on "นี้")
export const b05sh01a: ShotFn = (l) => {
  const talk = talking(l, [[5, 31]]), eyes = seg(l, 4, 8);
  const n = face(NON_PALE0, {look: mixP(GAZE.lens, GAZE.driver, eyes), mouth: l >= 31 ? 'o' : talk ? 'talk' : 'wavy', brow: 'up'});
  return cabLook(lens(CAM_FRONT_LEAN, l / 37), g0('B05-SH01a') + l, n, {decaf: true, rig: b02sh03Lean(seg(l, 0, 24))});
};

// ------------------------------------------------------------------ B05-SH02 (BOX insert, cut at 20, eyes to the lens, slow zoom)
export const b05sh02: ShotFn = (l) => {
  const G = g0('B05-SH02') + l;
  return b02sh04Pattern(l, G, 2, 20, (k) => {
    const toLens = seg(k, 32, 40), zoom = seg(k, 40, 91);
    const n = face(NON_PALE0, {look: mixP(GAZE.driver, GAZE.lens, toLens), eyes: k >= 36 ? 'dot' : 'wide', mouth: 'o', brow: k >= 36 ? 'flat' : 'up'});
    return cabLook(zoom > 0 ? leanEnd({f: mix(1800, 1950, zoom)}) : leanEnd(), G, n, {decaf: true, rig: {lean: 1}});
  });
};

export const easyShots: Partial<Record<Shot52, ShotFn>> = {
  'B01-SH03': b01sh03, 'B02-SH05': b02sh05, 'B03-SH01': b03sh01, 'B03-SH03': b03sh03, 'B03-SH03a': b03sh03a, 'B03-SH03b': b03sh03b,
  'B03-SH04': b03sh04, 'B04-SH02': b04sh02, 'B04-SH04': b04sh04, 'B04-SH05': b04sh05, 'B05-SH01a': b05sh01a, 'B05-SH02': b05sh02, 'B05-SH02a': b05sh02a,
};
