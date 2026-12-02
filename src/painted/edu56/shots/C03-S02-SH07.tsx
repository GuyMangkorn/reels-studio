// EDU-EP56-LONG C03-S02-SH07 [6161, 6299), SET02-A, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH07.md).
// Boss G06 (30 Nov 2026). L048 "แล้วใครเป็นหัวหน้า" (f4-43) / L049 NARR "ไม่มี…" (f53-130): Jo at J-STAND (where SH05 landed him), P02
// hand under the chin, suspicious, eyes up-right toward the chain outside; f45-f53 the eyes come to the lens and the face settles
// neutral, held to the end. Feet planted, no body move. Push z 3.40 -> 3.30.
import {J_STAND, logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {joFace, joRim, LOOK_Z3A as LOOK_Z3, TINT_Z3, z3Water} from './C03-S02-SH01';

const N = 138;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.3, easeIO(local / (N - 1)))};
  const turn = seg(local, 45, 53), calm = local >= 49;
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t);
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, J_STAND);
    const id = calm ? 'neutral' : 'suspicious';
    figure56(p, c, {def: jo(JO_TEE.black), at: J_STAND, pose: 'P02', face: id, t, tint: TINT_Z3,
      fig: {nod: [0, 0.04 * (1 - turn)], face: joFace(id, [0.8 * (1 - turn), -0.35 * (1 - turn)], [local, 4, 43])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    return {...L, turn: Math.round(turn * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
