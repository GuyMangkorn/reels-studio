import type {Pt} from '../kit/painter';
import {ellipse, limbShape, mitten, thumbLocal, type Piece, type PieceCtx, type Pose, type Rig, type Shape} from './cutout';
import {EG} from './style';

// EDU-EP35-SHORT cast on `new: egypt-cutout-rig` (Film, W3.1 group 1, 2026-11-22; brief VD35-04–VD35-07). Composite view: profile head with a
// frontal almond eye, frontal shoulders and chest, profile hips, legs and feet. Figure space: px at workman scale 1 (standing about 540 px, head
// about 100 px chin to crown, 5.4 heads), origin at the hip pivot, x toward the face (the figure faces +x; `drawFigure` mirrors for −x), y down.
// Arms: the arm on the back shoulder (local −x) is the RIGHT arm when the figure faces +x (frontal chest), the LEFT arm when it faces −x; the
// thumb of each mitten follows the hand-drawing thumb rule in the painted picture (`thumbLocal`).

export type Face = 'plain' | 'smug' | 'sigh' | 'offended' | 'ouch' | 'happy' | 'blink';
export type HandSpec = {kind: 'open' | 'fist' | 'point'; shows: 'palm' | 'back'};
export type Dress = {
  id: string;
  skin: string;
  kilt: string;
  kiltLong?: boolean;
  hair: 'cap' | 'shaved' | 'wig' | 'crown';
  headband?: string;
  plump?: boolean;
  collar?: boolean;
  beard?: boolean;
};

export const WORKMAN: Dress = {id: 'W1', skin: EG.skin, kilt: EG.gypsum, hair: 'cap'};
/** Six crew dressings for the forty (brief VD35-06); W5 is Seba (blue headband only). */
export const CREW: Dress[] = [
  WORKMAN,
  {id: 'W2', skin: EG.skinDeep, kilt: EG.linenShade, hair: 'cap'},
  {id: 'W3', skin: EG.skin, kilt: '#e8c98a', hair: 'cap'},
  {id: 'W4', skin: EG.skinDeep, kilt: EG.gypsum, hair: 'cap'},
  {id: 'W5', skin: EG.skin, kilt: EG.linenShade, hair: 'cap', headband: EG.blue},
  {id: 'W6', skin: EG.skinDeep, kilt: '#e8c98a', hair: 'cap'},
];
export const SCRIBE: Dress = {id: 'SCRIBE', skin: EG.skin, kilt: EG.gypsum, kiltLong: true, hair: 'shaved', plump: true};
export const SUPERIOR: Dress = {id: 'SUPERIOR', skin: EG.skin, kilt: EG.gypsum, kiltLong: true, hair: 'wig', collar: true};
export const PHARAOH: Dress = {id: 'PHARAOH', skin: EG.skin, kilt: EG.yellowOchre, hair: 'crown', collar: true, beard: true};

/** Hierarchic scale (brief scale baseline; R1.1 scribe 1.1, see the W3 group 1 section of the brief). */
export const SCALE = {workman: 1, scribe: 1.1, superior: 1.25, pharaoh: 2.45} as const;

const torsoPts = (plump?: boolean): Pt[] => plump
  ? [[-44, 0], [-50, -40], [-58, -88], [-72, -110], [-77, -121], [-67, -132], [-20, -137], [20, -137], [67, -132], [77, -121], [73, -110], [68, -86], [66, -52], [58, -16], [48, 0]]
  : [[-36, 0], [-40, -40], [-52, -90], [-70, -112], [-74, -122], [-64, -132], [-20, -136], [20, -136], [64, -132], [74, -122], [70, -112], [56, -90], [44, -40], [36, 0]];

const HEAD: Pt[] = [[-13, 8], [-13, -26], [-30, -40], [-42, -58], [-46, -82], [-40, -106], [-22, -124], [2, -130], [24, -124], [37, -108], [41, -94], [44, -86], [50, -76], [56, -68], [50, -62], [48, -57], [51, -52], [46, -48], [48, -42], [45, -33], [34, -27], [20, -25], [13, -20], [13, 8]];

const eyeShapes = (face: Face): Shape[] => {
  const out: Shape[] = [
    {pts: [[12, -85], [20, -90], [30, -91], [38, -87], [30, -82], [20, -81]], fill: '#f4ecdc', w: 2.2, curve: 0.5},
    {pts: ellipse(28, -86, 4.2, 4.2, 10), fill: EG.black, line: false},
    {pts: [[38, -87], [26, -92], [12, -86], [6, -85]], stroke: EG.black, w: 2.6, curve: 0.4}, // kohl line, short (a long one met the ear and read as spectacles)
  ];
  if (face === 'sigh') out.push({pts: [[12, -85], [20, -90], [30, -91], [38, -87], [30, -86], [18, -86]], fill: EG.skinDeep, w: 2.2});
  // blink (group 2b, the mural king in B04-SH02): the lid covers the whole eye, the closed lid reads as one black curve under the kohl line.
  if (face === 'blink') out.splice(0, 2, {pts: [[12, -85], [20, -90], [30, -91], [38, -87], [30, -82], [20, -81]], fill: EG.skin, line: false}, {pts: [[12, -85], [20, -82.5], [30, -82.5], [38, -86]], stroke: EG.black, w: 2.6, curve: 0.5});
  const brow: Pt[] = face === 'offended' ? [[14, -100], [26, -96], [38, -93]] : face === 'ouch' || face === 'smug' ? [[14, -97], [26, -103], [38, -100]] : [[14, -97], [26, -100], [38, -98]];
  out.push({pts: brow, stroke: EG.black, w: 3.2, curve: 0.5});
  const mouth: Pt[] | null = face === 'smug' || face === 'happy' ? [[42, -48], [46, -47], [49, -50]] : face === 'ouch' ? [[43, -49], [47, -46]] : face === 'offended' ? [[42, -47], [48, -48]] : null;
  if (mouth) out.push({pts: mouth, stroke: EG.black, w: 2, curve: 0.4});
  return out;
};

const headShapes = (d: Dress, face: Face, penBehindEar: boolean): Shape[] => {
  const out: Shape[] = [{pts: HEAD, fill: d.skin, curve: 0.3}];
  if (d.hair === 'cap') out.push({pts: [[36, -110], [22, -126], [0, -134], [-22, -130], [-42, -113], [-49, -86], [-43, -60], [-32, -46], [-18, -48], [-14, -64], [-2, -70], [6, -92], [20, -104], [34, -103]], fill: EG.black, curve: 0.4});
  if (d.hair === 'wig') out.push({pts: [[34, -110], [20, -128], [-2, -136], [-28, -130], [-48, -110], [-56, -70], [-54, -18], [-36, -14], [-20, -22], [-14, -56], [-2, -70], [6, -92], [20, -104], [34, -103]], fill: EG.black, curve: 0.3},
    ...[0, 1, 2, 3].map((i): Shape => ({pts: [[-40 + i * 6, -104 + i * 4], [-46 + i * 5, -60], [-44 + i * 5, -22]], stroke: '#3a332c', w: 1.6})));
  if (d.headband) out.push({pts: [[39, -102], [10, -112], [-24, -112], [-46, -98], [-47, -88], [-24, -101], [10, -101], [41, -93]], fill: d.headband});
  if (d.hair === 'crown') out.push(
    // Double crown (generic king, no name anywhere): the red crown's back pillar and the white crown inside it.
    {pts: [[-44, -100], [-46, -150], [-30, -150], [-28, -126], [30, -126], [40, -100], [34, -86], [-10, -84], [-40, -60]], fill: EG.redOchre, curve: 0.2},
    {pts: [[-24, -126], [-18, -200], [-2, -224], [14, -206], [22, -126]], fill: EG.gypsum, curve: 0.5},
    {pts: [[30, -122], [44, -150], [52, -146]], stroke: EG.redOchre, w: 3},
  );
  if (d.beard) out.push({pts: [[34, -32], [40, -8], [32, -6], [26, -28]], fill: EG.black, curve: 0.2});
  // Pen tucked behind the ear: drawn before the ear so the ear sits over it; no black tip (a dark tip at the temple read as a second brow, v3).
  if (penBehindEar) out.push({pts: [[-46, -58], [-2, -110]], stroke: EG.reed, w: 5, curve: 0});
  // Ear: a C-shape set back from the eye (UT: a round ear plus the kohl line read as spectacles on CK01 v2).
  const ear: Pt[] = [[-6, -88], [-16, -90], [-22, -80], [-20, -66], [-12, -62], [-8, -68]];
  out.push({pts: ear, fill: d.skin, line: false}, {pts: ear.slice(0, 5), stroke: EG.black, w: 2, curve: 0.5}, {pts: [[-10, -82], [-15, -76], [-12, -70]], stroke: EG.skinDeep, w: 1.8, curve: 0.5});
  out.push(...eyeShapes(face));
  return out;
};

const kiltStand = (d: Dress): Shape[] => {
  if (d.kiltLong) return [
    {pts: [[-46, -22], [44, -22], [52, 40], [58, 200], [-50, 206], [-54, 60]], fill: d.kilt, curve: 0.25},
    {pts: [[30, -10], [56, 120], [44, 196]], stroke: EG.linenShade, w: 2},
    {pts: [[-46, -22], [44, -22], [45, -12], [-47, -12]], fill: d.kilt},
  ];
  return [
    {pts: [[-42, -22], [42, -22], [48, 30], [54, 84], [-46, 88], [-50, 40]], fill: d.kilt, curve: 0.25},
    {pts: [[8, -16], [62, 78], [30, 86]], fill: d.id === 'PHARAOH' ? EG.blue : EG.gypsum, curve: 0.1}, // front flap
    ...(d.id === 'PHARAOH' ? [0, 1, 2, 3].map((i): Shape => ({pts: [[-30 + i * 16, -12], [-34 + i * 18, 80]], stroke: '#b9862f', w: 1.6})) : []),
    {pts: [[-42, -22], [42, -22], [43, -12], [-43, -12]], fill: d.id === 'PHARAOH' ? EG.blue : d.kilt},
  ];
};
/** Kilt over the lap when seated: hips on the mat, thighs forward. */
const kiltSeat = (d: Dress): Shape[] => [
  {pts: [[-46, -22], [44, -22], [70, -6], [128, -4], [136, 22], [-52, 24], [-54, 0]], fill: d.kilt, curve: 0.25},
  {pts: [[40, -14], [100, 6], [130, 8]], stroke: EG.linenShade, w: 2},
  {pts: [[-46, -22], [44, -22], [45, -12], [-47, -12]], fill: d.kilt},
];

const foot = (skin: string): Pt[] => [[-14, -8], [-19, 8], [-12, 19], [58, 19], [66, 13], [58, 6], [22, 1], [10, -9]];

export type FigureOpts = {face?: Face; hands?: {B?: HandSpec; F?: HandSpec}; seated?: boolean; penBehindEar?: boolean; props?: Piece[]};

/** One figure rig for a dressing. Pieces: pelvis, kilt, torso, head, armB/foreB/handB (back shoulder), armF/foreF/handF, thighN/shinN/footN (near
 *  leg), thighF/shinF/footF (far leg). `props` are extra pieces parented to any of these (pen, flake, sack, staff). */
export const makeFigure = (d: Dress, o: FigureOpts = {}): Rig => {
  const face = o.face ?? 'plain';
  const hB = o.hands?.B ?? {kind: 'open', shows: 'back'}, hF = o.hands?.F ?? {kind: 'open', shows: 'back'};
  const limb = (len: number, w0: number, w1: number): Shape[] => [limbShape(len, w0, w1, d.skin)];
  const hand = (local: 'back' | 'front', spec: HandSpec) => (ctx: PieceCtx): Shape[] => mitten(40, 24, thumbLocal(ctx.side(local), spec.shows, ctx.facing), spec.kind, d.skin);
  const torso: Shape[] = [{pts: torsoPts(d.plump), fill: d.skin, curve: 0.3}];
  if (d.plump) torso.push({pts: [[-40, -64], [0, -58], [46, -66]], stroke: EG.skinDeep, w: 2.4, curve: 0.5}, {pts: [[-34, -40], [6, -34], [52, -42]], stroke: EG.skinDeep, w: 2.2, curve: 0.5});
  if (d.id === 'SCRIBE') torso.push({pts: [[60, -128], [-36, -8]], stroke: '#5a3a22', w: 2.4, curve: 0}); // pen-case cord
  if (d.collar) torso.push(
    {pts: [[-62, -130], [-30, -136], [30, -136], [62, -130], [50, -104], [20, -92], [-20, -92], [-50, -104]], fill: EG.blue, curve: 0.4},
    {pts: [[-54, -118], [-20, -104], [20, -104], [54, -118]], stroke: EG.yellowOchre, w: 3.2, curve: 0.4},
    {pts: [[-46, -108], [-18, -98], [18, -98], [46, -108]], stroke: EG.malachite, w: 3, curve: 0.4},
  );
  const pieces: Piece[] = [
    {id: 'pelvis', parent: null, at: [0, 0], z: 5, shapes: [{pts: [[-36, -24], [40, -24], [46, 16], [-40, 22]], fill: d.skin, line: false}]},
    {id: 'thighF', parent: 'pelvis', at: [6, 0], z: 10, shapes: limb(115, 44, 34)},
    {id: 'shinF', parent: 'thighF', at: [0, 115], z: 11, shapes: limb(122, 32, 22)},
    {id: 'footF', parent: 'shinF', at: [0, 122], z: 12, shapes: [{pts: foot(d.skin), fill: d.skin, curve: 0.3}]},
    {id: 'thighN', parent: 'pelvis', at: [-6, 0], z: 20, shapes: limb(115, 44, 34)},
    {id: 'shinN', parent: 'thighN', at: [0, 115], z: 21, shapes: limb(122, 32, 22)},
    {id: 'footN', parent: 'shinN', at: [0, 122], z: 22, shapes: [{pts: foot(d.skin), fill: d.skin, curve: 0.3}]},
    {id: 'torso', parent: 'pelvis', at: [0, -18], z: 30, shapes: torso},
    {id: 'kilt', parent: 'pelvis', at: [0, 0], z: 32, shapes: o.seated ? kiltSeat(d) : kiltStand(d)},
    {id: 'head', parent: 'torso', at: [8, -134], z: 40, shapes: headShapes(d, face, !!o.penBehindEar)},
    {id: 'armB', parent: 'torso', at: [-58, -118], z: 50, shapes: limb(100, 30, 25)},
    {id: 'foreB', parent: 'armB', at: [0, 100], z: 51, shapes: limb(88, 25, 19)},
    {id: 'handB', parent: 'foreB', at: [0, 86], z: 52, shapes: hand('back', hB)},
    {id: 'armF', parent: 'torso', at: [58, -118], z: 55, shapes: limb(100, 30, 25)},
    {id: 'foreF', parent: 'armF', at: [0, 100], z: 56, shapes: limb(88, 25, 19)},
    {id: 'handF', parent: 'foreF', at: [0, 86], z: 57, shapes: hand('front', hF)},
    ...(o.props ?? []),
  ];
  return {pieces};
};

// Props (pieces parented to a hand or the torso; local frame = the parent's).
/** Reed pen held in a fist: along the hand's +y past the fingers, black tip. `back` sets the end behind the fist. */
export const penProp = (parent: string, z: number, len = 120): Piece => ({id: 'pen', parent, at: [0, 18], z, prop: true, shapes: [
  {pts: [[0, -len * 0.35], [0, len * 0.65]], stroke: EG.reed, w: 4.5, curve: 0},
  {pts: [[0, len * 0.6], [0, len * 0.7]], stroke: EG.black, w: 4.5, curve: 0},
]});
/** Upright staff of office in a fist (the fist hangs straight down, so local y is world vertical). */
export const staffProp = (parent: string, z: number, up = 520, down = 286): Piece => ({id: 'staff', parent, at: [0, 16], z, prop: true, shapes: [
  {pts: [[-5, -up], [5, -up], [5, down], [-5, down]], fill: EG.wood, w: 2},
]});
/** Grain sack (on the shoulder, parented to the torso). */
export const sackProp = (parent: string, at: Pt, z: number): Piece => ({id: 'sack', parent, at, z, prop: true, shapes: [
  {pts: [[-70, -36], [-50, -62], [10, -66], [70, -50], [84, -10], [64, 30], [-10, 40], [-74, 20], [-86, -10]], fill: '#d8c08c', curve: 0.45},
  {pts: [[-58, -50], [-70, -72], [-48, -78], [-44, -58]], fill: '#d8c08c', curve: 0.4},
  {pts: [[-20, -40], [30, -38], [56, -20]], stroke: '#a88a56', w: 2, curve: 0.5},
]});

// Poses (angles in degrees, counter-clockwise positive for the figure facing +x; `ground` = the pieces resting on the baseline).
const STAND_FEET = ['footN', 'footF'];
export const POSES = {
  stand: {a: {thighF: 9, shinF: -2, footF: -7, thighN: -8, shinN: 3, footN: 5, armF: 5, foreF: 3, armB: -5, foreB: 2}, ground: STAND_FEET},
  // Walk: the composite view swings the front-shoulder arm forward and the back-shoulder arm back at contact (wall-painting convention; an arm crossing
  // the frontal chest read as a slouch on CK01 v2). walkC is walkA with the legs swapped.
  walkA: {a: {thighF: 24, shinF: -4, footF: -20, thighN: -20, shinN: -14, footN: 19, armF: 18, foreF: 10, armB: -18, foreB: 6, torso: -2}, ground: STAND_FEET},
  walkC: {a: {thighN: 24, shinN: -4, footN: -20, thighF: -20, shinF: -14, footF: 19, armF: 14, foreF: 10, armB: -14, foreB: 6, torso: -2}, ground: STAND_FEET},
  walkB: {a: {thighF: -3, shinF: 0, footF: 3, thighN: 16, shinN: -44, footN: 28, armB: 4, foreB: 6, armF: -4, foreF: 4}, ground: ['footF']},
  hop: {a: {thighF: -2, shinF: 2, footF: 0, thighN: 46, shinN: -96, footN: 40, armF: 72, foreF: 18, armB: -58, foreB: -22, torso: 5, head: 6}, ground: ['footF'], lift: 24},
  sit: {a: {thighN: 86, shinN: -56, footN: -30, thighF: 112, shinF: -124, footF: 12, armF: 62, foreF: 34, armB: -10, foreB: 30, torso: -6, head: -10}, ground: ['pelvis', 'footN']},
  carry: {a: {thighF: 18, shinF: -30, footF: 12, thighN: -6, shinN: -22, footN: 28, armB: 178, foreB: 62, handB: 30, armF: 26, foreF: 34, torso: -4, head: -2}, ground: STAND_FEET},
  // Scribe, seated on his mat (near leg folded flat, far knee raised).
  write: {a: {thighN: 90, shinN: -176, footN: 86, thighF: 150, shinF: -118, footF: -32, torso: -5, head: -6, armF: 30, foreF: 66, handF: -18, armB: 12, foreB: 62}, ground: ['pelvis', 'footF']},
  penUp: {a: {thighN: 90, shinN: -176, footN: 86, thighF: 150, shinF: -118, footF: -32, torso: 5, head: 8, armF: 140, foreF: 34, handF: 10, armB: 12, foreB: 62}, ground: ['pelvis', 'footF']},
  sigh: {a: {thighN: 90, shinN: -176, footN: 86, thighF: 150, shinF: -118, footF: -32, torso: -9, head: -16, armF: 24, foreF: 52, armB: 20, foreB: 58}, ground: ['pelvis', 'footF']},
  pointUp: {a: {thighN: 90, shinN: -176, footN: 86, thighF: 150, shinF: -118, footF: -32, torso: 3, head: 12, armF: 176, foreF: 2, handF: 2, armB: 12, foreB: 62}, ground: ['pelvis', 'footF']},
  holdUp: {a: {thighN: 90, shinN: -176, footN: 86, thighF: 150, shinF: -118, footF: -32, torso: 4, head: 6, armF: 96, foreF: 52, handF: 10, armB: 70, foreB: 84, handB: 10}, ground: ['pelvis', 'footF']},
  // Mural king (group 2b, VD35-22): standing, the front arm raised forward in greeting (forearm up, open hand), the back arm down.
  greet: {a: {thighF: 9, shinF: -2, footF: -7, thighN: -8, shinN: 3, footN: 5, armF: 62, foreF: 96, handF: 6, armB: -5, foreB: 2}, ground: STAND_FEET},
  superior: {a: {thighF: 7, shinF: -2, footF: -5, thighN: -7, shinN: 2, footN: 5, armF: 28, foreF: 62, handF: -90, armB: -4, foreB: 3}, ground: STAND_FEET},
} satisfies Record<string, Pose>;
