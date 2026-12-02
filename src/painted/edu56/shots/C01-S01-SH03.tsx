// EDU-EP56-LONG C01-S01-SH03 [114, 162), SET01-C, Z0, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S01-SH03.md). Boss G01,
// 30 Nov 2026. Approved look LF56-01 (follow the frame): Jo at the rail, LEFT fist gripping it, RIGHT open palm thrown out beside his face,
// screaming. Pose `openReach56` (A1): k 0 both fists on the rail (f0) -> 1 the approved frame by f7 (lunge on f6). Camera: dolly z -1.20 ->
// -1.35 over f0-47 in-out (the approved frame is the end position, SET01_C). Mouth: opening f0 (0.35) -> full scream f6 -> closes a little
// by f42 (0.6). Order as LF56-01: boat back, figure, rail, the rail fists over it, near foreground.
// Action line: JO screams at the falling phone: weight on both feet against the rail, LEFT hand grips the rail top at 1.0 m, RIGHT arm
// thrown out with the open palm beside his face, looks down past the lens at the water.
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {camPoint, camUnit} from '../../kit/ycam';
import {armBones} from '../../kit/cast';
import type {Pt} from '../../kit/painter';
import {jo, lens56} from '../cast56';
import {openReach56, paintPosed56, type Place56} from '../poses56';
import {BOAT, JO_RAIL, paintBoatBack, paintBoatFore, paintBoatRail, SET01_C} from '../set-boat';

export const shot = (local: number): Pic56 => ({paper: BOAT.sky0, paint: (p) => {
  const c = lens56(SET01_C.x, SET01_C.y, mix(-1.2, -1.35, seg(local, 0, 47, easeIO)), 180);
  const pl: Place56 = {c, def: jo(), at: JO_RAIL};
  const railY = camPoint(c, [JO_RAIL[0], 1.0, 0])![1];
  const k = seg(local, 0, 7, easeOut);
  const open = local < 6 ? mix(0.35, 1, seg(local, 0, 6, easeOut)) : mix(1, 0.6, seg(local, 30, 42, easeIO));
  const posed = openReach56(pl, {k, railY});
  const log: Record<string, unknown> = {};
  // fix R1 F14: the rail-gripping elbows are lifted out to the sides so the short sleeve ends at the elbow and a skin forearm shows above the rail
  const u = camUnit(c, JO_RAIL), [b1, b2] = armBones(jo()), a = posed.arms;
  const lift = (sh: Pt, side: 1 | -1): Pt => [sh[0] + side * 0.21 * u, sh[1] + 0.1 * u];
  const lVia = lift(a.l!.sh, 1), rUp = lift(a.r!.sh, -1), r0 = posed.fig!.rArm!;
  const rVia: Pt = [mix(rUp[0], r0.via![0], k), mix(rUp[1], r0.via![1], k)];
  const lArm = {...posed.fig!.lArm!, via: lVia}, rArm = {...r0, via: rVia};
  posed.fig = {...posed.fig, lArm, rArm};
  const ratio = (sh: Pt, via: Pt, to: Pt) => [Math.hypot(via[0] - sh[0], via[1] - sh[1]) / (b1 * u), Math.hypot(to[0] - via[0], to[1] - via[1]) / (b2 * u)].map((v) => Math.round(v * 100));
  log.bonePctR = ratio(a.r!.sh, rVia, rArm.to as Pt); log.bonePctL = ratio(a.l!.sh, lVia, lArm.to as Pt);
  paintBoatBack(p, c);
  paintPosed56(p, pl, {...posed, faceState: {...posed.faceState, open}}, {face: 'terrified', S: 57010, tint: {to: '#ffd08a', u: 0.06}}, (o) => Object.assign(log, o));
  paintBoatRail(p, c);
  posed.over?.(p);
  paintBoatFore(p);
  return {...log, k: Math.round(k * 100), open: Math.round(open * 100), railY: Math.round(railY)};
}});
