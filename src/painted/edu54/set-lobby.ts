import {hardFill, inkLine, washAt, ell} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import type {Painter, Pt} from '../kit/painter';
import {PEOPLE, type PersonId} from '../kit/people';
import type {AnyPoseId} from '../kit/poses';
import type {V3} from '../kit/space';
import {camDist, camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';

// EDU-EP54-SHORT SET-LOBBY, the tale (Film W3.1 look pass, 29 Nov 2026; EDU-EP54-BRIEF-R1 "SET-LOBBY (Oᵇ, tale)"). Look-defining prototype
// in its production owner module; Boss hardens it at W5.2. Space Oᵇ: origin on the lobby floor 3.0 m in front of the lift wall, centred
// between the two doors; +x right, +y up, +z toward the lens. Lift wall at z -3.0, ceiling 3.4. Storybook: honey and cream, no year, city,
// skyline, hats or period suits (research framing limits 1-3). The blank wall panels at x 0 and +-2.4 are where the mirrors appear at L08
// (F002: mirrors on the lobby walls, never inside a car).

export type LobbyPal = {wall: string; wallLow: string; floor: string; floorHi: string; ceil: string; brass: string; door: string; panel: string;
  lampOff: string; lampOn: string; glow: number; desk: string; plant: string; vignette: string};
export const LOBBY_PAL: LobbyPal = {wall: '#e2bf7e', wallLow: '#c99f5f', floor: '#efe2c6', floorHi: '#f8efdc', ceil: '#f2e3c2', brass: '#b8893a',
  door: '#cdb27c', panel: '#ecd29c', lampOff: '#8c7650', lampOn: '#ffd56a', glow: 70, desk: '#9a6a3a', plant: '#6f8f4e', vignette: '#7a5530'};
/** TH-LOBBY-C: warmer honey, lamps brighter. */
export const LOBBY_PAL_WARM: LobbyPal = {...LOBBY_PAL, wall: '#e6b263', wallLow: '#c98f45', floor: '#f1dcb2', ceil: '#f5dcae', lampOn: '#fff0a8', glow: 130};

const LW = -3.0, H = 3.4;
type Ctx = {p: Painter; c: YCam; S: number; draft: boolean; pal: LobbyPal};
const fill = (x: Ctx, s: number, col: string, pts: V3[]) => { const q = camPoly(x.c, pts); if (q.length >= 3) hardFill(x.p, x.S + s, col, q); };
const soft = (x: Ctx, s: number, col: string, op: number, pts: V3[]) => { const q = camPoly(x.c, pts); if (q.length >= 3) washAt(x.p, x.S + s, col, op, q, 0.3, 0.4); };
const zq = (Z: number, x0: number, x1: number, y0: number, y1: number): V3[] => [[x0, y0, Z], [x1, y0, Z], [x1, y1, Z], [x0, y1, Z]];
const yq = (Y: number, x0: number, x1: number, z0: number, z1: number): V3[] => [[x0, Y, z0], [x1, Y, z0], [x1, Y, z1], [x0, Y, z1]];

/** The tale's crowd (BRIEF-R1 cast: eight kit people in their own modern-neutral outfits), places in Oᵇ and poses. Fix round 1 (F5): all
 *  arms down (P01); at r1, P03 seen from the back drew a forearm and hand across two workers' backs. woman-ponytail and woman-tied moved
 *  in from x -2.3 / +2.3 (outside CAM-LOBBY-WIDE at r1: six of eight visible). */
export const CROWD: {id: PersonId; at: V3; pose: AnyPoseId}[] = [
  {id: 'woman-ponytail', at: [-0.95, 0, -1.2], pose: 'P01'}, {id: 'man-crop', at: [-1.5, 0, -2.2], pose: 'P01'},
  {id: 'woman-curly', at: [-0.8, 0, -1.6], pose: 'P01'}, {id: 'man-shaved', at: [0.15, 0, -2.0], pose: 'P01'},
  {id: 'woman-long', at: [0.9, 0, -1.5], pose: 'P01'}, {id: 'man-buzz', at: [1.6, 0, -2.25], pose: 'P01'},
  {id: 'woman-tied', at: [1.1, 0, -1.3], pose: 'P01'}, {id: 'woman-pixie', at: [-0.2, 0, -0.9], pose: 'P01'},
];

export type LobbyLook = {cam: YCam; pal?: LobbyPal; draft?: boolean; vignette?: boolean; seed?: number; lit?: [number, number];
  /** Boss W5.2: false = no crowd (the shot paints its own figures); `wall: false` leaves out the lift wall, its panels and doors (the
   *  reflected pass of the lobby mirrors, whose camera stands behind that wall). Absent = the look frames as approved. */
  crowd?: false; wall?: boolean;
  /** R1 FX54-14 (BOARD-R3): false leaves out the reception desk, its plant and bell, and both pendant lamps (B02-SH05 mirror POV). */
  props?: false;
  /** Boss W5.2 easy (viewer note M4): false = the pendants keep their shades but no glow disc (they read as stray circles in the top corners). */
  pendantGlow?: false};
/** The lobby's three mirrors (F002, appear at L08) on the lift-wall panels x 0 and +-2.4: glass 0.90 x 1.60 (Boss W5.2). */
export const LOBBY_MIRRORS = [-2.4, 0, 2.4].map((px) => ({z: LW + 0.005, x0: px - 0.45, x1: px + 0.45, y0: 0.6, y1: 2.2}));
export const LOBBY_LW = LW;

export const paintLobby = (p: Painter, o: LobbyLook) => {
  const pal = o.pal ?? LOBBY_PAL, x: Ctx = {p, c: o.cam, S: (o.seed ?? 0) + 55000, draft: !!o.draft, pal};
  // shell: ceiling, floor, lift wall with a darker dado, side walls
  fill(x, 1, pal.ceil, yq(H, -8, 8, LW, 6));
  fill(x, 2, pal.floor, yq(0, -8, 8, LW, 6));
  if (!x.draft) for (let i = -6; i <= 6; i++) fill(x, 3 + i + 6, '#e3d2b0', yq(0.001, i * 1.2 - 0.006, i * 1.2 + 0.006, LW, 6));
  if (!x.draft) for (let k = 0; k < 6; k++) fill(x, 20 + k, '#e3d2b0', yq(0.001, -8, 8, LW + 1.2 * (k + 1) - 0.006, LW + 1.2 * (k + 1) + 0.006));
  if (o.wall !== false) {
  fill(x, 30, pal.wall, zq(LW, -8, 8, 0, H));
  fill(x, 31, pal.wallLow, zq(LW + 0.001, -8, 8, 0, 0.9));
  fill(x, 32, pal.brass, zq(LW + 0.002, -8, 8, 0.88, 0.92));
  fill(x, 33, pal.brass, zq(LW + 0.002, -8, 8, H - 0.12, H - 0.08));
  // blank panels (mirror places at L08)
  [-2.4, 0, 2.4].forEach((px, i) => {
    fill(x, 40 + i * 3, pal.brass, zq(LW + 0.003, px - 0.48, px + 0.48, 0.56, 2.24));
    fill(x, 41 + i * 3, pal.panel, zq(LW + 0.004, px - 0.45, px + 0.45, 0.6, 2.2));
  });
  // two lift doors with brass frames and the lamp rows (10 lamps, one lit: the slow crawl)
  const lit = o.lit ?? [7, 4];
  [-1.2, 1.2].forEach((dx, i) => {
    fill(x, 60 + i * 40, pal.brass, zq(LW + 0.003, dx - 0.58, dx + 0.58, 0, 2.28));
    fill(x, 61 + i * 40, pal.door, zq(LW + 0.004, dx - 0.5, dx + 0.5, 0, 2.2));
    fill(x, 62 + i * 40, pal.brass, zq(LW + 0.005, dx - 0.006, dx + 0.006, 0, 2.2));
    if (!x.draft) for (const s of [-0.3, 0.3]) soft(x, 63 + i * 40 + (s > 0 ? 1 : 0), '#f2dcaa', 70, zq(LW + 0.005, dx + s - 0.05, dx + s + 0.05, 0.2, 2.0));
    fill(x, 66 + i * 40, '#5b4630', zq(LW + 0.004, dx - 0.55, dx + 0.55, 2.43, 2.67));
    for (let k = 0; k < 10; k++) {
      const lx = dx - 0.45 + k * 0.1, on = k + 1 === lit[i], c = camPoint(o.cam, [lx, 2.55, LW + 0.006]);
      if (!c) continue;
      const r = camUnit(o.cam, [lx, 2.55, LW]) * 0.035;
      if (on) washAt(p, x.S + 70 + i * 40 + k, pal.lampOn, pal.glow, ell(c[0], c[1], r * 3.2, r * 3.2, 20), 0.5, 0.2);
      hardFill(p, x.S + 80 + i * 40 + k, on ? pal.lampOn : pal.lampOff, ell(c[0], c[1], r, r, 14));
    }
  });
  }
  // reception desk far left, with a plant and a brass bell; two pendant lamps
  if (o.props !== false) {
  fill(x, 200, pal.desk, [[-4.2, 0, -1.0], [-2.7, 0, -1.0], [-2.7, 1.05, -1.0], [-4.2, 1.05, -1.0]]);
  fill(x, 201, '#b98a55', yq(1.05, -4.25, -2.65, -1.8, -0.95));
  const pot = camPoint(o.cam, [-3.0, 1.05, -1.4]), bell = camPoint(o.cam, [-3.7, 1.05, -1.3]);
  if (pot) { const u = camUnit(o.cam, [-3.0, 1.05, -1.4]); hardFill(p, x.S + 202, '#8a5a34', [[pot[0] - 0.09 * u, pot[1]], [pot[0] + 0.09 * u, pot[1]], [pot[0] + 0.07 * u, pot[1] - 0.16 * u], [pot[0] - 0.07 * u, pot[1] - 0.16 * u]]);
    for (let k = 0; k < 5; k++) hardFill(p, x.S + 203 + k, pal.plant, ell(pot[0] + (k - 2) * 0.06 * u, pot[1] - (0.3 + 0.06 * (k % 2)) * u, 0.08 * u, 0.16 * u, 12, (k - 2) * 0.35)); }
  if (bell) { const u = camUnit(o.cam, [-3.7, 1.05, -1.3]); hardFill(p, x.S + 210, pal.brass, ell(bell[0], bell[1] - 0.03 * u, 0.05 * u, 0.04 * u, 12)); }
  for (const lx of [-1.4, 1.6]) {
    const top = camPoint(o.cam, [lx, H, -1.2]), b = camPoint(o.cam, [lx, 2.75, -1.2]);
    if (!top || !b) continue;
    const u = camUnit(o.cam, [lx, 2.75, -1.2]);
    inkLine(p, x.S + 220 + lx * 10, [top, b], {closed: false, weight: 1.2, color: '#5b4630'});
    if (!x.draft && o.pendantGlow !== false) washAt(p, x.S + 230 + lx * 10, pal.lampOn, Math.round(pal.glow * 0.6), ell(b[0], b[1] + 0.1 * u, 0.5 * u, 0.4 * u, 20), 0.5, 0.2);
    hardFill(p, x.S + 240 + lx * 10, '#f6e7c0', [[b[0] - 0.2 * u, b[1] + 0.12 * u], [b[0] + 0.2 * u, b[1] + 0.12 * u], [b[0] + 0.08 * u, b[1]], [b[0] - 0.08 * u, b[1]]]);
  }
  }
  // crowd, far to near; they face the doors (six/eight views from the world facing), weight on both feet
  const crowd = o.crowd === false ? [] : [...CROWD].sort((a, b) => camDist(o.cam, b.at) - camDist(o.cam, a.at));
  for (const m of crowd) {
    const door = m.at[0] < 0 ? -1.2 : 1.2;
    paintFigureAt(p, o.cam, PEOPLE[m.id], {at: m.at, facing: [door - m.at[0], LW - m.at[2]], pose: m.pose, face: 'angry', t: 0, seed: x.S + 300 + CROWD.indexOf(m) * 7, shadow: {op: 45}});
  }
  // storybook vignette (TH-LOBBY-A / C only; the viewer check picked the plain B, F4): soft warm washes in from the four edges
  if (o.vignette) {
    // three nested frame rings, each four convex trapezoids, deepening toward the edges (v9: corner ellipses met in dark lobes mid-frame)
    const W = 1080, Hh = 1920;
    [[260, 22], [150, 26], [70, 30]].forEach(([d, op], k) => {
      const q: Pt[][] = [[[0, 0], [W, 0], [W - d, d], [d, d]], [[W, 0], [W, Hh], [W - d, Hh - d], [W - d, d]], [[W, Hh], [0, Hh], [d, Hh - d], [W - d, Hh - d]], [[0, Hh], [0, 0], [d, d], [d, Hh - d]]];
      q.forEach((t, i) => washAt(p, x.S + 400 + k * 4 + i, pal.vignette, x.draft ? op : op + 6, t, 0.5, 0.3));
    });
  }
};
