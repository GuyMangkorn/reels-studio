import type {Painter} from '../kit/painter';
import type {YCam} from '../kit/ycam';
import type {BeastAnchors, BeastPlace} from '../survival/beast';
import {buildChameleon, CHAM_VARIANTS, paintChameleon, toLocal, type ChamPose, type ChamVariant} from '../survival/beast-chameleon';
import {camLocal, lensEye, orbit, perchOf, placeAt} from './poses';
import {paintBark, paintContact, paintFork, paintSetBack, paintSetFront} from './set';

// EDU-EP50-SHORT W3.1 look stills (Film, 28 Nov 2026; EDU-EP50-BRIEF-R1 "Look stills and look frames needed"). Group 1: Khiao (round 2: bigger turret eyes,
// casque fin, splayed mittens, curled tail in every pose, AQ05 contact shade, lower-frame depth). Group 2: To (rest, flush display), the female (rest, reject
// with gape, SP50-3) and the lineup (scale calibration). Each still is SET-BRANCH plus one or more chameleons, caption band shown.
// Cameras follow the brief's ycam convention (yaw in degrees, camera = pivot + r(-sin yaw, 0, cos yaw), positive pitch looks up; `eye` is the camera height).
// Render: sh scripts/edu-series/ep50/short/render-looks.sh <version> [IDs]; geometry numbers: node --import tsx scripts/edu-series/ep50/short/measure-looks.ts

export {orbit};
// W5.2 (Boss): placement, eye and camera helpers moved to ./poses (shared with the shot batches); `place` may carry a pitch (To on BR-2).
export type Actor = {v: ChamVariant; place: BeastPlace; pose: (place: BeastPlace, cam: YCam) => ChamPose; span?: [number, number]};
export type LookDef = {paper: string; t: number; caption?: string; label?: boolean; cam: YCam; actors: Actor[]; front?: boolean};
const {KHIAO: K, TO, FEMALE: F} = CHAM_VARIANTS;
const khiao = (snoutX: number, heading: 0 | 1, seed: number, pose: Actor['pose']): Actor[] => [{v: K, place: placeAt(K, snoutX, heading, seed), pose}];

export const LOOK_DEFS: Record<string, () => LookDef> = {
  // B02-SH01 / SH03: green with blue bars against LEAF-K, side view, the near (right) eye on the lens, the far eye forward, tail curled below the branch
  'LS-KHIAO-REST': () => ({paper: '#5e8a4e', t: 0, caption: 'เจ้าเขียว ชื่อเขียว ตัวก็เขียว', cam: orbit([-0.165, 0.035, 0], 0.40, -10, 0.10, 1200, -9), front: true,
    actors: khiao(-0.08, 0, 70100, (pl, c) => ({skin: {from: 'rest'}, ...lensEye(pl, c, {yaw: 0.7, pitch: 0.05}), tail: 'coil', coil: 0.85, tailSide: -1}))}),
  // B01-SH01 / B02-SH05: mid-wash, head yellow-orange, the front at the shoulders, tail still green (the frame-0 state)
  'LS-KHIAO-FLUSH': () => ({paper: '#5e8a4e', t: 0, caption: 'แค่นี้… เจ้าเขียวก็ส้มทั้งตัว', cam: orbit([-0.165, 0.035, 0], 0.40, -16, 0.09, 1200, -8), front: true,
    actors: khiao(-0.08, 0, 70200, (pl, c) => ({skin: {from: 'rest', to: 'flush', t: 0.3, mode: 'front'}, ...lensEye(pl, c, {yaw: 0.9, pitch: 0.1}), tail: 'coil', coil: 0.85, tailSide: -1}))}),
  // B01-SH03 / B03-SH02 / B04-SH02: fully orange display on bare bark: flattened sideways (taller), throat puffed, casque up, tail coiled, both eyes forward on the rival
  'LS-KHIAO-DISPLAY': () => ({paper: '#5e8a4e', t: 0, caption: 'เหมือนกรวยจราจรมีเรื่องกัน', cam: orbit([-0.045, 0.04, 0], 0.36, -18, 0.05, 1300, -2),
    actors: khiao(0.05, 0, 70300, () => ({skin: {from: 'flush'}, display: 1, eyeR: {yaw: 0.95, pitch: 0.05}, eyeL: {yaw: 1.15, pitch: 0.05}, tail: 'coil', coil: 0.95, tailSide: -1}))}),
  // B04-SH04 end / B05: grey-brown, flattened on bare bark (turned, facing -x), one eye swivelled to the lens, tail curled down beside the branch
  'LS-KHIAO-DRAB': () => ({paper: '#5e8a4e', t: 0, caption: 'เราคือ… กิ่งไม้', cam: orbit([0.10, 0.01, 0], 0.36, -10, 0.06, 1200, -5),
    actors: khiao(-0.04, 1, 70400, (pl, c) => ({skin: {from: 'drab'}, flatten: 1, slump: 0.4, ...lensEye(pl, c, {yaw: 0.3, pitch: -0.1}), tail: 'coil', coil: 0.7, tailSide: 1}))}),

  // ---- group 2: To (B02-SH02 -> B04). Faces -x (toward Khiao's side of the branch); heavy lids (squint 0.4), one eye rolled to the lens, slow and smug.
  'LS-TO-REST': () => ({paper: '#5e8a4e', t: 0, caption: 'แต่ไอ้โต คู่แข่งตัวเบ้อเริ่ม', cam: orbit([0.30, 0.055, 0], 0.62, 8, 0.15, 1200, -8),
    actors: [{v: TO, place: placeAt(TO, 0.15, 1, 71100), pose: (pl, c) => ({skin: {from: 'rest'}, ...lensEye(pl, c, {yaw: 0.8, pitch: 0.0}), tail: 'coil', coil: 0.8, tailSide: 1})}]}),
  // To in full flush display: deep orange, body tall and thin side-on, throat puffed, casque up, both eyes forward on Khiao (off screen left), tail tight coil
  'LS-TO-DISPLAY': () => ({paper: '#5e8a4e', t: 0, caption: 'ไอ้โตเห็นเข้า ก็ส้มใส่บ้าง…', cam: orbit([0.30, 0.06, 0], 0.62, 12, 0.10, 1200, -3),
    actors: [{v: TO, place: placeAt(TO, 0.15, 1, 71200), pose: () => ({skin: {from: 'flush'}, display: 1, squint: 0.25, eyeL: {yaw: 1.0, pitch: 0.05}, eyeR: {yaw: 1.1, pitch: 0.05}, tail: 'coil', coil: 1, tailSide: 1})}]}),

  // ---- the female (B04): calm pale green with a peach blush; then the reject: near-black with orange bars, gape 35 deg (SP50-3), body raised and compressed
  'LS-FEMALE-REST': () => ({paper: '#5e8a4e', t: 0, caption: 'แล้วสาวก็ผ่านมา', cam: orbit([0.08, 0.03, 0], 0.36, 10, 0.09, 1200, -9),
    actors: [{v: F, place: placeAt(F, -0.06, 1, 72100), pose: (pl, c) => ({skin: {from: 'rest'}, ...lensEye(pl, c, {yaw: 0.6, pitch: 0.05}), tail: 'coil', coil: 0.85, tailSide: 1})}]}),
  'LS-FEMALE-REJECT': () => ({paper: '#5e8a4e', t: 0, caption: 'สาวเจ้าตัวเข้มปื้ด…', cam: orbit([0.08, 0.035, 0], 0.36, 14, 0.07, 1200, -4),
    actors: [{v: F, place: placeAt(F, -0.06, 1, 72200), pose: () => ({skin: {from: 'reject'}, display: 0.6, jaw: 1, headPitch: 0.12, squint: 0, eyeL: {yaw: 0.9, pitch: 0.1}, eyeR: {yaw: 0.9, pitch: 0.1}, tail: 'coil', coil: 0.9, tailSide: 1})}]}),

  // ---- LS-LINEUP: scale calibration, all three on BR-1 at one depth (z 0), side view, all facing +x, rest colours; perch copies narrowed so no copy covers a neighbour
  'LS-LINEUP': () => {
    const sp = (v: ChamVariant): [number, number] => [-0.095 * (v.L / 0.30), 0.07 * (v.L / 0.30)];
    const rest = (far: number): Actor['pose'] => (pl, c) => ({skin: {from: 'rest'}, ...lensEye(pl, c, {yaw: far, pitch: 0.05}), tail: 'coil', coil: 0.85, tailSide: -1});
    return {paper: '#5e8a4e', t: 0, cam: orbit([-0.03, 0.05, 0], 1.12, 0, 0.12, 1150, -3),
      actors: [{v: F, place: placeAt(F, -0.27, 0, 73100), pose: rest(0.6), span: sp(F)}, {v: K, place: placeAt(K, 0.0, 0, 73200), pose: rest(0.7), span: sp(K)}, {v: TO, place: placeAt(TO, 0.41, 0, 73300), pose: rest(0.8), span: sp(TO)}]};
  },
};

// ---- LF-BRANCH look frame (W3.1 last group): B01-SH01 at local 0, the ER15 frame 0. Big close on Khiao's head and shoulders in profile facing right,
// head right of centre, body running off frame left; mid-wash (snout to behind the eye yellow-orange, the front on the shoulders, body still green with
// blue bars); both eyes forward (the near eye swivels to the lens later, on "คาเมเลียน"); K01 caption; no story label (fact line).
// Storyboard camera: orbit pivot (-0.11, 0.045, 0), yaw 0 -> -18, r 0.20 -> 0.30, eye 0.05, f 1500. Thumbnails T1-T3 differ in framing only (W3 look-thumbnails).
const branchFrame0: Actor['pose'] = () => ({skin: {from: 'rest', to: 'flush', t: 0.3, mode: 'front'}, eyeR: {yaw: 0.85, pitch: 0.05}, eyeL: {yaw: 1.0, pitch: 0.05}, tail: 'coil', coil: 0.85, tailSide: -1});
const lfBranch = (cam: YCam): LookDef => ({paper: '#5e8a4e', t: 0, caption: 'ทำไมคาเมเลียนต้องเปลี่ยนสี', label: false, cam, front: true, actors: khiao(-0.08, 0, 70700, branchFrame0)});
// T1 = the storyboard camera at local 0; T2 = tighter and lower (eye at the branch, looking up a little); T3 = the arc's end (yaw -18, r 0.30) as a framing alternative
LOOK_DEFS['LF-BRANCH-T1'] = () => lfBranch(orbit([-0.11, 0.045, 0], 0.20, 0, 0.05, 1500, 0));
LOOK_DEFS['LF-BRANCH-T2'] = () => lfBranch(orbit([-0.115, 0.042, 0], 0.17, -4, 0.025, 1500, 5));
LOOK_DEFS['LF-BRANCH-T3'] = () => lfBranch(orbit([-0.11, 0.045, 0], 0.30, -18, 0.06, 1500, -3));
// LF-BRANCH frame 0 (fix pass 1, 28 Nov 2026): the viewer check picked T3 (only framing with the yellow-orange head, the orange wash and the green
// blue-barred rear at once, UT02). Frame 0 = T3's lens and angle, lifted 120 px (hy 640) so the bark clears the caption band 1090-1344; the shot then
// pushes in and keeps arcing toward his face (r 0.30 -> 0.26, yaw -18 -> -24 over the shot; storyboard B01-SH01, EDU-EP50-BOARD-R1 change log).
LOOK_DEFS['LF-BRANCH'] = () => lfBranch(orbit([-0.11, 0.045, 0], 0.30, -18, 0.06, 1500, -3, 640));

// SP50-2 acceptance strip: the rest -> flush wash at five points (same camera as LS-KHIAO-FLUSH, no caption): the front travels snout -> tail, no flip.
[0, 0.25, 0.5, 0.75, 1].forEach((t, i) => {
  LOOK_DEFS[`SP50-2-W${i}`] = () => ({...LOOK_DEFS['LS-KHIAO-FLUSH'](), caption: undefined, actors: khiao(-0.08, 0, 70500, (pl, c) => ({skin: {from: 'rest', to: 'flush', t, mode: 'front'}, ...lensEye(pl, c, {yaw: 0.9, pitch: 0.1}), tail: 'coil', coil: 0.85, tailSide: -1}))});
});
// SP50-1 acceptance: three-quarter front view (feet wrapping the perch from the front, both turrets visible) with the eyes on different targets:
// right eye on the lens, left eye rolled back and up (the B04-SH01 "eye rolls back to her" action)
LOOK_DEFS['SP50-1-Q34'] = () => ({paper: '#5e8a4e', t: 0, cam: orbit([0.0, 0.035, 0], 0.30, -48, 0.07, 1300, -8),
  actors: khiao(0.05, 0, 70600, (pl, c) => ({skin: {from: 'rest'}, eyeR: {at: camLocal(pl, c)}, eyeL: {yaw: -1.1, pitch: 0.45}, tail: 'wrap'}))});

/** Paint one look: set back, the chameleons back to front, set front. Returns each actor's anchors (bounding box, eye points) for the measure script. */
export const paintLook = (p: Painter | null, L: LookDef): BeastAnchors[] => {
  if (p) paintSetBack(p, L.cam);
  const fork = p ? paintFork(p, L.cam) : [];
  // fix pass 1 (P-C, viewer check 28 Nov 2026): the set paints BR-1 (smooth strips) and the contact shade; each creature is painted without its perch copy
  // and without the mitten bundles on its far flank (they sit behind the branch). A wrapped tail (SP50-1) still needs the copy to sort behind the bark.
  const builds = L.actors.map((a) => { const pose = a.pose(a.place, L.cam); return {a, pose, B: buildChameleon(a.v, pose, perchOf(a.place, a.span))}; });
  if (p) builds.filter(({a}) => Math.abs(a.place.pitch ?? 0) < 0.05).forEach(({a, B}) => { const dir = Math.cos(a.place.heading) > 0 ? 1 : -1, wx = (s: number) => a.place.at[0] + s * dir, feet = ['FR', 'FL', 'HR', 'HL'].map((id) => B.anchors[`foot.${id}`]).filter(Boolean).map((f) => wx(f[0]));
    const bk = B.anchors['belly.gap']; paintContact(p, L.cam, feet, [wx(B.anchors.vent[0]), wx(B.anchors.neck[0])], bk ? bk[1] : 0.01); });
  const out = builds.map(({a, pose, B}) => { const far = toLocal(a.place, [L.cam.x, L.cam.y, L.cam.z])[2] > 0 ? 'mitR' : 'mitL', copy = pose.tail === 'wrap';
    return paintChameleon(p, L.cam, B, {...a.place, only: (b: string) => (copy || b !== 'perch') && !b.endsWith(far)}); });
  // painted bark over the branch, cut by each creature's polygons
  if (p) paintBark(p, L.cam, out.flatMap((an) => an.drawn.filter((d) => d.bone !== 'perch').map((d) => d.poly)), fork);
  if (p) paintSetFront(p, L.cam, L.front ?? false);
  return out;
};
