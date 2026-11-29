import type {Pt} from '../../kit/painter';
import {camUnit} from '../../kit/ycam';
import {paintFig, paintWatch, viewFor, type Fig} from '../lift-world';
import {sortFigs, watchTap, worker} from '../lobby-crowd';
import {CROWD, LOBBY_PAL, paintLobby} from '../set-lobby';
import {camLine, labelsAt, lens, rangeOf, type ShotFn} from '../shots54';

// B02-SH01 (boss-apply W5.2 easy, BOARD-R2): CAM-LOBBY-WIDE, the LF-LOBBY crowd turned three-quarter toward the doors (profile cards, so
// the watch tap reads; from behind the forearms hide), idle varied (M6), pendant glow off (M4), darker shaved hair (M5). Door lamps
// 7 -> 6 at local 70 and 4 -> 3 at local 110; all eight snap into the watch tap at local 126.
const R = rangeOf('B02-SH01');
export const CAM_WIDE = [lens(0.3, 1.6, 1.0, -3, 0, 820, 760), lens(0.28, 1.6, 0.8, -2, 0, 820, 760)] as const;
const crowd = (f: number): Fig[] => CROWD.map((m, i) => {
  const dx = m.at[0], side = dx < -1.2 ? 1 : dx < 0 ? -1 : dx < 1.2 ? 1 : -1;
  // profile to the lens (perpendicular to the view ray, a little away), turned toward the nearer door
  const vx = CAM_WIDE[0].x - dx, vz = CAM_WIDE[0].z - m.at[2], k = Math.hypot(vx, vz);
  const g = worker(m.id, m.at, [(side * vz - 0.3 * vx) / k, (-side * vx - 0.3 * vz) / k], 55300 + i * 7, {face: 'angry', faceState: {look: [0, -0.8]},
    pose: m.id === 'woman-curly' || m.id === 'man-buzz' ? 'P03' : 'P01', ...(m.id === 'woman-tied' ? {fig: {headPitch: 0.14}} : {})});
  return f < 126 ? g : {...g, pose: 'P01', ...watchTap(g)};
});
export const shot: ShotFn = (f) => ({paper: LOBBY_PAL.wall, ...labelsAt(R.start + f), paint: (p) => {
  const c = camLine(CAM_WIDE[0], CAM_WIDE[1], f, 0, 145);
  paintLobby(p, {cam: c, crowd: false, lit: [f < 70 ? 7 : 6, f < 110 ? 4 : 3], pendantGlow: false});
  for (const g of sortFigs(c, crowd(f))) {
    const a = paintFig(p, c, g);
    if (!a || f < 126) continue;
    // FX54-04: the D6 steel watch on the raised LEFT wrist, drawn 1.6x so it reads at phone size (forearm runs forward and up).
    const view = viewFor(c, g.at, g.facing), u = camUnit(c, g.at) * 1.6, sx = view === 'left' ? -1 : 1;
    const dir: Pt = [0.86 * sx, -0.5], wrist: Pt = [a.lHand[0] - dir[0] * 0.012 * u, a.lHand[1] - dir[1] * 0.012 * u];
    paintWatch(p, g.seed + 950, wrist, [wrist[0] - dir[0] * u, wrist[1] - dir[1] * u], u);
  }
}});
