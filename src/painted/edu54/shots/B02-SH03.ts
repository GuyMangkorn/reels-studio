import {NEWBIE_AT, paintNeighbours, paintNewbie} from '../newbie';
import {LOBBY_PAL, paintLobby} from '../set-lobby';
import {camLine, labelsAt, lens, mixV, rangeOf, seg, type ShotFn} from '../shots54';

// B02-SH03 (boss-apply W5.2 easy, BOARD-R2): CAM-NEWBIE. RIGHT hand shoots up local 51-55 (`new: raise-hand`, the board's fallback: P07
// keeps the hand beside the head, not the highest thing), hop 0.04 m local 51-58, the two neighbours' heads turn local 55-65.
const R = rangeOf('B02-SH03');
export const NEWBIE_CAM = [lens(2.3, 1.5, 1.4, -20, 2, 1000, 880), lens(2.2, 1.5, 1.15, -26, 2, 1000, 880)] as const;
export const shot: ShotFn = (f) => ({paper: LOBBY_PAL.wall, ...labelsAt(R.start + f), paint: (p) => {
  const c = camLine(NEWBIE_CAM[0], NEWBIE_CAM[1], f, 0, 75), up = seg(f, 51, 55), hop = f > 51 && f < 58 ? 0.04 * Math.sin((Math.PI * (f - 51)) / 7) : 0;
  paintLobby(p, {cam: c, crowd: false, pendantGlow: false});
  paintNeighbours(p, c, seg(f, 55, 65));
  const [x, , z] = NEWBIE_AT;
  return {real: paintNewbie(p, c, {faceState: {look: [-0.5, 0]}, rH: mixV([x - 0.25, 0.7, z + 0.05], [x - 0.36, 2.05, z], up), ...(up > 0.5 ? {rOpen: {ang: -1.7, side: 1 as const}} : {})}, hop)};
}});
