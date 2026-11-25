import type {CardsCameraKey, CardsCast, CardsShot} from '../../kit/cards/shot';
import type {V3} from '../../kit/cards/sets/types';
import type {Scene} from '../../scenes/types';
import {at, choet, da} from './cast';
import {DRAPE_TEX, LAP_TEX, STEP_TEX} from './cloth';

/** EDU-EP45 feasibility spikes SP1-SP7 (EDU-EP45-BRIEF-R1). Throwaway scenes on the placeholder lane, not story shots. */
const key = (f: number, eye: V3, look: V3, focus: V3 = look, fov = 42, fstop = 5.6): CardsCameraKey => ({f, eye, look, focus, fov, fstop});
const shot = (id: string, frames: number, s: Omit<CardsShot, 'id' | 'set'>): {id: string; frames: number; scene: Scene} => ({id, frames, scene: {durationSec: frames / 30, bg: 'none', actors: [], subtitle: '', cards3d: {id, set: 'EDU45-SPIKE', state: 'lane', ...s}} as Scene});
const SIDE = ['front'];
const PARK: V3 = [0, -5, 0];

// ---- SP1: one cards shot in a timeline, existing card --------------------------------------------------------------------
export const SP1 = [shot('SP1', 120, {
  cast: [{key: 'hero', line: 'market-hero, stand, deadpan', path: at(0, 0, 0), changes: [{f: 40, line: 'market-hero, point, shock'}, {f: 80, line: 'market-hero, shrug, worry'}], blink: [20, 60, 100]}],
  camera: [key(0, [4.2, 1.35, 0.84], [0, 0.6, 0], [0, 1, 0]), {...key(119, [3.9, 1.3, 0.8], [0, 0.6, 0], [0, 1, 0]), ease: 'inOut'}],
})];

// ---- SP2: floor-seated line-up (10 f a state) ----------------------------------------------------------------------------
const pair = (id: string, c: Partial<CardsCast['spec']> & object, d: Partial<CardsCast['spec']> & object, eye: V3 = [0, 1.0, 4.6], look: V3 = [0, 0.45, 0]) =>
  shot(id, 10, {cast: [choet(c, at(-0.52, 0, 0)), da(d, at(0.52, 0, 0))], camera: [key(0, eye, look, [0, 0.8, 0])], hide: SIDE, motionBlur: false});
export const SP2 = [
  pair('SP2-floor-front', {legs: 'floor'}, {legs: 'floor'}),
  pair('SP2-floor-right', {legs: 'floor', view: 'right'}, {legs: 'floor', view: 'right'}),
  pair('SP2-floor-front-left', {legs: 'floor', headView: 'left', expression: 'shock'}, {legs: 'floor', headView: 'left'}),
  pair('SP2-cross-front', {legs: 'floor-cross', pose: 'folded'}, {legs: 'floor-cross', pose: 'folded'}),
  pair('SP2-cross-right', {legs: 'floor-cross', pose: 'folded', view: 'right'}, {legs: 'floor-cross', pose: 'folded', view: 'right'}),
  pair('SP2-arms', {legs: 'floor', pose: 'shrug', expression: 'shock'}, {legs: 'floor', pose: 'cheer', expression: 'shock'}),
  // framed as the storyboard: SH20 (Choet) and SH11 (Da)
  shot('SP2-SH20', 10, {cast: [choet({legs: 'floor', pose: 'shrug', expression: 'shock', outfit: 'choet-shorts'}, at(0, 0, 0)), da({legs: 'floor-cross', pose: 'folded'}, at(-3.92, 0, 0))], camera: [key(0, [4.1, 1.2, 1.25], [0, 0.18, 0], [0, 0.9, 0])]}),
  shot('SP2-SH11', 10, {cast: [da({legs: 'floor-cross', pose: 'folded'}, at(-9, 0, 0))], camera: [key(0, [-5, 1.0, 0.3], [-9, 0.2, 0], [-9, 0.9, 0])]}),
];

// ---- cast sheet, lit in the lane ------------------------------------------------------------------------------------------
const line = (id: string, cast: CardsCast[], eye: V3 = [0, 1.1, 7.6], look: V3 = [0, 0.75, 0]) => shot(id, 10, {cast, camera: [key(0, eye, look, [0, 1, 0], 42, 8)], hide: SIDE, motionBlur: false});
const views = (mk: typeof choet, extra: object = {}) => (['front', 'right', 'back'] as const).map((v, i) => ({...mk({view: v, ...extra}, at(-1.2 + i * 0.8, 0, 0)), key: v}));
const sil = (c: CardsCast): CardsCast => ({...c, key: 'sil', spec: {...c.spec, shade: {mode: 'silhouette'}}});
export const EXTRAS = ['market-vendor + apron, hips, worry', 'office-man + shirt-80s, sit, shock', 'grandma, stand, worry', 'village-woman + dress, sit, shock', 'thai-farmer, sit, deadpan'] as const;
/** Colours for the extras: dark and varied, no red (brief). */
export const EXTRA_SPEC: Record<string, object> = {'market-vendor': {skin: 'light'}, 'office-man': {colors: {main: '#4d6472', accent: '#3f5462', lower: '#5a5346', trim: '#3a2c22'}}, grandma: {skin: 'light'}, 'village-woman': {hat: 'none', colors: {main: '#5d5a86', accent: '#8a86b4', lower: '#4a476e', trim: '#d9d3c2'}}, 'thai-farmer': {colors: {main: '#2f3b62', accent: '#5a6a4a', lower: '#2a3352', trim: '#cfc9b8'}}};
export const CAST = [
  line('CAST-choet', [...views(choet), sil(choet({}, at(1.2, 0, 0)))]),
  line('CAST-choet-shorts', [...views(choet, {outfit: 'choet-shorts'}), sil(choet({outfit: 'choet-shorts', view: 'right'}, at(1.2, 0, 0)))]),
  line('CAST-da', [...views(da), sil(da({}, at(1.2, 0, 0)))]),
  ...(['', ', right', ', back'] as const).map((v) => line(`CAST-extras${v.replace(', ', '-')}`, EXTRAS.map((l, i) => {
    const bits = l.split(', '), seated = bits[1] === 'sit', pose = v && (seated ? v === ', back' : bits[1] === 'hips') ? 'stand' : bits[1];
    return {key: `e${i}`, line: `${bits[0]}, ${pose}, ${bits[2]}${v}`, spec: {...EXTRA_SPEC[bits[0].split(' ')[0]]}, path: at(-1.7 + i * 0.85, 0, 0)};
  }), [0, 1.1, 10.4])),
  line('CAST-extras-sil', EXTRAS.map((l, i) => ({key: `e${i}`, line: l, spec: {...EXTRA_SPEC[l.split(' ')[0].replace(',', '')], shade: {mode: 'silhouette' as const}}, path: at(-1.7 + i * 0.85, 0, 0)})), [0, 1.1, 10.4]),
];

// ---- SP3: run on the spot, drop, seated kick (SH07 camera) ----------------------------------------------------------------
export const SP3_DROP = 60;
export const SP3 = [shot('SP3', 135, {
  cast: [choet({expression: 'shock', mouth: 'shout'}, [{f: 0, pos: [0, 0, 0]}, {f: SP3_DROP - 1, pos: [0, 0, 0]}, {f: SP3_DROP, pos: [0, 0.494, 0]}, {f: SP3_DROP + 5, pos: [0, 0, 0], ease: 'in'}], {
    cycle: {kind: 'run', phaseF: 3}, changes: [{f: SP3_DROP, spec: {legs: 'floor-kick'}}, {f: SP3_DROP + 7, spec: {pose: 'shrug'}}]})],
  camera: [key(0, [4.2, 1.3, 0.84], [0, 0.66, 0], [0, 1, 0]), key(SP3_DROP, [4.2, 1.3, 0.84], [0, 0.66, 0], [0, 1, 0]), {...key(SP3_DROP + 5, [4.2, 1.25, 0.84], [0, 0.22, 0], [0, 0.9, 0]), ease: 'in'}], motionBlur: false,
})];

// ---- SP4: Da sliding seated, tracked ---------------------------------------------------------------------------------------
const SWAP = 45;
const glide = (x0: number, x1: number, n: number) => [{f: 0, pos: [x0, 0, 0] as V3}, {f: n, pos: [x1, 0, 0] as V3}];
export const SP4 = [
  shot('SP4-SIDE', 90, {cast: [da({legs: 'floor', pose: 'cheer', expression: 'shock', view: 'right'}, glide(-10.6, -7.0, 90), {blink: [SWAP], changes: [{f: SWAP, spec: {legs: 'floor-cross', pose: 'folded', expression: 'deadpan'}}]})],
    camera: [key(0, [-10.5, 0.85, 4.2], [-10.6, 0.2, 0], [-10.6, 0.9, 0]), key(90, [-6.9, 0.85, 4.2], [-7.0, 0.2, 0], [-7.0, 0.9, 0])], hide: SIDE, motionBlur: false}),
  shot('SP4-LANE', 90, {cast: [da({legs: 'floor', pose: 'cheer', expression: 'shock'}, glide(-10.6, -7.0, 90), {blink: [SWAP], changes: [{f: SWAP, spec: {legs: 'floor-cross', pose: 'folded', expression: 'deadpan'}}]})],
    camera: [key(0, [-6.6, 1.0, 0.3], [-10.6, 0.2, 0], [-10.6, 0.9, 0]), key(90, [-3.0, 1.0, 0.3], [-7.0, 0.2, 0], [-7.0, 0.9, 0])], motionBlur: false}),
  shot('SP4-SKID', 36, {cast: [da({legs: 'floor-cross', pose: 'folded', view: 'right'}, [{f: 0, pos: [-1.12, 0, 0]}, {f: 8, pos: [-0.8, 0, 0]}, {f: 20, pos: [-0.62, 0, 0], ease: 'out'}]), choet({legs: 'floor', headView: 'left', expression: 'shock', outfit: 'choet-shorts'}, at(0.025, 0, 0))],
    camera: [key(0, [-0.28, 0.95, 3.9], [-0.3, 0.35, 0], [-0.3, 0.9, 0])], hide: SIDE, motionBlur: false,
    puffs: [0, 1, 2].map((i) => ({key: `dust${i}`, cast: 'da', f: 8 + i * 3, end: 30 + i * 3, size: 0.34, rel: [0.12 - i * 0.16, 0.06, 0.12], rise: 0.14, alpha: 0.8}))}),
];

// ---- SP5: cloth states ------------------------------------------------------------------------------------------------------
const lapProp = (i: number, from: number, to: number | null) => ({key: `lap${i}`, tex: LAP_TEX[i], size: [0.9, 0.75] as [number, number], path: [{f: 0, pos: from === 0 ? [0.16, 0, 0.03] as V3 : PARK}, ...(from ? [{f: from - 1, pos: PARK}, {f: from, pos: [0.16, 0, 0.03] as V3}] : []), ...(to ? [{f: to - 1, pos: [0.16, 0, 0.03] as V3}, {f: to, pos: PARK}] : [])]});
const flyCam = [key(0, [4.3, 3.5, 0.6], [-0.3, 2.36, 0], [-0.3, 3, 0]), key(47, [3.9, 3.45, 0.55], [-0.3, 2.36, 0], [-0.3, 3, 0])];
export const SP5 = [
  shot('SP5-a-stand', 10, {cast: [choet({}, at(0, 0, 0))], camera: [key(0, [3.4, 1.25, 0.6], [0, 0.72, 0], [0, 1, 0])]}),
  shot('SP5-a-seat', 10, {cast: [choet({legs: 'floor', pose: 'shrug'}, at(0, 0, 0))], camera: [key(0, [3.4, 1.25, 0.6], [0, 0.3, 0], [0, 0.6, 0])]}),
  shot('SP5-b', 24, {cast: [choet({legs: 'floor', pose: 'shrug', expression: 'shock'}, at(0, 0, 0), {changes: [{f: 6, spec: {outfit: 'choet-shorts'}}]})], props: [lapProp(0, 6, 12), lapProp(1, 12, 18), lapProp(2, 18, null)],
    camera: [key(0, [2.5, 1.4, 0.5], [0, -0.05, 0], [0, 0.3, 0]), key(23, [2.25, 1.3, 0.45], [0, -0.05, 0], [0, 0.3, 0])]}),
  shot('SP5-c-A', 48, {state: 'cloth', cast: [choet({legs: 'floor', outfit: 'choet-shorts', pose: 'cheer'}, at(0, 0, 0))], camera: flyCam}),
  shot('SP5-c-B', 48, {props: STEP_TEX.map((tex, i) => ({key: `step${i}`, tex, size: [1.8, 1.125] as [number, number], path: Array.from({length: 13}, (_, j) => j).flatMap((j) => { const on = j % 3 === i, p: V3 = on ? [-0.3, 2.44, 0] : PARK; return [{f: j * 4, pos: p}, {f: j * 4 + 3, pos: p}]; })})), camera: flyCam}),
  ...(['right', 'front'] as const).map((v) => shot(`SP5-d-${v}`, 10, {cast: [da({legs: 'floor-cross', pose: 'folded', view: v}, at(0, 0, 0)), da({legs: 'floor-cross', pose: 'folded', view: v}, at(1.1, 0, 0), {}) && {...da({legs: 'floor-cross', pose: 'folded', view: v}, at(1.1, 0, 0)), key: 'bare'}],
    props: [{key: 'drape', tex: DRAPE_TEX[v], size: [0.8, 0.8], follow: {cast: 'da', rel: [{f: 0, pos: [0, 0.988 - 0.4, 0.03]}]}}], camera: [key(0, [0.5, 1.0, 4.2], [0.5, 0.4, 0], [0.5, 0.9, 0])], hide: SIDE, motionBlur: false})),
];

// ---- SP6: oranges, signs, chopsticks (SH13 camera) -------------------------------------------------------------------------
const heapCam = [key(0, [3.7, 1.75, 0.4], [3.9, 0.62, -2.3], [3.9, 0.9, -2.3]), key(45, [3.75, 1.6, -0.1], [3.9, 0.6, -2.3], [3.9, 0.9, -2.3])];
export const SP6 = (['o0', 'o30', 'o60'] as const).map((state) => shot(`SP6-${state}`, 46, {state, camera: heapCam, hide: SIDE}));

// ---- SP7: nose to nose (SH28 cameras) --------------------------------------------------------------------------------------
const nose = (id: string, dx: number) => shot(id, 30, {cast: [choet({legs: 'floor', headView: 'left', expression: 'blank', mouth: 'gasp', outfit: 'choet-shorts'}, at(0.025, 0, 0)), da({legs: 'floor-cross', pose: 'folded', view: 'right'}, at(dx, 0, 0))],
  props: [{key: 'drape', tex: DRAPE_TEX.right, size: [0.8, 0.8], follow: {cast: 'da', rel: [{f: 0, pos: [0, 1.2, 0.03]}, {f: 8, pos: [0, 0.988 - 0.4, 0.03], ease: 'out'}]}}],
  camera: [key(0, [-0.28, 0.95, 3.9], [-0.3, 0.35, 0], [-0.3, 0.9, 0]), key(29, [-0.29, 0.95, 3.5], [-0.3, 0.38, 0], [-0.3, 0.9, 0])], hide: SIDE, motionBlur: false});
export const SP7 = [nose('SP7-brief', -0.62), nose('SP7-clear', -0.655)];
