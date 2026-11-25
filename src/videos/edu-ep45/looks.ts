import type {CardsCameraKey, CardsCast, CardsGradeKey, CardsShot} from '../../kit/cards/shot';
import type {V3} from '../../kit/cards/sets/types';
import type {Scene} from '../../scenes/types';
import {at, choet, da} from './cast';
import {DRAPE_TEX, LAP_SIZE, LAP_TEX, LAP_TINT} from './cloth';
import type {Edu45ChromeProps} from './chrome';

/** EDU-EP45 look frames L1-L5 and the cast sheet CK on SET-MKT (EDU-EP45-BRIEF-R1.1; FX9-FX12 of R1.2: L4 eye y 2.4, EX-C/EX-D marks, K20 break, B-STACK/B-VEG moved and shown). One shot per look frame, 10 frames each; L6 is flat SVG (diagram.tsx). */
const key = (f: number, eye: V3, look: V3, focus: V3 = look, fov = 42, fstop = 8): CardsCameraKey => ({f, eye, look, focus, fov, fstop});
/** The one daylight grade (VD: no chapter change). */
export const DAY: CardsGradeKey[] = [{f: 0, gain: [0.985, 0.985, 0.985], lift: [0.01, 0.01, 0.012], sat: 1.06, vignette: 0.06}];
const shot = (id: string, s: Omit<CardsShot, 'id' | 'set'>, frames = 10): Scene => ({durationSec: frames / 30, bg: 'none', actors: [], subtitle: '', cards3d: {id, set: 'EDU45-MKT', state: 'lane', grade: DAY, motionBlur: false, ...s}} as Scene);
export const SIDE_HIDE = ['front'];

/** Extras (VD casting lines, FX7 colours): `front` = expression and head per shot. SCENES-R1 D45-W5-02..04: EX-B (-5.4, -1.5), EX-C seated (-5.2, -3.3), EX-E standing (-8.2, -1.5); L4 uses these marks too. */
export const EX: Record<'a' | 'b' | 'c' | 'd' | 'e', {line: string; spec: NonNullable<CardsCast['spec']>; pos: V3}> = {
  a: {line: 'market-vendor + apron, hips, worry', spec: {skin: 'light', colors: {main: '#5a5346', accent: '#a07c4a', lower: '#4a4640', trim: '#8a6b40'}}, pos: [-3.7, 0, -2.95]},
  b: {line: 'office-man + shirt-80s, sit, shock', spec: {colors: {main: '#4d6472', accent: '#3f5462', lower: '#5a5346', trim: '#3a2c22'}}, pos: [-5.4, 0, -1.5]},
  c: {line: 'grandma, sit, worry', spec: {skin: 'light', colors: {main: '#6a5680', accent: '#8f8272', lower: '#6f5a4a', trim: '#9a8a78'}}, pos: [-5.2, 0, -3.3]},
  d: {line: 'village-woman + dress, sit, shock', spec: {hat: 'none', colors: {main: '#5d5a86', accent: '#8a86b4', lower: '#4a476e', trim: '#a9a494'}}, pos: [-5.2, 0, 1.1]},
  e: {line: 'thai-farmer, stand, deadpan', spec: {hatColor: '#b9924a', colors: {main: '#2f3b62', accent: '#5a6a4a', lower: '#2a3352', trim: '#a9a494'}}, pos: [-8.2, 0, -1.5]},
};
export const extra = (id: keyof typeof EX, more: object = {}): CardsCast => ({key: `ex${id}`, line: EX[id].line, spec: {...EX[id].spec, ...more}, path: at(...EX[id].pos)});

const CROSS = {legs: 'floor-cross', pose: 'folded', expression: 'deadpan'} as const;
/** The lap plane on Choet: 2 cm toward the lens from his card. */
export const lap = (i: 0 | 1 | 2 | 3) => ({key: `lap${i}`, tex: LAP_TEX[i], size: LAP_SIZE, unlit: true, tint: LAP_TINT, follow: {cast: 'ch', rel: [{f: 0, pos: [0, 0, 0.02] as V3}]}});
export const drape = (view: 'right' | 'front', y = 0.988) => ({key: 'drape', tex: DRAPE_TEX[view], size: [0.8, 0.8] as [number, number], unlit: true, tint: LAP_TINT, follow: {cast: 'da', rel: [{f: 0, pos: [0, y - 0.4, 0.03] as V3}]}});

const L1 = shot('L1', {state: 'cloth', camera: [key(0, [4.3, 3.5, 0.6], [-0.3, 2.36, 0], [-0.3, 3, 0])]});
const L2 = shot('L2', {cast: [choet({legs: 'floor', pose: 'stand', expression: 'confused', outfit: 'choet-shorts'}, at(0, 0, 0)), da(CROSS, at(-3.92, 0, 0))], props: [lap(3)], camera: [key(0, [4.1, 1.2, 1.25], [0, 0.18, 0], [0, 0.9, 0])]});
const L3 = shot('L3', {cast: [da({...CROSS, mouth: 'm'}, at(-9, 0, 0)), extra('d')], camera: [key(0, [-5, 1.0, 0.3], [-9, 0.2, 0], [-9, 0.9, 0])]});
const L4 = shot('L4', {state: 'frozen', cast: [choet({legs: 'floor', expression: 'worry'}, at(0, 0, 0)), da(CROSS, at(-5.72, 0, 0)), extra('b'), extra('c', {headView: 'left'}), extra('d'), extra('e')], camera: [key(0, [5.4, 2.4, 1.3], [-1.2, 0.1, 0], [-1.2, 0.9, 0], 42, 16)]});
const L5 = shot('L5', {cast: [choet({legs: 'floor', pose: 'stand', expression: 'shock', headView: 'left', outfit: 'choet-shorts'}, at(0.025, 0, 0)), da({...CROSS, view: 'right'}, at(-0.655, 0, 0))], props: [drape('right')], hide: SIDE_HIDE, camera: [key(0, [-0.31, 0.95, 3.75], [-0.31, 0.36, 0], [-0.31, 0.9, 0])]});
const BLANK = {durationSec: 10 / 30, bg: 'none', actors: [], subtitle: ''} as unknown as Scene;
export const LOOK_TIMELINE = [L1, L5, L3, L2, BLANK, L4];
/** Frame of each look frame in `EDU45-LOOK`. */
export const LOOK_FRAMES = {L1: 5, L5: 15, L3: 25, L2: 35, L6: 45, L4: 55} as const;
export const LOOK_PROPS: Edu45ChromeProps = {
  cards: [[0, 10, 'ถ้าความฝืดหายไป', 0], [10, 20, 'เจ๊ดาครูดเอี๊ยด…\nจมูกชนจมูก', 0], [20, 30, 'เจ๊ไม่ได้ล้ม… เจ๊นั่งมา', 0], [30, 40, 'โยนของไปข้างหลังสิ', 0], [40, 50, 'เวลาเดิน พื้นต่างหาก', 0], [50, 60, 'ทั้งตลาดอยู่กันด้วย\nความฝืดกับความเชื่อ', 0]],
  ticks: [[10, 10], [20, 3], [30, 7], [40, 2], [50, 5]], diagrams: [[40, 50, 'push', 24]],
};

// ---- CK: the cast sheet, lit in the lane (FX1-FX7) ---------------------------------------------------------------------------
const line = (id: string, cast: CardsCast[], o: {props?: CardsShot['props']; eye?: V3; look?: V3} = {}) => shot(id, {cast, ...(o.props ? {props: o.props} : {}), camera: [key(0, o.eye ?? [0, 1.1, 6.4], o.look ?? [0, 0.75, 0], [0, 1, 0])], hide: SIDE_HIDE});
const X = [-1.05, -0.35, 0.35, 1.05];
const lead = (mk: typeof choet, more: object = {}) => [...(['front', 'right', 'back'] as const).map((v, i) => ({...mk({view: v, ...more}, at(X[i], 0, 0)), key: v})), {...mk({...more, shade: {mode: 'silhouette'}}, at(X[3], 0, 0)), key: 'sil'}];
export const CK_TIMELINE = [
  line('CK-ch-tied', lead(choet)), line('CK-ch-shorts', lead(choet, {outfit: 'choet-shorts'})), line('CK-da', lead(da)),
  line('CK-da-floor', [{...da(CROSS, at(-0.42, 0, 0)), key: 'f'}, {...da({...CROSS, view: 'right'}, at(0.42, 0, 0)), key: 'r'}], {eye: [0, 0.95, 4.0], look: [0, 0.5, 0]}),
  ...[0, 1, 3].map((i) => line(`CK-lap${i}`, [{...choet({legs: 'floor', expression: 'worry'}, at(-0.48, 0, 0)), key: 'tied'}, choet({legs: 'floor', expression: 'worry', outfit: 'choet-shorts'}, at(0.48, 0, 0))], {props: [lap(i as 0 | 1 | 3)], eye: [0, 0.95, 4.0], look: [0, 0.5, 0]})),
  line('CK-drape', [{...da({...CROSS, view: 'right'}, at(-0.42, 0, 0)), key: 'da'}, {...da(CROSS, at(0.45, 0, 0)), key: 'bare'}], {props: [drape('right'), {...drape('front'), key: 'drape2', follow: {cast: 'bare', rel: [{f: 0, pos: [0, 0.588, 0.03]}]}}], eye: [0, 0.95, 4.0], look: [0, 0.5, 0]}),
  line('CK-extras', (['a', 'b', 'c', 'd', 'e'] as const).map((k, i) => ({...extra(k), path: at(-1.44 + i * 0.72, 0, 0)})), {eye: [0, 1.1, 8.4]}),
];
