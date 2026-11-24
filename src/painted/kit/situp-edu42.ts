// Kit copy of src/painted/edu42/situp.ts (EDU-EP42-SHORT intake, KIT-P01, W8.4, 24 Nov 2026); the episode keeps its own file unchanged and nothing here imports an episode.
import type {Brush} from '../BrushCanvas';
import type {ExpressionId} from './expressions';
import {paintFigureAt} from './figure-at';
import type {FaceState} from './head';
import {LANDMARKS, dist3, elbowIK} from './hand-place';
import {frameOf} from './hand-props';
import type {Hand3DArm, Prop3D} from './hand3d';
import {macroSkeleton} from './hands';
import {bodyDir, bodyFor, placeMidHand, type Body, type MidPlaced} from './mid-hands';
import {makePainter, mixColor, type Painter, type Pt} from './painter';
import type {V3} from './space';
import {camPoint, camUnit, type YCam} from './ycam';
import {wWash} from './world';
import {paintPuffCheeks, paintTuftsHair} from './faces-edu42';
import {rec} from './measure-edu42';
import {C, OHM, paintBag, paintTentInside} from './set-edu42';

// EDU-EP42-SHORT A05 `new: sit-up-in-bag` (Boss, W5.2, 2026-11-23): Ohm sitting up in the red mummy bag in the FOOT family (from the foot end
// looking along -x; picture right = -z, the door and its gold shaft frame right). Built on the kit: the `man-spiky + hoodie` card `seated`
// (no legs), squared to the lens (`bodyFor`), lowered until its head top sits at SIT_HEAD_TOP; the bag's collapsed hood behind his hips and the
// lap of the bag (legs inside, knees a soft hump) painted over the card from the waist down. Arms are the rig's, drawn to the wrist
// (`noHand`, `exact`); the hands are the kit five-finger 3D hands (`Hands3D`, hand-drawing skill section 4: close shot 1-1.5 m), placed in the
// body frame with `placeMidHand` (x outward for that side, y up, z toward the lens) and laid over the canvas by the shot's Overlay.

export const FOOT_HIPS: V3 = [-0.40, 0, 0.30];
/** Sitting head top, world metres: the storyboard's 0.92 m (estimated); measured head px per shot is recorded by `paintSitUp`. */
export const SIT_HEAD_TOP = 0.92;
const NOOP = new Proxy({}, {get: () => () => undefined}) as Brush;

/** The seated card's body squared to `c`, its ground point lowered so the head top projects at SIT_HEAD_TOP above the hips. */
export const sitBody = (c: YCam, hips: V3 = FOOT_HIPS): Body => {
  const want = camPoint(c, [hips[0], SIT_HEAD_TOP, hips[2]]), u = camUnit(c, hips);
  let at: V3 = [hips[0], -0.45, hips[2]];
  for (let k = 0; k < 4 && want; k++) {
    const a = paintFigureAt(makePainter(NOOP, {t: 0, frame: 0}), c, OHM, {at, view: 'front', t: 0, shadow: false, fig: {seated: true}});
    if (!a) break;
    at = [at[0], at[1] + (a.headTop - want[1]) / u, at[2]];
  }
  return bodyFor(c, OHM, at, 'front');
};

export type SitHand = Parameters<typeof placeMidHand>[2];
/** World point in Ohm's sitting frame: `fwd` toward the lens (+x), `up` metres above the floor, `side` toward his right (+z). */
export const sitPt = (hips: V3, fwd: number, up: number, side: number): V3 => [hips[0] + fwd, up, hips[2] + side];
/** Lips height, measured on the seated card (head top 0.92, chin about 0.47, head 358 px at d 1.25): head top - 0.35. */
export const MOUTH_UP = SIT_HEAD_TOP - 0.35;

export type SitUpOpts = {
  hips?: V3; face: ExpressionId; faceState?: Partial<FaceState>; t: number; seed: number;
  /** Placed hands (right, left) or undefined for an arm hanging inside the bag (no arm drawn). */
  r?: SitHand; l?: SitHand;
  /** Elbow pole per side in the body frame (x outward, y up, z toward the lens); default out, down and back. A hand at the mouth wants the
   *  elbow down and in front of the chest (B05-SH01 pinch). */
  rPole?: V3; lPole?: V3;
  /** `new: gum-cheeks` 0..1 (A07): both cheeks pushed out by the gum, front view. */
  cheeks?: number;
  /** Head turn toward his left shoulder (the door, frame right): 0..1 -> kit three-quarter 'left' when > 0.5 (B05-SH04 glance). */
  glance?: number;
  id?: string;
};
export type SitUpOut = {body: Body; placed: MidPlaced[]; head: Pt; headTop: number; chin: number; headPx: number};

/** `new: bedhead tufts` (A10) in Ohm's hair colour (`faces.ts` owns the shape). */
export const paintTufts = (p: Painter, seed: number, head: Pt, top: number, px: number) => paintTuftsHair(p, seed, OHM.head.hair, head, top, px);
/** `new: gum-cheeks` (A07, front view) in Ohm's skin (`faces.ts` `paintPuffCheeks`). */
export const paintGumCheeks = (p: Painter, seed: number, head: Pt, chin: number, px: number, k: number) => paintPuffCheeks(p, seed, OHM.head.skin, head, chin, px, k);

/** Ohm sitting up in his bag: hood behind, the card with arms to the wrists, cheeks and tufts, then the bag's lap over his hips. */
export const paintSitUp = (p: Painter, c: YCam, o: SitUpOpts): SitUpOut | null => {
  const hips = o.hips ?? FOOT_HIPS, body = sitBody(c, hips);
  // collapsed hood and the top of the bag lying open behind him on the pad
  paintBag(p, c, o.seed + 10, hips[0] - 0.62, hips[0] - 0.02, hips[2], 0.62, 0.07, C.ohmBagShade, mixColor(C.ohmBagShade, '#000000', 0.25));
  const placed: MidPlaced[] = [];
  const arm = (side: 'right' | 'left', h?: SitHand, pole: V3 = [0.75, -0.6, -0.3]) => {
    if (!h) return undefined;
    const q0 = placeMidHand(body, side, h, side === 'right' ? 9000 : 9240);
    // elbow re-solved with the bone lengths of the kit solution, bent out, down and back behind the torso (CP-P02, AN05); the lap is kept
    // low (0.15 m) so it does not hide the forearm
    const s = side === 'right' ? 1 : -1, E = elbowIK(q0.S, q0.hand.wrist, bodyDir(body, [s * pole[0], pole[1], pole[2]]), dist3(q0.S, q0.E), dist3(q0.E, q0.hand.wrist));
    const q = {...q0, E};
    placed.push(q);
    const to = camPoint(c, q.hand.wrist), via = camPoint(c, q.E);
    return to && via ? {to, via, noHand: true, exact: true} : undefined;
  };
  const rArm = arm('right', o.r, o.rPole), lArm = arm('left', o.l, o.lPole);
  // glance (batch 3 test): the body stays square to the lens and the card turns three-quarter toward his left shoulder (frame right, kit
  // `quarter: 'right'`); the batch 1 switch (whole card to the kit 'left' view) faced the wrong way and the profile head on the front body drew
  // greyed (batch 3 frame L8)
  const turned = (o.glance ?? 0) > 0.5;
  const a = paintFigureAt(p, c, OHM, {at: body.at, view: 'front', t: o.t, seed: o.seed, face: o.face, faceState: o.faceState, shadow: false, fig: {seated: true, rArm, lArm, ...(turned ? {quarter: 'right' as const} : {})}});
  if (!a) return null;
  const px = a.chin - a.headTop;
  if (!turned) paintGumCheeks(p, o.seed + 40, a.head, a.chin, px, o.cheeks ?? 0);
  paintTufts(p, o.seed + 60, a.head, a.headTop, px);
  // the lap: legs inside the bag toward the lens, the opening round his waist, side zip on his left (frame right)
  paintBag(p, c, o.seed + 100, hips[0] - 0.08, hips[0] + 0.92, hips[2], 0.6, 0.15, C.ohmBag, C.ohmBagShade, 0.2, 0.75);
  if (o.id) rec(o.id, {'ohm head x': Math.round(a.head[0]), 'ohm head y': Math.round(a.head[1]), 'ohm head top y': Math.round(a.headTop), 'ohm chin y': Math.round(a.chin), 'ohm head px': Math.round(px), 'ohm top y': Math.round(a.top)});
  return {body, placed, head: a.head, headTop: a.headTop, chin: a.chin, headPx: px};
};

/** The kit 3D hands of the placed arms (hand-only: the rig arm runs to the wrist) for the shot Overlay. */
export const handArms = (placed: MidPlaced[]): Hand3DArm[] => placed.map((q) => ({hand: q.hand, elbow: q.E, handOnly: true}));
/** Gum pellet display scale over the kit `pill` (2 cm): enlarged beyond real size so it reads (coordinator, batch 2). */
export const PELLET_SCALE = 2;
/** A prop in a placed hand: `pinch` (a gum pellet, `pill`) or `grip` (the gum pack, `card`), facing the lens. */
export const heldProp = (q: MidPlaced, id: 'pill' | 'card'): Prop3D => {
  // AN07: the pellet sits a little proud of the finger pads toward the lens; the pack stands up out of the fist by 5 cm so it reads
  const sk = macroSkeleton(q.hand), o = id === 'pill' ? LANDMARKS.pinch(sk) : LANDMARKS.grip(sk, 0.004);
  const fr = frameOf(id === 'pill' ? [o[0] + 0.03, o[1] + 0.012, o[2]] : [o[0] + 0.01, o[1] + 0.05, o[2]], [0, 1, 0], [1, 0, 0]);
  // coordinator decision (batch 2): the pellet is drawn at 2x real size so it reads at 270 px (Hands3D applies the frame axes as a basis)
  const k = id === 'pill' ? PELLET_SCALE : 1, sc = (v: V3): V3 => [v[0] * k, v[1] * k, v[2] * k];
  return {id, frame: {...fr, x: sc(fr.x), y: sc(fr.y), z: sc(fr.z)}};
};

/** FOOT family set: the tent from the foot end, door open off frame right with its gold shaft across the groundsheet and the bags. */
export const paintFootSet = (p: Painter, c: YCam, seed: number) => {
  paintTentInside(p, c);
  // Fah's empty bag, unzipped and flat (she is outside), along -z; the pads
  paintBag(p, c, seed + 20, -1.0, 0.95, -0.31, 0.6, 0.06, C.fahBag, C.fahBagShade, 0, 0.75);
  // the door shaft: low sun through the open door (-z wall), a gold parallelogram across the groundsheet toward +z and a glow on the wall
  wWash(p, c, seed + 40, '#ffd98a', 150, [[-0.05, 0.004, -0.75], [0.45, 0.004, -0.75], [0.2, 0.004, 0.25], [-0.3, 0.004, 0.25]], 0.4, 0.3);
  wWash(p, c, seed + 41, '#fff0c0', 110, [[0.05, 0.005, -0.75], [0.3, 0.005, -0.75], [0.12, 0.005, 0.0], [-0.13, 0.005, 0.0]], 0.4, 0.3);
};
