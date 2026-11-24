import type {ReactNode} from 'react';
import {ell, washAt} from '../../kit/draw';
import {LANDMARKS} from '../../kit/hand-place';
import {Hands3D} from '../../kit/hand3d';
import {makePainter} from '../../kit/painter';
import type {Brush} from '../../BrushCanvas';
import type {V3} from '../../kit/space';
import {C} from '../looks';
import {cameraBetween, mix, plate, slide, smooth, span} from '../plate';
import {paintMug} from '../props';
import {MOUTH_UP, handArms, paintFootSet, paintSitUp, sitPt, type SitHand} from '../situp';
import {H, MUG_DOWN} from './sit-hands';

// B05-SH04 (EDU-EP42-SCENE-R1, G1316-1453, 137 f): the palm sniff, `new: palm-sniff` (A05). FOOT push-in, yaw -90, f 1000, hy 700:
// (0.95, 0.70, 0.25) -> **(0.30, 0.70, 0.28)** over L0-L35, drift to (0.28, 0.70, 0.28) by L136. **Lens deviation:** the sheet's end x 0.25 /
// 0.22 puts the chin at about y 1071 (over the 1060 face limit) with the measured 0.45 m head; d 0.70 m keeps it above. L0-L15 he glances
// over his left shoulder at the open door (frame right: the kit 'right' profile head on the front body, the gold shaft across his face),
// L15-L19 turns back; L19-L23 his RIGHT hand comes up cupped before his mouth; L23-L29 breathes into it; L29-L32 lifts it to his nose;
// L32-L36 sniffs; L36-L46 the face folds `disgusted` -> `shock`; L92 he lowers the hand to his chest, palm up, and stares at it to the end.
// The mug stands half-full on the groundsheet throughout. Hand: kit 3D `cupped`, palm toward his face, back of the hand to the lens.
const N = 137;
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;
const cam = (f: number) => f <= 35
  ? cameraBetween([0.95, 0.70, 0.25, -90, 1000, 700], [0.30, 0.70, 0.28, -90, 1000, 700], smooth(span(f, 0, 35)), 0.12)
  : cameraBetween([0.30, 0.70, 0.28, -90, 1000, 700], [0.28, 0.70, 0.28, -90, 1000, 700], span(f, 35, N - 1), 0.12);
const LAP: V3 = sitPt(H, 0.22, 0.2, 0.08), CUP: V3 = sitPt(H, 0.2, MOUTH_UP - 0.05, -0.02), NOSE: V3 = sitPt(H, 0.2, MOUTH_UP - 0.01, -0.02), LOOK: V3 = sitPt(H, 0.2, 0.36, 0.09);
const hand = (f: number): SitHand | undefined => {
  if (f < 19) return undefined;
  const rise = smooth(span(f, 19, 23)), nose = smooth(span(f, 29, 32)), low = smooth(span(f, 92, 100));
  const at = slide(slide(slide(LAP, CUP, rise), NOSE, nose), LOOK, low);
  // fingers across his face toward his left (the cupped palm under the nose, not over the eyes), back to the lens while at the face; palm up toward his eyes (back down-forward) once lowered (fingers still across, so the open palm shows flat and up)
  // fix batch 3 (user R3: the palm is abnormally large): hand at 0.85 of the kit size, and the lowered palm 0.1 m nearer his chest (LOOK fwd
  // 0.3 -> 0.2, and down 0.44 -> 0.36 so the palm sits under the caption band, not behind the card), so perspective no longer swells it to about 0.95 of his face width; there the back tips away from the lens (b.z 0.2 -> -0.3)
  // so the palm still faces up to his eyes and the lens
  return {gesture: 'cupped', scale: 0.85, put: {landmark: LANDMARKS.palm, at}, f: [-1, mix(0.3, 0.1, low), mix(0.1, 0.25, low)], b: [0.1, mix(0, -1, low), mix(1, -0.3, low)]};
};
const paint = (p: Parameters<typeof paintSitUp>[0], f: number) => {
  const c = cam(f), glance = smooth(span(f, 0, 6)) * (1 - smooth(span(f, 15, 19)));
  paintFootSet(p, c, 52000);
  const face = f < 36 ? 'neutral' : f < 41 ? 'disgusted' : 'shock';
  const fs = f >= 92 ? {look: [0.1, 1] as [number, number], eyes: 'half' as const} : f >= 23 && f < 36 ? {mouth: 'flat' as const, eyes: f >= 32 ? ('half' as const) : undefined} : {};
  const out = paintSitUp(p, c, {face, faceState: fs, t: f / 30 + 7.3, seed: 5201, r: hand(f), rPole: [0.3, -1, 0.45], glance, id: f === 0 ? 'B05-SH04 L0' : f === 35 ? 'B05-SH04 L35' : f === N - 1 ? 'B05-SH04 L136' : undefined});
  paintMug(p, c, 52400, MUG_DOWN, [0, 1, 0], 0.5);
  // the door shaft across his face while he looks at the door
  if (out && glance > 0.05) washAt(p, 52600, '#ffb84a', 35 * glance, ell(out.head[0] + 0.3 * out.headPx, out.head[1], 0.22 * out.headPx, 0.4 * out.headPx, 16), 0.5, 0.3);
  return out;
};
export const shot = {
  ...plate('B05-SH04', C.glow, (p, f) => { paint(p, f); }),
  Overlay: ({tl}: {tl: number}): ReactNode => {
    const f = Math.round(tl * 30), out = paint(makePainter(NOOP, {t: 0, frame: 0}), f);
    return out && out.placed.length ? <Hands3D cam={cam(f)} arms={handArms(out.placed)} props={[]} /> : null;
  },
};
