// Kit intake (KIT-P01, W8.4, 29 Nov 2026) from EDU-EP51-SHORT `new: sofa-fetal`: lying on the left side along a seat, facing the lens,
// curled round the pain (the front card rolled about the hips, episode legs in the rolled frame). A copy of src/painted/edu51/jay.ts
// `paintSofaFetal`; the episode keeps its own. Placed by `FETAL` in the sofa set's metres (seat top y 0.46); the head wants a pillow near
// x +0.64. The earlier back-to-lens curl (`sofa-curl`) failed review and is not filed.
import type {CastDef} from './cast';
import {bodyFrame, shoulderPoint} from './cast';
import {ell, hardFill, inkLine, INK, washAt} from './draw';
import {paintFigureAt} from './figure-at';
import {mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {flatCircle} from './world';
import {camPoint, camUnit, type YCam} from './ycam';

const hullOf = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of s) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...s].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};

/** Round 3 D2 (Film, 28 Nov 2026; draft viewer check: the back-to-lens `sofa-curl` "reads as stacked shapes with a detached head"). The shots
 *  replace it with a clearer "folded up in pain" read: Jay lies on his LEFT side along the seat FACING the lens, curled. His kit front card
 *  (`man-spiky + home-lounge`, seated torso, no kit legs) is rolled `FETAL.roll` deg about the hips, so the torso runs from the hips at screen
 *  left to the head at screen right, the head resting on the pillow, bowed (nod) with the wince face (`ouch`, eyes shut) turned down toward it.
 *  Episode legs in the rolled picture frame (metres from the hip pixel, x toward his head, y up): both knees pulled up in front of his belly
 *  (round forms nearest the lens), shins folded back along the seat to socked feet behind the hips, both mittens squeezed between the knees.
 *  Hands never on the stomach (brief). `rise` lifts the body (breathing, m), `shake` adds to the roll (deg), `squash` 0.92..1 lands him. */
export const FETAL = {hip: [-0.38, 0.60, -0.30] as V3, roll: 84, scale: 1.12};
export const paintSofaFetal = (p: Painter, c: YCam, def: CastDef, {rise = 0, shake = 0, squash = 1}: {rise?: number; shake?: number; squash?: number} = {}): {anchors: Record<string, Pt>; u: number} | null => {
  const s = FETAL.scale, body = {view: 'front' as const, sit: 1};
  const hv = bodyFrame(def, body).hipV, hipW: V3 = [FETAL.hip[0], 0.46 + (FETAL.hip[1] - 0.46) * squash + rise, FETAL.hip[2]];
  const at: V3 = [hipW[0], hipW[1] - hv * s, hipW[2]];
  const g = camPoint(c, at), H = camPoint(c, hipW); if (!g || !H) return null;
  const u = camUnit(c, at) * s, roll = FETAL.roll + shake;
  const o = def.outfit as {pants: string; shoes: string}, skin = def.head.skin, edge = (col: string) => mixColor(col, INK, 0.55);
  // contact shade on the cushion along his underside
  const dent = flatCircle(c, [hipW[0] + 0.30, 0.462, hipW[2] + 0.04], 0.40, 22); if (dent.length > 2) washAt(p, 51960, '#24303c', 110, dent, 0.4, 0);
  // unrolled arm targets (front card, metres from each shoulder): elbows in at the ribs, both hands together low in front (between the knees once rolled)
  const px = (side: 'r' | 'l', q: Pt): Pt => { const sh = shoulderPoint(def, g, u, body, side); return [sh[0] + q[0] * u, sh[1] - q[1] * u]; };
  const a = paintFigureAt(p, c, def, {at, scale: s, view: 'front', pose: 'P31', face: 'ouch', faceState: {eyes: 'shut', mouth: 'clench'}, t: 0.31,
    fig: {sit: 1, seated: true, rArm: {via: px('r', [0.02, -0.22]), to: px('r', [0.12, -0.42])}, lArm: {via: px('l', [-0.02, -0.22]), to: px('l', [-0.10, -0.43])}, nod: [0, 0.10], rise: 0.04}, roll});
  if (!a) return null;
  // legs in the rolled frame: R(x, y) = hip pixel + rotated metres (x toward the head, y up)
  const rad = ((roll - 90) * Math.PI) / 180, R = (x: number, y: number): Pt => [H[0] + (x * Math.cos(rad) + y * Math.sin(rad)) * u, H[1] + (x * Math.sin(rad) - y * Math.cos(rad)) * u];
  const disc = (q: Pt, r: number) => ell(q[0], q[1], r * u, r * u * 0.95, 16);
  const hull = (pts: Pt[]) => hullOf(pts);
  const leg = (i: number, root: Pt, knee: Pt, foot: Pt, shade: number) => {
    // Round 5 U1/U2: one solid silhouette per leg as in `paintLap` (outline under the fills, no translucent knee highlight); the lower leg
    // is a shade darker toward the warm pants black (was toward the sofa navy) so the two legs separate by value, not by a see-through line
    const col = mixColor(o.pants, '#000000', shade), oc = mixColor(o.pants, INK, 0.6);
    const shin = hull([...disc(knee, 0.062), ...disc(foot, 0.042)]), th = hull([...disc(root, 0.09), ...disc(knee, 0.072)]);
    const sock = hull([...disc(foot, 0.042), ...disc([foot[0] + (foot[0] - knee[0]) * 0.28, foot[1] + (foot[1] - knee[1]) * 0.28], 0.036)]);
    inkLine(p, 51942 + i, shin, {color: oc, weight: 2.4}); inkLine(p, 51950 + i, th, {color: oc, weight: 2.4});
    inkLine(p, 51946 + i, sock, {color: edge(o.shoes), weight: 0.9}); hardFill(p, 51944 + i, o.shoes, sock);
    hardFill(p, 51940 + i, mixColor(col, '#000000', 0.08), shin); hardFill(p, 51948 + i, col, th);
  };
  // lower (LEFT) leg first, then the upper (RIGHT) leg nearer the lens
  leg(0, R(0.04, -0.06), R(0.36, -0.13), R(0.08, -0.24), 0.25);
  // mittens squeezed between the knees (painted between the two legs so the upper knee overlaps them)
  for (const [k, q] of [R(0.36, -0.03), R(0.33, 0.0)].entries()) { const m = ell(q[0], q[1], 0.045 * u, 0.04 * u, 14, rad); hardFill(p, 51954 + k, skin, m); inkLine(p, 51956 + k, m, {color: edge(skin), weight: 0.7}); }
  leg(1, R(0.04, 0.03), R(0.34, 0.06), R(0.0, -0.19), 0.0);
  return {anchors: {head: a.head, hips: H, knee: R(0.34, 0.06), feet: R(0.0, -0.19)}, u};
};
