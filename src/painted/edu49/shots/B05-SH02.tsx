import {hardFill, rectPts, washAt} from '../../kit/draw';
import {paintFogBank} from '../../kit/fog';
import {hash} from '../../kit/hash';
import type {MidHand} from '../../kit/mid-hands';
import {tintPainter, type Painter, type Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint} from '../../kit/ycam';
import {C, KONG} from '../cast49';
import {MidHands, midShot, paintMidFigure, type MidShot} from '../hands49';
import {paintForestBack} from '../set-forest';
import {easeInOut, easeOut, frameOf, lerp, lin, orbit, shot49} from '../shot49';

// B05-SH02 (Boss W5.2 hard; BOARD-R2; 104 f; FS01 C fixes): seen from the parking-lot side of the bush line. f0-13 near silence: a wall
// of leaves with a slit, Kong's frozen shocked face in it (horn f10-13). f16-28 both hands come forward into the slit (3D `open-spread`,
// palms turned out, fingers up, edge and back to the lens); f28-50 they push the branches apart (rustle f18), the gap opens to his thighs
// and warm afternoon light (#f7e6c4) floods over him while the forest behind him stays cool. RIGHT hand screen left, LEFT screen right.
// Departure: f 1250 thigh-up (board f 900 frames him full length). The parked cars are the next shot's reveal (B05-SH03); here the reveal is the light.
// Casting: man-spiky, new: part the bushes (mid, two hands), shock.
export const KONG_AT: V3 = [-1.4, 0, 2.2];
export const DEG = 20;
export const camAt = (f: number) => {
  const u = easeInOut(lin(f, 0, 103));
  return orbit(KONG_AT, lerp(6, 14, u), lerp(1.35, 1.25, u), 1.38, 1250, 700);
};
const HANG: MidHand = {gesture: 'relaxed', w: [0.06, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]};
/** Both hands: hang -> in the slit (wrists 10 cm out, 36 cm ahead) -> pushed apart (16 cm out, inside the frame). Fix R1 F-05: the hands
 *  turn palm forward-out (about 45 deg to the lens) with the fingers up and bent over the leaf edges (`claw`), so each hand shows its palm,
 *  five fingers and the thumb toward the gap; the leaf edge runs through the outer half of the hand and the wrist stays in the gap. */
export const handAt = (f: number, side: 'right' | 'left' = 'right'): MidHand => {
  if (f < 16) return HANG;
  // the body is turned 20 deg to screen right, so the LEFT palm turns further toward the lens to show its face (not its edge)
  const bx = side === 'right' ? -0.55 : -0.25, bz = side === 'right' ? -0.8 : -0.97;
  const up = easeInOut(lin(f, 16, 28)), out = easeOut(lin(f, 28, 50));
  return {gesture: 'claw', w: [lerp(lerp(0.06, 0.1, up), 0.16, out), lerp(-0.53, -0.06, up) + 0.02 * out, lerp(0.03, 0.34, up) - 0.06 * out],
    f: [lerp(0, 0.3, up), lerp(-1, 0.92, up), lerp(0.06, 0.15, up)], b: [lerp(0.85, bx, up), 0, lerp(0.5, bz, up)]};
};
export const handsAt = (f: number): MidShot => midShot(camAt(f), KONG, KONG_AT, DEG, handAt(f, 'right'), handAt(f, 'left'), 5000, 'shock');
/** Warm light 0..1 as the gap opens. */
export const warmAt = (f: number) => easeInOut(lin(f, 18, 60));

/** One leaf mass: from the inner edge `x0` (wavy) out to the frame side `dir` (-1 left, 1 right). */
const leafMass = (p: Painter, seed: number, x0: number, dir: -1 | 1, warm: number, f: number) => {
  const edge: Pt[] = Array.from({length: 22}, (_, i): Pt => [x0 + dir * (-26 + 52 * hash(seed + i)) , -40 + i * 95]);
  const far = dir < 0 ? -60 : 1140;
  hardFill(p, seed, warm > 0.5 ? '#3f5c34' : '#22342a', [...edge, [far, 2000], [far, -40]]);
  for (let i = 0; i < 150; i++) {
    const k = hash(seed + i * 7), y = -30 + hash(seed + i * 7 + 1) * 1990, x = x0 + dir * (k ** 1.6) * 640 - dir * 20;
    const s = 34 + 30 * hash(seed + i * 7 + 2), th = (hash(seed + i * 7 + 3) - 0.5) * 2.6 + Math.sin(f * 0.3 + i) * 0.06;
    const cs = Math.cos(th), sn = Math.sin(th), lit = hash(seed + i * 7 + 4);
    const cool = lit > 0.66 ? '#3d5a41' : lit > 0.33 ? '#2e4535' : '#1f3127';
    const sun = lit > 0.66 ? '#a2c374' : lit > 0.33 ? C.sunLeaf : C.sunLeafDark;
    const leaf: Pt[] = ([[-1.25, 0], [-0.4, -0.55], [0.55, -0.45], [1.25, 0], [0.5, 0.5], [-0.45, 0.5]] as const).map(([a, b]): Pt => [x + (a * cs - b * sn) * s, y + (a * sn + b * cs) * s]);
    hardFill(p, seed + 300 + i, warm * (dir < 0 ? 1 : 0.8) > lit * 0.9 ? sun : cool, leaf);
  }
};
/** The screen x of the leaf edge held by a hand: its palm, or the closed slit before the hands arrive. */
const edgeX = (m: MidShot, side: 0 | 1, f: number) => {
  const slit = side === 0 ? 470 : 610;
  const q = camPoint(m.cell.cam, m.cell.placed[side].hand.wrist);
  if (!q || f < 22) return slit;
  return lerp(slit, q[0] + (side === 0 ? -12 : 12), easeInOut(lin(f, 22, 28)));
};
const Overlay = ({tl}: {tl: number}) => {
  const f = frameOf('B05-SH02', tl);
  // the hands rise behind the leaves and show once the slit has opened round them (f26)
  return f < 26 ? null : <MidHands m={handsAt(f)} />;
};
export const shot = shot49('B05-SH02', C.skyTop, (p, f) => {
  const c = camAt(f), t = 44.27 + f / 30, w = warmAt(f), m = handsAt(f);
  paintForestBack(p, c, {t, mist: 1.2, boulder: false, bush: false});
  paintFogBank(p, {y: 760, height: 380, width: 1080, color: C.mistLight, density: 0.45, t, seed: 4300});
  // Fix R1 F-06: the warm key falls on Kong as a light multiply through the painter (`tintPainter` mul: skin and jacket warm, dark hair keeps
  // its value), never as a pale wash over him; the forest behind him stays cool. Before the light the cool shade over him fades out.
  const fp = w > 0 ? tintPainter(p, '#f7e6c4', 0, {mul: [1 + 0.12 * w, 1 + 0.05 * w, 1 - 0.1 * w], brush: true}) : p;
  paintMidFigure(fp, m, {face: 'shock', faceState: {look: [0, 0.05], ...(f < 13 ? {mouth: 'o' as const, open: 0.25} : {})}});
  if (w < 1) p.wash('#0e161c', 40 * (1 - w), rectPts(-40, -40, 1120, 1960), 0.1, 0.2);
  leafMass(p, 8500, edgeX(m, 0, f), -1, w, f);
  leafMass(p, 8700, edgeX(m, 1, f), 1, w, f);
  // the warm key on the leaf edges round the gap (the leaves only, not over him)
  if (w > 0) for (const side of [0, 1] as const) {
    const x0 = edgeX(m, side, f), d = side === 0 ? -1 : 1;
    washAt(p, 8403 + side, '#f7e6c4', 60 * w, rectPts(Math.min(x0 + d * 40, x0 + d * 260), -40, Math.max(x0 + d * 40, x0 + d * 260), 1960), 0.4, 0.3);
  }
}, {Overlay});
