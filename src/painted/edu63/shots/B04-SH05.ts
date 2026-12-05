import {ell, hardFill, inkLine} from '../../kit/draw';
import {paintFigureAt} from '../../kit/figure-at';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {filler, lens} from '../cast63';
import {CREW, CREW_SCALE, paintSirenCart, roadAt} from '../crew63';
import {crewAt} from '../motion63';
import {CREW_LEAD} from './B04-SH04';
import {bundleTopY, paintThigh, paintThighNear, THIGH_PAL} from '../set-thigh';
import {bump, camLine, seg, type Pic63, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B04-SH05 "the calendar" (batch E, Boss W5.2, 5 Dec 2026; BOARD-R3 shot file B04-SH05 with the K0 conflict pass: start x 0.10).
// CAM-THIGH-WIDE (0.10, 0.10, 2.08) -> (0.40, 0.22, 1.60), f 1400, hy 790, ease in-out over the shot. Calendar 0.16 x 0.20 at (0.55, 0.30, 0.05) tied
// to the hero bundle, digits 1 -> 2 (local 26) -> 3 (local 68), each torn page falls; the hero 0.25 -> 0.28 in two steps (26, 68) with a glow
// pulse peaking on local 74. Crew: one sits on the cart edge with a cup (P19), one yawns (P01, sleepy), three patch (P26, static).
const START = lens(0.10, 0.10, 2.08, 0, 0, 1400, 790), END = lens(0.40, 0.22, 1.60, 0, 0, 1400, 790);
export const FLIPS = [26, 68] as const;
const CAL: V3 = [0.55, 0.30, 0.05], CW = 0.16, CH = 0.20;
/** R4-12: the cart starts exactly where B04-SH04 leaves it (`crewAt` at that shot's local 120, run CREW_LEAD ahead) and the dome light continues from there. */
const END_K = crewAt(120 + CREW_LEAD), CART_X = END_K.cartX;
export const heroR = (local: number) => 0.25 + 0.015 * seg(local, 26, 36) + 0.015 * seg(local, 68, 80);
export const cam = (local: number) => camLine(START, END, local, 0, 91);

/** Digit strokes in a unit box (x 0..1, y 0..1 top-down): numerals only, plain hand strokes. */
const DIGIT: Record<number, Pt[]> = {
  1: [[0.35, 0.22], [0.55, 0.0], [0.55, 1.0]],
  2: [[0.1, 0.22], [0.25, 0.04], [0.55, 0.0], [0.82, 0.12], [0.85, 0.35], [0.1, 1.0], [0.9, 1.0]],
  3: [[0.1, 0.1], [0.4, 0.0], [0.8, 0.08], [0.82, 0.32], [0.45, 0.5], [0.85, 0.66], [0.85, 0.9], [0.5, 1.0], [0.1, 0.9]],
};

const paintPage = (p: Painter, c: YCam, n: number, off: V3, rot: number, S: number, op = 1) => {
  const o: V3 = [CAL[0] + off[0], CAL[1] + off[1], CAL[2] + off[2]], q = camPoint(c, o), u = q ? camUnit(c, o) : 0;
  if (!q) return;
  const cs = Math.cos(rot), sn = Math.sin(rot);
  const P = (x: number, y: number): Pt => [q[0] + (x * cs - y * sn) * u, q[1] - (x * sn + y * cs) * u]; // x right, y up in metres from the page centre
  const body = [P(-CW / 2, CH / 2), P(CW / 2, CH / 2), P(CW / 2, -CH / 2), P(-CW / 2, -CH / 2)];
  hardFill(p, S, op < 1 ? '#f4ead2' : '#fbf6e6', body);
  const head = [P(-CW / 2, CH / 2), P(CW / 2, CH / 2), P(CW / 2, CH / 2 - 0.045), P(-CW / 2, CH / 2 - 0.045)];
  hardFill(p, S + 1, '#d4483a', head);
  inkLine(p, S + 2, [...body, body[0]], {closed: false, weight: 3.2, color: '#5a4a3a', curve: 0});
  for (const sx of [-0.045, 0.045]) { const h = P(sx, CH / 2 - 0.022); hardFill(p, S + 3 + (sx > 0 ? 1 : 0), '#fbf6e6', ell(h[0], h[1], 0.009 * u, 0.009 * u, 8)); }
  const D = DIGIT[n], w = 0.085, h = 0.105, cx = 0, cy = -0.03;
  inkLine(p, S + 6, D.map(([x, y]) => P(cx + (x - 0.5) * w, cy + (0.5 - y) * h)), {closed: false, weight: Math.max(3.5, 0.016 * u), color: '#2d2a28', curve: 0.3});
};

const CART_LEN = 0.30;
export const shot: ShotFn63 = (local): Pic63 => {
  const c = cam(local), hr = heroR(local), step = (FLIPS[0] <= local ? 1 : 0) + (FLIPS[1] <= local ? 1 : 0), digit = 1 + step;
  // glow pulse: a small one on each flip, the slowest and biggest on "โน่น" (peak local 74)
  const pulse = 0.25 * bump(local, 28, 8) + 0.25 * bump(local, 70, 8) + 0.8 * bump(local, 74, 22) * seg(local, 52, 74);
  return {paper: THIGH_PAL.paper, label: true, paint: (p) => {
    paintThigh(p, c, {heroR: hr, puff: 1, fray: 1, tape: 2});
    if (pulse > 0.02) filler(p, c, 68000).w(1, THIGH_PAL.glow, 25 + 55 * pulse, [[-1.2, 0.0 - 0.6 * hr, 0.03], [1.4, 0.5 - 0.6 * hr, 0.03], [1.4, 0.5 + 0.6 * hr + 0.3, 0.03], [-1.2, 0.0 + 0.6 * hr + 0.3, 0.03]], 0.7, 0.1);
    const cart = paintSirenCart(p, c, CART_X, crewAt(124).light + (local / 30) * 0.5, 66500, hr);
    // crew: sitter on the cart edge (i4), yawner (i2), three patchers (i0, i1, i3); static, a slow breath only in the yawn
    const road = (x: number) => roadAt(x, hr) as V3;
    const logs: Record<string, unknown> = {};
    const tapeRoll = (q: Painter, a: {rHand: Pt; lHand: Pt}, u: number, s: number) => { const at: Pt = [(a.rHand[0] + a.lHand[0]) / 2 + 0.03 * u, (a.rHand[1] + a.lHand[1]) / 2]; hardFill(q, s, '#fbf3df', ell(at[0], at[1], 0.035 * u, 0.035 * u, 14)); hardFill(q, s + 1, '#c9a76a', ell(at[0], at[1], 0.015 * u, 0.015 * u, 10)); };
    [[0, -0.02], [1, 0.17], [3, 0.46]].forEach(([i, x]) => {
      const g = road(x), gq = camPoint(c, g), u = gq ? camUnit(c, g) * CREW_SCALE : 0, seed = 69000 + i * 40;
      const a = paintFigureAt(p, c, CREW[i], {at: g, view: 'right', pose: 'P26', face: 'neutral', t: 0.3, seed, scale: CREW_SCALE, held: (q, an) => tapeRoll(q, an, u, seed + 30)});
      logs[`patch${i}`] = a && Math.round(a.bottom - a.top);
    });
    // yawner (P01, sleepy): the gape opens 0 -> 1 over local 22-44 and shuts by 62
    const yaw = seg(local, 22, 40) * (1 - seg(local, 50, 62));
    const gy = road(0.31), yu = camPoint(c, gy) ? camUnit(c, gy) * CREW_SCALE : 0;
    const a2 = paintFigureAt(p, c, CREW[2], {at: gy, view: 'front', pose: 'P01', face: 'sleepy', faceState: yaw > 0.02 ? {mouth: 'gape', open: yaw, squint: 0.8} : undefined, t: 0.3, seed: 69100, scale: CREW_SCALE,
      fig: {lArm: {to: [camPoint(c, gy)![0] + 0.1 * yu, camPoint(c, gy)![1] - 0.8 * yu]}}});
    // sitter on the cart edge, cup at the mouth (P19: the cup is missing in the pose, drawn from the hand anchor)
    const gs = roadAt(CART_X - 0.15, hr), cupP = (q: Painter, an: {rHand: Pt}, u: number) => {
      const [x, y] = an.rHand; hardFill(q, 69300, '#f4efe6', [[x - 0.04 * u, y - 0.15 * u], [x + 0.05 * u, y - 0.15 * u], [x + 0.04 * u, y - 0.01 * u], [x - 0.03 * u, y - 0.01 * u]]);
      inkLine(q, 69301, [[x - 0.04 * u, y - 0.15 * u], [x + 0.05 * u, y - 0.15 * u], [x + 0.04 * u, y - 0.01 * u], [x - 0.03 * u, y - 0.01 * u]], {closed: true, weight: Math.max(1.2, 0.01 * u), color: '#6b5a3a', curve: 0}); };
    const su = camPoint(c, gs) ? camUnit(c, gs) * CREW_SCALE : 0;
    const a4 = paintFigureAt(p, c, CREW[4], {at: [gs[0], gs[1] + 0.12, gs[2] + 0.01], view: 'right', pose: 'P19', face: 'neutral', t: 0.3, seed: 69200, scale: CREW_SCALE, fig: {sit: 0.9}, shadow: false, held: (q, an) => cupP(q, an, su)});
    // the calendar, hanging on a cord from the bundle's top edge (a loop round it), pages tear off and fall
    const topY = bundleTopY(0, hr, CAL[0]) - 0.04, cord = [[CAL[0] - 0.03, CAL[1] + CH / 2 - 0.022, CAL[2]], [CAL[0] - 0.05, (topY + CAL[1] + CH / 2) / 2, CAL[2]], [CAL[0], topY, CAL[2] - 0.02], [CAL[0] + 0.05, (topY + CAL[1] + CH / 2) / 2, CAL[2]], [CAL[0] + 0.03, CAL[1] + CH / 2 - 0.022, CAL[2]]] as V3[];
    filler(p, c, 68500).ink(1, cord, {color: '#5a4a3a', weight: 4});
    // pages beneath: the next number shows as the top one tears away
    paintPage(p, c, digit, [0, 0, 0], 0, 68600);
    FLIPS.forEach((t, k) => {
      const s = (local - t) / 12;
      if (s < 0 || s > 1) return;
      const d = s * s;
      paintPage(p, c, k + 1, [0.05 * s, -0.55 * d - 0.01, 0.02], -0.7 * s, 68700 + k * 20, 0.8);
    });
    logs.calendar = camPoint(c, CAL)?.map((v) => Math.round(v));
    logs.yaw = Math.round(yaw * 100) / 100;
    return {digit, heroR: Math.round(hr * 1000) / 1000, pulse: Math.round(pulse * 100) / 100, crew: logs, cart: cart && {dome: cart.dome.map((v) => Math.round(v)), u: Math.round(cart.u * 10) / 10}, cartX: CART_X, sitter: a4 && Math.round(a4.bottom - a4.top), yawner: a2 && Math.round(a2.bottom - a2.top)};
  }};
};
