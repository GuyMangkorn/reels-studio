// EDU-EP56-LONG C04-S05-SH03 [9984, 10177), SET02-D, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S05-SH03.md).
// Boss G09 (30 Nov 2026). L075: push 0.45 -> 0.35 m on the shot-glass cup (scale 0.5, the SH02 end state: foot on its point, the word a
// smeared blue smudge, `paintWordSmudged` k 1). Jo behind the glass at J-STAND facing it, suspicious; f20-80 he bends his knees and
// lowers himself to peer at the cup (kit `poseMix` P01 -> P35 crouch_hide at 0.55: hips drop, hands slide onto the thighs; the head stays
// up, nod 0), which also keeps his face inside the frame at this push; the squint tightens and the head cocks toward the cup (f60-178:
// squint 0.3 -> 1.2, eyes half, look at the cup, head cock 0 -> 6 deg). Softer behind the glass (tint 0.4) as SH02.
import {poseMix} from '../../kit/poses';
import {camPoint, camUnit} from '../../kit/ycam';
import {camK, J_CUP, logDisc, paintBubbleFront} from '../bubble';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO4, LOOK4, r2, Z4} from './C04-S03-SH02';
import {armRatio56, joAt, sinkBack} from './C04-S05-SH01';
import {cupCentre, paintCupD} from './C04-S05-SH02';

const N = 193;

export const shot = (local: number): Pic56 => {
  const t = local / 30, dist = mix(0.8, 0.65, easeIO(local / (N - 1))), c = camK(dist);
  const peer = seg(local, 60, 178), bend = 1;
  const sway = 0.005 * Math.sin(t * 1.7), bob = 0.006 * Math.sin(t * 2.3 + 1);
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, sinkBack(p, c, t, 0.35, 100));
    const g = camPoint(c, J_CUP)!, u = camUnit(c, J_CUP), body = poseMix('P01', 'P35', 0.55 * bend, JO4, g, u, 'front');
    log({...armRatio56(c, J_CUP, body.rArm, 'r', {crouch: body.crouch}), ...armRatio56(c, J_CUP, body.lArm, 'l', {crouch: body.crouch})});
    joAt(p, c, {at: J_CUP, pose: 'P01', face: 'suspicious', t, tint: {to: '#2a1a10', u: 0.15}, faceState: {look: [0.6, 0.45], squint: mix(0.3, 1.2, peer), eyes: 'half'},
      fig: {crouch: body.crouch, rArm: body.rArm, lArm: body.lArm, nod: [0, 0], headCock: 6 * peer}}, 56040, log);
    paintBubbleFront(p, c, {...LOOK4, sheenFrom: 345, sheenTo: 375});
    const cup = paintCupD(p, c, cupCentre(0.5, sway, bob), 0.5, 1);
    return {...L, cupTop: cup.top.map(Math.round), cupBot: cup.bot.map(Math.round), cupH: Math.round(cup.h), gap: cup.gap, peer: r2(peer), bend: r2(bend), dist: r2(dist)};
  }};
};
