import type {CastDef} from '../../kit/cast';
import {armBones} from '../../kit/cast';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {shoulderWorld} from '../../kit/interact-3d';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {armRatio, figLog, lens, RIDER1, RIDER2} from '../cast62';
import {armTo, paintRider, riderAt, riderLevel, RUN62, swingHand} from '../climb62';
import {KID, MUM, SHOP_A, SHOP_B, SHOP_C} from '../queue62';
import {MALL_PAL, paintMall} from '../set-mall';
import {camLine, easeOut, mix, mixV, seg, talkOpen, type Pic62} from '../shots62';

// EDU-EP62-SHORT B05-SH01 (Boss W5.2 batch C, 5 Dec 2026; EDU-EP62-BOARD-R4): KID "แม่ พี่เขาเต้นอะไรอะ", [1404, 1482), 78 f.
// Mild's POV from incline step 1, CAM-POV-QUEUE (0.25, 1.68, -0.95) -> (0.25, 1.66, -0.85), yaw 180 -> 177, pitch -14, f 1100, hy 700, a +-0.01 m
// sway with her and the push (the 0.10 m dolly) over local 0-77. Queue at the foot of the stopped flight (`queue62.ts` cast), all facing
// -z (the lens): KID (0.15, 0, 1.75) LEFT arm `new: point-up` rising local 0-6 (aimed up 74 deg and toward the lens, C-07), RIGHT hand in MUM's LEFT at
// (0.40, 0.68, 1.68); MUM (0.62, 0, 1.60) (board -0.30: from there the hands named in the action lines are on their outer sides, C-06),
// RIGHT arm at her side, looks up local 6-14; SHOP-A (0.00, 0, 2.60), SHOP-B (-0.60, 0, 3.00), SHOP-C (0.50, 0, 3.40), P10 phones at the chest,
// heads lift from the phones local 3-13. RIDER-1/RIDER-2 (K0-09) on the RUN flight, gliding up from z 7.4 / 8.4 (`carryV`), world time t = global / 30.
// Kid talks local 3-71 (L17 f1407-1475). Faces: KID surprised + talk; MUM worried; shoppers surprised. Nobody films (VD62-15).
export const FRAMES = 78;
const G0 = 1404, FACE: [number, number] = [0, -1];
const tW = (l: number) => (G0 + l) / 30;
export const camAt = (l: number): YCam => {
  const c = camLine(lens(0.25, 1.68, -0.95, 180, -14, 1100, 700), lens(0.25, 1.66, -0.85, 177, -14, 1100, 700), l, 0, 77);
  return {...c, x: c.x + 0.01 * Math.sin((2 * Math.PI * l) / 52)};
};
const KID_AT: V3 = [0.15, 0, 1.75], MUM_AT: V3 = [0.62, 0, 1.6], CLASP: V3 = [0.4, 0.68, 1.68];
const SHOPPERS: {def: CastDef; at: V3; seed: number; lift: number}[] = [
  {def: SHOP_C, at: [0.5, 0, 3.4], seed: 62930, lift: 5}, {def: SHOP_B, at: [-0.6, 0, 3.0], seed: 62920, lift: 3}, {def: SHOP_A, at: [0.0, 0, 2.6], seed: 62910, lift: 4}];
const RIDERS = [{def: RIDER1, z0: 7.4, seed: 62940}, {def: RIDER2, z0: 8.4, seed: 62945}];
const reach100 = (def: CastDef, at: V3, side: 'r' | 'l', t: V3) => { const s = shoulderWorld(def, at, FACE, side), [a, b] = armBones(def); return Math.round((Math.hypot(t[0] - s[0], t[1] - s[1], t[2] - s[2]) / (a + b)) * 100); };

export const shot = (local: number): Pic62 => {
  const c = camAt(local), t = tW(local), point = seg(local, 0, 6, easeOut), lookUp = seg(local, 6, 14);
  // KID LEFT point: up at about 74 deg and toward the lens (an aim straight at the lens is end-on from here), a little out to his left
  const [kb1, kb2] = armBones(KID), ksl = shoulderWorld(KID, KID_AT, FACE, 'l');
  // F2-08: out sideways at shoulder height, 60 deg from the lens axis (was up at 74 deg); the pointing arm is his LEFT (the fixlist row says RIGHT)
  const dir: V3 = [-Math.sin(Math.PI / 3), 0, -Math.cos(Math.PI / 3)], dn = Math.hypot(...dir), PT: V3 = [ksl[0] + (dir[0] / dn) * 0.97 * (kb1 + kb2), ksl[1] + (dir[1] / dn) * 0.97 * (kb1 + kb2), ksl[2] + (dir[2] / dn) * 0.97 * (kb1 + kb2)];
  const kHang = swingHand(KID, KID_AT, FACE, 'l', 0.05, 0.15);
  const kidL = armTo(c, KID, KID_AT, FACE, 'l', {to: mixV(kHang.to, PT, point), pole: [-0.5, -0.6, 0.4], hand: {fist: mittenThumbSide('left', 'back')}});
  const kidR = armTo(c, KID, KID_AT, FACE, 'r', {to: CLASP, pole: [0.3, -0.9, 0.2], hand: {fist: mittenThumbSide('right', 'back')}});
  const mumL = armTo(c, MUM, MUM_AT, FACE, 'l', {to: CLASP, pole: [-0.3, -0.9, 0.2], hand: {fist: mittenThumbSide('left', 'back')}});
  const mumR = armTo(c, MUM, MUM_AT, FACE, 'r', {...swingHand(MUM, MUM_AT, FACE, 'r', 0, 0.15)});
  const open = talkOpen(local, [[3, 71]], 0.6, 0.15);
  return {
    paper: MALL_PAL.paper, label: true,
    paint: (p: Painter) => {
      const m = paintMall(p, {cam: c, t, deferRunNear: true});
      const rd = RIDERS.map((r) => ({...r, at: riderAt(RUN62, riderLevel(RUN62, r.z0, tW(0)), 0.25, t)})).sort((a, b) => b.at[2] - a.at[2])
        .map((r) => ({z: Math.round(r.at[2] * 100) / 100, a: paintRider(p, c, r.def, r.at, G0 + local, r.seed)}));
      m.runNear?.();
      const shop = SHOPPERS.map((s) => {
        const up = seg(local, s.lift, s.lift + 10);
        const a = paintFigureAt(p, c, s.def, {at: s.at, facing: FACE, pose: 'P10', face: 'surprised', t: (G0 + local) / 30 + s.seed / 1000, seed: s.seed,
          faceState: {look: [0, mix(0.7, -0.5, up)]}, fig: {headTilt: mix(-0.12, 0.1, up)}});
        return {h: a ? Math.round(a.bottom - a.top) : null, headTop: a ? Math.round(a.headTop) : null, chin: a ? Math.round(a.chin) : null};
      });
      const K = paintFigureAt(p, c, KID, {at: KID_AT, facing: FACE, pose: 'P01', face: 'surprised', t: (G0 + local) / 30 + 0.5, seed: 62900,
        faceState: {look: [0, -0.7], ...(open !== undefined ? {mouth: 'talk' as const, open} : {})}, fig: {headTilt: 0.12, ...(kidL ? {lArm: {...kidL, finger: point > 0.5}} : {}), ...(kidR ? {rArm: kidR} : {})}});
      const M = paintFigureAt(p, c, MUM, {at: MUM_AT, facing: FACE, pose: 'P01', face: 'worried', t: (G0 + local) / 30 + 0.9, seed: 62905,
        faceState: {look: [mix(-0.3, 0, lookUp), mix(0.1, -0.7, lookUp)]}, fig: {headTilt: mix(0, 0.12, lookUp), ...(mumL ? {lArm: mumL} : {}), ...(mumR ? {rArm: mumR} : {})}});
      const uk = camUnit(c, [KID_AT[0], 0.7, KID_AT[2]]), um = camUnit(c, [MUM_AT[0], 0.8, MUM_AT[2]]);
      return {kid: {...figLog(K, uk), arm: armRatio(K, uk, KID)}, mum: {...figLog(M, um), arm: armRatio(M, um, MUM)}, shop,
        riders: rd.map((r) => ({z: r.z, h: r.a ? Math.round(r.a.bottom - r.a.top) : null})), comb: camPoint(c, [0, 0, 4.0])?.map(Math.round), lens: camPoint(c, [0.25, 1.68, -0.95]) ?? null,
        reach100: {kidPoint: reach100(KID, KID_AT, 'l', PT), kidClasp: reach100(KID, KID_AT, 'r', CLASP), mumClasp: reach100(MUM, MUM_AT, 'l', CLASP)}};
    },
  };
};
