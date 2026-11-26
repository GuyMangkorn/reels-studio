import {talkChanges} from '../../kit/cards/shot';
import type {CardsAnimal, CardsProp, CardsShot} from '../../kit/cards/shot';
import {cardOverTexture} from '../../kit/cards/kit/card';
import {HOLD_DZ, holdAt} from '../../kit/cards/kit/hold';
import {ARMS_DOWN_SIZE, armsDownAt, armsDownTexture} from '../../kit/cards/kit/forearms';
import {OUTFITS} from '../../kit/cards/kit/outfits';
import {SAILOR1, SAILOR2} from '../../kit/cards/kit/ship-cat-sheet';
import type {AnimalSpec} from '../../kit/cards/kit/animal-cards';
import type {CardSpec} from '../../kit/cards/kit/spec';
import type {V3} from '../../kit/cards/sets/types';
import {onBlender} from '../../scenes/cardsVideo';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import type {Edu45ChromeProps} from '../edu-ep45/chrome';
import {LOOK_SHOTS} from '../ep46-looks';
import {EP46_SETS, HANGAR_CRATE, BUBBLE} from '../ep46-sets/sets';

/**
 * EDU-EP46-SHORT W5.2 plates (Boss, 26 Nov 2026) from the timed scene sheet `scripts/edu-series/ep46/short/scene-sheet.md` (EDU-EP46-SCENES-R1, rows ROWS-R1.3):
 * one runtime shot per sheet row, 1770 frames at 30 fps, every shot on a real `.blend` set (`../ep46-sets`) rendered by Blender EEVEE. Frames are shot-local `l`; the
 * composition-global start is the sum of the shot lengths before it. Plates only: no sound, and the caption cards are the sheet's proposal for the caption-zone check.
 * Restagings recorded in build-notes (`#w52-real-sets-boss-apply-2026-11-26`): the hangar shots SH13-SH16 carry the crate offset (HANGAR_CRATE), SH20 is two runtime
 * shots (cat, then the empty plank with the "?", `clockIn` keeps the clock), SH07 has SAILOR1's arms (B46-10).
 *   EEVEE draft: `node scripts/cards-blender.mjs EDU-EP46-SHORT --draft --shots=<id,...>`; stills with captions: `node scripts/render.mjs EDU-EP46-SHORT --stills --frames=<composition frames>`.
 */
const catA = (over: Partial<CardsAnimal> = {}): CardsAnimal => ({key: 'cat', kind: 'cat', from: [0, 0.08, 0], stop: 0, look: 'A', ...over});
const plankCat = (over: Partial<CardsAnimal> = {}): CardsAnimal => catA({rest: 'cling', restView: 'right', state: 'soaked', face: 'deadpan', ...over});
const K1 = {eye: [0.21, 0.62, 1.62] as V3, look: [0.05, 0.36, 0] as V3, fov: 42, fstop: 16};
const drift = (seed: number, yaw = 0.8, pitch = 0.6) => ({seed, yaw, pitch, hz: 0.35});
const driftH = (seed: number) => drift(seed, 0.4, 0.3);
const crateY = HANGAR_CRATE.top;
const CX = HANGAR_CRATE.x;

// ---- people (look-frame casts) ----
const s1: CardSpec = {...SAILOR1, pose: 'cradle-cat', expression: 'happy', colors: OUTFITS['rn-jumper'].colors, hairColor: '#1d1b22', glasses: 'none'};
const s2: CardSpec = {...SAILOR2, pose: 'pat', expression: 'smug', colors: OUTFITS['rn-jumper'].colors, hairColor: '#5a3a22', glasses: 'none'};
const [cu, cny] = holdAt(s1, {kind: 'cat', pose: 'cradle', view: 'front', look: 'A', state: 'soaked'} as AnimalSpec, 0.8);
const [pu, pny] = holdAt(s2, {kind: 'cat', pose: 'loaf', view: 'front', look: 'A', face: 'content'} as AnimalSpec, 0.8);
const over = (key: string, spec: CardSpec, cast: string): CardsProp[] => { const t = cardOverTexture(spec); return t ? [{key, tex: t, size: [1, 2], follow: {cast, rel: [{f: 0, pos: [0, 0, HOLD_DZ.over]}]}}] : []; };
const s2hips: CardSpec = {...s2, pose: 'hips'};
const PAT_X = 0.22; // the chest the sailor sits on is built at x 0.22, the crate at HANGAR_CRATE.x = PAT_X + pu

// ---- shots (id, range) ----
const sea = (id: string, state: string, hide: string[], extra: Partial<CardsShot> = {}): CardsShot => ({id, set: 'EP46-SEA', state, hide, camera: [], ...extra});
const SH01_CAM: CardsShot['camera'] = [{f: 0, ...K1}, {f: 41, eye: [0.2, 0.6, 1.5], ease: 'inOut'}];

type Row = {f0: number; f1: number; shot: CardsShot};
const R: Row[] = [];
const add = (f0: number, f1: number, shot: CardsShot) => R.push({f0, f1, shot});

add(0, 42, sea('B01-SH01', 'day', [], {camera: SH01_CAM, drift: drift(1), animals: [plankCat({blink: [20]})]}));
add(42, 93, sea('B01-SH02', 'day', ['scratch-3@24'], {
  camera: [{f: 0, eye: [0.53, 0.55, 1.05], look: [0.27, 0.02, 0.08], fov: 40, fstop: 16}, {f: 50, eye: [0.43, 0.55, 1.05], ease: 'inOut'}], drift: drift(2),
  animals: [catA({from: [0, 0.08, 0.1], rest: 'swipe', restView: 'right', state: 'soaked', face: 'deadpan', acts: [{f: 0, phase: 0}, {f: 12, phase: 1}, {f: 24, phase: 2}, {f: 30, phase: 0}]})]}));
add(93, 141, sea('B01-SH03', 'day', [], {
  camera: [{f: 0, eye: [0.3, 1.5, 2.6], look: [0, 0.2, 0], fov: 50, fstop: 16}, {f: 47, eye: [0.6, 12, 3.0], look: [0, 0, 0], ease: 'inOut'}], drift: drift(3), animals: [plankCat()]}));
const bubbleY = 0.86 - BUBBLE.size[1] / 2, BX = -0.17, away: V3 = [BX, -5, 0.05];
add(141, 274, sea('B01-SH04', 'day', [], {
  camera: [{f: 0, eye: [0.05, 0.7, 1.6], look: [-0.05, 0.55, 0], fov: 42, fstop: 16}, {f: 132, eye: [0.05, 0.69, 1.5]}], drift: drift(4),
  animals: [catA({from: [0, 0.08, 0.05], rest: 'sit', restView: 'front', state: 'soaked', face: 'deadpan', acts: [{f: 10, face: 'content'}, {f: 117, face: 'deadpan'}]})],
  props: [{key: 'bubble', tex: BUBBLE.tex, size: BUBBLE.size, unlit: true,
    path: [{f: 0, pos: away}, {f: 9, pos: away}, {f: 10, pos: [BX, bubbleY, 0.05]}, {f: 116, pos: [BX, bubbleY, 0.05]}, {f: 117, pos: away}]}]}));
add(274, 305, {id: 'B02-SH05', set: 'EP46-DECK', state: 'bismarck', drift: drift(5),
  camera: [{f: 0, eye: [0.35, 0.89, 2.4], look: [0.05, 0.71, 0], fov: 40, fstop: 16}, {f: 30, eye: [0.33, 0.88, 2.2], ease: 'inOut'}],
  animals: [catA({from: [0, 0.79, 0.02], rest: 'curl', restView: 'right', face: 'content'})]});
add(305, 349, sea('B02-SH06', 'dusk', ['plank', 'ripple', 'ship:bismarck:-50', 'sink@23+30', 'alarm@23'], {
  camera: [{f: 0, eye: [0, 1.4, 0], look: [0, -2.27, -50], fov: 42, fstop: 16}, {f: 43, eye: [0, 1.4, -1.5]}], drift: drift(6)}));
// SH07 (B46-10): SAILOR1's arms (`sailor1-forearms`) come down from frame top l28-l40 (enter on "คอสแซค"), the mittens meet the
// cat's middle at l40 as it swaps cling -> held, and the arms card follows the cat up out of frame (the cat's `path`).
const SH07_CAT: AnimalSpec = {kind: 'cat', pose: 'held', view: 'front', look: 'A', state: 'soaked', face: 'deadpan'};
const [au, ay] = armsDownAt(SH07_CAT, 0.8);
add(349, 420, sea('B02-SH07', 'dusk', ['+hull-edge'], {
  camera: [{f: 0, eye: [0.21, 0.55, 1.85], look: [0.05, 0.25, 0], fov: 42, fstop: 16}, {f: 40}, {f: 70, eye: [0.21, 0.62, 1.75], look: [0.05, 0.45, 0], ease: 'inOut'}], drift: drift(7),
  animals: [plankCat({scale: 0.8, acts: [{f: 40, pose: 'held', view: 'front'}], path: [{f: 0, pos: [0, 0.08, 0]}, {f: 40, pos: [0, 0.08, 0]}, {f: 70, pos: [0, 1.33, 0], ease: 'inOut'}]})],
  props: [{key: 'sailor1-forearms', tex: armsDownTexture('sailor1-forearms'), size: ARMS_DOWN_SIZE,
    // the hands come down 5 cm left of the grip (clear of the clinging cat's head at x +0.2) and close on its middle on the swap frame
    follow: {cast: 'cat', rel: [{f: 0, pos: [au - 0.05, ay + 0.75, HOLD_DZ.over]}, {f: 28, pos: [au - 0.05, ay + 0.75, HOLD_DZ.over]}, {f: 38, pos: [au - 0.05, ay + 0.05, HOLD_DZ.over], ease: 'out'}, {f: 40, pos: [au, ay, HOLD_DZ.over]}]}}]}));
add(420, 537, {id: 'B02-SH08', set: 'EP46-DECK', state: 'cossack', drift: drift(8),
  camera: [{f: 0, eye: [0.35, 1.2, 3.0], look: [0.05, 1.08, 0], fov: 42, fstop: 16}, {f: 116, eye: [0.15, 1.2, 3.0], ease: 'inOut'}],
  cast: [{key: 'sailor1', line: 'office-man', spec: s1, path: [{f: 0, pos: [0, 0, 0]}], changes: talkChanges(3, 113, 4)}],
  animals: [catA({from: [cu, cny, HOLD_DZ.animal], rest: 'cradle', restView: 'front', state: 'soaked', face: 'deadpan', scale: 0.8, blink: [88]})],
  props: over('sailor1-over', s1, 'sailor1')});
/** The melt placement of the look frame L3 (pipe top, z 0.16). */
const MELT_FROM = ((LOOK_SHOTS.find((x) => x.cards3d?.id === 'L3-SH09') as {cards3d: CardsShot}).cards3d.animals![0]).from;
add(537, 648, {id: 'B02-SH09', set: 'EP46-ENGINE', state: 'warm', hide: ['alarm@95'], drift: driftH(9),
  camera: [{f: 0, eye: [0.2, 1.15, 2.55], look: [0.1, 0.9, 0], fov: 40, fstop: 16}, {f: 110, eye: [0.18, 1.12, 2.3]}],
  animals: [catA({from: MELT_FROM, rest: 'melt', restView: 'right', face: 'content', acts: [{f: 95, face: 'alarm'}]})]});
add(648, 674, sea('B02-SH10', 'dusk', ['alarm@0', 'plank', 'ripple', 'ship:cossack:-50', 'sink@4+18'], {
  camera: [{f: 0, eye: [0, 1.4, 0], look: [0, -2.27, -50], fov: 42, fstop: 16}, {f: 25, eye: [0, 1.4, -1.0]}], drift: drift(10)}));
add(674, 777, sea('B02-SH11', 'dusk', ['scratch-1', 'scratch-3@57'], {
  camera: [{f: 0, ...K1}, {f: 102, eye: [0.2, 0.6, 1.5], ease: 'inOut'}], drift: drift(1),
  animals: [plankCat({acts: [{f: 45, pose: 'swipe', phase: 1}, {f: 57, phase: 2}, {f: 66, pose: 'cling'}, {f: 82, face: 'meow'}, {f: 99, face: 'deadpan'}],
    // D46-W5-29: z ride toward the lens during the swipe only, so the right paw lands on the newest gouge (hold l0-l44 and l70+ at z 0 = SH01)
    path: [{f: 0, pos: [0, 0.08, 0]}, {f: 45, pos: [0, 0.08, 0]}, {f: 57, pos: [0, 0.08, 0.1], ease: 'inOut'}, {f: 62, pos: [0, 0.08, 0.1]}, {f: 70, pos: [0, 0.08, 0], ease: 'inOut'}]})]}));
add(777, 825, sea('B03-SH12', 'day', ['plank', 'ripple', 'ship:ark-royal:-50'], {
  camera: [{f: 0, eye: [0, 1.4, 0], look: [0, -2.27, -50], fov: 42, fstop: 16}, {f: 47, eye: [0, 1.4, -2.0]}], drift: drift(12)}));
// hangar shots: the sheet's values written with the crate at the origin are shifted by HANGAR_CRATE (x -0.258, y -0.009)
const sx = CX, sy = crateY - 0.49;
add(825, 866, {id: 'B03-SH13', set: 'EP46-HANGAR', state: 'warm', hide: ['chest'], drift: driftH(13),
  camera: [{f: 0, eye: [0.25 + sx, 0.55 + sy, 3.0], look: [0 + sx, 0.3 + sy, 0], fov: 40, fstop: 16}, {f: 40, eye: [0.9 + sx, 1.3 + sy, 7.0], look: [-0.3 + sx, 0.85 + sy, -2], ease: 'inOut'}],
  animals: [catA({from: [CX, crateY, 0], rest: 'sit', restView: 'right', face: 'deadpan', scale: 0.8, acts: [{f: 20, pose: 'loaf', face: 'content'}]})]});
// SH14: sailor on the chest (x 0.22, built), the sheet's "sailor 0.1 m right" done as the camera 0.1 m left
add(866, 917, {id: 'B03-SH14', set: 'EP46-HANGAR', state: 'warm', drift: driftH(14),
  camera: [{f: 0, eye: [-0.1, 0.95, 3.3], look: [-0.12, 0.78, 0], fov: 40, fstop: 16}, {f: 50, eye: [-0.1, 0.94, 3.1]}],
  cast: [{key: 'sailor2', line: 'office-man', spec: s2, path: [{f: 0, pos: [PAT_X, 0, 0]}], changes: talkChanges(2, 49, 4)}],
  animals: [catA({from: [PAT_X + pu, pny, -HOLD_DZ.animal], rest: 'loaf', restView: 'front', face: 'content', scale: 0.8})], props: over('sailor2-over', s2, 'sailor2')});
const d15 = 0.088;
add(917, 993, {id: 'B03-SH15', set: 'EP46-HANGAR', state: 'warm', hide: ['chest'], drift: driftH(15),
  camera: [{f: 0, eye: [-0.05 - d15, 1.0, 4.6], look: [0.08 - d15, 0.85 + sy, 0], fov: 40, fstop: 16}, {f: 75, eye: [-0.05 - d15, 1.0, 4.3]}],
  cast: [{key: 'sailor2', line: 'office-man', spec: s2hips, path: [{f: 0, pos: [0.32 - d15, 0, 0]}], changes: talkChanges(1, 71, 4)}],
  animals: [catA({from: [CX, crateY, 0], rest: 'loaf', restView: 'front', face: 'content', scale: 0.8})]});
add(993, 1036, {id: 'B03-SH16', set: 'EP46-HANGAR', state: 'warm', hide: ['alarm@22'], drift: driftH(16),
  camera: [{f: 0, eye: [0.2 + sx, 0.9 + sy, 1.6], look: [0.1 + sx, 0.74 + sy, 0], fov: 40, fstop: 16}, {f: 42, eye: [0.19 + sx, 0.89 + sy, 1.48]}],
  animals: [catA({from: [CX, crateY, 0], rest: 'loaf', restView: 'right', face: 'content', acts: [{f: 22, face: 'alarm'}]})]});
add(1036, 1058, sea('B03-SH17', 'day', [], {camera: [{f: 0, ...K1}], drift: drift(1), animals: [plankCat()]}));
add(1058, 1132, sea('B03-SH18', 'day', [], {camera: [{f: 0, ...K1}], drift: drift(1), animals: [plankCat()]})); // under the flat insert (overlay `ep46-episode`)
const SH20_CAM: CardsShot['camera'] = [{f: 0, ...K1, look: [0.05, 0.41, 0]}, {f: 137, eye: [0.2, 0.6, 1.5], look: [0.05, 0.41, 0]}];
add(1132, 1186, sea('B04-SH20', 'legend', [], {camera: SH20_CAM, drift: drift(20, 0.8, 0.3), animals: [plankCat()]}));
add(1186, 1270, sea('B04-SH20-B', 'legend', ['+qmark-big'], {camera: SH20_CAM, drift: drift(20, 0.8, 0.3), clockIn: 54}));
add(1270, 1346, sea('B04-SH21', 'day', ['+qmark-small@40'], {
  camera: [{f: 0, eye: [0.43, 0.55, 1.05], look: [0.27, 0.02, 0.08], fov: 40, fstop: 16}], drift: drift(21), animals: [plankCat({rest: 'sit'})]}));
add(1346, 1369, sea('B04-SH21-B', 'day', ['+qmark-small'], {
  camera: [{f: 0, eye: [0.3, 0.5, 2.2], look: [0.08, 0.1, 0], fov: 40, fstop: 16}, {f: 22, eye: [0.29, 0.5, 2.17]}], drift: drift(21), animals: [plankCat({rest: 'loaf'})]}));
add(1369, 1458, {id: 'B05-SH22', set: 'EP46-HOME', state: 'evening',
  camera: [{f: 0, eye: [0.25, 0.75, 2.6], look: [-0.05, 0.3, 0], fov: 40, fstop: 16}, {f: 88, eye: [0.24, 0.73, 2.42]}],
  animals: [catA({from: [0, 0.24, 0.05], rest: 'curl', restView: 'right', state: 'old', face: 'content'})]});
add(1458, 1605, {id: 'B05-SH23', set: 'EP46-HOME', state: 'evening',
  camera: [{f: 0, eye: [0.58, 0.55, 2.0], look: [0.32, 0.13, 0], fov: 44, fstop: 16}, {f: 146, eye: [0.56, 0.54, 1.92]}],
  animals: [catA({from: [0, 0.24, 0.05], rest: 'curl', restView: 'right', state: 'old', face: 'content', acts: [{f: 82, face: 'one-eye'}],
    path: [{f: 0, pos: [0, 0.24, 0.05]}, {f: 44, pos: [0, 0.24, 0.05]}, {f: 47, pos: [0.005, 0.252, 0.05], ease: 'inOut'}, {f: 50, pos: [0, 0.24, 0.05], ease: 'inOut'}]})]});
add(1605, 1770, {id: 'B05-SH24', set: 'EP46-HOME', state: 'evening', hide: ['squash@53'],
  camera: [{f: 0, eye: [0.2, 0.4, 2.2], look: [0, 0.12, 0], fov: 40, fstop: 16}, {f: 60, eye: [0.18, 0.37, 1.95], look: [0, 0.1, 0], ease: 'out'}],
  animals: [catA({from: [0, 0.24, 0.05], rest: 'curl', restView: 'right', state: 'old', face: 'content', path: [{f: 0, pos: [0, 0.24, 0.05]}, {f: 53, pos: [0, 0.24, 0.05]}, {f: 65, pos: [0, 0.11, 0.05], ease: 'inOut'}]})]});

export const SHOT_ROWS = R;
export const SHOTS: Timeline = onBlender(R.map(({f0, f1, shot}) => ({durationSec: (f1 - f0) / 30, bg: 'none', actors: [], subtitle: '', cards3d: shot})), 'edu-ep46');
export const SH18_RANGE = [1058, 1132] as const;

// ---- captions: the sheet's proposal (K01..K34, the script's card table verbatim) ----
/** EC03 (W5.3, Editor): tried 0.6, 0.5, 0.4, 0.3 on f10, f151, f200, f690-765, f1020-1230; the lowest that reads at 360 px on every box card is 0.3 (build-notes `w53-draft`). */
const BOX_ALPHA = 0.3;
const CARDS: [number, number, string][] = [[1, 44, 'แมวเกาะไม้กลางทะเล…'], [44, 94, 'รอบที่สามแล้ว'], [96, 121, 'มีเรื่องเล่าว่า'], [121, 151, 'มันอยากได้แค่'], [151, 176, 'ที่นอนอุ่น ๆ…'], [176, 234, 'แต่นอนเรือลำไหน'], [234, 280, 'ลำนั้นจม'],
  [282, 307, 'ที่นอนลำแรก'], [307, 347, 'บิสมาร์ก… จม'], [349, 379, 'เขาว่าเรืออังกฤษ'], [379, 389, 'คอสแซค'], [389, 421, 'เก็บมันขึ้นมา'], [423, 472, 'โถ… เปียกหมด'], [472, 512, 'ไปนอนห้องเครื่องนะ'], [512, 539, 'อุ่นดี'],
  [577, 608, 'ห้าเดือนต่อมา'], [608, 652, 'คอสแซคโดนตอร์ปิโด…'], [652, 675, 'จม'], [677, 709, 'แมวเกาะไม้อีกแล้ว…'], [709, 754, 'หน้าเดิม ท่าเดิม'], [756, 778, 'เมี้ยว'], [780, 827, 'ที่นอนใหม่ อาร์ครอยัล'],
  [827, 866, 'เรือบรรทุกเครื่องบิน'], [868, 908, 'จมมาสองลำ'], [908, 918, 'แล้วเหรอ…'], [918, 994, 'ลำนี้ใหญ่ ไม่จมหรอก'], [996, 1049, 'ไม่ถึงเดือน… จมอีก'], [1051, 1082, 'ลำนี้ลงหนังสือพิมพ์'], [1082, 1133, 'ว่าเจอแมวเกาะไม้'],
  [1135, 1165, 'คนรอดจากบิสมาร์ก'], [1165, 1186, 'ร้อยกว่าคน'], [1186, 1225, 'ไม่มีบันทึกของใคร'], [1225, 1271, 'พูดถึงแมวสักตัว'], [1273, 1287, 'แปลว่า'], [1287, 1330, 'สถิติรอดสามลำ…'], [1330, 1370, 'อาจเหลือสองลำ'], [1372, 1407, 'เขาเล่าว่าตอนแก่'],
  [1407, 1459, 'มันได้นอนอุ่น ๆ บนบก'], [1461, 1483, 'ข่าวตอนนั้น'], [1483, 1520, 'เรียกมันว่าออสการ์…'], [1520, 1552, 'ชื่อแซม'], [1552, 1607, 'ผู้ไม่มีวันจมมาทีหลัง'], [1609, 1630, 'ก็ถูกนะ…'], [1630, 1658, 'ตัวมันไม่เคยจม…'], [1658, 1715, 'ที่จมคือที่นอนมัน']];
/** EC02 boxes (D46-W5-26): K01, K04a/b, K05, K14, K15, K16, K21, K22, K23, K25a/b, K26a/b, by card start frame. */
const BOX_CARDS = [1, 121, 151, 176, 234, 677, 709, 756, 996, 1051, 1082, 1135, 1165, 1186, 1225];
const chrome = (text: boolean, alpha = BOX_ALPHA): Edu45ChromeProps => ({label: 'เรื่องเล่า · ภาพประกอบ', text, box: text,
  cards: CARDS.map(([a, b, c]) => [a, b, c, BOX_CARDS.includes(a) ? alpha : 0] as const)});
const base = {format: 'short', ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}} as const;
export default {
  episode: 'edu-ep46', channel: 'edu',
  videos: [
    // W5.3 draft (EDU-EP46-DRAFT-R1): VOICE-R2 and the cue sheet baked by scripts/edu-series/ep46/short/sound-mix.py (voice + bed/ambience/texture/accent stem).
    {...base, id: 'EDU-EP46-SHORT', timeline: SHOTS, overlay: 'ep46-episode', overlayProps: {chrome: chrome(true), news: SH18_RANGE},
      narration: {src: 'narration/EDU-EP46-SHORT-narration-v1.wav', amplitude: [], fps: 30},
      audio: [{src: 'audio/edu/EDU-EP46-SHORT-draft-stem-v1.wav', volume: 1}]},
    {...base, id: 'EDU-EP46-SHORT-NOCAP', timeline: SHOTS, overlay: 'ep46-episode', overlayProps: {chrome: chrome(false), news: SH18_RANGE}},
  ],
  sets: EP46_SETS,
} satisfies EpisodeVideos;
