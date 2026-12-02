// EDU-EP56-LONG C06-S02-SH04 [15256, 15331), SET02-A, Z6 lamp, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S02-SH04.md).
// Boss G12 (30 Nov 2026). L110: Jo pressed back against the rear glass (mark `J_REAR6`, 0.5 m behind J-STAND), kit P15 both palms out
// (open mittens showing the palm, thumbs toward his midline, as G05 C03-S03-SH03), scared, talking f4-70; a recoil at f4 (head pulls back,
// small hop of the shoulders). On the front glass the amphipods (`glassAmphsA`) skitter until f3, then at f4 every one turns its head to
// him at once and stops dead (cue -a). Dolly z 3.40 -> 3.55, inOutSine.
// Decision: he is already against the rear glass at f0 (the sheet's f0 state); a back-step inside 2.5 s would slide the planted feet.
import {mittenThumbSide} from '../../kit/hand-gestures';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {FLOOR_Y, logDisc, SET02} from '../bubble';
import {paintPosed56} from '../poses56';
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';
import {JO6, JO_LAMP6, kit6, talk6, z6Back, z6Front, Z6} from './C06-S01-SH03';
import {glassAmphsA} from './C06-S02-SH02';

const N = 75, TURN = 4;
export const J_REAR6: V3 = [-0.4, FLOOR_Y, -0.4];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.55, easeIO(local / (N - 1)))};
  const recoil = bump(local, TURN + 2, 4);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, z6Back(p, c, t));
    const g = camPoint(c, J_REAR6)!, u = camUnit(c, J_REAR6), base = poseFor('P15', JO6, g, u, 'front');
    const fig = {rArm: {...base.rArm!, open: mittenThumbSide('right', 'palm')}, lArm: {...base.lArm!, open: mittenThumbSide('left', 'palm')}, nod: [0, -0.05 * recoil] as [number, number]};
    paintPosed56(p, {c, def: JO6, at: J_REAR6}, kit6('P15', fig, {mouth: 'shout', open: 0.3 + talk6(local, 4, 70, 0.5)}), {face: 'scared', S: 57100, t, ...JO_LAMP6}, log);
    log({cup: z6Front(p, c)});
    const head = camPoint(c, [J_REAR6[0], J_REAR6[1] + 1.5, J_REAR6[2]])!;
    const n = glassAmphsA(p, c, t, {look: head, turn: seg(local, TURN - 1, TURN + 1, (x) => x), still: local >= TURN});
    return {...L, amphs: n, head: head.map(Math.round), camZ: Math.round(c.z * 100) / 100};
  }};
};
