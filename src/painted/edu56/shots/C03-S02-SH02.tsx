// EDU-EP56-LONG C03-S02-SH02 [5505, 5623), SET02-A, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH02.md).
// Boss G06 (30 Nov 2026). L043 "นี่ปลา… หรือตู้ปลาเนี่ย": Jo at J-LEAN (SH01 helper: 0.3 m behind J-GLASS so the head clears the hatch on the push) leans in (f0-f4: head nods toward the glass, feet planted), P02
// hand under the chin, suspicious, side-eyeing the barreleye that hangs outside the glass on screen right of his face (0.15 m, facing
// him, eyes forward). The fish is kept from SH01 so the squint has a target. Push z 3.40 -> 3.20.
import {logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {paintBarreleye} from '../creatures-c0203';
import type {V3} from '../../kit/space';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {J_LEAN, joFace, joRim, LOOK_Z3A as LOOK_Z3, TINT_Z3, z3Water} from './C03-S02-SH01';
import {ZONES} from '../column';

const N = 118;
const FISH: V3 = [0.38, 0.24, 2.3];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.2, easeIO(local / (N - 1)))};
  const k = seg(local, 0, 4, easeOut), at = J_LEAN;
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t);
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, at);
    figure56(p, c, {def: jo(JO_TEE.black), at, pose: 'P02', face: 'suspicious', t, tint: TINT_Z3,
      fig: {nod: [0, -0.08 * k], face: joFace('suspicious', [0.9, -0.1], [local, 4, 113])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    const b = paintBarreleye(p, c, [FISH[0] + 0.01 * Math.sin(t * 1.3), FISH[1] + 0.01 * Math.sin(t * 0.9), FISH[2]], 0.15, {dir: -1, t});
    return {...L, fish: b && {snout: b.snout.map(Math.round), dome: b.dome.map(Math.round), px: b.px}, k: Math.round(k * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
