import {paintPopMirror} from '../lobby-crowd';
import {NEWBIE_AT, paintNeighbours, paintNewbie} from '../newbie';
import {LOBBY_PAL, paintLobby} from '../set-lobby';
import {camLine, labelsAt, lens, mixV, rangeOf, seg, talkOpen, type ShotFn} from '../shots54';
import {NEWBIE_CAM} from './B02-SH03';

// B02-SH04 (boss-apply W5.2 easy, BOARD-R2): NEWBIE points at the wall (`new: point-wall`, RIGHT arm out, local 0-5); truck CAM-NEWBIE ->
// wall local 0-40; mirrors pop (0 -> 1.08 -> 1 over 6 frames) centre local 8, left 23, right 27.
const R = rangeOf('B02-SH04');
const END = lens(1.1, 1.5, 1.1, -18, 2, 640, 880);
const pop = (f: number, at: number) => (f < at ? 0 : f < at + 4 ? (1.08 * (f - at + 1)) / 4 : f < at + 6 ? 1.08 - 0.04 * (f - at - 3) : 1);
export const shot: ShotFn = (f) => ({paper: LOBBY_PAL.wall, ...labelsAt(R.start + f), paint: (p) => {
  const c = camLine(NEWBIE_CAM[1], END, f, 0, 40), point = seg(f, 0, 5);
  paintLobby(p, {cam: c, crowd: false, pendantGlow: false});
  for (const [k, at] of [[1, 8], [0, 23], [2, 27]] as const) paintPopMirror(p, c, k, pop(f, at), Math.max(0, 1 - Math.abs(f - at - 5) / 7));
  paintNeighbours(p, c, 1 - seg(f, 4, 14));
  const [x, , z] = NEWBIE_AT;
  return {real: paintNewbie(p, c, {faceState: {look: [-1, -0.1], open: talkOpen(f, [[3, 44]])}, rH: mixV([x - 0.36, 2.05, z], [x - 0.72, 1.24, z - 0.22], point), ...(point < 0.5 ? {rOpen: {ang: -1.7, side: 1 as const}} : {})})};
}});
