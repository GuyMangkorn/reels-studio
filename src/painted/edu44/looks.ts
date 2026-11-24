import type {CastDef, FigAnchors} from '../kit/cast';
import {seatedGround} from '../kit/car-seat';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {PINEAPPLE, paintPineappleSlice, paintSaltSaucer} from '../kit/fair-props';
import {paintFigureAt, type FigureAtOpts} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {paintPrizeScooter, rideScooter, riderDef} from '../kit/scooter';
import type {V3} from '../kit/space';
import {paintTongueOut, TONGUE_FACES, type TongueVariant} from '../kit/tongue-out';
import {dress} from '../kit/wardrobe';
import {dressFair, paintFairFabric, type OutfitFairId} from '../kit/wardrobe-fair';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {qy, type Item} from '../kit/world';
import {MEASURE, rec} from './measure';
import {C, MC_AT, SEAT_LEK, SEAT_YAI, paintFairTent} from './set';

export {MEASURE};

// EDU-EP44-SHORT W3.1 look frames and element sheets (Boss, 2026-11-23; EDU-EP44-BRIEF-R1 "Look check and look frames", BOARD-R1 camera lines at
// the shot's first frame). LF-HOOK (B01-SH01), LF-TENT (B01-SH03), LF-FACE (B02-SH05), LF-INSERT (B02-SH03, a still of the insert's look: the
// animated A08 build is not part of W3.1), CK-TONGUE (A03), CK-SCOOTER (A06). Motions A04 fan-tongue and A05 salt-dip are not built yet: LF-FACE
// shows one held key of each (Lek's open RIGHT hand in front of the mouth, Yai's slice at the saucer). React-free so measure-looks.ts runs it
// headless.

export type LookDef = {shot: string; t: number; paper: string; caption?: string; insertLabel?: string; sheet?: boolean; labels?: {x: number; y: number; text: string}[]; paint: (p: Painter) => void};
const DEG = Math.PI / 180;
export const ycam = (x: number, y: number, z: number, yaw: number, f: number, hy: number, pitch = 0, cx = 0): YCam => ({x, y, z, yaw: yaw * DEG, pitch: pitch * DEG, f, hy, cx});

// ------------------------------------------------------------------------------------------------------------------- cast (brief cast table)
const P = PEOPLE;
/** LEK `man-elder + new: fair-uncle`. */
export const LEK: CastDef = dressFair(P['man-elder'], 'fair-uncle');
/** YAI `woman-elder + new: yai-floral`. */
export const YAI: CastDef = dressFair(P['woman-elder'], 'yai-floral');
/** MC `man-spiky + new: fair-mc`. */
/** YAI on the scooter: the skirt is drawn by `rideScooter` (a lap drape), not by the rig. */
const YAI_RIDE: CastDef = riderDef(YAI);
export const MC: CastDef = dressFair(P['man-spiky'], 'fair-mc');
export const KIDS: CastDef[] = [dress(P['boy-school'], 'park-casual'), dress(P['girl-school'], 'home-lounge'), dress(P['boy-school'], 'hoodie')];
const OUTFIT = new Map<CastDef, OutfitFairId>([[LEK, 'fair-uncle'], [YAI, 'yai-floral'], [MC, 'fair-mc']]);
const SEAT_Y = 0.47; // hip joint just above the 0.45 stool seat

export const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
export const W = (c: YCam, v: V3): Pt => camPoint(c, v) ?? [0, 0];

export type FigExtra = {tongue?: TongueVariant; held?: (p: Painter, a: FigAnchors, u: number) => void; /** World point of the edge that hides the lower body (the table's back edge): records the visible lead. */ cut?: V3};
export const fig = (p: Painter, c: YCam, def: CastDef, o: FigureAtOpts, id?: string, key?: string, x: FigExtra = {}): FigAnchors | null => {
  const of = OUTFIT.get(def), view = o.view ?? 'front';
  const a = paintFigureAt(p, c, def, {...o, held: (q, an, u) => {
    if (of) paintFairFabric(q, of, an, {view: o.fig?.quarter ? 'front' : view, u, seed: (o.seed ?? 1) + 7000, detail: u > 300 ? 1 : 0.6});
    if (x.tongue) paintTongueOut(q, an, {variant: x.tongue, quarter: o.fig?.quarter, quarterDeg: o.fig?.quarterDeg, seed: (o.seed ?? 1) + 7500});
    x.held?.(q, an, u);
  }});
  if (a && id && key) rec(id, {[`${key} lead px`]: Math.round(a.bottom - a.top), [`${key} head top y`]: Math.round(a.top), [`${key} chin y`]: Math.round(a.chin), [`${key} x`]: Math.round(a.head[0])});
  const q = x.cut && camPoint(c, x.cut);
  if (a && id && key && q) rec(id, {[`${key} visible lead px`]: Math.round(Math.min(a.bottom, q[1]) - a.top), [`${key} cut y`]: Math.round(q[1])});
  return a;
};
/** Seated at the contest table: P31 body with the hip joint at SEAT_Y over the stool. */
export const seated = (def: CastDef, seat: V3): V3 => seatedGround(def, [seat[0], SEAT_Y, seat[2]], 'front');
/** A slice held in a mitten (rim in the closed hand): the world centre of the slice beside the hand. */
export const heldSlice = (p: Painter, c: YCam, seed: number, at: V3) => paintPineappleSlice(p, c, seed, at, {stand: 'edge', lean: 25});

// ------------------------------------------------------------------------------------------------------------------- LF-HOOK
/** LF-HOOK, B01-SH01 frame 0: LOW camera at the tray, the hero slice face-on standing against Lek's stack 3, sunlit; behind it, soft, the other
 *  stacks, the tray rim and Lek's checked shirt at the stool (a value step down); the canopy edge glowing at the top. */
export const LF_HOOK_CAM: YCam = {...ycam(-0.55, 0.82, 0.0, 0, 1150, 650), near: 0.05}; // the slice sits at d 0.22, inside the default near plane
const lfHook = (): LookDef => {
  const c = LF_HOOK_CAM, id = 'LF-HOOK', t = 0;
  const items: Item[] = [
    {at: add(SEAT_LEK, [0, 0, 0.01]), draw: (q, cc) => fig(q, cc, LEK, {at: seated(LEK, SEAT_LEK), view: 'front', pose: 'P31', face: 'neutral', faceState: {mouth: 'flat', open: 0, look: [0, 0.9]}, t, seed: 4401, tint: {to: '#6b5645', u: 0.3}, fig: {headPitch: 0.3}}, id, 'lek (soft)')},
  ];
  return {shot: 'B01-SH01', t, paper: C.sky, caption: 'สับปะรด…', paint: (p) => paintFairTent(p, c, {extra: items, heroSlice: true, trayLit: 0.35, stackSoft: {to: '#8f8567', u: 0.4}, lekCounts: [8, 8, 7, 8, 8], rec: (kv) => rec(id, kv)})};
};

// ------------------------------------------------------------------------------------------------------------------- LF-TENT
/** LF-TENT, B01-SH03 first frame ("เริ่ม!" key): the whole tent; MC at the right end, mic in his LEFT hand at the mouth, RIGHT arm raised; Lek
 *  grabs a slice; Yai lifts the saucer with her LEFT hand; three children on the tarp in back view; the scooter and the crate on the riser. */
export const LF_TENT_CAM = ycam(0.6, 1.35, 2.6, 0, 900, 760);
const lfTent = (): LookDef => {
  const c = LF_TENT_CAM, id = 'LF-TENT', t = 0;
  const lekGrab: V3 = [-0.6 - 0.12, 0.92, -0.42], yaiSaucer: V3 = [0.75, 0.96, -0.8], yaiTray: V3 = [0.6 + 0.2, 0.78, -0.62];
  // RIGHT arm raised up and out (the 4-head rig's shoulder sits at about 1.22 m, so the hand cannot clear the head top: a V raise beside the
  // head reads as the raised arm); authored elbow `via`, both bones about 0.26 m.
  const micAt: V3 = [MC_AT[0] + 0.06, 1.33, MC_AT[2] + 0.2], raise: V3 = [MC_AT[0] - 0.49, 1.64, MC_AT[2] + 0.02], elbow: V3 = [MC_AT[0] - 0.34, 1.44, MC_AT[2] + 0.02];
  const items: Item[] = [
    {at: add(SEAT_LEK, [0, 0, 0.01]), draw: (q, cc) => fig(q, cc, LEK, {at: seated(LEK, SEAT_LEK), view: 'front', pose: 'P31', face: 'happy', t, seed: 4410, tint: {to: C.glow, u: 0.05},
      fig: {rArm: {to: W(cc, lekGrab), exact: true, fist: 1}}}, id, 'lek', {cut: [-0.6, 0.75, -0.75], held: (pp, a) => { void a; heldSlice(pp, cc, 4415, add(lekGrab, [0.0, 0.035, 0.02])); }})},
    {at: add(SEAT_YAI, [0, 0, 0.01]), draw: (q, cc) => fig(q, cc, YAI, {at: seated(YAI, SEAT_YAI), view: 'front', pose: 'P31', face: 'neutral', faceState: {look: [0, 0.5]}, t, seed: 4420, tint: {to: C.glow, u: 0.05},
      fig: {lArm: {to: W(cc, yaiSaucer), exact: true, fist: -1}, rArm: {to: W(cc, yaiTray), exact: true}}}, id, 'yai', {cut: [0.6, 0.75, -0.75], held: (pp) => paintSaltSaucer(pp, cc, 4425, add(yaiSaucer, [0.03, -0.01, 0.03]))})},
    {at: MC_AT, draw: (q, cc) => fig(q, cc, MC, {at: MC_AT, view: 'front', pose: 'P08', face: 'laugh', faceState: {mouth: 'shout', open: 0.6}, t, seed: 4430, tint: {to: C.sun, u: 0.05},
      fig: {lArm: {to: W(cc, micAt), exact: true, fist: -1}, rArm: {to: W(cc, raise), via: W(cc, elbow), exact: true, open: mittenThumbSide('right', 'palm')}}}, id, 'mc', {held: (pp, a, u) => {
        // corded handheld mic: black handle and grey grille at the mouth, the cord down to the floor
        const m = W(cc, micAt), g = W(cc, add(micAt, [-0.05, 0.085, 0.02]));
        inkLine(pp, 4436, [m, g], {closed: false, weight: 0.03 * u / 2.2, color: '#1e1c1e'});
        hardFill(pp, 4437, '#8a8e92', ell(g[0], g[1], 0.022 * u, 0.026 * u, 10));
        inkLine(pp, 4438, [m, W(cc, [MC_AT[0] + 0.15, 0.6, MC_AT[2] + 0.05]), W(cc, [MC_AT[0] + 0.3, 0.0, MC_AT[2] - 0.2])], {closed: false, weight: 0.6, color: '#1e1c1e', curve: 0.6});
      }})},
    ...KIDS.map((def, i): Item => { const at: V3 = [[-0.8, 0.2, 1.0][i], 0, [1.0, 1.15, 0.92][i]]; return {at, draw: (q, cc) => fig(q, cc, def, {at, view: 'back', pose: 'P33', t, seed: 4440 + i * 11, tint: {to: '#9a8070', u: 0.12}}, id, `child ${i + 1}`)}; }),
  ];
  return {shot: 'B01-SH03', t, paper: C.sky, caption: 'เริ่ม!', paint: (p) => paintFairTent(p, c, {extra: items, saucerOnTable: false, rec: (kv) => rec(id, kv)})};
};

// ------------------------------------------------------------------------------------------------------------------- LF-FACE
/** LF-FACE, B02-SH05 first frame: Lek tongue out (A03 lek), eyes watering, RIGHT open hand in front of the mouth (one key of A04 fan-tongue),
 *  slice in his LEFT hand on the table; Yai behind to screen right dipping a slice in the saucer held in her LEFT hand (one key of A05). Stacks
 *  Lek 2.5 / Yai 3 (VD44-04). */
export const LF_FACE_CAM = ycam(-1.4, 1.2, 0.3, 40, 1200, 560, 0, -130); // f 1200 + cx -130: Lek's face and Yai's saucer and dip hand both in frame
const lfFace = (): LookDef => {
  const c = LF_FACE_CAM, id = 'LF-FACE', t = 0;
  // A04 key: elbow down by the ribs, open palm 0.1 m in front of the mouth, off the cheek and the tongue; the slice held up in the LEFT hand above the table
  const fan: V3 = [-0.61, 1.095, -0.94], fanElbow: V3 = [-0.74, 0.93, -1.0], lekSlice: V3 = [-0.4, 0.97, -0.8];
  const yaiSaucer: V3 = [0.72, 0.98, -0.8], yaiSlice: V3 = [0.6, 1.02, -0.78];
  const items: Item[] = [
    {at: add(SEAT_YAI, [0, 0, 0.01]), draw: (q, cc) => fig(q, cc, YAI, {at: seated(YAI, SEAT_YAI), facing: [0, 1], pose: 'P31', face: 'neutral', faceState: {look: [-0.2, 0.6], mouth: 'flat'}, t, seed: 4520, tint: {to: C.glow, u: 0.06},
      fig: {lArm: {to: W(cc, yaiSaucer), exact: true, fist: -1}, rArm: {to: W(cc, yaiSlice), exact: true, fist: 1}}}, id, 'yai', {cut: [0.6, 0.75, -0.75], held: (pp) => { paintSaltSaucer(pp, cc, 4525, add(yaiSaucer, [0.02, -0.012, 0.03])); heldSlice(pp, cc, 4527, add(yaiSlice, [0.02, 0.03, 0.02])); }})},
    {at: add(SEAT_LEK, [0, 0, 0.01]), draw: (q, cc) => fig(q, cc, LEK, {at: seated(LEK, SEAT_LEK), view: 'front', pose: 'P31', face: 'neutral', faceState: TONGUE_FACES.lek, t, seed: 4510, tint: {to: C.glow, u: 0.06},
      fig: {rArm: {to: W(cc, fan), via: W(cc, fanElbow), exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: W(cc, lekSlice), exact: true, fist: -1}}}, id, 'lek', {tongue: 'lek', cut: [-0.6, 0.75, -0.75], held: (pp) => heldSlice(pp, cc, 4515, add(lekSlice, [0.0, 0.04, 0.02]))})},
  ];
  return {shot: 'B02-SH05', t, paper: C.sky, caption: 'ลูกสาม… ลิ้นลุงเป็นหมูหมักแล้ว!', paint: (p) => paintFairTent(p, c, {extra: items, saucerOnTable: false, lekCounts: [0, 0, 4, 8, 8], yaiCounts: [0, 0, 8, 8, 8], rec: (kv) => rec(id, kv)})};
};

// ------------------------------------------------------------------------------------------------------------------- LF-INSERT
/** LF-INSERT, B02-SH03 on "กรดของสับปะรด": the inside-view look (still; the animated A08 build is later). Cream drawing ground; a soft pink
 *  field (no tongue shape, no papillae); the clear gel blanket with three thin patches the tiny pineapple scissors snipped; yellow sour drops
 *  falling and seeping through the patches only; small wince lines. No eyes, mouth or teeth on the scissors; no red; nothing cut in the pink. */
const paintScissors = (p: Painter, s: number, x: number, y: number, open: number, k = 1) => {
  // silver blades (below), the diamond-hatched yellow pineapple body (pivot), green crown leaves as the finger loops (above)
  const bl = (sx: number): Pt[] => [[x, y], [x + sx * (6 + 12 * open) * k, y + 34 * k], [x + sx * (2 + 10 * open) * k, y + 38 * k], [x - sx * 2 * k, y + 4 * k]];
  hardFill(p, s, '#c9d0d6', bl(-1)); hardFill(p, s + 1, '#dfe4e8', bl(1));
  inkLine(p, s + 2, bl(-1), {weight: 0.6, color: '#6e7680'}); inkLine(p, s + 3, bl(1), {weight: 0.6, color: '#6e7680'});
  const body = ell(x, y - 6 * k, 15 * k, 20 * k, 16);
  hardFill(p, s + 4, PINEAPPLE.flesh, body);
  for (let i = -2; i <= 2; i++) { inkLine(p, s + 5 + i + 2, [[x - 13 * k, y - 18 * k + i * 7 * k], [x + 13 * k, y + 4 * k + i * 7 * k]], {closed: false, weight: 0.4, color: '#b8862a', still: true}); inkLine(p, s + 10 + i + 2, [[x + 13 * k, y - 18 * k + i * 7 * k], [x - 13 * k, y + 4 * k + i * 7 * k]], {closed: false, weight: 0.4, color: '#b8862a', still: true}); }
  inkLine(p, s + 15, body, {weight: 0.7, color: '#8a6420'});
  for (const sx of [-1, 1]) {
    const loop = ell(x + sx * 11 * k, y - 34 * k, 8 * k, 12 * k, 12, sx * 0.4);
    hardFill(p, s + 16 + (sx > 0 ? 1 : 0), '#5aa04a', loop);
    hardFill(p, s + 18 + (sx > 0 ? 1 : 0), '#f3e8d2', ell(x + sx * 11 * k, y - 34 * k, 3.5 * k, 6 * k, 10, sx * 0.4));
    inkLine(p, s + 20 + (sx > 0 ? 1 : 0), loop, {weight: 0.6, color: '#2f6a2c'});
  }
  hardFill(p, s + 22, '#4a8a3c', [[x - 3 * k, y - 26 * k], [x, y - 50 * k], [x + 3 * k, y - 26 * k]]);
};
const lfInsert = (): LookDef => ({shot: 'B02-SH03', t: 0, paper: '#f3e8d2', caption: 'กรดของสับปะรดเลยแสบยิ่งขึ้น', insertLabel: 'ภาพจำลอง', paint: (p) => {
  hardFill(p, 48000, '#f3e8d2', [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
  const top = (x: number) => 690 - 40 * Math.sin(((x - 120) / 840) * Math.PI);
  const field: Pt[] = [];
  for (let i = 0; i <= 24; i++) { const x = 120 + i * 35; field.push([x, top(x)]); }
  field.push([960, 1000], [900, 1040], [180, 1040], [120, 1000]);
  hardFill(p, 48001, '#f2a7a0', field);
  for (let i = 0; i < 7; i++) washAt(p, 48002 + i, '#e8928c', 40, ell(190 + i * 115, 850 + (i % 2) * 70, 60, 34, 14), 0.3, 0.3); // gentle bumps
  inkLine(p, 48010, field, {weight: 1.0, color: '#8a5a3a'});
  // the gel blanket: a 30 px pale band along the top of the field, thinned at the three patches
  const patches = [330, 540, 750];
  const gelTop = (x: number) => top(x) - 30 + (patches.some((px) => Math.abs(x - px) < 40) ? 22 : 0);
  const gel: Pt[] = [];
  for (let x = 120; x <= 960; x += 10) gel.push([x, gelTop(x)]);
  for (let x = 960; x >= 120; x -= 10) gel.push([x, top(x) + 2]);
  washAt(p, 48020, '#dff0f6', 190, gel, 0.05, 0.1);
  inkLine(p, 48021, gel.slice(0, 85), {closed: false, weight: 0.9, color: '#8fb8c8'});
  inkLine(p, 48022, gel.slice(0, 85).map(([x, y]) => [x, y + 5] as Pt), {closed: false, weight: 0.6, color: '#ffffff'});
  // the three scissors resting after the snip, beside their patches
  patches.forEach((px, i) => paintScissors(p, 48100 + i * 30, px + 46, top(px) - 120, 0.35 + 0.2 * (i % 2), 1.9));
  // sour drops: falling from the top, and seeping through the thin patches
  for (let i = 0; i < 12; i++) {
    const px = patches[i % 3], x = px - 30 + ((i * 23) % 50), falling = i < 6, y = falling ? 430 + ((i * 61) % 160) : top(px) - 4 + (i % 2) * 14;
    const drop: Pt[] = [[x, y - 16], [x + 7, y - 2], [x + 6, y + 6], [x, y + 9], [x - 6, y + 6], [x - 7, y - 2]];
    hardFill(p, 48200 + i, falling ? '#f6c431' : '#f2cf5a', drop);
    inkLine(p, 48220 + i, drop, {weight: 0.5, color: '#b88a1c'});
  }
  // wince lines beside the patches (comic flinch), short and small
  patches.forEach((px, i) => { for (let k = 0; k < 3; k++) inkLine(p, 48300 + i * 5 + k, [[px - 48 - k * 9, top(px) + 18 - k * 10], [px - 60 - k * 12, top(px) + 8 - k * 14]], {closed: false, weight: 1.1, color: '#8a5a3a'}); });
  rec('LF-INSERT', {'field top y': Math.round(top(540)), 'field bottom y': 1040, 'scissors body px': Math.round(40 * 1.9)});
}});

// ------------------------------------------------------------------------------------------------------------------- element sheets
type Cell = {label: string; draw: (p: Painter, c: YCam, k: number) => void};
/** Sheet with `rows` rows and `cols` columns; each cell gets its own background (so a bust from the row above is covered) and camera `cam(col, row)`. */
const sheet = (id: string, shot: string, cells: Cell[], cols: number, cam: (col: number, row: number) => YCam, ground?: (p: Painter, c: YCam, seed: number) => void): LookDef => ({shot, t: 0, paper: '#efe6d4', sheet: true,
  labels: cells.map((q, i) => ({x: 20 + (i % cols) * (1080 / cols), y: 30 + Math.floor(i / cols) * 960, text: q.label})),
  paint: (p) => {
    const rows = Math.ceil(cells.length / cols);
    for (let r = 0; r < rows; r++) {
      hardFill(p, 49000 + r, r % 2 ? '#ebe1cc' : '#efe6d4', [[0, r * 960], [1080, r * 960], [1080, 1920], [0, 1920]]);
      cells.forEach((q, i) => { if (Math.floor(i / cols) !== r) return; const c = cam(i % cols, r); ground?.(p, c, 49100 + i * 10); q.draw(p, c, i); });
    }
    rec(id, {cells: cells.length});
  }});

/** CK-TONGUE (A03): Lek and Yai, front and front three-quarter, head-and-shoulders at the close-shot lens. */
const tongueCam = (col: number, row: number): YCam => ({...ycam(0, 1.3, 1.25, 0, 1250, 470 + row * 960), cx: -540 + 270 * (2 * col + 1)});
const ckTongue = (): LookDef => sheet('CK-TONGUE', 'A03', [
  {label: 'A03 tongue-out · Lek (front)', draw: (p, c) => { fig(p, c, LEK, {at: [0, 0, 0], view: 'front', pose: 'P01', face: 'neutral', faceState: TONGUE_FACES.lek, t: 0, seed: 4601}, 'CK-TONGUE', 'lek front', {tongue: 'lek'}); }},
  {label: 'A03 tongue-out · Lek (3/4 front-left)', draw: (p, c) => { fig(p, c, LEK, {at: [0, 0, 0], view: 'front', pose: 'P01', face: 'neutral', faceState: TONGUE_FACES.lek, t: 0, seed: 4602, fig: {quarter: 'left', quarterDeg: 40}}, 'CK-TONGUE', 'lek 3/4', {tongue: 'lek'}); }},
  {label: 'A03 tongue-out · Yai calm (front)', draw: (p, c) => { fig(p, c, YAI, {at: [0, 0, -0.15], view: 'front', pose: 'P01', face: 'neutral', faceState: TONGUE_FACES.yai, t: 0, seed: 4603}, 'CK-TONGUE', 'yai front', {tongue: 'yai'}); }},
  {label: 'A03 tongue-out · Yai calm (3/4 front-right)', draw: (p, c) => { fig(p, c, YAI, {at: [0, 0, -0.15], view: 'front', pose: 'P01', face: 'neutral', faceState: TONGUE_FACES.yai, t: 0, seed: 4604, fig: {quarter: 'right', quarterDeg: 40}}, 'CK-TONGUE', 'yai 3/4', {tongue: 'yai'}); }},
], 2, tongueCam);

/** CK-SCOOTER (A06): the prize scooter parked with the bow and sash; Yai riding it (ride-scooter pose) with a pineapple top in the basket. */
const scooterCam = (col: number, row: number): YCam => ({...ycam(0, 0.85, 3.1, 0, 1050, 560 + row * 960), cx: 0 * col});
const scooterGround = (p: Painter, c: YCam, seed: number) => { const pts = qy(0, -1.4, 1.4, -0.5, 0.5).map((v) => camPoint(c, v)); if (pts.every(Boolean)) hardFill(p, seed, mixColor(C.carpet, '#efe6d4', 0.55), pts as Pt[]); };
const ckScooter = (): LookDef => sheet('CK-SCOOTER', 'A06', [
  {label: 'A06 prize-scooter · parked, bow + sash (profile, front wheel +x)', draw: (p, c) => { const m = paintPrizeScooter(p, c, 4701, [0, 0, 0], {prize: true}); if (m) rec('CK-SCOOTER', {'parked mirror top y': m.top}); }},
  {label: 'A06 ride-scooter · Yai, hands on grips, feet on floorboard, crown in basket', draw: (p, c) => {
    const at: V3 = [0, 0, 0];
    paintPrizeScooter(p, c, 4711, at, {basket: 'crown', wheel: 0.6});
    const o = rideScooter(c, YAI, at, 1, {face: 'happy', faceState: {mouth: 'smile', open: 0.1}, seed: 4720});
    if (o) fig(p, c, YAI_RIDE, o, 'CK-SCOOTER', 'yai ride', {held: o.held});
  }},
], 1, scooterCam, scooterGround);

export const LOOK_DEFS: Record<string, () => LookDef> = {
  'LF-HOOK': lfHook,
  'LF-TENT': lfTent,
  'LF-FACE': lfFace,
  'LF-INSERT': lfInsert,
  'CK-TONGUE': ckTongue,
  'CK-SCOOTER': ckScooter,
};
