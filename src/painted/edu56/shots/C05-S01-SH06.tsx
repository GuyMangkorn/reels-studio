// EDU-EP56-LONG C05-S01-SH06 [11205, 11325), SET02-A, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S01-SH06.md).
// Boss G10 (30 Nov 2026). L083: Jo at J-LEAN, both hands over his mouth (kit P12 elbows, wrists moved onto the mouth), disgusted, green in the face: `paintGreenFace5` (one even flat tint
// clipped to the face skin under the hairline and around the hands, placed from the rig anchors so it travels with the head, AN17), in over f0-10 and held. A small queasy
// sway of the head; his words come muffled behind the hands (no mouth shows). Snow keeps drifting outside (A6 field `A`). Tiny cup.
// Push z 3.40 -> 3.30, inOutSine.
import {type Arm} from '../../kit/cast';
import type {Pt} from '../../kit/painter';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {poseFor} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {logDisc, SET02} from '../bubble';
import {SNOW_FIELD} from '../creatures-c0506';
import {paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {J_LEAN} from './C03-S02-SH01';
import {JO5, JO_LAMP5, paintGreenFace5, kitPose56, LOOK5A, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 120;
const SNOW: Snow5 = {field: SNOW_FIELD.A, n: 160, S: 61200};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  const green = seg(local, 0, 10), sway = Math.sin(t * 2.2);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5A);
    logDisc(log, b.disc);
    // P12 puts the mittens at the jaw sides with the mouth showing between them (v4 crop); the sheet's "hands over his mouth" needs both
    // hands on the mouth: the elbows come forward-down in front of the chest (foreshortened, as kit P12), placed under the wrists so each forearm keeps its bone length (v5: 1.17 x), the wrists go to the mouth (1.37 m, 8 cm in front of the face), backs to the lens,
    // RIGHT hand over the LEFT, thumbs hidden behind the palms (`Arm.noThumb`, the kit's clamped-over-the-mouth hand).
    const g = camPoint(c, J_LEAN)!, u = camUnit(c, J_LEAN), base = poseFor('P12', JO5, g, u, 'front');
    const m = camPoint(c, [J_LEAN[0], J_LEAN[1] + 1.37, J_LEAN[2] + 0.08])!, mx = m[0] + 0.012 * u * sway;
    const cover = (arm: Arm | undefined, side: 'right' | 'left', dx: number, dy: number): Arm | undefined =>
      arm && {...arm, to: [mx + dx * u, m[1] + dy * u], via: [mx + (dx + (side === 'right' ? -0.07 : 0.07)) * u, m[1] + (dy + 0.215) * u], fist: undefined,
        open: mittenThumbSide(side, 'back'), noThumb: true};
    const rArm = cover(base.rArm, 'right', -0.012, 0.004), lArm = cover(base.lArm, 'left', 0.03, 0.02);
    const a = paintPosed56(p, {c, def: JO5, at: J_LEAN}, kitPose56('P12', 'front', {nod: [0.04 * sway, -0.04], headCock: 3 * sway, rArm, lArm}),
      {face: 'disgusted', S: 56090, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    if (a) {
      // the hands cover the mouth: their footprint (forearm to a little past the wrist) stays untinted
      const seg2 = (arm?: Arm): [Pt, Pt][] => {
        if (!arm?.via) return [];
        const dx = arm.to[0] - arm.via[0], dy = arm.to[1] - arm.via[1], n = Math.hypot(dx, dy) || 1;
        return [[arm.via, [arm.to[0] + (dx / n) * 0.035 * u, arm.to[1] + (dy / n) * 0.035 * u]]];
      };
      const hands = {segs: [...seg2(rArm), ...seg2(lArm)], r: 0.048 * u};
      paintGreenFace5(p, a, green, {cock: 3 * sway, hands});
      L.green = {K: Math.round(a.chin - a.headTop), head: a.head.map(Math.round), hands};
    }
    L.mouthAt = m.map(Math.round); L.hands = {r: rArm?.to.map(Math.round), rVia: rArm?.via?.map(Math.round), l: lArm?.to.map(Math.round), lVia: lArm?.via?.map(Math.round), u: Math.round(u)};
    const fr = z5Front(p, c, t, [SNOW], LOOK5A);
    return {...L, cup: fr.cup, snow: b.snow, snowFront: fr.snowFront, camZ: Math.round(c.z * 100) / 100};
  }};
};
