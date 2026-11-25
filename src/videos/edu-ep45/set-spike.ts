import type {CrimeSet, StageSet, StageShape, V3} from '../../kit/cards/sets/types';
import {cam, seeded, span} from '../../kit/cards/sets/shapes';
import {clothStrips} from './cloth';

/**
 * EDU-EP45 spike lane (SP1-SP7): a throwaway placeholder for SET-MKT with the brief's floor, axes, stall lines and sun. Not the finished set.
 * States: `lane` (bare), `cloth` (SP5c airborne strip cloth), `o0`/`o30`/`o60` (SP6 stall with that many oranges, three tied signs, two chopsticks), `o30n` (the same without oranges moving out: cost baseline = `o0`).
 */
const svgUrl = (w: number, h: number, body: string) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${body}</svg>`)}`;
/** 4 m of lane (3.6 m wide) at 200 px/m: concrete, 1 m joints, wet patches. */
const FLOOR = (() => {
  const r = seeded(45), out: string[] = ['<rect width="800" height="720" fill="#a9b0a6"/>'];
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const v = Math.round(164 + r() * 14); out.push(`<rect x="${i * 200}" y="${j * 200 - 40}" width="200" height="200" fill="rgb(${v},${v + 6},${v - 2})"/>`); }
  for (const [x, y, rx, ry] of [[150, 620, 120, 34], [560, 120, 150, 30], [640, 520, 90, 26]]) out.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#8f9a98"/>`);
  for (let i = 0; i < 5; i++) out.push(`<rect x="${i * 200 - 4}" y="0" width="8" height="720" fill="#767e78"/>`);
  for (let j = 0; j < 5; j++) out.push(`<rect x="0" y="${j * 200 - 44}" width="800" height="8" fill="#767e78"/>`);
  return svgUrl(800, 720, out.join(''));
})();
const TARPS = ['#4f7ea6', '#6f9a5c', '#c08a3a', '#3f6f74', '#7d6a9a'], GOODS = ['#5a7a3a', '#8a6a3a', '#6a4f6a', '#4a6a5a', '#9a7a4a'];
/** A placeholder stall: a table, goods boxes and a straight tarp on two poles. `front` = the +z row. */
const stall = (id: string, x: number, w: number, front: boolean, i: number): StageShape[] => {
  const s = front ? 1 : -1, z0 = s * 1.85, z1 = s * 3.4, n = `${front ? 'front-' : ''}stall-${id}`;
  return [
    span(`${n}-table`, [x, x + w], [0.0, 0.78], [z0, z1], '#8d7452'),
    ...[0, 1, 2, 3].map((k) => span(`${n}-goods-${k}`, [x + 0.12 + (k * (w - 0.2)) / 4, x + (w * (k + 1)) / 4 - 0.06], [0.78, 0.92 + 0.09 * ((i + k) % 3)], [z0 + s * 0.15, z0 + s * 0.75], GOODS[(i + k) % 5])),
    span(`${n}-tarp`, [x - 0.15, x + w + 0.15], [2.5, 2.56], [s * 1.75, s * 3.7], TARPS[i % 5]),
    ...[x + 0.05, x + w - 0.05].map((px, k) => span(`${n}-pole-${k}`, [px - 0.03, px + 0.03], [0, 2.5], [z0 - 0.03, z0 + 0.03], '#6f7378')),
    span(`${n}-back`, [x, x + w], [0.78, 2.4], [z1 - 0.05, z1 + 0.05], i % 2 ? '#93887a' : '#7f8a8c'),
  ];
};
const row = (front: boolean): StageShape[] => Array.from({length: 13}, (_, i) => stall(String(i), -23.6 + i * 2.45, 2.0, front, i + (front ? 2 : 0))).flat();

// ---- SP6: oranges, signs, chopsticks ------------------------------------------------------------------------------------
const R = 0.075, BOARD = {x0: 3.3, x1: 4.5, z0: -2.75, z1: -1.8, top: 0.8};
const HEAP: V3 = [3.9, BOARD.top, -2.3];
/** Heap slots: [layer, x, z] in units of the sphere spacing, square layers each in the hollows of the one below (30 = 16 + 9 + 4 + 1; 60 = 36 + 24). */
const slots = (n: number): [number, number, number][] => {
  const out: [number, number, number][] = [];
  (n <= 30 ? [4, 3, 2, 1] : [6, 5]).forEach((m, k) => { for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) if (out.length < n) out.push([k, i - (m - 1) / 2, j - (m - 1) / 2]); });
  return out;
};
const SP = 2 * R * 1.01, G = 9.81 / 900, GROW = 0.07; // sphere spacing (m), gravity (m per frame^2), growth of the spread per frame
/** Where a third or fourth layer comes down: free gaps between the spread lower layers (same units). */
const GAP: Record<string, [number, number]> = {'2,-0.5,-0.5': [-0.5, 0], '2,-0.5,0.5': [0, 0.5], '2,0.5,-0.5': [0, -0.5], '2,0.5,0.5': [0.5, 0], '3,0,0': [1, 0.5]};
/**
 * The orange at frame f after the release `f0`. The whole heap spreads as one dilation about its axis (every orange slides
 * straight out at its own constant speed, no rotation; neighbours only move apart), a second layer sinks between the first
 * as the spacing opens, an orange past an edge slides down round it, falls free and slides on along the floor. Pure.
 */
export const orangeAt = (n: number, i: number, f: number, f0 = 8): V3 => {
  const [k, u, w] = slots(n)[i], t = Math.max(0, f - f0), s = 1 + GROW * t, q = Math.min(1, s - 1), gap = GAP[`${k},${u},${w}`];
  const [gu, gw] = gap && k >= 2 ? [u + (gap[0] - u) * q, w + (gap[1] - w) * q] : [u, w];
  const x = HEAP[0] + gu * SP * s, z = HEAP[2] + gw * SP * s, rest = BOARD.top + R;
  const high = k === 0 ? 0 : k === 1 ? 0.7071 * SP * Math.sqrt(Math.max(0, 2 - s * s)) : k * 0.7071 * SP * Math.sqrt(Math.max(0, 1 - q * q));
  const e = Math.max(0, BOARD.x0 - x, x - BOARD.x1, z - BOARD.z1, BOARD.z0 - z);
  if (e === 0) return [x, rest + high, z];
  // the frame it crossed the edge (dilation: distance from the axis grows linearly)
  const cross = (d: number, lim: number) => (Math.abs(d) > 1e-6 && d * lim > 0 ? (lim / (d * SP) - 1) / GROW : 1e9);
  const off = Math.max(0, Math.min(cross(gu, BOARD.x1 - HEAP[0]), cross(gu, BOARD.x0 - HEAP[0]), cross(gw, BOARD.z1 - HEAP[2]), cross(gw, BOARD.z0 - HEAP[2])));
  return [x, Math.max(R, e < R ? BOARD.top + Math.sqrt(R * R - e * e) : 0, rest - 0.5 * G * (t - off) ** 2), z];
};
const oranges = (n: number, f: number): StageShape[] => Array.from({length: n}, (_, i) => ({name: `orange-${i}`, kind: 'sphere' as const, pos: orangeAt(n, i, f), size: [R], segments: 3, color: i % 3 ? '#e8841e' : '#f09a2c'}));
const SIGN = svgUrl(240, 140, '<rect x="4" y="4" width="232" height="132" rx="10" fill="#efe4c8" stroke="#18161e" stroke-width="8"/>' + [40, 70, 100].map((y, i) => `<path d="M30 ${y} q20 -14 40 0 t40 0 t40 0 ${i < 2 ? 't40 0' : ''}" fill="none" stroke="#4a4f6a" stroke-width="9"/>`).join(''));
const signs = (f: number): StageShape[] => ([[3.55, 1.62, -2.95, 4], [3.95, 1.68, -2.95, 10], [4.35, 1.6, -2.95, 16]] as const).map(([x, y, z, f0], i) => {
  const t = Math.max(0, f - f0), yy = Math.max(0.21, y - 0.5 * G * t * t);
  return {name: `sign-${i}`, kind: 'plane' as const, pos: [x, yy, z] as V3, size: [0.34, 0.2], color: '#ffffff', tex: SIGN, side: 'double' as const};
});
const chopsticks = (f: number): StageShape[] => [0, 1].map((i) => {
  const t = Math.max(0, f - 12 - i * 3), y = Math.max(0.809, 1.35 - 0.5 * G * t * t);
  return {name: `chopstick-${i}`, kind: 'cyl' as const, pos: [3.55 + i * 0.05, y, -1.92] as V3, size: [0.009, 0.24], rot: [Math.PI / 2, 0, 0.12 - 0.2 * i] as V3, color: '#7a4a26', segments: 8};
});
const orangeStall = (): StageShape[] => [
  span('ob-board', [BOARD.x0, BOARD.x1], [BOARD.top - 0.05, BOARD.top], [BOARD.z0, BOARD.z1], '#a98a5e'),
  span('ob-base', [BOARD.x0 + 0.1, BOARD.x1 - 0.1], [0, BOARD.top - 0.05], [BOARD.z0, BOARD.z1 - 0.12], '#6f5a3e'),
];

export type SpikeState = 'lane' | 'cloth' | 'o0' | 'o30' | 'o60';
export const SPIKE_SET: CrimeSet<SpikeState> = {
  id: 'EDU45-SPIKE', priority: 'P2', states: ['lane', 'cloth', 'o0', 'o30', 'o60'],
  plan: {CH0: [0, 0, 0], POST: [2, 0, -0.7]},
  cameras: {side: cam([0, 0.95, 3.9], [0, 0.4, 0]), lane: cam([4.2, 1.2, 0.84], [0, 0.2, 0])},
  still: {camera: 'side'},
  build(state, frame, opts): StageSet {
    const n = state === 'o30' ? 30 : state === 'o60' ? 60 : 0, stallState = state === 'o0' || n > 0;
    const all: StageShape[] = [
      ...Array.from({length: 8}, (_, i): StageShape => ({name: `lane-floor-${i}`, kind: 'plane', pos: [-22 + i * 4, 0, 0], size: [4, 3.6], rot: [-Math.PI / 2, 0, 0], color: '#ffffff', tex: FLOOR, castShadow: false})),
      ...row(false).filter((s) => !stallState || !/stall-1[12]-/.test(s.name)), ...row(true),
      span('end-wall', [-26, -25.5], [0, 4], [-6, 6], '#9fa9a6'), span('end-wall-east', [8.5, 9], [0, 4], [-6, 6], '#9fa9a6'),
      span('post', [1.97, 2.03], [0, 1.55], [-0.73, -0.67], '#4a5258'), {name: 'post-globe', kind: 'sphere', pos: [2, 1.68, -0.7], size: [0.15], segments: 3, color: '#fbf7ea'},
      ...(state === 'cloth' ? clothStrips(frame) : []),
      ...(stallState ? [...orangeStall(), ...signs(frame), ...chopsticks(frame), ...oranges(n, frame)] : []),
    ];
    const hide = opts?.hide ?? [];
    return {
      sky: '#cfe3ea', fog: {color: '#cfe3ea', near: 14, far: 46}, ground: {color: '#8f958a', size: 80, y: -0.02},
      ambient: {sky: '#f2f6ff', ground: '#b9b3a2', intensity: 1.75},
      sun: {dir: [-0.35, 0.9, 0.55], color: '#fff2d8', intensity: 2.7, castShadow: true, extent: 14, at: [-4, 0, 0]},
      lights: [], shapes: all.filter((s) => !hide.some((h) => s.name === h || s.name.startsWith(`${h}-`))),
    };
  },
};
