import type {Cover, CoverElement, CoverStyle} from '../cover-overlay';
import {loop, mark, marker} from './nat-ep02';

/**
 * EDU-EP67-SHORT covers in the NAT-EP02 style (Cover, 5 Dec 2026; user ask "ปกลองดูของ nature ep02 และทำแบบนั้นให้หน่อย 3 แบบ", W6c). The user chose the look, so this is
 * not the five-picture/five-text flow: three versions V1-V3 of the NAT-EP02 D1 "sticker" cover (flat saturated colour, huge die-cut head tilted, big Mali sticker headline
 * with an ink first word and a yellow key word, a red marker loop on the one circled object and a white marker arrow, the "NG Story" tag). Same engine as Nature:
 * `Defs`/`Tilt`/`Txt` from src/videos/nat-ep02/cover-demos.tsx, `loop`/`marker`/`mark` from ./nat-ep02.ts, the scene is `Edu67CoverNat` (src/videos/edu-ep67/cover-nat.tsx).
 * Pictures: the film's own cast, painted heads from src/painted/edu67/cover-art.tsx (BANK, LUNG), the yellow brush drawn as a sticker; no text, logo or brand in a picture.
 *
 * Hook sheet (script EDU-EP67-SCRIPT-R1 `scripts/edu-series/ep67/short/script.md`, Boat fact-check ready-for-storyboard):
 *   Promise: the viewer finds out what the yellow brush beside the escalator is really for (L11 "แปรงนี่มีไว้เตือนให้เท้าอยู่ห่างซอกต่างหาก", F02).
 *   Stakes: a soft shoe rubbed on the brush is dragged toward the gap (L07-L08, F03) and almost all reported US cases were soft rubber shoes (L09, F04); in the film nobody is caught (O05).
 *   Gaps: (1) not for shoe shine, then what for? L01 / L11. (2) why does the guard whistle? L02 / L12. (3) why did the shoe get dragged? L06 / L07-L08. (4) whose shoes? L09-L10.
 *   Never shown: the answer word "เตือน" / "ห่างซอก" (L11) and any foot in or at the gap.
 *
 * Versions (every word is said in the film):
 *   V1 BOSS smug on teal, ring on the brush      "ไม่ได้มีไว้ / ขัดรองเท้า!"  L01 (wrong vs right, the hook line itself)           [F01, F02 documented]
 *   V2 LUNG CHAI whistle in his teeth, on blue, ring on the brush   "เอาเท้าออก / จากแปรง!"     L02 (his line; the "say it out loud" order, story line)  [story, labelled เรื่องสมมุติ in the film]
 *   V3 BOSS shocked on pink, ring on the brush   "แปรงนี่ / มีไว้ทำไม?"      L11 "แปรงนี่มีไว้…" turned into the hook's own question (paid at L11) [F02]
 */
const INK = '#1a1208';
const ring = (cx: number, cy: number, rx: number, ry: number, seed: number): CoverElement[] => marker(loop(cx, cy, rx, ry, seed), 18, '#ff3b30');
const arrow = (d: string, head: string): CoverElement[] => [...marker(d, 16, '#ffffff'), ...marker(head, 16, '#ffffff')];
export const EDU67_COVER_STYLE: CoverStyle = {accent: '#ffd23f'};
const base = {plate: 'EDU67-COVER-NAT', local: 15, scrim: false as const, lines: []};

export type NatLook = {
  art: string; bg: string; tilt: number; head: {dx: number; dy: number; scale: number};
  obj: {x: number; y: number; w: number; deg: number};
  words: {t: string; x: number; y: number; size: number; rot: number; key?: boolean}[];
  label?: {t: string; x: number; y: number; size: number; rot: number};
};
export const EDU67_NAT_COVERS: (Cover & {nat: NatLook})[] = [
  {...base, id: 'V1-boss-not-shoeshine', nat: {
    art: 'ART-BOSS-SMUG', bg: '#14b3c4', tilt: -6, head: {dx: -30, dy: 0, scale: 1.1}, obj: {x: 690, y: 1560, w: 440, deg: 8},
    words: [{t: 'ไม่ได้มีไว้', x: 540, y: 430, size: 175, rot: -4}, {t: 'ขัดรองเท้า!', x: 550, y: 615, size: 170, rot: 3, key: true}]},
    layout: {elements: [...ring(690, 1560, 290, 150, 2), ...arrow('M 905 720 C 960 840 955 1000 900 1330', 'M 845 1265 L 900 1340 L 955 1260'), ...mark]}},
  {...base, id: 'V1b-boss-not-shoeshine-label', nat: {
    art: 'ART-BOSS-SMUG', bg: '#14b3c4', tilt: -6, head: {dx: -30, dy: 0, scale: 1.1}, obj: {x: 690, y: 1560, w: 440, deg: 8},
    words: [{t: 'ไม่ได้มีไว้', x: 540, y: 430, size: 175, rot: -4}, {t: 'ขัดรองเท้า!', x: 550, y: 615, size: 170, rot: 3, key: true}],
    label: {t: 'แปรงข้างบันไดเลื่อน', x: 440, y: 790, size: 80, rot: -2}},
    layout: {elements: [...ring(690, 1560, 290, 150, 2), ...arrow('M 905 720 C 960 840 955 1000 900 1330', 'M 845 1265 L 900 1340 L 955 1260'), ...mark]}},
  {...base, id: 'V2-lung-whistle', nat: {
    art: 'ART-LUNG-WHISTLE', bg: '#2f5bff', tilt: 5, head: {dx: -10, dy: 0, scale: 1.1}, obj: {x: 690, y: 1560, w: 440, deg: 8},
    words: [{t: 'เอาเท้าออก', x: 540, y: 430, size: 175, rot: 3}, {t: 'จากแปรง!', x: 530, y: 615, size: 190, rot: -3, key: true}]},
    layout: {elements: [...ring(690, 1560, 290, 150, 5), ...arrow('M 905 700 C 965 840 960 1000 905 1330', 'M 850 1260 L 905 1340 L 960 1260'), ...mark]}},
  {...base, id: 'V3-boss-shock-why', nat: {
    art: 'ART-BOSS-SHOCK', bg: '#ff4f8b', tilt: 4, head: {dx: 10, dy: 0, scale: 1.1}, obj: {x: 420, y: 1560, w: 440, deg: -7},
    words: [{t: 'แปรงนี่', x: 540, y: 430, size: 190, rot: -3}, {t: 'มีไว้ทำไม?', x: 550, y: 615, size: 165, rot: 3, key: true}]},
    layout: {elements: [...ring(420, 1560, 290, 150, 7), ...arrow('M 190 700 C 115 850 125 1050 215 1340', 'M 150 1265 L 215 1345 L 270 1270'), ...mark]}},
];
void INK;
