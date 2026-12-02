// EDU-EP56-LONG C05-S02-SH05 [12145, 12372), SET02-A, Z5 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S02-SH05.md).
// Boss G10 (30 Nov 2026). L090 / L091: Jo at J-CUP in right profile to the tiny cup (upper right in A), cheerful-lonely, playing "I spy" with
// it: his RIGHT (near) arm raises one finger beside his face (f0-10), elbow down by the ribs, forearm up, a pointing mitten with the index
// finger up (A1 `paintPointHand56`); LEFT arm at rest. Happy, talking f4-163; at f173 the narrator answers ("ความมืด") and over f195-205 his
// face settles to neutral and the finger sinks a little; hold on the black outside. Snow drifts (field `A`). Push z 3.40 -> 3.30, inOutSine.
// Value nearest the sheet: kit P27 (count_fingers) shows an open palm plus a counting hand, which at this size read as a hand at the chest,
// not "one finger up" (v1 sheet), so the raised finger is built here on the same profile figure.
import {armBones, type Arm} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import {camUnit} from '../../kit/ycam';
import {J_CUP, logDisc, SET02} from '../bubble';
import {shoulder56} from '../cast56';
import {SNOW_FIELD} from '../creatures-c0506';
import {paintPointHand56, paintPosed56} from '../poses56';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO5, JO_LAMP5, kitPose56, LOOK5A, talkOpen56, Z5, z5Back, z5Front, type Snow5} from './C05-S01-SH02';

const N = 227;
const SNOW: Snow5 = {field: SNOW_FIELD.A, n: 160, S: 61200};
const at2 = (o: Pt, len: number, deg: number): Pt => [o[0] + len * Math.cos((deg * Math.PI) / 180), o[1] + len * Math.sin((deg * Math.PI) / 180)];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  const flat = seg(local, 195, 205), open = talkOpen56(local, 4, 163), raise = seg(local, 0, 10) * (1 - 0.15 * flat);
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    const b = z5Back(p, c, t, [SNOW], LOOK5A);
    logDisc(log, b.disc);
    // RIGHT arm (near, profile right): upper arm down and a little forward (95 -> 55 deg from screen +x), forearm from hanging (90) to up and
    // forward (-85); lengths are the cast's bones at this depth (AN04), so the ratio is 1 by construction (logged).
    const u = camUnit(c, J_CUP), [b1, b2] = armBones(JO5), sh = shoulder56(c, JO5, J_CUP, 'r', 'right');
    const via = at2(sh, b1 * u, mix(95, 55, raise)), to = at2(via, b2 * u * 0.92, mix(90, -85, raise));
    const rArm: Arm = {to, via, exact: true, noHand: raise > 0.5, fist: raise > 0.5 ? undefined : mittenThumbSide('right', 'back')};
    const ang = Math.atan2(to[1] - via[1], to[0] - via[0]);
    const face = flat < 0.5 ? {brow: 'up' as const, eyes: 'dot' as const, mouth: open > 0 ? 'talk' as const : 'smile' as const, open} : {mouth: 'flat' as const};
    paintPosed56(p, {c, def: JO5, at: J_CUP}, {...kitPose56('P01', 'right', {rArm, nod: [0, 0.02 - 0.05 * flat]}, face),
      held: raise > 0.5 ? (q, _p, _a, uu) => { L.tip = paintPointHand56(q, 57090, to, ang, uu * 1.05, mittenThumbSide('right', 'back'), JO5.head.skin).tip.map(Math.round); } : undefined,
      marks: {rHand: to}}, {face: flat < 0.5 ? 'happy' : 'neutral', S: 56090, t, tint: JO_LAMP5.tint, shadow: JO_LAMP5.shadow}, log);
    const fr = z5Front(p, c, t, [SNOW], LOOK5A);
    return {...L, armR: {sh: sh.map(Math.round), via: via.map(Math.round), to: to.map(Math.round), bonePx: [Math.round(b1 * u), Math.round(b2 * u)]}, cup: fr.cup, flat: Math.round(flat * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
