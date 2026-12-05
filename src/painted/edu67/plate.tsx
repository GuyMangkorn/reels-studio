import {STILL_CAMERA} from '../kit/camera';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import type {PaintedShot} from '../shot';
import {ycam} from './looks';
import {phaseFor, rider} from './set';

// EDU-EP67-SHORT plate adapter (Boss W5.2, 5 Dec 2026; pattern of src/painted/edu57/plate.tsx): one registered painted plate per shot file
// (src/painted/edu67/shots/<SHOT-ID>.tsx), registry ID `EDU67-<shot id>`, shot-local frame L = round(tl * 30) clamped to [0, N - 1]. The yaw
// camera moves inside `paint` (painted 3D camera); captions, the channel mark, the story label and sound belong to the Editor's timeline.
// Riding cameras (`rides`, EDU-EP67-BOARD-R2 Shared: staging frame): the written move at f plus R(f / 60), R(d) = (0, +0.5 d, -0.866 d) m.
// Every moving part is a pure function of the frame: the riders' s, the step phase (`phaseFor(s)`) and the handrail shift (= s).

/** EDU-EP67-BOARD-R2 shot map on the 30 fps clock (composition-global = scene-local, offset 0); each row is [ID, start, end). */
export const EDU67_TIMING = [
  ['B01-SH01', 0, 38], ['B01-SH02', 38, 81], ['B01-SH03', 81, 169], ['B01-SH04', 169, 272], ['B01-SH05', 272, 319], ['B01-SH06', 319, 366],
  ['B02-SH01', 366, 397], ['B02-SH02', 397, 429], ['B02-SH03', 429, 487], ['B02-SH04', 487, 510], ['B02-SH05', 510, 536], ['B02-SH06', 536, 558],
  ['B03-SH01', 558, 670], ['B03-SH02', 670, 776], ['B03-SH03', 776, 822], ['B03-SH04', 822, 950], ['B03-SH05', 950, 1030],
  ['B04-SH01', 1030, 1128], ['B04-SH02', 1128, 1252],
  ['B05-SH01', 1252, 1316], ['B05-SH02', 1316, 1404], ['B05-SH03', 1404, 1470], ['B05-SH04', 1470, 1530],
] as const;
export type Edu67ShotId = (typeof EDU67_TIMING)[number][0];
export const shotRange = (id: Edu67ShotId) => { const [, start, end] = EDU67_TIMING.find(([s]) => s === id)!; return {start, end, frames: end - start}; };

export type Ep67Plate = {paper: string; /** Paint shot-local frame L. */ paint: (p: Painter, L: number) => void};
export const EP67_PLATES: Partial<Record<Edu67ShotId, Ep67Plate>> = {};
export const frameOfShot = (tl: number, frames: number) => Math.max(0, Math.min(frames - 1, Math.round(tl * 30)));

export const defineEp67Plate = (id: Edu67ShotId, plate: Ep67Plate): PaintedShot => {
  const {frames} = shotRange(id);
  EP67_PLATES[id] = plate;
  const L = (tl: number) => frameOfShot(tl, frames);
  return {id: `EDU67-${id}`, serves: [id], paper: plate.paper, camera: () => STILL_CAMERA, paint: (p, {tl}) => plate.paint(p, L(tl))};
};

// ------------------------------------------------------------------------------------------------------------------- clocks and paths
export const mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const span = (f: number, from: number, to: number) => Math.max(0, Math.min(1, (f - from) / (to - from)));
export const smooth = (u: number) => u * u * (3 - 2 * u);
export const ease = (f: number, from: number, to: number) => smooth(span(f, from, to));
export const easeIn = (f: number, from: number, to: number) => span(f, from, to) ** 2;
export const easeOut = (f: number, from: number, to: number) => 1 - (1 - span(f, from, to)) ** 2;
/** Piecewise key track: [[frame, value], ...] with smooth steps between keys; held outside. */
export const track = (keys: [number, number][], f: number) => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f <= keys[i][0]) return mix(keys[i - 1][1], keys[i][1], smooth(span(f, keys[i - 1][0], keys[i][0])));
  return keys[keys.length - 1][1];
};

/** Camera mark as the sheets write it: (x, y, z, yaw, pitch, f, hy[, cx]). */
export type CamMark = [number, number, number, number, number, number, number, number?];
const DEG = Math.PI / 180;
/** Unit view direction of a yaw/pitch (kit convention: yaw 0 looks -z, +90 looks +x). */
export const viewDir = (yawDeg: number, pitchDeg: number): V3 => [Math.sin(yawDeg * DEG) * Math.cos(pitchDeg * DEG), Math.sin(pitchDeg * DEG), -Math.cos(yawDeg * DEG) * Math.cos(pitchDeg * DEG)];
/** Camera between two marks at u, plus a push (m along the view) and a ride offset d (m along the incline). */
export const camAt = (a: CamMark, b: CamMark, u: number, o: {push?: number; ride?: number; near?: number} = {}): YCam => {
  const m = (k: number) => mix(a[k] as number, b[k] as number, u), yaw = m(3), pitch = m(4), v = viewDir(yaw, pitch), push = o.push ?? 0, d = o.ride ?? 0;
  const c = ycam(m(0) + v[0] * push, m(1) + v[1] * push + 0.5 * d, m(2) + v[2] * push - 0.866 * d, yaw, m(5), m(6), pitch);
  const cx = mix(a[7] ?? 0, b[7] ?? 0, u);
  return {...c, ...(cx ? {cx} : {}), ...(o.near ? {near: o.near} : {})};
};
/** Rider incline coordinate at shot-local frame f from its start s0 (riders move 1/60 m per frame). */
export const sAt = (s0: number, f: number) => s0 + f / 60;
/** Set state that follows a rider at s: step phase and handrail shift. */
export const rideState = (s: number) => ({phase: phaseFor(s), railShift: s});
/** Ground point of a rider (on its tread, clamped to the upper flat). */
export const groundAt = (s: number, x: number): V3 => { const r = rider(s, x); return [r[0], Math.min(6, r[1]), r[2]]; };
/** Talking mouth 0..1 inside [from, to) frames (kit syllable envelope). */
export {syllableOpen} from '../kit/activity-mouths';
/** Scrub offset (m) of a brush-rub foot: amplitude a, period 15 f (D6). */
export const scrub = (f: number, a: number, period = 15) => a * Math.sin((2 * Math.PI * f) / period);
/** Common set options for W5.2 plates (D7 serrated edge, D8 screws >= 3 px, stronger sun stripes). */
export const PLATE_SET = {serrate: true, screwPx: 3, sunOp: 200} as const;
