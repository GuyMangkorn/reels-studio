import type {CastDef} from '../../kit/cast';
import {hardFill, inkLine} from '../../kit/draw';
import {glassCues} from '../../kit/mirror-plane';
import {tintPainter, type Painter, type Pt} from '../../kit/painter';
import type {PersonId} from '../../kit/people';
import {PEOPLE} from '../../kit/people';
import type {V3} from '../../kit/space';
import {camDepth, camPoint, camUnit, type YCam} from '../../kit/ycam';
import {paintFig, paintWatch, type Fig} from '../lift-world';
import {LOBBY_MIRRORS, LOBBY_PAL, paintLobby} from '../set-lobby';
import {labelsAt, lens, mix, mixV, rangeOf, seg, type ShotFn} from '../shots54';

// B02-SH05 (Boss R1 FX54-14, EDU-EP54-BOARD-R3 CAM-MIRROR-POV; absorbs FX54-03). The mirror's point of view: the camera stands behind each
// lobby mirror (z -4.60, eye 1.50, yaw 180, f 1800, hy 740) and slides x -2.40 (hold 0-51) -> 0 (52-63, hold to 99) -> 2.40 (100-110, hold),
// looking out at the pair in front of the glass, framed by the brass frame. Direct view (front cards, not mirrored), figures through the
// cool glass tint; the room behind them is floor, ceiling and the paper wall only (`props: false`: no desk, plant, bell or pendants).
// (1) woman-curly P04 hair pat + man-crop `new: tie` (both mittens on the knot); (2) woman-long and man-shaved side-eye; (3) man-buzz glares
// at the watch on his LEFT forearm across the waist, local 118-126 the arm drops to his side and he smiles; woman-tied idle.
const R = rangeOf('B02-SH05');
const camX = (f: number) => (f <= 51 ? -2.4 : f <= 63 ? mix(-2.4, 0, seg(f, 52, 63)) : f <= 99 ? 0 : f <= 110 ? mix(0, 2.4, seg(f, 100, 110)) : 2.4);
const person = (id: PersonId, x: number, seed: number, extra: Partial<Fig> = {}): Fig => ({def: PEOPLE[id] as CastDef, at: [x, 0, -2.4], facing: [0, -1], seed, shadow: 45, ...extra});
const CROP = 55302, BUZZ = 55305;
const figsAt = (f: number): Fig[] => {
  const drop = seg(f, 118, 126);
  const buzzL: V3 = mixV([2.17, 1.05, -2.62], [1.9, 0.82, -2.42], drop);
  return [
    person('woman-curly', -2.7, 55301, {face: 'happy', pose: 'P04', faceState: {look: [0, 0]}}),
    person('man-crop', -2.1, CROP, {face: 'neutral', rH: [-2.13, 1.24, -2.56], lH: [-2.07, 1.26, -2.56], faceState: {look: [0, 0]}}),
    person('woman-long', -0.3, 55303, {face: 'suspicious', faceState: {look: [-0.95, 0]}}),
    person('man-shaved', 0.3, 55304, {face: 'suspicious', faceState: {look: [0.95, 0]}}),
    person('man-buzz', 2.1, BUZZ, {face: f < 118 ? 'angry' : 'happy', faceState: {look: f < 118 ? [0.3, 0.8] : [0, 0]}, ...(drop < 0.999 ? {lH: buzzL} : {})}), // after the drop: the rig's hanging P01 arm
    person('woman-tied', 2.7, 55306, {face: 'neutral'}),
  ];
};
/** Screen rectangle of a mirror's glass (pitch 0: axis-aligned), grown by `g` metres: [bl, br, tr, tl]. */
const rect = (c: YCam, m: (typeof LOBBY_MIRRORS)[number], g = 0): Pt[] | null => {
  const a = camPoint(c, [m.x0 - g, m.y0 - g, m.z]), b = camPoint(c, [m.x1 + g, m.y1 + g, m.z]);
  if (!a || !b) return null;
  const xl = Math.min(a[0], b[0]), xr = Math.max(a[0], b[0]), yt = Math.min(a[1], b[1]), yb = Math.max(a[1], b[1]);
  return [[xl, yb], [xr, yb], [xr, yt], [xl, yt]];
};
const box = (p: Painter, s: number, col: string, x0: number, y0: number, x1: number, y1: number) => { if (x1 > x0 && y1 > y0) hardFill(p, s, col, [[x0, y1], [x1, y1], [x1, y0], [x0, y0]]); };
/** `new: tie` on man-crop: dark red strip 0.06 m wide from 1.20 m (just under the knot hands) to 0.95 m, small point at the bottom. */
const paintTie = (p: Painter, c: YCam, x: number, z: number) => {
  const t = camPoint(c, [x, 1.2, z]), b = camPoint(c, [x, 0.95, z]);
  if (!t || !b) return;
  const w = 0.03 * camUnit(c, [x, 1.1, z]), tip: Pt = [b[0], b[1] + w * 1.2];
  const pts: Pt[] = [[t[0] - w * 0.8, t[1]], [t[0] + w * 0.8, t[1]], [b[0] + w, b[1]], tip, [b[0] - w, b[1]]];
  hardFill(p, 55960, '#8a2f34', pts);
  inkLine(p, 55961, pts, {weight: 1.1, curve: 0, color: '#4a1c1f'});
};
export const shot: ShotFn = (f) => ({paper: LOBBY_PAL.wall, ...labelsAt(R.start + f), paint: (p) => {
  const c = lens(camX(f), 1.5, -4.6, 180, 0, 1800, 740), figs = figsAt(f), drop = seg(f, 118, 126);
  paintLobby(p, {cam: c, crowd: false, wall: false, pendantGlow: false, props: false});
  const cool = tintPainter(p, '#d6e6f2', 0.1, {brush: true});
  [...figs].sort((a, b) => camDepth(c, b.at) - camDepth(c, a.at)).forEach((g) => {
    const a = paintFig(cool, c, g);
    if (!a) return;
    if (g.seed === CROP) paintTie(cool, c, -2.1 + 0.0, -2.52);
    if (g.seed === BUZZ) {
      const u = camUnit(c, g.at), e: Pt = drop < 0.5 ? [a.lHand[0] + 0.2 * u, a.lHand[1] + 0.06 * u] : [a.lHand[0], a.lHand[1] - 0.25 * u];
      paintWatch(cool, 55950, a.lHand, e, u);
    }
  });
  // the wall back round the windows (screen-space complement), then the brass frames and the glass cues
  const wins = LOBBY_MIRRORS.map((m) => rect(c, m)).filter((q): q is Pt[] => !!q && q[1][0] > 0 && q[0][0] < 1080).sort((a, b) => a[0][0] - b[0][0]);
  const W = LOBBY_PAL.wall, yt = wins[0]?.[2][1] ?? 1920, yb = wins[0]?.[0][1] ?? 0;
  if (!wins.length) box(p, 1, W, -10, -10, 1090, 1930);
  else {
    box(p, 2, W, -10, -10, 1090, yt);
    box(p, 3, W, -10, yb, 1090, 1930);
    let x = -10;
    wins.forEach((q, k) => { box(p, 4 + k, W, x, yt, q[0][0], yb); x = q[1][0]; });
    box(p, 9, W, x, yt, 1090, yb);
  }
  LOBBY_MIRRORS.forEach((m, k) => {
    const o = rect(c, m, 0.03), i = rect(c, m);
    if (!o || !i) return;
    const [ox0, oy0, ox1, oy1, ix0, iy0, ix1, iy1] = [o[0][0], o[2][1], o[1][0], o[0][1], i[0][0], i[2][1], i[1][0], i[0][1]];
    box(p, 20 + k * 4, LOBBY_PAL.brass, ox0, oy0, ox1, iy0);
    box(p, 21 + k * 4, LOBBY_PAL.brass, ox0, iy1, ox1, oy1);
    box(p, 22 + k * 4, LOBBY_PAL.brass, ox0, iy0, ix0, iy1);
    box(p, 23 + k * 4, LOBBY_PAL.brass, ix1, iy0, ox1, iy1);
    if (i[1][0] > 0 && i[0][0] < 1080) glassCues(p, i, {tint: '#d6e6f2', seed: 55900 + k * 20, streaks: [[0.06, 0.05, 0.05, 90]]});
  });
}});
