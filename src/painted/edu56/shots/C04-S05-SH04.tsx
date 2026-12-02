// EDU-EP56-LONG C04-S05-SH04 [10177, 10350), SET02-A, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S05-SH04.md).
// Boss G09 (30 Nov 2026). L076: Jo at J-STAND, front. f0-50 his eyes are on the tiny cup (screen right, scale 0.5 from here on); f50-119
// the head lifts slowly (face shifts up on the head sphere, `headPitch` 0 -> -0.30) and the eyes go up and round the glass (right ->
// up -> up-left), while his RIGHT hand rises to his crown (kit `poseMix` P01 -> P04, f60-119), worried. f163-175 the gulp (peak f169, the
// accept frame): a head dip and back (`nod`), shoulders up a touch, mouth pressed flat, a sweat drop from f160 (cue -a at f163). The
// rising hand bows out to the screen left round the shoulder (not straight up the chest). Push z 3.40 -> 3.20.
import {camPoint, camUnit} from '../../kit/ycam';
import {J_STAND, logDisc, SET02} from '../bubble';
import {poseFor} from '../../kit/poses';
import {easeIO, mix, seg, type Pic56} from '../shots56';
import {JO4, r2, Z4} from './C04-S03-SH02';
import {armMove56, armRatio56, joAt, sinkBack, sinkFront} from './C04-S05-SH01';

const N = 173;
const LOOKS: [number, number][] = [[0.8, 0.15], [0.1, -0.85], [-0.6, -0.6]];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.2, easeIO(local / (N - 1)))};
  const up = seg(local, 50, 119), hand = seg(local, 60, 119);
  const l = up < 0.5 ? 0 : 1, u = up < 0.5 ? up * 2 : up * 2 - 1;
  const look: [number, number] = [mix(LOOKS[l][0], LOOKS[l + 1][0], u), mix(LOOKS[l][1], LOOKS[l + 1][1], u)];
  const gulp = Math.sin(Math.PI * seg(local, 163, 175, (x) => Math.min(1, Math.max(0, x))));
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, sinkBack(p, c, t, 0.35));
    const g = camPoint(c, J_STAND)!, un = camUnit(c, J_STAND), a0 = poseFor('P01', JO4, g, un, 'front'), a1 = poseFor('P04', JO4, g, un, 'front');
    // the RIGHT hand bows out round the shoulder to the screen left (AN12), one chain on Jo's bones (`armMove56`); the LEFT arm stays at rest
    const rArm = armMove56(c, J_STAND, 'r', a0.rArm!, a1.rArm!, hand, -0.12 * un), body = {lArm: a0.lArm};
    log({...armRatio56(c, J_STAND, rArm, 'r'), ...armRatio56(c, J_STAND, body.lArm, 'l')});
    joAt(p, c, {pose: 'P01', face: 'worried', t, faceState: {look, ...(local >= 160 ? {sweat: true} : {}), ...(gulp > 0.05 ? {mouth: 'flat' as const, open: 0} : {})},
      fig: {rArm, lArm: body.lArm, headPitch: -0.3 * up, nod: [0, 0.09 * gulp], rise: 0.015 * gulp, headCock: -4 * up}}, 56040, log);
    log({cup: sinkFront(p, c, 0.5)});
    return {...L, up: r2(up), hand: r2(hand), gulp: r2(gulp), camZ: r2(c.z)};
  }};
};
