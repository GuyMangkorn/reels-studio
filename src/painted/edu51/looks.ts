// EDU-EP51-SHORT W3.1 look stills, thumbnails and look frames (Film, 28 Nov 2026; EDU-EP51-BRIEF-R1 "Look stills and look frames needed", EDU-EP51-BOARD-R1
// camera lines). Painted parts (SET-SOFA, SET-LINEUP, Jay and the viewers) paint on one BrushCanvas; PHONE-UI, the clips and the inserts are SVG layers
// over it (look.tsx). Cameras follow the brief's ycam convention (orbit pivot, r, yaw deg, eye, f, pitch deg). Thumbnails (`-T<n>`) paint with
// `draft` (flat washes, no texture marks); the finished look frames paint the picked framing in full.
// Render: sh scripts/edu-series/ep51/short/render-looks.sh <version> [IDs]; geometry: node --import tsx scripts/edu-series/ep51/short/measure-looks.ts
import type {FigAnchors, FigPose} from '../kit/cast';
import type {ExpressionId} from '../kit/expressions';
import type {FaceState} from '../kit/head';
import type {ArmM, Lap} from './jay';
import type {Painter, Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {JAY, paintBowl, paintPhoneDown, paintSofaCurl, paintBowlHeld, paintPhoneHeld, paintSeated, paintSpillOn, SEAT_ARMS, VIEWERS} from './jay';
import {ell, inkLine, washAt} from '../kit/draw';
import {CHAIR_X, contact, lampGlow, orbit, paintArmchair, paintLineupBack, paintPillow, paintRoomBack, paintSofa, paintSpot} from './set';

export type Card = {kind: 'ball' | 'cat'; state: string; scale?: number; origin?: [number, number]; box?: {x0: number; y0: number; w: number; h: number}; tilt?: number};
export type Insert = {kind: 'brain'; side?: number; mid?: number; head?: number; glyph?: number; push?: number} | {kind: 'torso'; slide?: number; push?: number; drift?: number} | {kind: 'adult'};
export type LookDef = {paper: string; caption?: string; label?: boolean; paint?: (p: Painter) => void; card?: Card; insert?: Insert};

/** Anchors of every figure painted by the last paint call (measure-looks.ts reads them). */
export const MEASURE: {who: string; a: FigAnchors; u: number}[] = [];
const note = (who: string, a: FigAnchors | null, u: number) => { if (a) MEASURE.push({who, a, u}); };

// ---------------------------------------------------------------------------------------------------------------- SET-SOFA shots
export const JAY_HIP: V3 = [0.30, 0.45, -0.35];
export const FEET_Z = 0.0;
export const BOWL_FLOOR: V3 = [-0.14, 0.0, 0.20];
type JayPose = 'sit' | 'wince' | 'spill' | 'curl';

const ouchFace = {face: 'ouch' as const, faceState: {mouth: 'clench' as const}};

/** Jay curled (`new: sofa-curl`, fix round L5): on his right side on the seat, back to the lens, head pushed into the pillow on the right arm (jay.ts). */
const paintCurl = (p: Painter, c: YCam) => {
  const r = paintSofaCurl(p, c, CURL_BASE);
  if (r) MEASURE.push({who: 'JAY-CURL', a: {head: r.anchors.head} as unknown as FigAnchors, u: r.u});
};
const CURL_BASE: V3 = [0.0, 0.46, -0.30];

export const sofaShot = (cam: YCam, pose: JayPose, {draft = false, steam = true}: {draft?: boolean; steam?: boolean} = {}) => (p: Painter) => {
  MEASURE.length = 0;
  paintRoomBack(p, cam, {draft});
  paintSofa(p, cam, {draft});
  if (pose !== 'curl') paintPillow(p, cam, undefined, {draft});
  if (pose === 'spill' || pose === 'curl') {
    contact(p, cam, 51800, [BOWL_FLOOR[0], 0.006, BOWL_FLOOR[2]], 0.11, 110);
    const q = camPoint(cam, [BOWL_FLOOR[0], 0.08, BOWL_FLOOR[2]])!, u = camUnit(cam, BOWL_FLOOR);
    paintBowl(p, q[0], q[1], 0.09 * u, 0.09 * u * Math.max(0.25, Math.sin(Math.atan2(cam.y - 0.08, Math.hypot(cam.x - BOWL_FLOOR[0], cam.z - BOWL_FLOOR[2])))), 0.075 * u, 51810);
  }
  if (pose === 'curl') {
    // the pillow on the right arm behind his head, the phone face-down on the seat by his feet, then Jay curled with the back of his head in the pillow
    paintPillow(p, cam, [0.80, 0.64, -0.42], {draft});
    paintPhoneDown(p, cam, [-0.36, 0.462, -0.10]);
    paintCurl(p, cam);
  } else {
    const held = (q: Painter, a: FigAnchors, u: number) => {
      if (pose === 'spill') paintSpillOn(q, a, u);
      else { paintBowlHeld(q, a.lHand, u, {steam}); paintPhoneHeld(q, a.rHand, u); }
    };
    const face = pose === 'sit' ? {face: 'happy' as const} : pose === 'wince' ? ouchFace : {face: 'shock' as const};
    const {a, u} = paintSeated(p, cam, {hip: JAY_HIP, feetZ: FEET_Z, ...face, arms: pose === 'spill' ? SEAT_ARMS.handsUp : SEAT_ARMS.phoneBowl, held});
    // (W5.2: the wince's `headCock: -0.04` was degrees, no visible effect; dropped so the locked frames stay as approved)
    note(`JAY-${pose.toUpperCase()}`, a, u);
  }
  lampGlow(p, cam);
};

// ---------------------------------------------------------------------------------------------------------------- SET-LINEUP
/** Fix round L2 (28 Nov 2026): Jay's full jolt (hop 0.08 m, head sunk into raised shoulders, wide `ouch`, phone pulled to the chest, LEFT hand
 *  gripping the armrest, jolt marks), a visible light pool on his chair and the other three slightly dimmer; viewers' eyes on their phones. */
export const lineupShot = (cam: YCam, {draft = false, spot = 1}: {draft?: boolean; spot?: number} = {}) => (p: Painter) => lineupFrame(p, cam, {draft, spot});

/** One line-up figure's state (W5.2 G3 per-frame tracks). Absent fields take the locked LF-LINEUP values. */
export type LineupFig = {face?: ExpressionId; faceState?: Partial<FaceState>; arms?: {r: ArmM; l: ArmM}; fig?: Partial<FigPose>; armsRide?: boolean;
  /** replaces the default phone in the RIGHT mitten */ held?: (p: Painter, a: FigAnchors, u: number) => void;
  /** Round 4 E2: extra lap fields over the chair's swing (only with `lap`); absent = Round 3 legs. */ lap?: Lap};
/** One SET-LINEUP frame (Boss, W5.2 G3, 28 Nov 2026; BOARD-R3 B03-SH03/SH04). `spot` 0..1 ramps the pool on Jay's chair; `shade` 0..1 the soft
 *  dark wash over V1-V3 (default = spot); `marks` the jolt marks (default true); `v[i]` / `jay` override the figures. Defaults paint LF-LINEUP. */
/** Round 3 D1 (Film): `lap` = the jay.ts lap staging for all four (torso back on the cushion, episode legs, knees swung per chair). Look frames omit it. */
const LINEUP_SWING = [0.10, -0.08, 0.09, 0.14];
export const lineupFrame = (p: Painter, cam: YCam, {draft = false, spot = 1, shade, marks = true, v = [], jay: J = {}, lap = false}: {draft?: boolean; spot?: number; shade?: number; marks?: boolean; v?: LineupFig[]; jay?: LineupFig; lap?: boolean} = {}): {a: FigAnchors | null; u: number}[] => {
  MEASURE.length = 0;
  const out: {a: FigAnchors | null; u: number}[] = [];
  paintLineupBack(p, cam, {draft});
  if (spot > 0) paintSpot(p, cam, CHAIR_X[3], spot);
  // far to near by camera distance (the arc puts one end nearer)
  const order = [0, 1, 2, 3].sort((i, j) => Math.hypot(cam.x - CHAIR_X[j], cam.z) - Math.hypot(cam.x - CHAIR_X[i], cam.z));
  for (const i of order) {
    const x = CHAIR_X[i];
    paintArmchair(p, cam, x, 51900 + i * 100, {draft});
    const jay = i === 3, o = jay ? J : (v[i] ?? {});
    const base = jay ? {face: 'ouch' as const, faceState: {mouth: 'shout' as const} as Partial<FaceState>} : {face: 'worried' as const, faceState: {look: [0.05, 0.6] as Pt} as Partial<FaceState>};
    const {a, u} = paintSeated(p, cam, {def: jay ? JAY : VIEWERS[i], hip: [x, 0.45, -0.30], feetZ: 0.0, seed: jay ? undefined : 52000 + i,
      face: o.face ?? base.face, faceState: o.faceState ?? base.faceState,
      arms: o.arms ?? (jay ? SEAT_ARMS.jolt : SEAT_ARMS.phoneThigh), held: o.held ?? ((q, an, uu) => paintPhoneHeld(q, an.rHand, uu)),
      fig: o.fig ?? (jay ? {lift: 0.08, nod: [0, 0.14]} : {}), armsRide: o.armsRide, ...(lap ? {lap: {swing: LINEUP_SWING[i], ...o.lap}} : {})});
    note(jay ? 'V4-JAY' : `V${i + 1}`, a, u);
    out[i] = {a, u};
    if (jay && a && marks) joltMarks(p, a, u);
  }
  const sh = shade ?? spot;
  if (sh > 0) dimOthers(p, cam, sh);
  return out;
};
/** Comic jolt marks: three short strokes each side of Jay's shoulders and a hop gap mark under the seat. */
const joltMarks = (p: Painter, a: FigAnchors, u: number) => {
  const col = '#3a2a1c';
  [-1, 1].forEach((sg, k) => {
    const sh = sg < 0 ? a.rShoulder : a.lShoulder;
    [0, 1, 2].forEach((j) => { const x = sh[0] + sg * (0.10 + 0.03 * j) * u, y = sh[1] - (0.10 - j * 0.07) * u; inkLine(p, 53000 + k * 10 + j, [[x, y], [x + sg * 0.06 * u, y - (0.02 - j * 0.02) * u]], {color: col, weight: 1.1, closed: false}); });
  });
};
/** The three viewers who only grimace sit a little dimmer (a soft dark wash over their part of the frame). */
const dimOthers = (p: Painter, c: YCam, amt: number) => {
  // a soft oval (no hard box edge) centred on the middle viewer, spanning V1..V3 and their chairs
  const m = camPoint(c, [-0.45, 0.62, -0.30]), l = camPoint(c, [-3.4, 0.62, -0.30]), r = camPoint(c, [0.95, 0.62, -0.30]), t = camPoint(c, [-0.45, 2.3, -0.30]);
  if (m && l && r && t) washAt(p, 53100, '#2a1e14', 0.18 * 255 * amt, ell((l[0] + r[0]) / 2, m[1], (r[0] - l[0]) / 2, (m[1] - t[1]) * 1.15, 28), 0.9, 0);
};

// ---------------------------------------------------------------------------------------------------------------- the list
const SOFA_BG = '#e9dcc4';
const CARD_BIG = {x0: 90, y0: 150, w: 900, h: 1600};
// B01-SH01 local 0: orbit pivot (0.00, 0.95, -0.30), yaw -14, r 1.95, eye 1.02, pitch -4, f 1150
const CAM_B01 = orbit([0.0, 0.95, -0.30], 1.95, -14, 1.02, 1150, -4);

export const LOOK_DEFS: Record<string, () => LookDef> = {
  // ---- look stills (SP51-1): Jay's key poses on SET-SOFA
  'LS-JAY-SIT': () => ({paper: SOFA_BG, caption: 'เจย์นั่งกินก๋วยเตี๋ยวบนโซฟา…', paint: sofaShot(orbit([0.10, 0.80, -0.35], 2.60, -10, 1.05, 1100, -6), 'sit')}),
  'LS-JAY-SIT-Q30': () => ({paper: SOFA_BG, caption: 'ปลอดภัยสุด ๆ', paint: sofaShot(orbit([0.20, 0.80, -0.35], 2.30, -30, 1.05, 1100, -6), 'sit')}),
  'LS-JAY-WINCE': () => ({paper: SOFA_BG, caption: 'แต่เราดันเสียวแปลบตาม', paint: sofaShot(orbit([0.30, 0.80, -0.20], 1.75, 8, 0.85, 1250, 0), 'wince')}),
  'LS-JAY-SPILL': () => ({paper: SOFA_BG, caption: 'เฮ้ย ก๋วยเตี๋ยว!', paint: sofaShot(orbit([0.25, 0.70, -0.20], 2.25, 24, 0.95, 1050, -6), 'spill')}),
  // B04-SH03 end camera (storyboard): Jay's curl x 560..1000, head near x 900 (fix round L5: the story camera replaces the low 26 deg test camera)
  'LS-JAY-CURL': () => ({paper: SOFA_BG, caption: 'ปิดบลูทูธแล้วนะเว้ย…', paint: sofaShot(orbit([0.05, 0.85, -0.35], 1.95, -12, 1.0, 1100, -4), 'curl')}),
  // ---- look stills: the CLIP look, card at the B04-SH02 full size (x 90..990, y 150..1750), no tilt
  ...Object.fromEntries((['freeze', 'hit', 'after'] as const).map((s) => [`LS-CLIP-BALL-${s.toUpperCase()}`, (): LookDef => ({paper: '#2a2522', label: false, card: {kind: 'ball', state: s, box: CARD_BIG, tilt: 0}})])),
  ...Object.fromEntries((['perch', 'leap', 'land', 'after'] as const).map((s) => [`LS-CLIP-CAT-${s.toUpperCase()}`, (): LookDef => ({paper: '#2a2522', label: false, card: {kind: 'cat', state: s, box: CARD_BIG, tilt: 0}})])),

  // ---- LF-SOFA thumbnails (B01-SH01 frame 0, draft): T1 card left / Jay right (storyboard camera); T2 card larger, Jay closer; T3 Jay three-quarter, card higher
  'LF-SOFA-T1': () => ({paper: SOFA_BG, caption: 'ทำไมบอลอัดเป้าคนอื่น…', paint: sofaShot(CAM_B01, 'wince', {draft: true}), card: {kind: 'ball', state: 'freeze'}}),
  'LF-SOFA-T2': () => ({paper: SOFA_BG, caption: 'ทำไมบอลอัดเป้าคนอื่น…', paint: sofaShot(orbit([0.05, 0.95, -0.30], 1.62, -14, 1.02, 1150, -4), 'wince', {draft: true}), card: {kind: 'ball', state: 'freeze', scale: 1.12, origin: [60, 560]}}),
  'LF-SOFA-T3': () => ({paper: SOFA_BG, caption: 'ทำไมบอลอัดเป้าคนอื่น…', paint: sofaShot(orbit([0.10, 0.95, -0.30], 1.95, -30, 1.02, 1150, -4), 'wince', {draft: true}), card: {kind: 'ball', state: 'freeze', origin: [300, 0], scale: 0.96}}),
  // ---- LF-BRAIN thumbnails (B03-SH01, both areas lit): T1 as specified; T2 larger head, smaller phone glyph
  'LF-BRAIN-T1': () => ({paper: '#26303d', caption: 'สมองก็เปิดวงจรความเจ็บ', insert: {kind: 'brain'}}),
  'LF-BRAIN-T2': () => ({paper: '#26303d', caption: 'สมองก็เปิดวงจรความเจ็บ', insert: {kind: 'brain', head: 1.14, glyph: 0.72}}),
  // ---- LF-LINEUP thumbnails (B03-SH03, the jolt with the spot): T1 frontal; T2 15 deg arc, chairs on a diagonal
  'LF-LINEUP-T1': () => ({paper: '#e4d2b2', caption: 'ถึงขั้นเจ็บที่ตัวเองจริง ๆ…', paint: lineupShot(orbit([0.0, 0.75, -0.25], 3.60, 0, 1.0, 1000, -3), {draft: true})}),
  'LF-LINEUP-T2': () => ({paper: '#e4d2b2', caption: 'ถึงขั้นเจ็บที่ตัวเองจริง ๆ…', paint: lineupShot(orbit([0.10, 0.75, -0.25], 3.60, -15, 1.0, 1000, -3), {draft: true})}),
  // ---- LF-TORSO thumbnails (B04-SH05 end state): T1 as specified; T2 the adult-torso fallback for comparison. Label off (VD51-04)
  'LF-TORSO-T1': () => ({paper: '#26303d', caption: 'สายประสาทยังต่อจากแถวท้อง', label: false, insert: {kind: 'torso', slide: 1, push: 1.08, drift: 20}}),
  'LF-TORSO-T2': () => ({paper: '#26303d', caption: 'สายประสาทยังต่อจากแถวท้อง', label: false, insert: {kind: 'adult'}}),
  // ---- SP51-3 stage 1 (B04-SH04: dots beside the kidneys, before the slide)
  // ---- finished look frames from the picks (fast lane, Film's pick, 28 Nov 2026): LF-SOFA T1 (card down 30 px to clear the story label), LF-BRAIN T1,
  // LF-LINEUP T1 at W3.1 (T2 framing since look fix round 1, L2), LF-TORSO T1 (dots Ø 32; wires 7 px since L3)
  'LF-SOFA': () => ({paper: SOFA_BG, caption: 'ทำไมบอลอัดเป้าคนอื่น…', paint: sofaShot(CAM_B01, 'wince'), card: {kind: 'ball', state: 'freeze', box: {x0: 70, y0: 210, w: 460, h: 818}}}),
  'LF-BRAIN': () => ({paper: '#26303d', caption: 'สมองก็เปิดวงจรความเจ็บ', insert: {kind: 'brain', push: 1.03}}),
  // fix round L2: T2 framing (15 deg arc, Jay's end nearest; viewer check thumbnail fit), r 3.60 -> 3.45 (3.25 cut V1 at the left edge), pivot x 0.22
  'LF-LINEUP': () => ({paper: '#e4d2b2', caption: 'ถึงขั้นเจ็บที่ตัวเองจริง ๆ…', paint: lineupShot(orbit([0.22, 0.75, -0.25], 3.45, -15, 1.0, 1000, -3))}),
  'LF-TORSO': () => ({paper: '#26303d', caption: 'สายประสาทยังต่อจากแถวท้อง', label: false, insert: {kind: 'torso', slide: 1, push: 1.08, drift: 20}}),
  'SP51-3-S1': () => ({paper: '#26303d', caption: 'ไข่อยู่ข้าง ๆ ไตโน่น', label: false, insert: {kind: 'torso', slide: 0, push: 1.05}}),
};
