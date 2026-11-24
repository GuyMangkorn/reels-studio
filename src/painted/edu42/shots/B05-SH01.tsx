import type {ReactNode} from 'react';
import {LANDMARKS} from '../../kit/hand-place';
import {Hands3D} from '../../kit/hand3d';
import {makePainter} from '../../kit/painter';
import type {Brush} from '../../BrushCanvas';
import type {V3} from '../../kit/space';
import {C} from '../looks';
import {cameraBetween, easeOut, mix, plate, smooth, span} from '../plate';
import {FOOT_HIPS, MOUTH_UP, handArms, heldProp, paintFootSet, paintSitUp, sitPt, type SitHand} from '../situp';

// B05-SH01 (EDU-EP42-SCENE-R1, G1112-1184, 72 f): "three pieces of gum, sorted". FOOT, Ohm sitting up in the red bag facing the lens; his LEFT
// hand holds the gum pack at his chest, his RIGHT hand pinches one pellet at a time from the pack to his mouth (pellet in at L6, L14, L22),
// cheeks swelling with each (`new: gum-cheeks`), fast chewing from L26 with a small nod. Door shaft frame right. Hands: kit 3D five-finger
// (close shot, r about 1.1-1.25 m). Hand lines: Ohm RIGHT hand, pinch, shows back, fingers up-in toward the mouth; Ohm LEFT hand, grip, shows
// back, fingers toward frame left across the pack.
const N = 72, POPS = [6, 14, 22];
const cam = (f: number) => cameraBetween([0.85, 0.70, 0.25, -90, 1000, 700], [0.72, 0.68, 0.26, -90, 1000, 700], easeOut(span(f, 0, N - 1)), 0.12);
const H = FOOT_HIPS;
const PACK: V3 = sitPt(H, 0.28, 0.36, -0.05);
/** 0 at the pack, 1 at the lips: up over 4 f to each pop, back over 4 f. */
const reach = (f: number) => Math.max(0, ...POPS.map((t) => smooth(1 - Math.min(1, Math.abs(f - t) / 4))));
const hands = (f: number): {r: SitHand; l: SitHand; pellet: boolean} => {
  const u = reach(f), arc = Math.sin(Math.PI * u), at: V3 = [mix(PACK[0] + 0.02, H[0] + 0.13, u) + 0.04 * arc, mix(PACK[1] + 0.07, MOUTH_UP, u), mix(PACK[2] + 0.05, H[2] + 0.03, u) + 0.07 * arc]; // AN12: an arc out to his right and forward
  const pellet = POPS.some((t) => f >= t - 4 && f < t);
  return {
    pellet,
    r: {gesture: 'pinch', put: {landmark: LANDMARKS.pinch, at}, f: [-1, mix(0.3, 0.05, u), mix(0.5, -0.1, u)], b: [0.2, mix(0.4, 0.1, u), 1]},
    l: {gesture: 'grip', put: {landmark: (sk) => sk.at(-0.5, -1.5, 4.8), at: PACK}, f: [-0.9, 0.15, 0.25], b: [0.2, 0, 1]},
  };
};
const chew = (f: number) => (f >= 26 ? Math.floor(f / 3) % 2 : 0);
const cheeks = (f: number) => Math.min(1, POPS.filter((t) => f > t).length / 3) * (f >= 26 ? (chew(f) ? 1 : 0.85) : 1);
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;

const paint = (p: Parameters<typeof paintSitUp>[0], f: number) => {
  const c = cam(f), h = hands(f);
  paintFootSet(p, c, 52000);
  return paintSitUp(p, c, {face: 'smug', faceState: f >= 26 ? {mouth: chew(f) ? 'flat' : 'wavy'} : f > 4 ? {mouth: 'flat'} : {}, t: f / 30, seed: 5201, r: h.r, l: h.l, rPole: [mix(0.75, 0.3, reach(f)), -1, mix(-0.3, 0.45, reach(f))], cheeks: cheeks(f), id: f === 0 ? 'B05-SH01 L0' : f === N - 1 ? 'B05-SH01 L71' : undefined});
};

export const shot = {
  ...plate('B05-SH01', C.glow, (p, f) => { paint(p, f); }),
  Overlay: ({tl}: {tl: number}): ReactNode => {
    const f = Math.round(tl * 30), c = cam(f), out = paint(makePainter(NOOP, {t: 0, frame: 0}), f);
    if (!out) return null;
    const [r, l] = out.placed, props = [heldProp(l, 'card'), ...(hands(f).pellet ? [heldProp(r, 'pill')] : [])];
    return <Hands3D cam={c} arms={handArms(out.placed)} props={props} />;
  },
};
