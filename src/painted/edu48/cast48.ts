import {bodyFrame, type CastDef} from '../kit/cast';
import {hardFill, INK, inkLine} from '../kit/draw';
import type {Bite} from '../kit/head';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {dress} from '../kit/wardrobe';
import {CAP as CAP825, coneCap} from './inserts';

// EDU-EP48-SHORT cast (Boss W3.1, 27 Nov 2026; EDU-EP48-BRIEF-R1 "Cast"). Kit-intake candidates kept in the episode until delivery
// (src/painted/kit/README.md#kit-intake): `new: boy-m2`, `new: girl-m2` (teen bodies), `new: student-th-shorts`, `new: teacher-th`, and the
// mouth-held cap with its chew cycle (VD48-11, SP48-2). No kit file is edited.
//
// Teen proportions (SP48-4): the kit rig is a 4-head adult (head 0.425 m). CP-A04 gives a young teen 6.5 heads at 7.5-head realism; on the
// 4-head scale that is a bigger-headed figure than the adults (3.5 heads) but taller than the 8-year-olds (2.9-3.1). Beam at 1.58 m takes a
// near-adult head (headScale 0.86 since r2: 0.95 still read young, fixlist LF-HALL) and broad shoulders (0.39 m, v2 read as a child at 0.35): between the children (0.9 head, 3.4 heads at 1.30 m) and the adults (3.6-4.2), so he reads older than
// `boy-school` and younger than the proctor. Arms scale with height (armScale 0.92 = 1.58 / 1.72), so a hanging wrist stays at the crotch.

const SCHOOL_BOY = PEOPLE['boy-school'], SCHOOL_GIRL = PEOPLE['girl-school'];
/** `new: boy-m2`: ม.2 boy, 13-14, 1.58 m, thin; face base `boy-school` (bowl cut, round eyes, button nose). */
export const BOY_M2: CastDef = {...SCHOOL_BOY, height: 1.58, headScale: 0.86, armScale: 0.92, seed: 4810, outfit: {...SCHOOL_BOY.outfit, shoulder: 0.4}};
/** `new: girl-m2`: ม.2 girl, 1.55 m, ponytail; face base `girl-school`. */
export const GIRL_M2: CastDef = {...SCHOOL_GIRL, height: 1.55, headScale: 1.0, armScale: 0.9, seed: 4820, head: {...SCHOOL_GIRL.head, cut: 'ponytail', accent: '#26334d'}, outfit: {...SCHOOL_GIRL.outfit, shoulder: 0.33}};

/** `new: student-th-shorts`: white short-sleeve shirt, blank badge, navy shorts to the knee, white socks, black shoes. */
export const studentShorts = (def: CastDef): CastDef => {
  const d = dress(def, 'student-th-trousers');
  return {...d, outfit: {...d.outfit, pants: '#26334d', shorts: {sock: '#f2f0ea'}, shoes: '#1e1b1a', gear: {badge: '#e9e6dc'}}};
};
/** `new: teacher-th`: pale lilac short-sleeve blouse, long navy skirt, flat shoes, thin glasses. */
export const teacherTh = (def: CastDef): CastDef => ({...def, height: 1.6, head: {...def.head, glasses: true}, outfit: {...def.outfit, shoulder: 0.35, shirt: '#c9b9da', sleeve: '#c9b9da', longSleeves: false, jacket: undefined, skirt: '#2a3352', skirtHem: 0.16, pants: def.head.skin, shoes: '#2a2422'}});

/** BEAM `new: boy-m2 + new: student-th-shorts`. */
export const BEAM: CastDef = studentShorts(BOY_M2);
/** BEAM pale (LF-CORRIDOR, after the choke): skin washed toward a grey-green pallor. */
export const BEAM_PALE: CastDef = {...BEAM, head: {...BEAM.head, skin: mixColor(BEAM.head.skin, '#e4e2d2', 0.42)}};
/** NEIGHBOUR BOY `new: boy-m2` recoloured (spiky cut, darker skin) + `new: student-th-shorts`. */
export const NEIGHBOUR_BOY: CastDef = studentShorts({...BOY_M2, seed: 4830, head: {...BOY_M2.head, cut: 'spiky', skin: '#a8724a'}});
/** NEIGHBOUR GIRL `new: girl-m2 + student-th-skirt`. */
export const NEIGHBOUR_GIRL: CastDef = dress(GIRL_M2, 'student-th-skirt');
/** PROCTOR `woman-tied + new: teacher-th`. */
export const PROCTOR: CastDef = teacherTh(PEOPLE['woman-tied']);
/** DOCTOR `man-crop + doctor`. */
export const DOCTOR: CastDef = dress(PEOPLE['man-crop'], 'doctor');

/** The doctor's coat patch pockets as redrawn here (body m: top edge height, depth, and the span off the centre line), raised from the kit
 *  coat's corner creases to a height his hand reaches (user note on the R3 draft cut: the hand went into a loose box beside the coat). */
export const COAT_POCKET = {top: 0.8, h: 0.115, u0: 0.078, u1: 0.168};
/** World offset from the doctor's ground spot of the LEFT wrist, just under the pocket's mouth (`front`: his left is screen right, mid
 *  pocket; `left` view: the near side pocket on the coat's side). */
export const pocketWrist = (view: 'front' | 'left'): [number, number, number] => [view === 'front' ? (COAT_POCKET.u0 + COAT_POCKET.u1) / 2 : 0, COAT_POCKET.top - 0.028, 0];
/** Painted after the doctor (a figure `held` callback; upright P01 only). `px(u, v)`: picture point of body offset u (toward screen right)
 *  at height v. `front`: covers the kit's two corner creases and draws two equal closed patch pockets; `left`: the one near pocket. Each
 *  pocket is opaque coat cloth, so an arm that ends inside it goes in behind its top edge. */
export const paintCoatPockets = (p: Painter, view: 'front' | 'left', px: (u: number, v: number) => Pt) => {
  const coat = DOCTOR.outfit.gear!.overcoat!.color, dark = mixColor(coat, INK, 0.5), {top, h, u0, u1} = COAT_POCKET;
  const rect = (a: number, b: number, v0: number, v1: number): Pt[] => [px(a, v0), px(b, v0), px(b, v1), px(a, v1)];
  if (view === 'front') {
    const hip = bodyFrame(DOCTOR, {view}).hipV;
    for (const s of [-1, 1]) { // the kit crease: along hip - 0.06 from u 0.07 to 0.125, then down to hip - 0.17
      hardFill(p, 4884 + s, coat, rect(s * 0.071, s * 0.131, hip - 0.05, hip - 0.07));
      hardFill(p, 4887 + s, coat, rect(s * 0.117, s * 0.133, hip - 0.06, hip - 0.177));
    }
  }
  const spans = view === 'front' ? [[-u1, -u0], [u0, u1]] : [[-(u1 - u0) / 2, (u1 - u0) / 2]];
  spans.forEach(([a, b], i) => {
    const q = rect(a, b, top, top - h);
    hardFill(p, 4890 + i * 4, coat, q);
    inkLine(p, 4891 + i * 4, [q[0], q[3], q[2], q[1]], {closed: false, weight: 0.8, curve: 0, color: dark});
    inkLine(p, 4892 + i * 4, [q[0], q[1]], {closed: false, weight: 1.2, curve: 0, color: dark});
  });
};
/** NURSE `woman-ponytail + nurse`. */
export const NURSE: CastDef = dress(PEOPLE['woman-ponytail'], 'nurse');

// ------------------------------------------------------------------------------------------------------------------- cap in the teeth
/** The 825-shape cap (one definition, inserts.ts): `len` 0.034, Ø 0.0075 pen end, Ø 0.004 narrow end, the narrow end open its full width. */
export const CAP = CAP825;
/** Readability scale of the cap at Beam's mouth: in his teeth (front and profile) and in his hand on the way there. Was 3.8 up to the R3 draft
 *  cut (user: too big for Beam). The bag and forceps caps keep their own approved 2.8. */
export const MOUTH_CAP_K = 2.4;
/** Chew cycle (VD48-11): about 2.5 chews/s, a 2-3 px jaw nudge; deterministic in `t` (seconds). Returns the vertical offset in px. */
export const chewOffset = (t: number, amp = 2.5) => amp * Math.max(0, Math.sin(t * 2.5 * 2 * Math.PI));
/** The chewed cap held between the teeth (SP48-2): the narrow end sits between the face rig's own upper and lower teeth (`Bite`, kit/head.ts),
 *  which close over it, so it follows the mouth on every frame (camera, lean, nod, face). The cone leaves toward `dir` (front view: +1 = screen
 *  right = Beam's LEFT; profile: the facing side) and a little down, its open pen end out with the clip tab running on past it along the upper side.
 *  The chew nudge moves the teeth and the cap together. `u` px per metre at the head; `k` readability scale. Set `faceState.bite` to `.bite` with the
 *  `clench` mouth; after the figure is painted `end` holds the cap's outer (pen) end and `mouth` the rig mouth point (px, before any card squash). */
export const capInTeeth = (u: number, o: {t?: number; dir?: 1 | -1; k?: number; tilt?: number; seed?: number; amp?: number; bend?: number} = {}) => {
  const dir = o.dir ?? 1, k = o.k ?? MOUTH_CAP_K, s = o.seed ?? 4870;
  const ang = (o.tilt ?? 18) * Math.PI / 180, L = CAP.len * u * k, w = CAP.dw * u * k, ox = dir * Math.cos(ang), oy = Math.sin(ang);
  const held: {bite: Bite; end: Pt; mouth: Pt} = {end: [0, 0], mouth: [0, 0], bite: {side: dir, dy: 0.8 * chewOffset(o.t ?? 0, 2.5 * (o.amp ?? 1) * u / 805.6), draw: ({p, tip, mouth}) => {
    held.mouth = mouth;
    held.end = [tip[0] + ox * L * 0.94, tip[1] + oy * L * 0.94];
    coneCap(p, s, held.end, Math.atan2(-oy, -ox), L, w, {chewed: true, ends: 0.34, clipSide: dir === 1 ? 1 : -1, ink: '#1d1f55', bend: o.bend});
  }}};
  return held;
};
