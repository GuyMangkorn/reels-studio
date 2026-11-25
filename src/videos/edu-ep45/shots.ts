import type {CardsCameraKey, CardsCast, CardsCastChange, CardsPathKey, CardsProp, CardsShot} from '../../kit/cards/shot';
import {cameraAt, mergeChanges, talkChanges} from '../../kit/cards/shot';
import type {CardSpec} from '../../kit/cards/kit/spec';
import type {V3} from '../../kit/cards/sets/types';
import type {Scene} from '../../scenes/types';
import {cardAnchors} from '../../kit/cards/kit/card';
import {at, choet, da, DA} from './cast';
import type {Edu45ChromeProps} from './chrome';
import {CARRY_SIDE, LAP_SIDE, STEP_TEX} from './cloth';
import {DAY, drape, extra, lap} from './looks';
import {basketAt, BVEG_R, BVEG_H, SIGN} from './set-mkt';

/**
 * EDU-EP45-SHORT story shots (EDU-EP45-SCENES-R2, 30 fps, composition frames = sheet frames). Built in Boss groups: G3 (SH10, SH11, SH16, SH17), G1 (SH01-SH04), G2 (SH05-SH07);
 * pass B: re-dos RD1-RD6 (R2 extras and camera rulings D45-W5-08..15), G4 (SH12-SH14), G5 (SH18-SH21), G6 (SH22-SH24); pass C: G7 (SH25-SH27), G8 (SH28-SH30), G9 (SH08, SH09, SH15: flat SVG in the chrome).
 * A shot not built yet is a blank of its sheet length, so every built shot sits on its sheet frames. Every value is a pure function of the shot-local frame.
 */
const key = (f: number, eye: V3, look: V3, focus: V3 = look, ease?: CardsCameraKey['ease'], fstop = 8): CardsCameraKey => ({f, eye, look, focus, fov: 42, fstop, ...(ease ? {ease} : {})});
type Shot = {id: string; start: number; end: number; scene: Scene};
const shot = (id: string, start: number, end: number, s: Omit<CardsShot, 'id' | 'set'>): Shot =>
  ({id, start, end, scene: {durationSec: (end - start) / 30, bg: 'none', actors: [], subtitle: '', cards3d: {id, set: 'EDU45-MKT', state: 'lane', grade: DAY, motionBlur: false, ...s}} as Scene});
const blank = (id: string, start: number, end: number): Shot => ({id, start, end, scene: {durationSec: (end - start) / 30, bg: 'none', actors: [], subtitle: ''} as unknown as Scene});

/** D45-W5-01 / -05: B-VEG hidden SH01-SH29; SIDE shots also drop the front row (EX-D is not cast there). */
const LANE_HIDE = ['b-veg'], SIDE_HIDE = ['front', 'b-veg'];
const HIDE: V3 = [-1.4, 0, 1.2], CH0: V3 = [0, 0, 0];
const path = (...keys: [number, V3, CardsPathKey['ease']?][]): CardsPathKey[] => keys.map(([f, pos, ease]) => ({f, pos, ...(ease ? {ease} : {})}));
/** D45-W5-07: Da's lane x between counter ticks (brief set plan), at composition frame `f`. */
const TICK_F = [287, 316, 373, 512, 707, 859, 1018, 1089, 1266, 1341, 1418], TICK_X = [-13.2, -11.9, -10.6, -9.35, -8.1, -6.85, -5.6, -4.4, -3.2, -2.0, -0.835];
export const daLaneX = (f: number): number => {
  if (f >= 1418) return -0.655;
  const n = Math.max(0, TICK_F.findIndex((t, i) => f >= t && f < TICK_F[i + 1]));
  return TICK_X[n] + (TICK_X[n + 1] - TICK_X[n]) * (f - TICK_F[n]) / (TICK_F[n + 1] - TICK_F[n]);
};
/** Da across a shot [start, end): straight, linear, from the lane x at `start` to the lane x at the shot's last frame. */
const daLane = (start: number, end: number): CardsPathKey[] => path([0, [daLaneX(start), 0, 0]], [end - 1 - start, [daLaneX(end - 1), 0, 0]]);
/**
 * A run along a straight path as card changes: the kit run phase advances one phase every 0.34 m travelled (the walk cycle's planted-foot rate, kit
 * `WALK_PHASE_M`), so the drawn foot does not slide; `gait` is cleared at `f1`. The card moves linearly f0 -> f1 between `from` and `to`.
 */
const runChanges = (f0: number, f1: number, from: V3, to: V3, base: CardSpec = {}): CardsCastChange[] => {
  const d = Math.hypot(to[0] - from[0], to[2] - from[2]), out: CardsCastChange[] = [];
  let last = -1;
  for (let f = f0; f < f1; f++) {
    const ph = (Math.floor((d * (f - f0)) / (f1 - f0) / 0.34) % 4) as 0 | 1 | 2 | 3;
    if (ph !== last) out.push({f, spec: {...base, gait: {kind: 'run', phase: ph}}});
    last = ph;
  }
  out.push({f: f1, spec: {...base, gait: undefined}});
  return out;
};
/** Extras at their SCENES-R1 marks (D45-W5-02..05); EX-D only in LANE shots. */
const EXTRAS_LANE = (more: Partial<Record<'a' | 'b' | 'c' | 'd' | 'e', CardsCast['changes']>> = {}, heads: Partial<Record<'a' | 'b' | 'c' | 'd' | 'e', object>> = {}) =>
  (['b', 'c', 'd', 'e'] as const).map((k) => ({...extra(k, heads[k] ?? {}), ...(more[k] ? {changes: more[k]} : {})}));

/** VD45-15 sheen: a pale band lying on the floor, swept along the lane x -24 -> +8 in 8 f (flat prop). */
const SHEEN_TEX = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="256" height="64"><defs><linearGradient id="a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.55"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient><linearGradient id="b" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="0.18" stop-color="#fff" stop-opacity="1"/><stop offset="0.82" stop-color="#fff" stop-opacity="1"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="m"><rect width="256" height="64" fill="url(#b)"/></mask></defs><rect width="256" height="64" fill="url(#a)" mask="url(#m)"/></svg>')}`;
/** R3 (user, 25 Nov 2026: the one-frame white streak read as noise): a soft glare, wide and low-contrast. `slow` (SH05) glides it from the far lane over the whole shot to under Choet's feet; the default (SH27) sweeps it off in 8 f. */
const sheen = (f0: number, slow = false): CardsProp => ({key: 'sheen', tex: SHEEN_TEX, size: [9, slow ? 2.4 : 1.0], flat: Math.PI / 2,
  path: slow ? path([0, [-13, 0.004, -0.3]], [11, [-1.5, 0.004, -0.3], 'out']) : [...(f0 > 0 ? path([0, [-24, 0.004, -0.3]]) : []), ...path([f0, [-24, 0.004, -0.3]], [f0 + 8, [8, 0.004, -0.3]])]});

// ---- G1 -------------------------------------------------------------------------------------------------------------------------
const SH01 = shot('B01-SH01', 0, 30, {state: 'cloth', hide: LANE_HIDE,
  camera: [key(0, [4.3, 3.5, 0.6], [-0.3, 2.36, 0], [-0.3, 3, 0]), key(29, [4.2, 3.48, 0.58], [-0.3, 2.36, 0], [-0.3, 3, 0])]});
const SH02 = shot('B01-SH02', 30, 129, {hide: SIDE_HIDE,
  cast: [choet({outfit: 'choet-market-loose', expression: 'worry', headView: 'left'}, at(...HIDE), {blink: [20, 80], changes: [{f: 44, spec: {pose: 'hips'}}, {f: 52, spec: {outfit: 'choet-market'}}]})],
  camera: [key(0, [-1.15, 1.25, 5.3], [-1.45, 0.72, 1.2], [-1.4, 1.0, 1.2]), key(52, [-1.18, 1.25, 5.06], [-1.44, 0.74, 1.2], [-1.4, 1.0, 1.2]), key(98, [-1.2, 1.25, 4.9], [-1.42, 0.76, 1.2], [-1.4, 1.0, 1.2])]});
const SH03 = shot('B01-SH03', 129, 201, {hide: LANE_HIDE,
  cast: [da({expression: 'bark'}, path([0, [-18.2, 0, 0]], [71, [-15.9, 0, 0]]), {walk: true, blink: [50], changes: mergeChanges(talkChanges(0, 64, 4), [{f: 13, spec: {pose: 'point'}}])})],
  camera: [key(0, [-13.2, 1.3, 0.5], [-18, 0.95, 0], [-18, 1.0, 0]), key(71, [-10.9, 1.3, 0.5], [-15.7, 0.95, 0], [-15.7, 1.0, 0])]});
const SH04 = shot('B01-SH04', 201, 287, {hide: LANE_HIDE,
  cast: [choet({expression: 'worry'}, path([0, HIDE], [39, HIDE], [63, CH0]), {blink: [75], changes: runChanges(39, 63, HIDE, CH0)}),
    da({expression: 'bark'}, path([0, [-15.6, 0, 0]], [85, [-13.2, 0, 0]]), {walk: true}), extra('c')], // RD1 (D45-W5-09): EX-C only
  // the look holds on HIDE until the dash, then follows him to CH0 (sheet: in l0, out l85)
  camera: [key(0, [4.6, 1.35, 0.9], [-0.7, 0.62, 0.5], [-1.4, 1.0, 1.2]), key(39, [4.646, 1.327, 0.854], [-0.7, 0.62, 0.5], [-1.4, 1.0, 1.2]), key(63, [4.674, 1.314, 0.826], [0, 0.6, 0], [0, 1.0, 0], 'inOut'), key(85, [4.7, 1.3, 0.8], [0, 0.6, 0], [0, 1.0, 0])]});

// ---- G2 -------------------------------------------------------------------------------------------------------------------------
const SH05 = shot('B01-SH05', 287, 299, {hide: LANE_HIDE,
  cast: [choet({expression: 'worry'}, at(...CH0), {changes: [{f: 4, spec: {gait: {kind: 'walk', phase: 1}}}]})], props: [sheen(0, true)],
  camera: [key(0, [1.5, 0.5, 0.7], [0, -0.12, 0], [0.05, 0.06, -0.1]), key(11, [1.44, 0.48, 0.67], [0, -0.11, 0], [0.05, 0.06, -0.1])]});
const SH06 = shot('B01-SH06', 299, 316, {hide: SIDE_HIDE,
  // VD45-06 no tilt: l1 split-leg `cheer` on the contact phase, popped 0.06 m (RD3) by the slip and dropped straight back l1-7; l8 the seat on the thump, then the slide
  cast: [da({expression: 'shock', view: 'right'}, path([0, [-13.2, 0, 0]], [1, [-13.2, 0.06, 0]], [7, [-13.2, 0, 0], 'in'], [8, [-13.2, 0, 0]], [16, [-12.6, 0, 0], 'out']), {
    changes: [{f: 0, spec: {gait: {kind: 'walk', phase: 1}}}, {f: 1, spec: {pose: 'cheer', gait: {kind: 'walk', phase: 0}}}, {f: 8, spec: {legs: 'floor', gait: undefined}}]})],
  // RD3 (D45-W5-13): the camera holds the in key to l8 (Da stands clear of the label), then eases out to the seat
  camera: [key(0, [-13.0, 0.8, 4.4], [-13.1, 0.58, 0], [-13.1, 0.9, 0]), key(8, [-13.0, 0.8, 4.4], [-13.1, 0.58, 0], [-13.1, 0.9, 0]), key(16, [-12.4, 0.7, 4.1], [-12.6, 0.18, 0], [-12.6, 0.7, 0], 'out')]});
const SH07_DROP = 31;
const SH07 = shot('B02-SH07', 316, 373, {hide: LANE_HIDE,
  cast: [choet({expression: 'shock', pose: 'shrug'}, path([0, CH0], [SH07_DROP - 1, CH0], [SH07_DROP, [0, 0.494, 0]], [SH07_DROP + 5, CH0, 'in']), {
    cycle: {kind: 'run', phaseF: 3}, changes: mergeChanges(talkChanges(0, 49, 4), [{f: 23, spec: {pose: 'hips'}}, {f: SH07_DROP, spec: {legs: 'floor-kick'}}])}),
  da({legs: 'floor', pose: 'cheer', expression: 'shock'}, daLane(316, 373)), extra('c'), extra('d')], // RD2 (D45-W5-09): EX-C, EX-D
  // camera holds through the run (head constant), then follows the drop down
  camera: [key(0, [4.2, 1.3, 0.84], [0, 0.66, 0], [0, 1.0, 0]), key(SH07_DROP, [4.2, 1.3, 0.84], [0, 0.66, 0], [0, 1.0, 0]), key(56, [4.1, 1.2, 0.82], [0, 0.16, 0], [0, 0.6, 0], 'out')]});

// ---- G3 -------------------------------------------------------------------------------------------------------------------------
const SH10 = shot('B02-SH10', 512, 610, {hide: SIDE_HIDE,
  cast: [da({legs: 'floor', pose: 'cheer', expression: 'shock', view: 'right'}, path([0, [-9.3, 0, 0]], [97, [-6.6, 0, 0]]), {blink: [70], changes: [{f: 40, spec: {pose: 'folded', expression: 'deadpan'}}]}),
    // RD4 (D45-W5-08): EX-A (off-frame) and EX-B, who turns to watch Da at l90
    {...extra('a'), path: at(-3.7, 0, -2.95)}, {...extra('b'), changes: [{f: 90, spec: {headView: 'left'}}]}],
  camera: [key(0, [-9.2, 0.85, 4.3], [-9.3, 0.2, 0], [-9.3, 0.9, 0]), key(97, [-6.5, 0.85, 4.0], [-6.6, 0.2, 0], [-6.6, 0.9, 0])]});
const SH11_SWAP = 55;
const SH11 = shot('B02-SH11', 610, 707, {hide: LANE_HIDE,
  cast: [da({legs: 'floor', pose: 'folded', expression: 'deadpan'}, path([0, [-9.0, 0, 0]], [96, [-6.0, 0, 0]]), {blink: [SH11_SWAP - 2, 88],
    changes: mergeChanges(talkChanges(2, 40, 4), talkChanges(58, 80, 4), [{f: SH11_SWAP, spec: {legs: 'floor-cross'}}])}),
  ...EXTRAS_LANE({e: [{f: 72, spec: {headView: 'left'}}]})],
  camera: [key(0, [-5.0, 1.0, 0.3], [-9.0, 0.2, 0], [-9.0, 0.9, 0]), key(96, [-2.1, 1.0, 0.25], [-6.0, 0.2, 0], [-6.0, 0.9, 0])]});
/** SH16-SH17 extras: EX-B watches Da (head left) and turns to the lens on "ความฝืด" (l32); EX-C cups her mouth on "ความเชื่อ" (l52, kit `whisper`: seated, RIGHT mitten at the mouth). */
const SH16_EX = (t0: number) => EXTRAS_LANE({b: [{f: Math.max(0, 32 - t0), spec: {headView: undefined}}], c: [{f: Math.max(0, 52 - t0), line: 'grandma, whisper, worry'}]}, {b: {headView: 'left'}, c: {headView: 'left'}});
/** RD5 (D45-W5-10): SH16 drops EX-A. RD6 (D45-W5-14): SH17 keeps EX-C (still cupping) and EX-D only. */
const SH17_EX = () => SH16_EX(1000).filter((c) => c.key === 'exc' || c.key === 'exd');
const SH16 = shot('B03-SH16', 939, 1018, {state: 'frozen', hide: LANE_HIDE,
  cast: [choet({legs: 'floor-kick', expression: 'worry'}, at(...CH0), {cycle: {kind: 'run', phaseF: 6}, blink: [40]}), da({legs: 'floor-cross', pose: 'folded', expression: 'deadpan'}, daLane(939, 1018), {blink: [20]}), ...SH16_EX(0)],
  camera: [key(0, [4.4, 1.6, 1.0], [-0.4, 0.22, -0.2], [-0.4, 0.9, -0.2], undefined, 16), key(78, [5.4, 2.4, 1.3], [-1.2, 0.1, -0.2], [-1.2, 0.9, -0.2], 'inOut', 16)]});
const SH17 = shot('B03-SH17', 1018, 1057, {state: 'frozen', hide: LANE_HIDE,
  cast: [choet({legs: 'floor', expression: 'shock'}, at(...CH0), {changes: [{f: 14, spec: {expression: 'worry', mouth: 'o'}}]}),
    da({legs: 'floor-cross', pose: 'folded', expression: 'deadpan'}, daLane(1018, 1057)), ...SH17_EX()],
  camera: [key(0, [3.9, 1.25, 0.95], [0, 0.24, 0], [0, 0.9, 0]), key(38, [3.65, 1.25, 0.9], [0, 0.26, 0], [0, 0.9, 0])]});

// ---- pass B helpers ----------------------------------------------------------------------------------------------------------
/** A follow prop on Choet shown only on [f0, f1): outside it the prop sits 10 m toward the lens (behind the camera), so the texture stays in the loader list on every frame. */
const HID: V3 = [0, 0, 10];
const shown = (rel: V3, f0: number, f1?: number): CardsPathKey[] => [...(f0 > 0 ? path([0, HID], [f0 - 1, HID]) : []), ...path([f0, rel]), ...(f1 !== undefined ? path([f1 - 1, rel], [f1, HID]) : [])];
const chProp = (p: Omit<CardsProp, 'follow'>, rel: CardsPathKey[]): CardsProp => ({...p, follow: {cast: 'ch', rel}});
const LAP_REL: V3 = [0, 0, 0.02];
const lapOn = (i: 0 | 1 | 2 | 3, f0: number, f1?: number): CardsProp => { const {follow: _f, ...p} = lap(i); return chProp(p, shown(LAP_REL, f0, f1)); };
const lapSide = (f0 = 0, f1?: number): CardsProp => chProp({key: 'lap-side', tex: LAP_SIDE.tex, size: LAP_SIDE.size, unlit: true}, shown(LAP_SIDE.rel, f0, f1));
const CROSS = {legs: 'floor-cross', pose: 'folded', expression: 'deadpan'} as const;
const SHORTS = {legs: 'floor', outfit: 'choet-shorts'} as const;

// ---- G4 -------------------------------------------------------------------------------------------------------------------------
/** SH12 S1: the tied sign as a world plane facing the lane (as the set's), swung once along x (no rotation key) when its string snaps on "ผูก" (l11), then dropped straight. */
const STR_TEX = `data:image/svg+xml;utf8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="16" height="128"><rect x="4" width="8" height="128" fill="#d8cfae" stroke="#18161e" stroke-width="2"/></svg>')}`;
const S1: V3 = [-4.4, 2.02 - 0.18, -1.72], AWAY: V3 = [-4.0, 1.4, 30];
const s1Path = (dy = 0): CardsPathKey[] => path([0, [S1[0], S1[1] + dy, S1[2]]], [10, [S1[0], S1[1] + dy, S1[2]]], [13, [S1[0] + 0.05, S1[1] + dy - 0.01, S1[2]]], [16, [S1[0], S1[1] + dy, S1[2]]], [34, [S1[0], dy, S1[2]], 'in'], [35, AWAY]);
/** Deviations: the falling S1 is a card squared to the lens (the set's sign plane faces the lane, +x, and is edge-on from this lens); it lands in frame on l35 (the floor is in frame) and swaps to the lying sign on the clatter. */
const SH12 = shot('B03-SH12', 707, 746, {hide: [...LANE_HIDE, 'sign-s1'],
  props: [{key: 's1', tex: SIGN, size: [0.62, 0.36], path: s1Path()},
    // on the clatter (l35, CU08) the standing card swaps to S1 lying on the floor as the `frozen` set has it (seen in SH16)
    {key: 's1-down', tex: SIGN, size: [0.62, 0.36], flat: Math.PI / 2 + 0.25, path: path([0, AWAY], [34, AWAY], [35, [-4.4, 0.012, -1.65]])},
    {key: 's1-str-top', tex: STR_TEX, size: [0.012, 0.14], path: path([0, [S1[0], 2.34, S1[2]]])}, {key: 's1-str-low', tex: STR_TEX, size: [0.012, 0.14], path: s1Path(0.36)}],
  // R3 FX13 (D45-W5-17): in look y 1.25 -> 1.40, held to l16 (pass D fix: the sign stays below the counter box y 276 until the drop), then eases to the out key
  camera: [key(0, [-4.0, 1.5, 1.2], [-4.4, 1.40, -2.2], [-4.4, 1.6, -1.72]), key(16, [-4.0, 1.5, 1.2], [-4.4, 1.40, -2.2], [-4.4, 1.6, -1.72]), key(38, [-4.0, 1.4, 1.0], [-4.4, 1.1, -2.2], [-4.4, 1.3, -1.72])]});
/** SH13: the heap spreads from "แผ่" (state `spread`, t = l - 17); EX-A hovers her RIGHT `stop` palm over it on "เหมือน" (l31). */
const SH13 = shot('B03-SH13', 746, 797, {state: 'spread', hide: LANE_HIDE,
  cast: [{...extra('a'), path: at(-3.7, 0, -2.95), blink: [8], changes: [{f: 31, spec: {pose: 'stop'}}]}],
  camera: [key(0, [-3.75, 1.3, 1.4], [-3.7, 0.85, -2.3], [-3.7, 1.1, -2.6]), key(50, [-3.75, 1.25, 1.15], [-3.7, 0.85, -2.3], [-3.7, 1.1, -2.6])]});
/** SH14 insert: EX-B on the cheat mark behind his bowl; a round ink hand insert (sleeve from the frame edge) holds two chopsticks loosely across the mitten
 * (never pinched); on "หลุดมือ" (l12) they slide out and drop to the rim (l18, l21); on "คนกิน" (l26) his jaw drops. */
const svg = (w: number, h: number, body: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`)}`;
const HAND_TEX = svg(230, 102, '<path d="M70 28 L230 22 L230 84 L70 80 Z" fill="#4d6472" stroke="#18161e" stroke-width="7" stroke-linejoin="round"/><rect x="66" y="30" width="16" height="48" fill="#3f5462" stroke="#18161e" stroke-width="5"/><circle cx="50" cy="55" r="36" fill="#18161e"/>');
const STICK_TEX = (tilt: number) => svg(180, 48, `<g transform="rotate(${tilt} 90 24)"><path d="M8 21 L172 18 L172 28 L8 27 Z" fill="#d9b276" stroke="#18161e" stroke-width="4" stroke-linejoin="round"/></g>`);
const SH14 = shot('B03-SH14', 797, 859, {state: 'frozen', hide: LANE_HIDE,
  cast: [{...extra('b', {expression: 'neutral'}), path: at(-5.2, 0, -2.8), blink: [4, 50], changes: [{f: 26, spec: {expression: 'shock'}}]}],
  props: [{key: 'hand', tex: HAND_TEX, size: [0.36, 0.16], path: path([0, [-4.95, 0.94, -2.3]])},
    {key: 'stick-a', tex: STICK_TEX(-6), size: [0.28, 0.075], path: path([0, [-5.06, 0.975, -2.27]], [12, [-5.06, 0.975, -2.27]], [18, [-5.14, 0.905, -2.3], 'in'])},
    {key: 'stick-b', tex: STICK_TEX(4), size: [0.28, 0.075], path: path([0, [-5.04, 0.995, -2.26]], [12, [-5.04, 0.995, -2.26]], [21, [-5.24, 0.9, -2.29], 'in'])}],
  camera: [key(0, [-5.05, 1.5, 0.2], [-5.2, 0.76, -2.8], [-5.2, 1.2, -2.5]), key(61, [-5.1, 1.45, 0.0], [-5.2, 0.76, -2.8], [-5.2, 1.2, -2.5])]});

// ---- G5 -------------------------------------------------------------------------------------------------------------------------
/** SH18 (VD45-16): the knot gives on l5 (tied outfit -> shorts + P0 the same frame), P1 l11, P2 l17; hands hover on the knees, the seat fixed. */
const SH18 = shot('B03-SH18', 1057, 1089, {hide: LANE_HIDE,
  cast: [choet({legs: 'floor', expression: 'worry'}, at(...CH0), {changes: [{f: 5, spec: {outfit: 'choet-shorts'}}]})],
  props: [lapOn(0, 5, 11), lapOn(1, 11, 17), lapOn(2, 17)],
  // R3 FX14 (D45-W5-19): in look y -0.03 -> -0.05 (the off-frame head circle clears the label box)
  camera: [key(0, [2.05, 0.95, 0.41], [0, -0.05, 0], [0, 0.3, 0]), key(31, [1.9, 0.9, 0.38], [0, -0.02, 0], [0, 0.3, 0])]});
/** SH19: in profile, the near (RIGHT) arm reaches for the post on "ให้เกาะ" (l5), shrug on "ดวงจันทร์" (l59). */
const SH19 = shot('B04-SH19', 1089, 1173, {hide: SIDE_HIDE,
  cast: [choet({...SHORTS, view: 'right', expression: 'worry'}, at(...CH0), {blink: [40], changes: [{f: 5, spec: {pose: 'reach'}}, {f: 59, spec: {pose: 'shrug', expression: 'sad'}}]})],
  props: [lapSide()],
  camera: [key(0, [0.95, 1.0, 6.0], [0.95, 0.25, -0.2], [0, 0.9, 0]), key(83, [0.98, 1.0, 5.8], [0.97, 0.25, -0.2], [0, 0.9, 0])]});
/** SH20 (= L2): hands on the knees on the open cloth (P2 with hands), puzzled; on "ข้างหลัง" (l10) the head turns toward the lane behind him (no tilt in the kit). */
const SH20 = shot('B04-SH20', 1173, 1202, {hide: LANE_HIDE,
  cast: [choet({...SHORTS, pose: 'stand', expression: 'confused'}, at(...CH0), {changes: [{f: 10, spec: {headView: 'left'}}]}), da(CROSS, daLane(1173, 1202)), extra('c', {headView: 'left'}), extra('d')],
  props: [lapOn(3, 0)],
  camera: [key(0, [4.1, 1.2, 1.25], [0, 0.18, 0], [0, 0.9, 0]), key(28, [4.02, 1.2, 1.23], [0, 0.19, 0], [0, 0.9, 0])]});
/** SH21: profile, shrug; the rocket bubble (DOM, chrome) pops on the "จรวด" onset (voice-measure 41.44 s = f1243, l41); the head turns to it on l41 (front head -> profile). */
const SH21 = shot('B04-SH21', 1202, 1266, {hide: SIDE_HIDE,
  cast: [choet({...SHORTS, view: 'right', pose: 'shrug', expression: 'confused', headView: 'front'}, at(...CH0), {blink: [20], changes: [{f: 41, spec: {headView: undefined}}]})],
  props: [lapSide()],
  camera: [key(0, [0.1, 1.0, 4.4], [0.15, 0.18, 0], [0, 0.8, 0]), key(47, [0.1, 1.0, 4.0], [0.12, 0.2, 0], [0, 0.8, 0]), key(63, [0.1, 1.0, 4.0], [0.12, 0.2, 0], [0, 0.8, 0])]});

// ---- G6 -------------------------------------------------------------------------------------------------------------------------
/** SH22: he shouts at the narrator; hands on the cloth, then open palms on "อะไร" (l9). The cloth is in frame all shot. */
const SH22 = shot('B04-SH22', 1266, 1301, {hide: LANE_HIDE,
  cast: [choet({...SHORTS, pose: 'stand', expression: 'bark'}, at(...CH0), {changes: mergeChanges(talkChanges(0, 33, 4), [{f: 9, spec: {pose: 'shrug'}}])}),
    da(CROSS, daLane(1266, 1301)), extra('c', {headView: 'left'}), extra('d')],
  props: [lapOn(3, 0, 9), lapOn(2, 9)],
  camera: [key(0, [3.8, 1.35, 1.15], [0, 0.32, 0], [0, 0.9, 0]), key(34, [3.62, 1.32, 1.111], [0, 0.33, 0], [0, 0.9, 0])]});
/** SH23: mouth shut, then on l4 the blank look at his lap (no look-down eyes in the kit: `blank`). */
const SH23 = shot('B04-SH23', 1301, 1317, {hide: LANE_HIDE,
  cast: [choet({...SHORTS, pose: 'stand', expression: 'confused', mouth: 'line'}, at(...CH0), {changes: [{f: 4, spec: {expression: 'blank', mouth: undefined}}]}), da(CROSS, daLane(1301, 1317))],
  props: [lapOn(3, 0)],
  camera: [key(0, [3.4, 2.2, 0.1], [0, 0.2, 0], [0, 0.6, 0]), key(15, [3.3, 2.2, 0.1], [0, 0.22, 0], [0, 0.6, 0])]});
/** SH24: eyes shut, the open cloth over both `scoop` forearms; on l12 (end of "เอาวะ") `cheer` and the cloth leaves straight up and back (-x), open. */
/** The carried cloth's base centre (R3 FX15, 0.40 x 0.45 m): texture X 0..256 = card px cx - 98..cx + 158 (front edge just behind the far mitten, so both mittens show), its forearm
 * line (texture Y 60) on the `scoop` hands' line (card px y 1070), so the texture top is card px 1010 and its (transparent) bottom 1298. */
const CARRY_REL: V3 = [30 / 640, (1280 - 1298) / 640, 0.03];
const SH24 = shot('B04-SH24', 1317, 1341, {hide: SIDE_HIDE,
  cast: [choet({...SHORTS, view: 'right', pose: 'scoop', expression: 'bark', blink: true}, at(...CH0), {changes: mergeChanges(talkChanges(7, 17, 4), [{f: 12, spec: {pose: 'cheer'}}])}),
    da({...CROSS, view: 'right'}, daLane(1317, 1341))],
  props: [chProp({key: 'carry', tex: CARRY_SIDE.tex, size: CARRY_SIDE.size, unlit: true}, shown(CARRY_REL, 0, 12)),
    chProp({key: 'fling', tex: STEP_TEX[0], size: [1.9, 1.19], unlit: true}, [...path([0, HID], [11, HID], [12, [0.05, 0.9, -0.03]], [20, [-0.4, 1.75, -0.03]], [23, [-0.55, 2.6, -0.03]])])],
  camera: [key(0, [0.2, 1.1, 4.7], [-0.15, 0.42, 0], [0, 0.7, 0]), key(23, [-0.5, 1.2, 5.4], [-0.75, 0.62, 0], [0, 0.7, 0])]});

// ---- G7 -------------------------------------------------------------------------------------------------------------------------
/** SH25 (L1 reuse): the same airborne strip-chain cloth as SH01 (state `cloth`), crane up to the SH01 family. */
const SH25 = shot('B04-SH25', 1341, 1363, {state: 'cloth', hide: LANE_HIDE,
  camera: [key(0, [3.6, 2.2, 0.6], [-0.6, 2.2, 0], [-0.3, 3, 0]), key(21, [4.0, 3.3, 0.6], [-0.8, 2.36, 0], [-0.3, 3, 0])]});
/** SH26 ruler: 0.24 x 0.035 m flat on the floor, scribble ticks every 5 mm, a long tick every 2.5 cm (one inch of creep = one long tick), no text. */
const RULER_TEX = svg(960, 140, `<rect x="4" y="4" width="952" height="132" rx="10" fill="#e9c763" stroke="#18161e" stroke-width="8"/>${Array.from({length: 47}, (_, i) => {
  const x = 20 + i * 20, long = i % 5 === 0, w = ((i * 37) % 7) - 3;
  return `<path d="M${x} 8 L${x + w} ${long ? 92 : 46}" stroke="#18161e" stroke-width="${long ? 8 : 5}" stroke-linecap="round"/>`;
}).join('')}`);
/** SH26: macro on the seat edge beside the ruler; the seat creeps 0.025 m l6-30 (ease out) and stops on "นิ้วเดียว" (l30); dolly back l31-54 (ease out) to the SH19 out
 * frame; l48 hopeful -> deflated (kit: `happy` -> `sad`). Da follows the lane x off the left edge (D45-W5-07). */
/** R3 FX16 (D45-W5-23): the seat contact x_s from the kit's right-view floor-seated card: the torso bottom (ink edge at card px 1274, `FLOOR_SEAT_Y`) is centred on
 * the card axis, so x_s = Choet's x at l0 = 0; the macro eye, look and focus shift by DX = x_s - 0.30. The ruler lies at z 0.03 under the seat. */
/** RULER_X: the ruler centre 0.015 m right of x_s, so its long ticks (centre - 0.115 + 0.025 k) fall under the seat at l0-l6 (x 0) and at l30 (x 0.025, after the inch). */
const SH26_XS = 0, SH26_DX = SH26_XS - 0.3, RULER_X = SH26_XS + 0.015;
const SH26 = shot('B04-SH26', 1363, 1418, {hide: SIDE_HIDE,
  cast: [choet({...SHORTS, view: 'right', pose: 'stand', expression: 'happy'}, path([0, CH0], [6, CH0], [30, [0.025, 0, 0], 'out']), {blink: [12], changes: [{f: 48, spec: {expression: 'sad'}}]}),
    da({...CROSS, view: 'right'}, daLane(1363, 1418))],
  props: [{key: 'ruler', tex: RULER_TEX, size: [0.24, 0.035], flat: 0, path: path([0, [RULER_X, 0.003, 0.03]])}],
  camera: [key(0, [0.27 + SH26_DX, 0.26, 0.85], [0.3 + SH26_DX, -0.02, 0.1], [0.25 + SH26_DX, 0.05, 0.1]), key(30, [0.28 + SH26_DX, 0.25, 0.78], [0.3 + SH26_DX, -0.02, 0.1], [0.25 + SH26_DX, 0.05, 0.1]),
    key(54, [0.98, 1.0, 5.8], [0.97, 0.25, -0.2], [0, 0.9, 0], 'out')]});
/** SH27: the sheen sweeps off l0-8; Da glides -1.235 -> -0.835 (l0-32), skids to -0.655 (l32-44, ease out) with heel puffs, arms out for balance on l44 (kit `shrug`). */
const SH27 = shot('B05-SH27', 1418, 1473, {hide: SIDE_HIDE,
  cast: [da({...CROSS, view: 'right'}, path([0, [-1.235, 0, 0]], [32, [-0.835, 0, 0]], [44, [-0.655, 0, 0], 'out']), {changes: [{f: 44, spec: {pose: 'shrug', expression: 'shock'}}]}),
    choet({...SHORTS, pose: 'stand', expression: 'shock', headView: 'left'}, at(0.025, 0, 0), {blink: [20]})],
  props: [sheen(0)],
  puffs: [0, 1, 2].map((i) => ({key: `heel${i}`, cast: 'da', f: 32 + i * 4, end: 50 + i * 4, size: 0.26, rel: [0.16 - i * 0.06, 0.03, 0.1] as V3, rise: 0.1, alpha: 0.85})),
  camera: [key(0, [-0.75, 0.6, 4.2], [-0.75, 0.34, 0], [-0.4, 0.8, 0]), key(32, [-0.66, 0.6, 4.08], [-0.66, 0.34, 0], [-0.4, 0.8, 0]), key(54, [-0.6, 0.6, 4.0], [-0.6, 0.34, 0], [-0.4, 0.8, 0], 'out')]});

// ---- G8 -------------------------------------------------------------------------------------------------------------------------
const NOSE = {ch: {...SHORTS, pose: 'stand', expression: 'shock', headView: 'left'} as const, da: {...CROSS, view: 'right'} as const};
/** The drape on Da (L5, FX5) from frame `f0`, `drop` metres above its rest at f0 and settling to rest over `settle` frames (ease out); before f0 it waits behind the camera. */
const DRAPE_Y = 0.988;
const drapeFrom = (f0: number, drop = 0, settle = 8): CardsProp => { const {follow: _f, ...p} = drape('right', DRAPE_Y); const rest: V3 = [0, DRAPE_Y - 0.4, 0.03];
  return {...p, follow: {cast: 'da', rel: [...(f0 > 0 ? path([0, HID], [f0 - 1, HID]) : []), ...path([f0, [rest[0], rest[1] + drop, rest[2]]]), ...(drop ? path([f0 + settle, rest, 'out']) : [])]}}; };
/** SH28: the open cloth enters the frame top on l12 and falls onto Da's head by l20 (open sheet, no trajectory before the frame), swaps to the drape on l20 and settles l20-28. */
const SH28 = shot('B05-SH28', 1473, 1517, {hide: SIDE_HIDE,
  cast: [choet(NOSE.ch, at(0.025, 0, 0), {blink: [34]}), da(NOSE.da, at(-0.655, 0, 0), {blink: [30]})],
  props: [{key: 'fall', tex: STEP_TEX[1], size: [1.0, 0.62], unlit: true, follow: {cast: 'da', rel: [...path([0, HID], [11, HID], [12, [0.02, 1.9, 0.04]], [19, [0.02, 1.15, 0.04]], [20, HID])]}}, drapeFrom(20, 0.1)],
  camera: [key(0, [-0.31, 0.95, 4.15], [-0.31, 0.33, 0], [-0.31, 0.9, 0]), key(43, [-0.31, 0.95, 3.75], [-0.31, 0.36, 0], [-0.31, 0.9, 0])]});
/**
 * SH29 hand over the drape: kit `drape-hold` puts Da's near (RIGHT) hand on the drape's back skirt, but the drape is a prop 3 cm in front of her card, so
 * the hand would sit under the cloth. This follow prop redraws that forearm (elbow -> hand, from the kit anchors) and the round mitten 0.5 cm over the drape.
 */
const HOLD = cardAnchors({...DA, legs: 'floor-cross', pose: 'drape-hold', view: 'right'}), HOLD_E = HOLD.elbows[1], HOLD_H = HOLD.hands[1];
const HOLD_BOX = [70, 770, 210, 970] as const, ARM_W = 22, MITT_R = 32;
const HOLD_TEX = svg(2 * (HOLD_BOX[2] - HOLD_BOX[0]), 2 * (HOLD_BOX[3] - HOLD_BOX[1]), `<path d="M${2 * (HOLD_E[0] - HOLD_BOX[0])} ${2 * (HOLD_E[1] - HOLD_BOX[1])} L${2 * (HOLD_H[0] - HOLD_BOX[0])} ${2 * (HOLD_H[1] - HOLD_BOX[1])}" stroke="#18161e" stroke-width="${2 * ARM_W}" stroke-linecap="round"/><circle cx="${2 * (HOLD_H[0] - HOLD_BOX[0])}" cy="${2 * (HOLD_H[1] - HOLD_BOX[1])}" r="${2 * MITT_R}" fill="#18161e"/>`);
/** A Stage card's `pos` is its base centre: y is the box bottom (pass D fix; the box centre put the redrawn arm 0.156 m too high). */
const HOLD_REL: V3 = [((HOLD_BOX[0] + HOLD_BOX[2]) / 2 - 320) / 640, (1280 - HOLD_BOX[3]) / 640, 0.035];
/** SH29: Da talks (L17, l0-102); her near (RIGHT) hand on the drape on "ยึด" (l75, kit `drape-hold`, restaged from `raise`); Choet winces on "เงิน" (l7), LEFT hand reaches off frame right on "งั้น" (l39). */
const SH29 = shot('B05-SH29', 1517, 1627, {hide: SIDE_HIDE,
  cast: [choet(NOSE.ch, at(0.025, 0, 0), {blink: [60, 96], changes: [{f: 7, spec: {expression: 'worry', mouth: 'teeth'}}, {f: 39, spec: {pose: 'reach'}}]}),
    da({...NOSE.da, expression: 'deadpan'}, at(-0.655, 0, 0), {blink: [50], changes: mergeChanges(talkChanges(0, 102, 4), [{f: 75, spec: {pose: 'drape-hold'}}])})],
  props: [drapeFrom(0), {key: 'hold', tex: HOLD_TEX, size: [(HOLD_BOX[2] - HOLD_BOX[0]) / 640, (HOLD_BOX[3] - HOLD_BOX[1]) / 640], unlit: true, follow: {cast: 'da', rel: shown(HOLD_REL, 75)}}],
  camera: [key(0, [0.1, 1.1, 3.75], [-0.4, 0.31, 0], [-0.4, 0.9, 0]), key(109, [0.0, 1.1, 3.45], [-0.45, 0.36, 0], [-0.4, 0.9, 0])]});
/**
 * SH30 rim-following hand (R3 FX17, D45-W5-24; the SH29 `hold` follow-prop method): on l36-l71 Choet is on kit `rim-hold` (his LEFT arm hidden behind the torso)
 * and his LEFT arm is drawn each frame as a follow prop: kit shoulder anchor (front view, screen right: card px (cx + shoulderDX, shoulderY + floor drop) =
 * (396, 960)) -> two-bone elbow (bones = the kit's hanging arm `DOWN` x armScale: 144.2 + 125.3 px; elbow out, as the kit's hanging arm) -> mitten (r 30.6,
 * stroke 2 x armR = 20 px, ink) on the rim's top edge at the point nearest his shoulder. The prop lies in a plane parallel to his card, `dz` in front of it at
 * the rim point's depth (at least 5 mm), and every point is projected from the eye into that plane, so the shoulder registers on the card and the mitten on the
 * rim on screen. One prop per frame (shown on its own frame only), so the loader list is the same on every frame of the shot.
 */
const SH30_CAM: CardsCameraKey[] = [key(0, [-0.2, 1.15, 4.5], [-0.25, 0.2, 0], [-0.3, 0.9, 0]), key(36, [-0.22, 1.13, 4.3], [-0.27, 0.24, -0.4], [-0.3, 0.9, -0.4]), key(135, [-0.25, 1.1, 4.0], [-0.3, 0.28, -0.5], [-0.3, 0.9, -0.5])];
const SH30_CH: V3 = [0.025, 0, -1.3], RIM_F0 = 36, RIM_F1 = 72, RIM_SH: [number, number] = [396, 960], RIM_BONES = [144.2, 125.3] as const, RIM_ARM_R = 10, RIM_MITT_R = 30.6;
export const rimArmAt = (f: number) => {
  const cam = cameraAt(SH30_CAM, f), eye = cam.eye as V3, p = SH30_CH, yaw = Math.atan2(eye[0] - p[0], eye[2] - p[2]);
  const n: V3 = [Math.sin(yaw), 0, Math.cos(yaw)], r: V3 = [Math.cos(yaw), 0, -Math.sin(yaw)], dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const shW: V3 = [p[0] + r[0] * (RIM_SH[0] - 320) / 640, (1280 - RIM_SH[1]) / 640, p[2] + r[2] * (RIM_SH[0] - 320) / 640];
  // the grip: the rim's top edge at the point nearest his shoulder (D45-W5-24); it turns smoothly as the basket passes him (the centre stays > BVEG_R from the shoulder).
  // Fix round 1 (pass D): as the basket comes in front of him (depth 0 -> 0.35 m) the grip turns toward his LEFT side of the rim (weight up to 1.5 x his right vector),
  // because the nearest point is then the back rim, hidden behind the greens; the side of the rim stays in view
  const b = basketAt(f), front = Math.min(1, Math.max(0, dot(sub(b, p), n) / 0.35)) * 1.5;
  const dx = (shW[0] - b[0]) / Math.hypot(shW[0] - b[0], shW[2] - b[2]) + front * r[0], dzw = (shW[2] - b[2]) / Math.hypot(shW[0] - b[0], shW[2] - b[2]) + front * r[2];
  const dl = Math.hypot(dx, dzw) || 1, rim: V3 = [b[0] + BVEG_R * dx / dl, BVEG_H, b[2] + BVEG_R * dzw / dl];
  const dz = Math.max(0.005, dot(sub(rim, p), n) + 0.005);
  /** A world point seen from the eye, in the arm plane: card px (x from the card's left edge, y from its top) on the card's own 640 px/m scale. */
  const toPlane = (w: V3): [number, number] => { const d = sub(w, eye), t = (dot(sub(p, eye), n) + dz) / dot(d, n), q: V3 = [eye[0] + d[0] * t, eye[1] + d[1] * t, eye[2] + d[2] * t];
    return [320 + dot(sub(q, p), r) * 640, 1280 - q[1] * 640]; };
  const D = dot(sub(p, eye), n) * -1, k = (D - dz) / D; // a length on the card plane seen at the same size in the arm plane
  const S = toPlane(shW), H = toPlane(rim), L1 = RIM_BONES[0] * k, L2 = RIM_BONES[1] * k;
  const vx = H[0] - S[0], vy = H[1] - S[1], d0 = Math.hypot(vx, vy), d = Math.min(d0, 0.999 * (L1 + L2)), ux = vx / d0, uy = vy / d0;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
  // two elbow solutions either side of the shoulder -> hand line; take the outer one (larger card x), as the kit's own hanging arm (`FLOOR_DOWN`: elbow out, hand in)
  const e1: [number, number] = [S[0] + ux * a - uy * h, S[1] + uy * a + ux * h], e2: [number, number] = [S[0] + ux * a + uy * h, S[1] + uy * a - ux * h];
  const E = e1[0] >= e2[0] ? e1 : e2, Hc: [number, number] = [S[0] + ux * d, S[1] + uy * d];
  return {dz, k, S, E, H: Hc, rim: H, reach: d0 / (RIM_BONES[0] * k + RIM_BONES[1] * k), arm: (Math.hypot(E[0] - S[0], E[1] - S[1]) + Math.hypot(Hc[0] - E[0], Hc[1] - E[1])) / (L1 + L2)};
};
const rimArmProp = (f: number): CardsProp => {
  const {dz, k, S, E, H} = rimArmAt(f), m = RIM_MITT_R * k + 4, w = RIM_ARM_R * k;
  const x0 = Math.floor(Math.min(S[0], E[0], H[0]) - m), x1 = Math.ceil(Math.max(S[0], E[0], H[0]) + m), y0 = Math.floor(Math.min(S[1], E[1], H[1]) - m), y1 = Math.ceil(Math.max(S[1], E[1], H[1]) + m);
  const P = (q: [number, number]) => `${(2 * (q[0] - x0)).toFixed(1)} ${(2 * (q[1] - y0)).toFixed(1)}`;
  const tex = svg(2 * (x1 - x0), 2 * (y1 - y0), `<path d="M${P(S)} L${P(E)} L${P(H)}" fill="none" stroke="#18161e" stroke-width="${(4 * w).toFixed(1)}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${(2 * (H[0] - x0)).toFixed(1)}" cy="${(2 * (H[1] - y0)).toFixed(1)}" r="${(2 * RIM_MITT_R * k).toFixed(1)}" fill="#18161e"/>`);
  const rel: V3 = [((x0 + x1) / 2 - 320) / 640, (1280 - y1) / 640, dz];
  return chProp({key: `rim-arm-${f}`, tex, size: [(x1 - x0) / 640, (y1 - y0) / 640], unlit: true}, path([0, HID], [f - 1, HID], [f, rel], [f + 1, HID]));
};
/** SH30: friction back; B-VEG shown (state `drag`). Choet hops back on blinks (l12, l28), LEFT hand to the rim on l36 (R3: rim-following follow prop l36-l71), drags the basket l38-62 (set `basketAt`), hands back on the knees l72. */
const SH30 = shot('B05-SH30', 1627, 1763, {state: 'drag', hide: ['front'],
  cast: [choet({...NOSE.ch, expression: 'worry'}, path([0, [0.025, 0, 0]], [11, [0.025, 0, 0]], [12, [0.025, 0, -0.65]], [27, [0.025, 0, -0.65]], [28, SH30_CH]),
    {blink: [12, 28, 100], changes: [{f: RIM_F0, spec: {pose: 'rim-hold'}}, {f: RIM_F1, spec: {pose: 'stand'}}]}),
  da(NOSE.da, at(-0.655, 0, 0), {blink: [90]})],
  props: [drapeFrom(0), ...Array.from({length: RIM_F1 - RIM_F0}, (_, i) => rimArmProp(RIM_F0 + i))],
  camera: SH30_CAM});

/** The 30 sheet slots in order (unbuilt = blank of the sheet length). */
export const SHORT_SHOTS: Shot[] = [
  SH01, SH02, SH03, SH04, SH05, SH06, SH07, blank('B02-SH08', 373, 442), blank('B02-SH09', 442, 512), SH10, SH11,
  SH12, SH13, SH14, blank('B03-SH15', 859, 939), SH16, SH17, SH18,
  SH19, SH20, SH21, SH22, SH23,
  SH24, SH25, SH26, SH27, SH28,
  SH29, SH30,
];
export const SHORT_TIMELINE = SHORT_SHOTS.map((s) => s.scene);

/** Caption cards K01-K34 and counter ticks from the sheet (stroke-only cards, EC01; Editor owns the final caption pass). */
const K: [number, number, string][] = [
  [0, 30, 'ถ้าความฝืดหายไป'], [30, 58, 'สิบวินาที…'], [58, 129, 'ผ้าที่ผูกเอวอยู่ก็ไปด้วย'], [129, 201, 'เชิด! เงินเจ๊ล่ะ!'], [201, 215, 'สมมุตินะ…'], [215, 264, 'พอน้าเชิดจะวิ่งหนีหนี้'],
  [264, 316, 'ทุกอย่างก็ลื่นสนิท'], [316, 373, 'วิ่งสิขา! วิ่ง!'], [373, 410, 'เวลาเดิน พื้นต่างหาก'], [410, 442, 'ที่ดันเราไปข้างหน้า…'], [442, 512, 'ตอนนี้พื้นลาออกแล้ว'], [512, 537, 'ส่วนเจ๊ดาล้ม'],
  [537, 610, 'แต่ยังไหลมาเร็วแทบเท่าตอนเดิน'], [610, 707, 'เจ๊ไม่ได้ล้ม… เจ๊นั่งมา'], [707, 746, 'ป้ายที่ผูกไว้ร่วง'], [746, 797, 'กองส้มแผ่เหมือนน้ำ'], [797, 859, 'ตะเกียบหลุดมือคนกินก๋วยเตี๋ยว'],
  [859, 901, 'ปม ตะปู น็อต'], [901, 939, 'ยึดได้เพราะความฝืด…'], [939, 1018, 'ทั้งตลาดอยู่กันด้วย\nความฝืดกับความเชื่อ'], [1018, 1057, 'เดี๋ยว… ปมเหรอ'], [1089, 1133, 'เสาให้เกาะห่างสองเมตร…'],
  [1133, 1173, 'ไกลเหมือนดวงจันทร์'], [1173, 1202, 'โยนของไปข้างหลังสิ'], [1202, 1266, 'ตัวจะไหลไปข้างหน้า แบบจรวด'], [1266, 1301, 'ชั้นมีอะไรให้โยนล่ะ!'], [1324, 1341, 'เอาวะ!'],
  [1341, 1363, 'จรวดผ้าขาวม้า…'], [1363, 1418, 'ไปได้ราว ๆ นิ้วเดียว'], [1418, 1434, 'ครบสิบวิ!'], [1434, 1517, 'เจ๊ดาครูดเอี๊ยด…\nจมูกชนจมูก'], [1517, 1627, 'ไม่มีเงิน… งั้นผ้านี่ เจ๊ยึด'],
  [1627, 1655, 'ความฝืดกลับมาแล้ว…'], [1655, 1716, 'แต่ผ้าขาวม้าไม่กลับ'],
];
export const SHORT_PROPS: Edu45ChromeProps = {
  cards: K.map(([a, b, t]) => [a, b, t, 0] as const),
  ticks: TICK_F.map((f, n) => [f, n] as const), out: 1517, bubbles: [[1243, 1266]],
  // G9: flat SVG shots on the sheet's frames (SH08, SH09 DG-PUSH beats; SH15 DG-TRIO)
  diagrams: [[373, 442, 'push-sh08', 0], [442, 512, 'push-sh09', 0], [859, 939, 'trio', 0]],
};
