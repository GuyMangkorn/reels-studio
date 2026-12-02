// EDU-EP56-LONG C03-S02-SH04 [5808, 5905), SET02-B, Z3, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C03-S02-SH04.md).
// Boss G06 (30 Nov 2026). L045 "เจ้าสายนี้ ยาวได้มากกว่าวาฬสีน้ำเงินอีก": the camera dollies back z 9.0 -> 12.0 and a dashed pale 25 m blue-whale
// outline (A4 `paintWhaleOutline`, picture-stage line) draws on from the snout over f58-f76, beside the chain. Whale and chain share one
// depth (z -8, 17-20 m from the lens) so the size comparison is honest: the chain (50 m) runs off both frame edges past both whale ends.
// Both sit behind the bubble (drawn before it): the chain above it (y 2.0, clear of the gauge box), the whale below the chain with its
// flipper above the caption band. Jo at J-LEAN in P02 (continuity into SH05), small.
import {logDisc, paintBubbleBack, paintBubbleFront, paintCup, SET02} from '../bubble';
import {figure56, jo, JO_TEE} from '../cast56';
import {ZONES} from '../column';
import {paintSiphonophore, paintWhaleOutline} from '../creatures-c0203';
import {easeIO, mix, type Pic56} from '../shots56';
import {J_LEAN as J_GLASS, joFace, joRim, LOOK_Z3, z3Water} from './C03-S02-SH01';

const N = 97, ZC = -8;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.B, z: mix(9, 12, easeIO(local / (N - 1)))};
  const draw = (local - 58) / 18;
  return {paper: ZONES.Z3.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    z3Water(p, c, t, {box: [[-10, -6, -16], [12, 6, 6]]});
    const s = paintSiphonophore(p, c, [24 + 0.15 * t, 2.0, ZC], {t, length: 50});
    const w = draw > 0 ? paintWhaleOutline(p, c, [2.4, -0.9, ZC], {draw}) : null;
    logDisc(log, paintBubbleBack(p, c, LOOK_Z3));
    joRim(p, c, J_GLASS);
    figure56(p, c, {def: jo(JO_TEE.black), at: J_GLASS, pose: 'P02', face: 'surprised', t, tint: {to: '#0b1024', u: 0.35},
      fig: {face: joFace('surprised', [0.5, 0.2])}}, 57010, log);
    paintBubbleFront(p, c, LOOK_Z3); paintCup(p, c, [0, 0, 0], 1, 56300, 0.6, t);
    return {...L, chain: {head: s.head?.map(Math.round) ?? 'off', parts: s.parts}, whale: w && {snout: w.snout.map(Math.round), fluke: w.fluke.map(Math.round)},
      draw: Math.round(Math.max(0, Math.min(1, draw)) * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
