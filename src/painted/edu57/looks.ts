import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mittenThumbSide} from '../kit/hand-gestures';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {paintSkyBands} from '../kit/sky';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {sphereAt} from '../kit/world';
import {DEADPAN} from '../kit/faces-edu41';
import {add, mcItem, mikeItem, mikeStandItem, paintMic, W, yaiItem} from './figs';
import {MEASURE, rec} from './measure';
import {MC_AT, paintRingSet} from './set';
import {MIKE, MIKE_P72, YAI} from './cast57';
import {paintMouth} from './mouth';
import {paintSip} from './sip';

export {MEASURE};

// EDU-EP57-SHORT W3.1 look frames (Boss, 3 Dec 2026; EDU-EP57-BRIEF-R1 "Look stills and look frames needed", storyboard camera lines at the
// shot's first frame unless noted): LF57-RING (B01-SH03), LF57-MOUTH (B02-SH03), LF57-SIP (B04-SH02), plus the spike RIM57 (B01-SH05 end
// frame, the VD57-04 bucket-rim acceptance). React-free so measure-looks.ts runs it headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; paint: (p: Painter) => void};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0, cx = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx});

// ------------------------------------------------------------------------------------------------------------------- LF57-RING
/** LF57-RING, B01-SH03 first frame: the ring at dusk, the MC at the front-right apron (mic up, RIGHT arm raised for the chop), Mike and Yai
 *  seated at the teal table with the bucket between them, the gold glowing in its open box on the stand beside the MC, crowd heads along the bottom. */
export const LF_RING_CAM = ycam(0.4, 1.55, 4.2, -2, 900, 940);
const ringLook = (mike?: typeof MIKE, id = 'LF57-RING', stand = false): LookDef => {
  const c = LF_RING_CAM;
  const micAt: V3 = [MC_AT[0] + 0.06, 1.33, MC_AT[2] + 0.2], raise: V3 = [MC_AT[0] - 0.49, 1.64, MC_AT[2] + 0.02], elbow: V3 = [MC_AT[0] - 0.34, 1.44, MC_AT[2] + 0.02];
  const items = [
    stand
      ? mikeStandItem(id, {def: mike, face: 'laugh', tint: {to: '#ff6a4a', u: 0.04 + 0.25 * 0.25}, rArm: {to: [-1.0, 1.0, -0.8]}, lArm: {to: [-0.5, 1.0, -0.8]}})
      : mikeItem(id, {def: mike, face: 'happy', tint: {to: '#ff6a4a', u: 0.04 + 0.25 * 0.25}, rArm: {to: [-0.98, 0.76, -0.42], open: mittenThumbSide('right', 'back')}, lArm: {to: [-0.52, 0.76, -0.42], open: mittenThumbSide('left', 'back')}}),
    yaiItem(id, {face: 'neutral', faceState: DEADPAN, tint: {to: '#7a86d8', u: 0.1},
      rArm: {to: [0.33, 0.9, -0.46], fist: mittenThumbSide('right', 'back')}, lArm: {to: [0.74, 0.76, -0.42], fist: mittenThumbSide('left', 'back')}}),
    mcItem(id, {face: 'laugh', faceState: {mouth: 'shout', open: 0.6}, tint: {to: '#ffb878', u: 0.06},
      lArm: {to: micAt, via: [MC_AT[0] + 0.2, 1.08, MC_AT[2] + 0.12], fist: mittenThumbSide('left', 'back')}, rArm: {to: raise, via: elbow, open: mittenThumbSide('right', 'palm')},
      held: (pp, cc) => paintMic(pp, cc, micAt)}),
  ];
  return {shot: 'B01-SH03', t: 0, paper: '#27235a', caption: 'พริกสิบเม็ด', paint: (p) => paintRingSet(p, c, {extra: items, red: 0.25, water: {level: 0.9}, rec: (kv) => rec(id, kv)})};
};

const lfRing = () => ringLook();
/** PROBE, not a look frame: the same frame with Mike's shoulder field at 0.72 (existing field) to test the fridge read. */
const lfRingP72 = () => ringLook(MIKE_P72, 'LF57-RING-P72');
/** PROBE 2: Mike (shoulder 0.52 as decided) standing in front of his stool, hands on hips, beside the 1.95 m cooler. */
const lfRingStand = () => ringLook(MIKE, 'LF57-RING-STAND', true);

/** RIM57, spike (not a look frame): B01-SH05 end frame, `cam pos (0.30, 1.30, 1.00) yaw 0 pitch 0 f 1300 hy 700`: the bucket rim against Yai's head top. */
export const RIM_CAM = ycam(0.3, 1.45, 1.0, 0, 1300, 700); // lens y 1.30 -> 1.45: the eye-level line must sit at the measured head top to be level across the frame
const rim57 = (): LookDef => {
  const c = RIM_CAM, id = 'RIM57';
  const items = [
    mikeItem(id, {face: 'happy', rArm: {to: [-0.98, 0.76, -0.42]}, lArm: {to: [-0.52, 0.76, -0.42]}}),
    yaiItem(id, {face: 'neutral', faceState: DEADPAN, tint: {to: '#7a86d8', u: 0.1}, rArm: {to: [0.33, 0.9, -0.46]}, lArm: {to: [0.74, 0.76, -0.42]}}),
  ];
  return {shot: 'B01-SH05', t: 0, paper: '#27235a', paint: (p) => paintRingSet(p, c, {extra: items, red: 0.25, crowd: false, water: {level: 0.9}, rec: (kv) => rec(id, kv)})};
};

// ------------------------------------------------------------------------------------------------------------------- LF57-MOUTH
/** LF57-MOUTH, B02-SH03 on "ไม่ละลายในน้ำ" (local ≈ 1.9 s, the wave over the left beads): the inside-view look, a drawing and not anatomy. */
export const MOUTH_CAM = ycam(0.05, 0.88, 1.45, 2, 1000, 820, -18);
const lfMouth = (): LookDef => ({shot: 'B02-SH03', t: 0, paper: '#e8788a', caption: 'ละลายในน้ำมัน ไม่ละลายในน้ำ…', paint: (p) => paintMouth(p, MOUTH_CAM, {wave: 0.2, rec: (kv) => rec('LF57-MOUTH', kv)})});

// ------------------------------------------------------------------------------------------------------------------- LF57-SIP
/** LF57-SIP, B04-SH02 first frame: two identical glasses, same line, milk (left) and water (right), on a warm dark plank, bulb bokeh behind. */
export const SIP_CAM = ycam(0, 0.06, 0.4, 0, 1100, 900, -4);
const lfSip = (): LookDef => ({shot: 'B04-SH02', t: 0, paper: '#2a1a14', caption: 'นักวิจัยเทียบกันอึกต่ออึก…', paint: (p) => paintSip(p, SIP_CAM, {rec: (kv) => rec('LF57-SIP', kv)})});

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF57-RING': lfRing,
  'LF57-RING-P72': lfRingP72,
  'LF57-RING-STAND': lfRingStand,
  'LF57-MOUTH': lfMouth,
  'LF57-SIP': lfSip,
  RIM57: rim57,
};

export type {Pt};
