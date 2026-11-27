import type {PaintedShot} from '../../shot';
import type {Camera} from '../../kit/camera';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import type {Painter, Pt} from '../../kit/painter';
import {ease, lin, mix, PropText} from '../easy-lib';
import {BOOK, bookTagCentre, mummyHalf, mummyShape, paintBook} from '../set-b';

// B04-SH03: this shot's own staging, camera, poses and timing. Shared art (kit, characters, sets) is imported, never copied.
// INSERT-BOOK pull 1.30 -> 1.00 about the gutter (540, 700), f0-f70 ease-out. f5-f30 the dark hatched bundle is drawn onto the right page;
// f50-f78 two leaves riffle over, each spread a rougher copy of the same two drawings (a copying chain); f89 the tag's string snaps, the tag
// hops the gutter and lands on the bundle at f116 with a small bounce to f124; hold.

const camera = (tl: number): Camera => {
  const k = lin(tl * 30, 0, 70);
  const s = mix(1.3, 1.0, 1 - (1 - k) ** 2);
  // `dy` keeps the page foot above the caption band while the pull is still close.
  return {s, fx: BOOK.gutter, fy: 700, dx: 0, dy: Math.min(0, 1088 - (700 + 394 * s))};
};
const T = (tl: number) => tl + 180 / 30;
const END: Pt = [790, 700]; // R4-06: on the upright mummy's chest
const FLIPS: [number, number][] = [[50, 64], [64, 78]];

/** Tag centre and turn over the shot. */
const tagAt = (f: number, tl: number): {at: Pt; rot: number; snapped: boolean} => {
  const rot = 0.055 * Math.sin(T(tl) * 2.2);
  if (f < 89) return {at: bookTagCentre(rot), rot, snapped: false};
  const start = bookTagCentre(0.055 * Math.sin(T(89 / 30) * 2.2));
  if (f < 116) {
    // A short tug (f89-f95), then the hop in an arc over the gutter.
    const tug = ease(f, 89, 95), k = lin(f, 95, 116);
    return {at: [mix(start[0] + 14 * tug, END[0], k), mix(start[1] - 26 * tug, END[1], k) - 190 * Math.sin(Math.PI * k)], rot: -0.35 * Math.sin(Math.PI * k) * (1 - k) + 0.25 * Math.sin(Math.PI * 2 * k), snapped: true};
  }
  const b = lin(f, 116, 124);
  return {at: [END[0], END[1] - 22 * Math.abs(Math.sin(Math.PI * 2 * b)) * (1 - b)], rot: 0.12 * Math.sin(Math.PI * 3 * b) * (1 - b), snapped: true};
};

/** A leaf turning from the right page to the left, `k` 0..1: its face carries the rough copy of the bundle, its back the copy of the pot. */
const leaf = (p: Painter, k: number, seed: number) => {
  if (k <= 0 || k >= 1) return;
  const a = k * Math.PI, c = Math.cos(a), lift = Math.sin(a), W = BOOK.x1 - BOOK.gutter - 6;
  // x: distance from the gutter 0..W; y: page row. The outer edge lifts and the sheet bows.
  const M = (d: number, y: number): Pt => [BOOK.gutter + d * (c + 0.24 * lift), y - lift * 110 * (d / W) - lift * 30 * Math.sin((Math.PI * d) / W)];
  const rows = (y: number) => Array.from({length: 9}, (_, i) => M((i / 8) * W, y));
  const sheet: Pt[] = [...rows(BOOK.y0 + 6), ...rows(BOOK.y1).reverse()];
  washAt(p, seed, '#6b5434', 60, sheet.map(([x, y]) => [x + 26 * lift, y + 20 * lift] as Pt), 0.15, 0.1);
  hardFill(p, seed + 1, c > 0 ? '#f1e7cd' : '#e6d9b8', sheet);
  inkLine(p, seed + 2, sheet, {weight: 1.2, color: '#8a7450'});
  const front = c > 0, X = (x: number) => (front ? x - BOOK.gutter : BOOK.gutter - x);
  const line = (id: number, pts: Pt[], w: number, closed = false) => inkLine(p, seed + id, pts.map(([x, y]) => M(X(x), y)), {closed, weight: w, color: '#2a2018', curve: closed ? 0 : 0.4});
  for (let i = 0; i < 6; i++) line(10 + i, Array.from({length: 10}, (_, j): Pt => { const x = (front ? 590 : 100) + j * 43; return [x, 340 + i * 26 + 3 * Math.sin(j * 1.7 + i)]; }), 0.8);
  if (front) {
    // R4-06: the leaf's rough copy of the upright mummy (wobble 7 px), wrap bands every 22 px and the X over the face
    const o = mummyShape(7);
    hardFill(p, seed + 20, '#5a4a34', o.map(([x, y]) => M(X(x), y)));
    line(21, o, 2.6, true);
    for (let i = 0, y = 600; y <= 868; y += 22, i++) { const w = mummyHalf(y) - 6; line(22 + i, [[790 - w, y + 6], [790 + w, y - 6 + 3 * Math.sin(i)]], 1.6); }
    line(36, [[764, 505], [816, 560]], 2); line(37, [[816, 505], [764, 560]], 2);
  } else {
    const [px, py] = BOOK.pot;
    line(40, ell(px, py, 138, 116, 24), 2.2, true);
    line(41, [[px - 52, py - 124], [px + 52, py - 124], [px + 58, py - 102], [px - 58, py - 102]], 2, true);
    const ink: Pt[] = [[322, 470], [352, 540], [384, 592], [366, 632], [318, 670], [312, 722], [292, 722], [288, 668], [340, 624], [346, 590], [326, 556], [310, 478]];
    hardFill(p, seed + 42, '#1c1712', ink.map(([x, y]) => M(X(x), y)));
    line(43, [[130, 650], [150, 505], [260, 430], [420, 460], [480, 650], [130, 650]], 2);
    for (let i = 0; i < 6; i++) line(44 + i, [[px + 40 + i * 10, py - 60 + i * 6], [px + 96 + i * 5, py + 10 + i * 12]], 1.2);
  }
};

export const shot: PaintedShot = {
  id: 'EDU47-B04-SH03',
  serves: ['B04-SH03'],
  paper: '#2a1a10',
  camera,
  paint: (p, {tl}) => {
    const f = tl * 30, tag = tagAt(f, tl);
    // The spread under a leaf is already the next copy.
    const rough = f >= FLIPS[1][0] ? 2 : f >= FLIPS[0][0] ? 1 : 0;
    paintBook(p, {creep: T(tl), bundle: true, draw: ease(f, 5, 30), rough, tagRot: tag.rot, snapped: tag.snapped, tag: tag.snapped ? tag.at : undefined});
    FLIPS.forEach(([a, b], i) => leaf(p, lin(f, a, b), 7000 + i * 100));
  },
  Overlay: ({tl, camera: cam}) => {
    const f = tl * 30, tag = tagAt(f, tl);
    // A leaf sweeping over the hanging tag hides its lettering too.
    if (FLIPS.some(([a, b]) => { const k = lin(f, a, b); return k > 0.55 && k < 0.98; })) return null;
    return <PropText camera={cam} x={tag.at[0] + 6} y={tag.at[1] + 2} size={34} text="mumia" color="#221a14" rotate={(tag.rot * 180) / Math.PI} />;
  },
};
