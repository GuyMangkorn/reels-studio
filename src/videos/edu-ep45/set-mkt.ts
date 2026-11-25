import type {CrimeSet, StageSet, StageShape, V3} from '../../kit/cards/sets/types';
import {cam, cyl, seeded, segment, span} from '../../kit/cards/sets/shapes';
import {clothStrips} from './cloth';

/**
 * EDU-EP45 SET-MKT (EDU-EP45-BRIEF-R1.1 set plan, M1-M5): a dead-flat market lane along x. Every value is a pure function of state and frame.
 * States: `lane` (heap whole, signs up), `cloth` (lane + the airborne cloth of SH01 / SH25), `frozen` (SH14, SH16, SH17: the heap `FROZEN_T` f into its spread, R3 FX18; sign S1 on the floor).
 * Names: front row `front-*`, back row `back-*`, lane end `end-*`. POST, B-STACK, B-VEG and the second tied sign are placeholders (brief).
 */
const INK = '#18161e';
const svgUrl = (w: number, h: number, body: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}`;

// ---- M1 floor: one concrete surface x -30..+10, z -6..+6, 1 m joints ---------------------------------------------------------
const FLOOR_PX = 160;
/** 4 x 12 m of concrete (world x left to right, world z top to bottom), joints on whole metres. */
const floorTex = (seed: number) => {
  const r = seeded(seed), P = FLOOR_PX, out: string[] = [`<rect width="${4 * P}" height="${12 * P}" fill="#b3beb9"/>`];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 12; j++) { const v = Math.round(172 + r() * 12); out.push(`<rect x="${i * P}" y="${j * P}" width="${P}" height="${P}" fill="rgb(${v - 3},${v + 8},${v + 5})"/>`); }
  for (let n = 0; n < 150; n++) out.push(`<circle cx="${(r() * 4 * P).toFixed(0)}" cy="${(r() * 12 * P).toFixed(0)}" r="${(1.5 + r() * 3).toFixed(1)}" fill="${r() > 0.5 ? '#9ba7a4' : '#c3cbc7'}"/>`);
  for (let n = 0; n < 5; n++) { const x = r() * 4 * P, y = r() * 12 * P; out.push(`<path d="M${x.toFixed(0)} ${y.toFixed(0)}l${(20 + r() * 40).toFixed(0)} ${(r() * 30 - 15).toFixed(0)}l${(16 + r() * 30).toFixed(0)} ${(r() * 24).toFixed(0)}" fill="none" stroke="#8c9896" stroke-width="2.4"/>`); }
  for (let i = 0; i <= 4; i++) out.push(`<rect x="${i * P - 3}" y="0" width="6" height="${12 * P}" fill="#83908d"/>`);
  for (let j = 0; j <= 12; j++) out.push(`<rect x="0" y="${j * P - 3}" width="${4 * P}" height="6" fill="#83908d"/>`);
  return svgUrl(4 * P, 12 * P, out.join(''));
};
const FLOOR = [floorTex(45), floorTex(46), floorTex(47)];
const WET = svgUrl(400, 240, '<path d="M30 130Q10 60 110 44Q190 10 270 40Q392 50 380 130Q376 200 260 206Q160 238 90 200Q40 190 30 130Z" fill="#dcecf1"/><path d="M30 130Q10 60 110 44Q190 10 270 40Q392 50 380 130Q376 200 260 206Q160 238 90 200Q40 190 30 130Z" fill="none" stroke="#b9d3dc" stroke-width="8"/><path d="M80 120Q76 84 140 72Q210 56 268 78" fill="none" stroke="#ffffff" stroke-width="14" stroke-linecap="round"/><path d="M296 96L336 124" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>');
/** Wet patches (x, z, width, depth, yaw), in the near floor of the LANE and SIDE cameras. */
const WETS: readonly [number, number, number, number, number][] = [[2.15, 0.62, 0.95, 0.6, 0.3], [2.35, -0.35, 0.7, 0.45, 1.9], [3.2, 0.9, 0.9, 0.6, 0.8], [-0.95, 1.72, 1.1, 0.5, 0.1], [0.5, 1.95, 0.9, 0.42, 3.0], [-6.75, 0.55, 0.9, 0.6, 1.2], [-6.35, -0.2, 0.6, 0.42, 0.2], [-12.5, -0.6, 1.4, 0.7, 0.4], [-16, 0.7, 1.6, 0.8, 1.0]];
const LEAF = ['#6f8a4a', '#94824a', '#5d7a4c'].map((c) => svgUrl(120, 60, `<path d="M4 30Q34 2 74 12Q104 20 116 30Q100 44 70 50Q32 56 4 30Z" fill="${c}" stroke="${INK}" stroke-width="4"/><path d="M8 30H108" stroke="${INK}" stroke-width="3" opacity="0.6"/>`));
const floor = (): StageShape[] => [
  ...Array.from({length: 10}, (_, i): StageShape => ({name: `floor-${i}`, kind: 'plane', pos: [-28 + i * 4, 0, 0], size: [4, 12], rot: [-Math.PI / 2, 0, 0], color: '#ffffff', tex: FLOOR[i % 3], castShadow: false})),
  ...WETS.map(([x, z, w, d, yaw], i): StageShape => ({name: `wet-${i}`, kind: 'plane', pos: [x, 0.004, z], size: [w, d], rot: [-Math.PI / 2, 0, yaw], color: '#ffffff', tex: WET, opacity: 0.62, castShadow: false})),
  ...Array.from({length: 46}, (_, i): StageShape => { const r = seeded(900 + i), x = -24 + r() * 30, s = r() > 0.5 ? 1 : -1, z = s * (1.0 + r() * 0.72); return {name: `leaf-${i}`, kind: 'plane', pos: [x, 0.006 + i * 0.0001, z], size: [0.11 + r() * 0.05, 0.06], rot: [-Math.PI / 2, 0, r() * 6], color: '#ffffff', tex: LEAF[i % 3], castShadow: false}; }),
];

// ---- M2 / M3 stall rows --------------------------------------------------------------------------------------------------------
const TARP: readonly [string, string][] = [['#5f86a8', '#7fa0bb'], ['#6f9a68', '#8bb083'], ['#b08d4a', '#c7a565'], ['#4f7f86', '#6f9ba0'], ['#7c7596', '#9891ae']];
const tarpTex = ([a, b]: readonly [string, string]) => svgUrl(512, 256, `<rect width="512" height="256" fill="${a}"/>` + [0, 1, 2, 3].map((i) => `<rect x="${i * 128}" width="64" height="256" fill="${b}"/>`).join('') + `<path d="M0 6H512M0 250H512" stroke="${INK}" stroke-width="10"/><path d="M5 0V256M507 0V256" stroke="${INK}" stroke-width="8"/>`);
const VAL_H = 0.22;
const valTex = ([a, b]: readonly [string, string]) => svgUrl(512, 64, Array.from({length: 8}, (_, i) => `<path d="M${i * 64} 0H${i * 64 + 64}V34Q${i * 64 + 32} 78 ${i * 64} 34Z" fill="${i % 2 ? a : b}" stroke="${INK}" stroke-width="6"/>`).join(''));
const TARP_TEX = TARP.map(tarpTex), VAL_TEX = TARP.map(valTex);
const WOOD = svgUrl(256, 128, '<rect width="256" height="128" fill="#8d7350"/>' + [0, 1, 2, 3].map((i) => `<rect y="${i * 32 + 2}" width="256" height="27" fill="${i % 2 ? '#96794f' : '#846a48'}"/><rect y="${i * 32 + 29}" width="256" height="4" fill="#4c3b26"/>`).join('') + `<rect x="3" y="3" width="250" height="122" fill="none" stroke="${INK}" stroke-width="7"/>`);
const CLOTHS = svgUrl(512, 320, '<rect width="512" height="320" fill="#6b6358"/>' + ['#3f6f74', '#8a7a9a', '#6d8a5a', '#a98a4a', '#4d6472', '#7d6a56'].map((c, i) => `<path d="M${14 + i * 82} 20H${88 + i * 82}V${230 + (i % 3) * 26}Q${51 + i * 82} ${250 + (i % 3) * 26} ${14 + i * 82} ${230 + (i % 3) * 26}Z" fill="${c}" stroke="${INK}" stroke-width="6"/><path d="M${40 + i * 82} 26V${226 + (i % 3) * 24}M${64 + i * 82} 26V${226 + (i % 3) * 24}" stroke="${INK}" stroke-width="3" opacity="0.5"/>`).join('') + `<rect y="12" width="512" height="12" fill="#4c3b26"/>`);
const SHELF = svgUrl(512, 400, '<rect width="512" height="400" fill="#7b766a"/>' + [0, 1, 2].map((j) => `<rect y="${110 + j * 125}" width="512" height="14" fill="#4c3b26"/>` + Array.from({length: 9}, (_, i) => `<rect x="${12 + i * 56}" y="${110 + j * 125 - (58 + ((i * 7 + j * 5) % 4) * 9)}" width="44" height="${58 + ((i * 7 + j * 5) % 4) * 9}" rx="7" fill="${['#5a7a4a', '#8a6a9a', '#a98a4a', '#4d6472', '#7c8f86'][(i + j * 2) % 5]}" stroke="${INK}" stroke-width="5"/>`).join('')).join(''));
const BASKET = svgUrl(512, 128, '<rect width="512" height="128" fill="#9a7844"/>' + Array.from({length: 8}, (_, j) => Array.from({length: 26}, (_, i) => `<path d="M${i * 20 + (j % 2) * 10} ${j * 14 + 14}q8 -9 16 0" fill="none" stroke="${(i + j) % 3 ? '#7a5c31' : '#b8955c'}" stroke-width="5" stroke-linecap="round"/>`).join('')).join('') + `<rect width="512" height="13" fill="#b8955c"/><path d="M0 14H512M0 2H512" stroke="${INK}" stroke-width="4"/><rect y="118" width="512" height="10" fill="#7a5c31"/>`);
const PRODUCE = ['#5f8a3e', '#6d4d86', '#b08d3c', '#4d7a52', '#8a5a7a', '#86924a'] as const;
/** A heap of round produce in a shallow basket: `n` rings near the cameras, one dome far away. */
const heap = (name: string, [x, y, z]: V3, r: number, color: string, near: boolean, seed: number): StageShape[] => {
  const s = r / 2.6, rnd = seeded(seed), out: StageShape[] = [{...cyl(`${name}-tray`, [x, y, z], r + 0.03, 0.1, '#ffffff'), tex: BASKET, segments: 16}];
  const ball = (id: string, bx: number, by: number, bz: number) => out.push({name: `${name}-${id}`, kind: 'sphere', pos: [bx, by, bz], size: [s], segments: near ? 2 : 1, color: rnd() > 0.5 ? color : mixHex(color, '#ffffff', 0.14)});
  if (!near) { out.push({name: `${name}-dome`, kind: 'sphere', pos: [x, y + 0.08, z], size: [r], segments: 2, scale: [1, 0.72, 1], color}); return out; }
  const ring = (k: string, n: number, rr: number, by: number) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + (n % 2) * 0.5)) / n; ball(`${k}${i}`, x + rr * Math.cos(a), by, z + rr * Math.sin(a)); } };
  ring('a', 8, r - s * 0.75, y + 0.1 + s * 0.4); ring('b', 5, r - s * 1.75, y + 0.1 + s * 1.35); ball('c', x, y + 0.1 + s * 2.35, z);
  return out;
};
function mixHex(a: string, b: string, t: number) { const p = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return `#${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * t).toString(16).padStart(2, '0')).join('')}`; }
type StallKind = 'heaps' | 'shelf' | 'cloths' | 'mats';
const stall = (n: string, x0: number, w: number, front: boolean, i: number, kind: StallKind, near: boolean, bare = false): StageShape[] => {
  const s = front ? 1 : -1, zi = s * 1.85, zo = s * 3.55, x1 = x0 + w, mid = (x0 + x1) / 2, t = i % 5, seed = 100 + i * 17 + (front ? 7 : 0), out: StageShape[] = [];
  out.push({name: `${n}-tarp`, kind: 'plane', pos: [mid, 2.5, s * 2.72], size: [w + 0.3, 1.95], rot: [-Math.PI / 2, 0, 0], color: '#ffffff', tex: TARP_TEX[t], side: 'double'},
    {name: `${n}-val`, kind: 'plane', pos: [mid, 2.5 - VAL_H / 2, s * 1.745], size: [w + 0.3, VAL_H], color: '#ffffff', tex: VAL_TEX[t], side: 'double', castShadow: false});
  for (const px of [x0 + 0.04, x1 - 0.04]) for (const pz of [zi + s * 0.02, zo]) out.push(cyl(`${n}-pole-${px.toFixed(2)}-${pz.toFixed(1)}`, [px, 0, pz], 0.03, 2.5, '#5d6267'));
  if (bare) return out;
  if (kind === 'mats') { // low: baskets on the ground on a mat
    out.push(span(`${n}-mat`, [x0 + 0.1, x1 - 0.1], [0, 0.02], [Math.min(zi + s * 0.05, zo - s * 0.4), Math.max(zi + s * 0.05, zo - s * 0.4)], '#8d8666'));
    for (let k = 0; k < 4; k++) out.push(...heap(`${n}-h${k}`, [x0 + 0.4 + (k * (w - 0.8)) / 3, 0.02, zi + s * (0.34 + 0.18 * (k % 2))], 0.24, PRODUCE[(i + k * 2) % 6], near, seed + k));
    for (let k = 0; k < 2; k++) out.push({...cyl(`${n}-bin${k}`, [x0 + 0.5 + k * (w - 1), 0, zi + s * 1.1], 0.3, 0.5, '#ffffff'), tex: BASKET, segments: 16}, ...heap(`${n}-bh${k}`, [x0 + 0.5 + k * (w - 1), 0.46, zi + s * 1.1], 0.25, PRODUCE[(i + k + 1) % 6], near, seed + 9 + k));
  } else {
    const ta = Math.min(zi + s * 0.06, zi + s * 1.0), tb = Math.max(zi + s * 0.06, zi + s * 1.0);
    out.push(span(`${n}-top`, [x0 + 0.08, x1 - 0.08], [0.72, 0.78], [ta, tb], '#a98a5e'),
      {name: `${n}-face`, kind: 'plane', pos: [mid, 0.36, zi + s * 0.07], size: [w - 0.16, 0.72], color: '#ffffff', tex: WOOD, side: 'double'},
      span(`${n}-body`, [x0 + 0.1, x1 - 0.1], [0, 0.72], [Math.min(zi + s * 0.1, zi + s * 0.96), Math.max(zi + s * 0.1, zi + s * 0.96)], '#6f5a3e'));
    const c = kind === 'cloths' ? 0 : 4;
    for (let k = 0; k < c; k++) out.push(...heap(`${n}-h${k}`, [x0 + 0.36 + (k * (w - 0.72)) / 3, 0.78, zi + s * (0.36 + 0.14 * (k % 2))], 0.22, PRODUCE[(i + k * 2) % 6], near, seed + k));
    if (kind === 'cloths') for (let k = 0; k < 5; k++) out.push(span(`${n}-fold${k}`, [x0 + 0.2 + k * 0.36, x0 + 0.5 + k * 0.36], [0.78, 0.9 + 0.07 * (k % 3)], [Math.min(zi + s * 0.2, zi + s * 0.75), Math.max(zi + s * 0.2, zi + s * 0.75)], ['#3f6f74', '#8a7a9a', '#6d8a5a', '#a98a4a', '#4d6472'][k]));
  }
  out.push({name: `${n}-back`, kind: 'plane', pos: [mid, 1.5, zo - s * 0.02], size: [w - 0.1, 1.5], color: '#ffffff', tex: kind === 'cloths' ? CLOTHS : SHELF, side: 'double'}, span(`${n}-skirt`, [x0 + 0.05, x1 - 0.05], [0, 0.76], [Math.min(zo - s * 0.04, zo), Math.max(zo - s * 0.04, zo)], '#6a6558'));
  return out;
};
/** Back row: x -24..+6; the named stalls (orange, noodle, cloth) sit where the brief puts them. [x0, width, kind]. */
const BACK: readonly [number, number, StallKind | 'orange' | 'noodle'][] = [[-23.8, 2.2, 'heaps'], [-21.3, 2.2, 'mats'], [-18.8, 2.2, 'shelf'], [-16.3, 2.2, 'heaps'], [-13.8, 2.2, 'cloths'], [-11.2, 2.4, 'mats'], [-8.1, 1.6, 'cloths'], [-5.9, 1.5, 'noodle'], [-4.3, 1.2, 'orange'], [-2.95, 2.2, 'heaps'], [0.1, 2.2, 'shelf'], [2.5, 2.1, 'mats'], [4.8, 1.2, 'heaps']];
const FRONT: readonly [number, number, StallKind][] = [[-23.8, 2.2, 'mats'], [-21.2, 2.2, 'heaps'], [-18.6, 2.2, 'cloths'], [-16.0, 2.2, 'mats'], [-13.4, 2.2, 'heaps'], [-10.8, 2.2, 'shelf'], [-8.2, 2.2, 'heaps'], [-5.6, 2.2, 'cloths'], [-3.0, 2.2, 'mats'], [-0.4, 2.2, 'heaps'], [2.2, 2.2, 'heaps'], [4.8, 1.2, 'shelf']];
const rows = (): StageShape[] => [
  ...BACK.flatMap(([x, w, k], i) => stall(`back-${i}`, x, w, false, i, k === 'orange' || k === 'noodle' ? 'heaps' : k, x > -12, k === 'orange' || k === 'noodle')),
  ...FRONT.flatMap(([x, w, k], i) => stall(`front-${i}`, x, w, true, i + 2, k, x > -12)),
];
const noodleStall = (): StageShape[] => [
  span('noodle-top', [-5.8, -4.5], [0.72, 0.78], [-3.2, -2.2], '#b7bcc0'), span('noodle-body', [-5.75, -4.55], [0, 0.72], [-3.15, -2.25], '#6c7a80'),
  {name: 'noodle-face', kind: 'plane', pos: [-5.15, 0.37, -2.24], size: [1.2, 0.7], color: '#ffffff', tex: WOOD},
  cyl('noodle-pot', [-5.5, 0.78, -2.8], 0.22, 0.34, '#9aa3a8'), cyl('noodle-pot-lid', [-5.5, 1.12, -2.8], 0.23, 0.05, '#6c757a'), cyl('noodle-pot-knob', [-5.5, 1.17, -2.8], 0.04, 0.05, INK),
  // D45-W5-06: case top 1.00 m (was 1.22) so EX-C seated behind it keeps her chin clear of the glass
  span('noodle-case', [-5.05, -4.6], [0.78, 1.0], [-3.0, -2.65], '#a9bcc4', {opacity: 0.5}), span('noodle-case-top', [-5.08, -4.57], [1.0, 1.04], [-3.03, -2.62], '#5d6267'),
  ...[0, 1, 2].map((k) => ({name: `noodle-nest-${k}`, kind: 'sphere' as const, pos: [-4.96 + k * 0.13, 0.84, -2.8] as V3, size: [0.06], segments: 2, color: '#e6cf8e'})),
  {name: 'noodle-bowl', kind: 'cone', pos: [-5.2, 0.84, -2.35], size: [0.08, 0.12, 0.15], color: '#dfe6e6', segments: 20}, {name: 'noodle-soup', kind: 'cyl', pos: [-5.2, 0.895, -2.35], size: [0.135, 0.012], color: '#b8863c', segments: 20},
  {name: 'noodle-strand', kind: 'torus', pos: [-5.2, 0.905, -2.35], size: [0.07, 0.02], rot: [Math.PI / 2, 0, 0], color: '#f0dfa8'},
  span('noodle-backwall', [-5.8, -4.5], [0, 2.2], [-3.6, -3.55], '#77715f'),
];

// ---- M4 lane end and surroundings ---------------------------------------------------------------------------------------------
/** Pale shophouse fronts, 3.2 m high at most: 8 m of facade. */
const SHOP = (seed: number) => {
  const r = seeded(seed), out: string[] = ['<rect width="960" height="384" fill="#c3cdcc"/>'], W = 240, tones = ['#c9cfc4', '#bccacd', '#d0cbbb', '#c2c8d0'];
  for (let i = 0; i < 4; i++) {
    const x = i * W, t = tones[Math.floor(r() * 4)];
    out.push(`<rect x="${x}" width="${W}" height="384" fill="${t}"/><rect x="${x}" width="${W}" height="20" fill="#a3afb0"/><path d="M${x} 0V384" stroke="#93a0a3" stroke-width="5"/>`);
    for (const k of [0, 1]) out.push(`<rect x="${x + 34 + k * 98}" y="52" width="70" height="88" rx="4" fill="#9cadb2" stroke="#86959a" stroke-width="5"/><path d="M${x + 69 + k * 98} 52V140M${x + 34 + k * 98} 94H${x + 104 + k * 98}" stroke="#86959a" stroke-width="4"/>`);
    out.push(`<rect x="${x + 10}" y="172" width="${W - 20}" height="26" fill="${['#9fb5a6', '#b3ab93', '#9fb0bf'][i % 3]}"/><rect x="${x + 26}" y="212" width="${W - 52}" height="172" fill="#a9b4b3"/>` + Array.from({length: 7}, (_, j) => `<path d="M${x + 26} ${230 + j * 22}H${x + W - 26}" stroke="#97a3a4" stroke-width="4"/>`).join(''));
  }
  return svgUrl(960, 384, out.join(''));
};
const SHOPS = [SHOP(7), SHOP(8)];
const ends = (): StageShape[] => [
  ...[-1, 1].flatMap((s) => Array.from({length: 5}, (_, i): StageShape => ({name: `${s > 0 ? 'front-' : ''}shop-${i}`, kind: 'plane', pos: [-26 + i * 8, 1.6, s * 5.95], size: [8, 3.2], color: '#ffffff', tex: SHOPS[i % 2], castShadow: false, side: 'double'}))),
  ...[0, 1].map((i): StageShape => ({name: `end-shop-${i}`, kind: 'plane', pos: [-29.9, 1.6, -4 + i * 8], size: [8, 3.2], rot: [0, Math.PI / 2, 0], color: '#ffffff', tex: SHOPS[i], castShadow: false, side: 'double'})),
  ...[[-1.9, 0], [1.75, 2]].flatMap(([z, t], i): StageShape[] => [{name: `end-tarp-${i}`, kind: 'plane', pos: [-28, 2.25, z], size: [1.8, 3.2], rot: [-Math.PI / 2, 0, 0], color: '#ffffff', tex: TARP_TEX[t + 1], side: 'double'}, {name: `end-val-${i}`, kind: 'plane', pos: [-27.1, 2.15, z], size: [3.2, 0.22], rot: [0, Math.PI / 2, 0], color: '#ffffff', tex: VAL_TEX[t + 1], side: 'double', castShadow: false},
    ...[-1.5, 1.5].map((d) => cyl(`end-pole-${i}${d}`, [-27.15, 0, z + d], 0.035, 2.25, '#5d6267')), span(`end-table-${i}`, [-28.4, -27.4], [0, 0.75], [z - 1.2, z + 1.2], '#7d6a4c'), ...heap(`end-heap-${i}a`, [-27.7, 0.75, z - 0.5], 0.32, PRODUCE[i], false, 5), ...heap(`end-heap-${i}b`, [-27.7, 0.75, z + 0.5], 0.32, PRODUCE[i + 3], false, 6)]),
  ...[0, 1, 2].map((i): StageShape => ({name: `end-tree-${i}`, kind: 'sphere', pos: [-31, 3.0 + 0.35 * (i % 2), -4.6 + i * 4.2], size: [1.5], segments: 2, scale: [1, 0.72, 1], color: '#8fae8f', castShadow: false})),
];

// ---- M5 the orange stall, the signs --------------------------------------------------------------------------------------------
export const ORANGE_R = 0.075;
const R = ORANGE_R, BOARD = {x0: -4.2, x1: -3.2, z0: -2.75, z1: -1.8, top: 0.8}, HEAP: V3 = [-3.7, BOARD.top, -2.3], SP = 2 * R * 1.01, G = 9.81 / 900, GROW = 0.07;
/** 55 slots: a square pyramid 25 + 16 + 9 + 4 + 1, each layer in the hollows of the one below. */
const SLOTS = [5, 4, 3, 2, 1].flatMap((m, k) => Array.from({length: m * m}, (_, n) => [k, (n % m) - (m - 1) / 2, Math.floor(n / m) - (m - 1) / 2] as [number, number, number]));
/**
 * Orange i at frame t after the slip (pure). Layers spread at their own rate (an upper layer faster, so it runs off the one under it); an orange slides straight out, never turns,
 * steps down as its layer opens, drops off a board edge and slides on along the floor, stopping (`FLOOR_STOP`) short of the lane centre.
 */
const FLOOR_STOP = {z: -0.72, x0: -4.4, x1: -2.35};
export const orangeAt = (i: number, t: number): V3 => {
  const [k, u, w] = SLOTS[i], rnd = seeded(300 + i), a0 = rnd() * 2 * Math.PI, jit = 0.22 * k;
  const du = u + jit * Math.cos(a0), dw = w + jit * Math.sin(a0) + 0.16 * k, s = 1 + GROW * (1 + 0.28 * k) * Math.max(0, t);
  const x = HEAP[0] + (u + (du - u) * Math.min(1, t / 8)) * SP * s, z = HEAP[2] + (w + (dw - w) * Math.min(1, t / 8)) * SP * s, rest = BOARD.top + R;
  const q = Math.min(1, Math.max(0, t) / 16), high = k * 0.7071 * SP * Math.sqrt(Math.max(0, 1 - q * q));
  const e = Math.max(0, BOARD.x0 - x, x - BOARD.x1, z - BOARD.z1, BOARD.z0 - z);
  if (t <= 0 || e === 0) return [x, rest + (t <= 0 ? k * 0.7071 * SP : high), z];
  const near = (lim: number, c: number, d: number) => (Math.abs(d) > 1e-6 && (lim - c) * d > 0 ? ((lim - c) / (d * SP) - 1) / (GROW * (1 + 0.28 * k)) : 1e9);
  const off = Math.max(0, Math.min(near(BOARD.x1, HEAP[0], du), near(BOARD.x0, HEAP[0], du), near(BOARD.z1, HEAP[2], dw), near(BOARD.z0, HEAP[2], dw)));
  const y = Math.max(R, e < R ? BOARD.top + Math.sqrt(R * R - e * e) : 0, rest - 0.5 * G * (t - off) ** 2);
  return [Math.max(FLOOR_STOP.x0, Math.min(FLOOR_STOP.x1, x)), y, Math.min(FLOOR_STOP.z, z)];
};
export const SIGN = svgUrl(240, 140, `<rect x="4" y="4" width="232" height="132" rx="10" fill="#e4d8b8" stroke="${INK}" stroke-width="8"/>` + [40, 70, 100].map((y, i) => `<path d="M30 ${y} q20 -14 40 0 t40 0 t40 0 ${i < 2 ? 't40 0' : ''}" fill="none" stroke="#4a4f6a" stroke-width="9"/>`).join(''));
const signAt = (name: string, pos: V3, rot: V3): StageShape => ({name, kind: 'plane', pos, size: [0.62, 0.36], rot, color: '#ffffff', tex: SIGN, side: 'double'});
const LANE_FACE: V3 = [0, Math.PI / 2, 0];
const stallProps = (down: boolean, t: number): StageShape[] => [
  span('ob-board', [BOARD.x0, BOARD.x1], [BOARD.top - 0.05, BOARD.top], [BOARD.z0, BOARD.z1], '#b4956a'), span('ob-base', [BOARD.x0 + 0.08, BOARD.x1 - 0.08], [0, BOARD.top - 0.05], [BOARD.z0, BOARD.z1 - 0.1], '#6f5a3e'),
  {name: 'ob-face', kind: 'plane', pos: [-3.7, 0.38, BOARD.z1 - 0.09], size: [0.84, 0.72], color: '#ffffff', tex: WOOD},
  ...SLOTS.map((_, i): StageShape => ({name: `orange-${i}`, kind: 'sphere', pos: orangeAt(i, t), size: [R], segments: 3, color: i % 3 ? '#e8841e' : '#f09a2c'})),
  // S1 string-tied (falls), a hook-hung sign (stays), the second tied sign (placeholder)
  ...(down ? [signAt('sign-s1', [-4.4, 0.012, -1.65], [-Math.PI / 2, 0, Math.PI / 2 + 0.25])] : [signAt('sign-s1', [-4.4, 2.02, -1.72], LANE_FACE), segment('sign-s1-str', [-4.4, 2.2, -1.72], [-4.4, 2.48, -1.72], 0.008, '#d8cfae')]),
  signAt('sign-hook', [-6.15, 2.0, -1.72], LANE_FACE), {name: 'sign-hook-hook', kind: 'torus', pos: [-6.15, 2.27, -1.72], size: [0.07, 0.016], rot: [0, Math.PI / 2, 0], color: '#3a4046'}, cyl('sign-hook-bar', [-6.15, 2.32, -1.72], 0.016, 0.18, '#3a4046'),
  signAt('sign-s2', [-8.2, 2.02, -1.72], LANE_FACE), segment('sign-s2-str', [-8.2, 2.2, -1.72], [-8.2, 2.48, -1.72], 0.008, '#d8cfae'),
];
// ---- placeholders: POST, B-STACK, B-VEG --------------------------------------------------------------------------------------
/** SH30 (pass C, state `drag`): B-VEG's base centre at shot frame `f`, dragged along the floor (base on y 0, no lift): l38-50 (0.15, -1.5) -> (0.6, -1.3), l50-62 -> (0.05, -0.95)
 * (R3 FX17, D45-W5-24: was 0.25; it ends in front of Choet's shorts), ease in-out per leg. */
const io = (t: number) => { const c = Math.max(0, Math.min(1, t)); return c * c * (3 - 2 * c); };
export const basketAt = (f: number): V3 => {
  const a = io((f - 38) / 12), b = io((f - 50) / 12);
  return [0.15 + 0.45 * a - 0.55 * b, 0, -1.5 + 0.2 * a + 0.35 * b];
};
/** B-VEG basket radius and height (m): the rim's top edge is at y `BVEG_H` (SH30 rim-following hand). */
export const BVEG_R = 0.22, BVEG_H = 0.24;
const placeholders = (bveg: V3 = [0.15, 0, -1.5]): StageShape[] => [
  cyl('post', [2, 0, -0.7], 0.04, 1.45, '#4a5258'), cyl('post-base', [2, 0, -0.7], 0.12, 0.1, '#3a4248'), {name: 'post-globe', kind: 'sphere', pos: [2, 1.56, -0.7], size: [0.15], segments: 3, color: '#fbf7ea'},
  ...[0, 1, 2].map((k): StageShape => ({...cyl(`b-stack-${k}`, [-2, k * 0.43, 1.2], 0.3 - 0.02 * (k % 2), 0.42, '#ffffff'), tex: BASKET, segments: 18})),
  {...cyl('b-veg', bveg, BVEG_R, BVEG_H, '#ffffff'), tex: BASKET, segments: 18}, ...heap('b-veg-h', [bveg[0], 0.2, bveg[2]], 0.18, PRODUCE[0], true, 77),
];
/** Stools under the seated extras: behind the card from a LANE lens (+x). SCENES-R1: EX-B (-5.4, -1.5) D45-W5-04, EX-C (-5.2, -3.3) D45-W5-03,
 * EX-D (front row: named `front-stool-*` so it hides with `front` in SIDE shots, D45-W5-05); EX-E stands, stool-2 removed (D45-W5-02). */
const STOOLS: readonly [string, V3][] = [['stool-exb', [-5.4, 0, -1.5]], ['front-stool-exd', [-5.2, 0, 1.1]], ['stool-exc', [-5.2, 0, -3.3]]];
const stools = (): StageShape[] => STOOLS.flatMap(([n, [x, , z]]) => [cyl(`${n}-top`, [x - 0.17, 0.23, z], 0.17, 0.05, '#5f7f8c'), cyl(n, [x - 0.17, 0, z], 0.13, 0.23, '#4a6672')]);

/** `spread` (EDU-EP45 pass B, SH13): the lane with S1 already down and the oranges at t = frame - 17 (the spread starts on "แผ่", l17); `frozen` holds t `FROZEN_T`. */
/** R3 FX18 (D45-W5-25): the `frozen` oranges at the smallest t >= 33 with no orange in mid-air (none falling off the board; 57, out/ep45-d/fx18.mts; was 18, which had 28 in the air). */
export const FROZEN_T = 57;
export type MktState = 'lane' | 'cloth' | 'frozen' | 'spread' | 'drag';
export const MKT_SET: CrimeSet<MktState> = {
  id: 'EDU45-MKT', priority: 'P1', states: ['lane', 'cloth', 'frozen', 'spread', 'drag'],
  plan: {CH0: [0, 0, 0], POST: [2, 0, -0.7], BSTACK: [-2, 0, 1.2], HIDE: [-1.4, 0, 1.2], BVEG: [0.15, 0, -1.5], EXA: [-3.7, 0, -2.95], EXB: [-5.4, 0, -1.5], EXC: [-5.2, 0, -3.3], EXD: [-5.2, 0, 1.1], EXE: [-8.2, 0, -1.5]},
  cameras: {side: cam([-0.31, 0.95, 3.75], [-0.31, 0.36, 0]), lane: cam([4.1, 1.2, 1.25], [0, 0.18, 0]), high: cam([4.3, 3.5, 0.6], [-0.3, 2.36, 0])},
  still: {camera: 'lane'},
  build(state, frame, opts): StageSet {
    const all: StageShape[] = [...floor(), ...rows(), ...noodleStall(), ...ends(), ...stallProps(state === 'frozen' || state === 'spread', state === 'frozen' ? FROZEN_T : state === 'spread' ? Math.max(0, frame - 17) : 0), ...placeholders(state === 'drag' ? basketAt(frame) : undefined), ...stools(), ...(state === 'cloth' ? clothStrips(frame) : [])];
    const hide = opts?.hide ?? [];
    return {
      sky: '#bfe0f0', fog: {color: '#d6e8ee', near: 22, far: 70}, ground: {color: '#a9b4b0', size: 120, y: -0.03},
      ambient: {sky: '#f2f6ff', ground: '#b9b3a2', intensity: 1.75},
      sun: {dir: [-0.35, 0.95, 0.45], color: '#fff2d8', intensity: 2.7, castShadow: true, extent: 14, at: [-4, 0, 0]},
      lights: [], shapes: all.filter((s) => !hide.some((h) => s.name === h || s.name.startsWith(`${h}-`))),
    };
  },
};
