import {ell, hardFill, inkLine} from '../kit/draw';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintFig, type Fig} from './lift-world';
import {floorShadow, paintCrowd, worker} from './lobby-crowd';

// EDU-EP54-SHORT NEWBIE (`man-spiky`, `new: psych-book`) and his two neighbours: B02-SH03 and B02-SH04 (boss-apply, W5.2 easy).
export const NEWBIE_AT: V3 = [1.5, 0, -0.7];
export const NEIGHBOURS = (turn: number): Fig[] => [
  worker('woman-long', [-0.3, 0, -1.6], [0.1, -1], 55811, {face: 'neutral', fig: {headYaw: 1.1 * turn}}),
  worker('man-crop', [2.2, 0, -1.5], [-0.1, -1], 55812, {face: 'neutral', fig: {headYaw: -1.1 * turn}}),
];
export const paintNeighbours = (p: Painter, c: YCam, turn: number) => { paintCrowd(p, c, NEIGHBOURS(turn)); };

/** The psychology book (a brain drawing, no text), upright at world centre `at`, facing the lens. */
const paintBook = (p: Painter, c: YCam, at: V3) => {
  const q = camPoint(c, at);
  if (!q) return;
  const u = camUnit(c, at), w = 0.09 * u, h = 0.12 * u;
  const cover: Pt[] = [[q[0] - w, q[1] - h], [q[0] + w, q[1] - h], [q[0] + w, q[1] + h], [q[0] - w, q[1] + h]];
  hardFill(p, 55820, '#2f6f8f', cover);
  hardFill(p, 55821, '#f4efe0', [[q[0] + w, q[1] - h + 0.01 * u], [q[0] + w + 0.022 * u, q[1] - h + 0.025 * u], [q[0] + w + 0.022 * u, q[1] + h], [q[0] + w, q[1] + h]]);
  const brain = ell(q[0], q[1] - 0.02 * u, 0.065 * u, 0.052 * u, 18);
  hardFill(p, 55822, '#f2a7b0', brain);
  inkLine(p, 55823, brain, {weight: 1.1});
  inkLine(p, 55824, [[q[0], q[1] - 0.07 * u], [q[0] - 0.008 * u, q[1] - 0.02 * u], [q[0] + 0.006 * u, q[1] + 0.03 * u]], {closed: false, weight: 0.9});
  for (const [i, dx] of [-0.035, 0.032].entries()) inkLine(p, 55825 + i, [[q[0] + (dx - 0.02) * u, q[1] - 0.035 * u], [q[0] + dx * u, q[1] - 0.012 * u], [q[0] + (dx + 0.016) * u, q[1] - 0.04 * u]], {closed: false, weight: 0.9});
  inkLine(p, 55828, cover, {weight: 1.4, curve: 0});
};

/** NEWBIE facing the lens with the book under his LEFT arm; `extra` sets the RIGHT arm and face; `hop` m above the floor. */
export const paintNewbie = (p: Painter, c: YCam, extra: Partial<Fig>, hop = 0) => {
  const at: V3 = [NEWBIE_AT[0], hop, NEWBIE_AT[2]];
  floorShadow(p, c, 55830, NEWBIE_AT, 0.3);
  const fig: Fig = {...worker('man-spiky', at, [0, 1], 55831), shadow: 0, face: 'happy', lH: [at[0] + 0.26, 0.8 + hop, at[2] + 0.14], ...extra};
  const a = paintFig(p, c, fig);
  paintBook(p, c, [at[0] + 0.23, 0.9 + hop, at[2] + 0.16]);
  return a;
};
