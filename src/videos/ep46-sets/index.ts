import {LOOK_SHOTS} from '../ep46-looks';
import {EP46_SETS, HANGAR_CRATE, NEWS_BOX_ALPHA} from './sets';
import type {CardsAnimal, CardsShot} from '../../kit/cards/shot';
import {onBlender} from '../../scenes/cardsVideo';
import type {Timeline} from '../../scenes/types';
import type {EpisodeVideos} from '../types';
import type {Edu45ChromeProps} from '../edu-ep45/chrome';

/**
 * EDU-EP46 real-set check stills (Boss, B46-01..05): one shot per set state and default camera key, the cast from the look frames (`ep46-looks`) placed
 * on the real sets. Not the episode. Sets: `./sets.ts` (+ `assets/blender/ep46-*`); flat newspaper insert: `./news.tsx`.
 *   EEVEE stills: `node scripts/cards-blender.mjs EP46-SETS --stills=0,12 --shots=<ids>`; with captions and label: `node scripts/render.mjs EP46-SETS --stills --frames=...`
 */
const F = 14;
const lookShot = (id: string): CardsShot => (LOOK_SHOTS.find((s) => s.cards3d?.id === id) as {cards3d: CardsShot}).cards3d;
const shot = (cards3d: CardsShot): Timeline[number] => ({durationSec: F / 30, bg: 'none', actors: [], subtitle: '', cards3d});
const cat = (over: Partial<CardsAnimal> = {}): CardsAnimal => ({key: 'cat', kind: 'cat', from: [0, 0, 0], stop: 0, look: 'A', ...over});
const L1 = lookShot('L1-SH01'), L3 = lookShot('L3-SH09'), L4 = lookShot('L4-SH08'), L5 = lookShot('L5-SH14'), L6 = lookShot('L6-SH22');
const keep = (s: CardsShot) => ({...s, props: (s.props ?? []).filter((p) => !['seat', 'crate'].includes(p.key))});

const SHOTS: Timeline = onBlender([
  shot({...L1, id: 'S01-SEA-DAY', set: 'EP46-SEA', state: 'day'}),
  shot({id: 'S02-SEA-SCRATCH', set: 'EP46-SEA', state: 'day', hide: ['scratch-3@6'], camera: [{f: 0, eye: [-0.2, 0.22, 0.85], look: [-0.43, 0.05, 0.04], fov: 42, fstop: 16}]}),
  shot({id: 'S03-SEA-SHIP', set: 'EP46-SEA', state: 'dusk', hide: ['plank', 'ripple', 'ship:bismarck:-50'], camera: [{f: 0, eye: [0, 1.4, 0], look: [0, -2.27, -50], fov: 42, fstop: 16}]}),
  shot({id: 'S04-SEA-LEGEND', set: 'EP46-SEA', state: 'legend', hide: ['+qmark'], camera: [{f: 0, eye: [0.21, 0.62, 1.62], look: [0.05, 0.36, 0], fov: 42, fstop: 16}]}),
  shot({id: 'S05-SEA-AERIAL', set: 'EP46-SEA', state: 'day', camera: [{f: 0, eye: [0, 12, 6], look: [0, 0, 0], fov: 50, fstop: 16}]}),
  shot({id: 'S06-DECK-BISMARCK', set: 'EP46-DECK', state: 'bismarck', camera: [{f: 0, eye: [0.3, 1.05, 2.3], look: [0, 0.66, 0], fov: 40, fstop: 16}],
    animals: [cat({from: [0, 0.79, 0.02], rest: 'curl', restView: 'right', face: 'content'})]}),
  shot({...keep(L4), id: 'S07-DECK-COSSACK', set: 'EP46-DECK', state: 'cossack'}),
  shot({...L3, id: 'S08-ENGINE-WARM', set: 'EP46-ENGINE', state: 'warm'}),
  shot({...L3, id: 'S09-ENGINE-ALARM', set: 'EP46-ENGINE', state: 'alarm', animals: (L3.animals ?? []).map((a) => ({...a, face: 'alarm' as const}))}),
  shot({...keep(L5), id: 'S10-HANGAR-PAT', set: 'EP46-HANGAR', state: 'warm'}),
  shot({id: 'S11-HANGAR-WIDE', set: 'EP46-HANGAR', state: 'warm', hide: ['crate', 'blanket', 'chest'], camera: [{f: 0, eye: [0, 1.1, 3.3], look: [1.5, 1.6, -14], fov: 50, fstop: 16}]}),
  shot({id: 'S12-HANGAR-ALARM', set: 'EP46-HANGAR', state: 'alarm', hide: ['chest'], camera: [{f: 0, eye: [0, 0.95, 3.3], look: [-0.02, 0.86, 0], fov: 40, fstop: 16}],
    animals: [cat({from: [HANGAR_CRATE.x, HANGAR_CRATE.top, 0], rest: 'loaf', restView: 'front', face: 'alarm', scale: 0.8})]}),
  shot({...L6, id: 'S13-HOME', set: 'EP46-HOME', state: 'evening'}),
  shot({...L6, id: 'S14-HOME-SQUASH', set: 'EP46-HOME', state: 'evening', hide: ['squash@0'], animals: (L6.animals ?? []).map((a) => ({...a, from: [0, 0.14, 0.05] as [number, number, number]}))}),
  shot({id: 'S15-HOME-NEWS', set: 'EP46-HOME', state: 'evening', camera: [{f: 0, eye: [0.7, 0.55, 1.5], look: [0.3, 0.15, 0.2], fov: 40, fstop: 16}],
    animals: [cat({from: [0, 0.24, 0.05], rest: 'curl', restView: 'right', state: 'old', face: 'content'})]}),
], 'ep46-sets');

const CAPS = ['แมวเกาะไม้กลางทะเล…', 'สาม', 'บิสมาร์กของเยอรมัน…', 'ไม่มีบันทึก', 'จากฟ้า', 'ที่นอนลำแรก', 'โถ… เปียกหมด', 'ห้าเดือนต่อมา', 'ตอร์ปิโด', 'จมมาสองลำแล้วเหรอ…', 'ที่นอนใหม่', 'ลำนี้ใหญ่', 'เขาเล่าว่าตอนแก่', 'ที่จมคือที่นอนมัน', 'ออสการ์'];
const chrome = (text: boolean): Edu45ChromeProps => ({label: 'เรื่องเล่า · ภาพประกอบ', text, box: false, cards: CAPS.map((c, i) => [i * F, (i + 1) * F, c, 0] as const)});
const base = {format: 'short', ending: 'A_fade', endHoldSec: 0, endFadeSec: 0, captionStyle: {preset: 'none'}, chrome: {channelLabel: false, progressBar: false}} as const;
const newsChrome = (box: number): Edu45ChromeProps => ({label: 'เรื่องเล่า · ภาพประกอบ', text: true, box: true, cards: [[0, 40, 'ลงหนังสือพิมพ์', box]]});
const newsScene: Timeline = [{durationSec: 40 / 30, bg: 'none', actors: [], subtitle: ''}];
export default {
  episode: 'ep46-sets', sets: EP46_SETS,
  videos: [{...base, id: 'EP46-SETS', timeline: SHOTS, overlay: 'edu45', overlayProps: chrome(true)}, {...base, id: 'EP46-SETS-NOCAP', timeline: SHOTS, overlay: 'edu45', overlayProps: chrome(false)},
    {...base, id: 'EP46-NEWS', timeline: newsScene, overlay: 'ep46-news', overlayProps: {chrome: newsChrome(NEWS_BOX_ALPHA)}}, {...base, id: 'EP46-NEWS-NOBOX', timeline: newsScene, overlay: 'ep46-news', overlayProps: {chrome: newsChrome(0)}}],
} satisfies EpisodeVideos;
