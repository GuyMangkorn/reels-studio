import {paintFigureAt} from '../../kit/figure-at';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit} from '../../kit/ycam';
import {dryPainter} from '../lift-world';
import {paintMirrorLobby, worker, workerDef} from '../lobby-crowd';
import {LOBBY_PAL} from '../set-lobby';
import {camLine, labelsAt, rangeOf, type ShotFn} from '../shots54';
import {CAM_WIDE} from './B02-SH01';

// B02-SH06 (boss-apply W5.2 easy, BOARD-R2): the B02-SH01 camera; the crowd at the three mirrors (places as B02-SH05), happy and silent.
// OWNER at (-0.35, 0, -0.40) facing (0.8, 0.6), arms crossed (P03), suspicious local 0-50 -> happy 51-90. Door L lamp 7 -> 6 at local 45.
const R = rangeOf('B02-SH06');
const PAIRS = [['woman-curly', -2.7], ['man-crop', -2.1], ['woman-long', -0.3], ['man-shaved', 0.3], ['man-buzz', 2.1], ['woman-tied', 2.7], ['woman-ponytail', -1.9], ['woman-pixie', 1.9]] as const;
export const shot: ShotFn = (f) => ({paper: LOBBY_PAL.wall, ...labelsAt(R.start + f), paint: (p) => {
  const c = camLine(CAM_WIDE[0], CAM_WIDE[1], f, 0, 90);
  const crowd = PAIRS.map(([id, x], i) => worker(id, [x, 0, i > 5 ? -2.2 : -2.4], [0, -1], 55301 + i, {face: 'happy'}));
  paintMirrorLobby(p, c, crowd, [f < 45 ? 7 : 6, 4]);
  const at: V3 = [-0.35, 0, -0.4], o = {at, facing: [0.8, 0.6] as [number, number], pose: 'P03' as const, face: f <= 50 ? 'suspicious' as const : 'happy' as const, faceState: {look: [0.9, -0.1] as [number, number]}, t: 0, seed: 55701, shadow: {op: 55}};
  // R1 FX54-12: at this three-quarter view P03 hid the far arm behind the torso. The far forearm now crosses the chest over the torso
  // (`over`) to a hand tucked at the near side, under the near forearm (painted after it), so both forearms read.
  const a = paintFigureAt(dryPainter(p), c, workerDef('man-elder'), o), u = camUnit(c, at);
  if (!a) return {real: paintFigureAt(p, c, workerDef('man-elder'), o)};
  const nearR = a.rShoulder[0] < a.lShoulder[0], N = nearR ? a.rShoulder : a.lShoulder, F = nearR ? a.lShoulder : a.rShoulder;
  const far = {to: [N[0] + (F[0] - N[0]) * 0.1, N[1] + 0.2 * u] as Pt, via: [F[0] + (F[0] - N[0]) * 0.15, F[1] + 0.27 * u] as Pt, exact: true, over: true};
  return {real: paintFigureAt(p, c, workerDef('man-elder'), {...o, fig: nearR ? {lArm: far} : {rArm: far}})};
}});
