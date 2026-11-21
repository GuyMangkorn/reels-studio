import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import {paintKitchenBlockout} from './blockout';
import {CAT_KEYS, paintCatAir, paintHalfOutlines, SOMO_COAT, type CatAirOut} from './cat-air';
import {ELEMENT_LOOKS} from './elements';
import {LOCATION_LOOKS} from './lf';
import {MEASURE} from './measure';

export {MEASURE};

// EDU-EP34-SHORT W3 group 1 element stills (Film, 2026-11-21; EDU-EP34-BRIEF-R1 handoff "Look families for W3"): CK01 key poses of
// `new: cat-air-righting` (VD34-07), TT01 ภูมิ in four views (VD34-06, Q1 closed: cobalt tee, black shorts, barefoot), PR01 the swivel chair
// with the stub-tailed cat for scale (VD34-10, VD34-05). React-free so a headless measure can run them. Group 2 (LF01-LF05, `lf.ts`) adds the
// location looks on the finished sets (`spaceh.ts`, `spacey.ts`).

export type LookDef = {shot: string; cam: YCam; t: number; paper: string; caption?: string; label?: string; paint: (p: Painter) => void};
const DEG = Math.PI / 180;

/** A camera on an orbit round `target`: `yaw` as `YCam`, horizontal radius `r`, eye `dy` above the target, aimed at it; the target lands on row `row`. */
export const orbitCam = (target: V3, yawDeg: number, r: number, dy: number, f: number, row: number, cx = 0): YCam => {
  const yaw = yawDeg * DEG;
  const x = target[0] - r * Math.sin(yaw), z = target[2] + r * Math.cos(yaw), y = target[1] + dy;
  return {x, y, z, yaw, pitch: Math.atan2(target[1] - y, r), f, hy: row, cx};
};

/** C5, the B05 hang mark (storyboard B05-SH01): spine along x, head toward +x. */
export const C5: V3 = [-2.0, 1.25, -1.6];
/** CK01 camera A: the B05-SH01 orbit side (yaw -50, from the head end, eye 0.32 m over the cat): the head leads toward the lens and the FRONT/BACK
 *  difference reads at 270 px; row 520 keeps the paws above the caption band. (Tried yaw -18 from above: the cat read long and thin, the halves no clearer.) */
export const CK_CAM_A = orbitCam(C5, -50, 1.05, 0.32, 1350, 505);

const CK_CAPTIONS: Record<keyof typeof CAT_KEYS, string> = {
  K0: 'กลางอากาศไม่มีอะไรให้ยันเลยสักนิด',
  K1: 'หุบขาหน้า ท่อนหน้าหมุนง่าย กางขาหลัง ท่อนหลังสวนนิดเดียว',
  K2: 'แล้วค่อยสลับ',
  K3: 'แล้วค่อยสลับ',
  K4: 'ลงสี่ขา',
};

const ckStill = (k: keyof typeof CAT_KEYS, outline: boolean): (() => LookDef) => () => {
  const cam = CK_CAM_A, t = 1.3 + CAT_KEYS[k].u * 2;
  return {shot: 'CK01', cam, t, paper: '#d6cfc0', caption: CK_CAPTIONS[k], label: `${k} · ${CAT_KEYS[k].label}`, paint: (p) => {
    paintKitchenBlockout(p, cam, {wash: outline ? 0.55 : 0});
    const m = paintCatAir(p, cam, {waist: C5, heading: 0, pose: CAT_KEYS[k], coat: SOMO_COAT, t});
    if (outline) paintHalfOutlines(p, m);
    record(`CK01-${k}${outline ? '-OL' : ''}`, m);
  }};
};
const record = (id: string, m: CatAirOut) => {
  MEASURE[id] = {catLongestPx: m.longest, boxTop: Math.round(m.box[1]), boxBottom: Math.round(m.box[3]), headY: m.head ? Math.round(m.head[1]) : 'n/a'};
};

/** CK01-SPINE: K0..K4 in five rows from camera B (nearly along the spine from the head end, B05-SH02's direction), outlines on: the roll of each half reads as a turn. */
const ckSpine = (): LookDef => {
  const cam = orbitCam(C5, -72, 1.0, 0.1, 620, 200);
  return {shot: 'CK01', cam, t: 1.5, paper: '#efe9dc', paint: (p) => {
    (Object.keys(CAT_KEYS) as (keyof typeof CAT_KEYS)[]).forEach((k, i) => {
      const c = orbitCam(C5, -65, 0.95, 0.2, 760, 205 + i * 370);
      const x0 = 0, y0 = i * 370 + 20;
      p.flat(i % 2 ? '#e6dfcf' : '#efe9dc', [[x0, y0], [1080, y0], [1080, y0 + 370], [x0, y0 + 370]]);
      const m = paintCatAir(p, c, {waist: C5, heading: 0, pose: CAT_KEYS[k], coat: SOMO_COAT, t: 1.5 + i * 0.4});
      paintHalfOutlines(p, m, 2.6);
      record(`CK01-SPINE-${k}`, m);
    });
  }};
};

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'CK01-K0': ckStill('K0', false), 'CK01-K1': ckStill('K1', false), 'CK01-K2': ckStill('K2', false), 'CK01-K3': ckStill('K3', false), 'CK01-K4': ckStill('K4', false),
  'CK01-K1-OL': ckStill('K1', true),
  'CK01-SPINE': ckSpine,
  ...ELEMENT_LOOKS,
  ...LOCATION_LOOKS,
};
