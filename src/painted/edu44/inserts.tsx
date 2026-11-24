import {createElement} from 'react';
import {channelLabelLook} from '../../scenes/media';
import {STILL_CAMERA, type Camera} from '../kit/camera';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {PINEAPPLE} from '../kit/fair-props';
import type {Painter, Pt} from '../kit/painter';
import {rec} from './measure';
import {ease, mix, span} from './plate';

// EDU-EP44-SHORT A08 inserts (Boss W5.2 G8, 2026-11-24): three fixed-plane cartoon diagrams on a cream "drawing" ground (VD44-09), painted in
// screen px on 1080 x 1920 at shot-local frame L. INSERT-MARINADE (B01-SH06): fork, pork and pineapple, stiff -> soft. INSERT-TONGUE (B02-SH03):
// tiny pineapple scissors snip the clear gel blanket on a soft pink field (the gel only; no papillae, no cells, no red), sour drops seep
// through the thin patches, the field flinches. INSERT-CAN (B05-SH02): a can cutaway with the same scissors in syrup; heat makes them droop
// and fold shut. VD44-10: no face, eyes or teeth on any pineapple or scissors, no red, no wound, no dissolving graphic on a body. The picture
// shows a drawing, not a mechanism: the hedge is the VO's "เชื่อกันว่า"; the 'ภาพจำลอง' label is DOM chrome, right edge x 920, top 284 (≈ y 300).

export const INSERT_PAPER = '#f3e8d2';
const INK = '#5a4632';

/** Picture-stage push s about (fx, fy). */
export const pushAbout = (s: number, fx: number, fy: number): Camera => ({...STILL_CAMERA, s, fx, fy, dx: 0, dy: 0});

/** 'ภาพจำลอง' label (VD44-09), held still against the picture push (inverse of the overlay transform). */
export const insertLabel = (cam: Camera) => createElement('div', {style: {position: 'absolute', inset: 0, transformOrigin: '0 0', transform: `translate(${cam.fx}px, ${cam.fy}px) scale(${1 / cam.s}) translate(${-cam.fx}px, ${-cam.fy}px)`}},
  createElement('span', {lang: 'th', style: {position: 'absolute', top: 284, right: 160, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#49445c'), fontSize: 30}}, 'ภาพจำลอง'));

const ground = (p: Painter, seed: number) => hardFill(p, seed, INSERT_PAPER, [[0, 0], [1080, 0], [1080, 1920], [0, 1920]]);
const rot = (o: Pt, a: number) => (q: Pt): Pt => { const dx = q[0] - o[0], dy = q[1] - o[1]; return [o[0] + dx * Math.cos(a) - dy * Math.sin(a), o[1] + dx * Math.sin(a) + dy * Math.cos(a)]; };

/**
 * Tiny pineapple scissors (no face): silver blades below the pivot, a diamond-hatched yellow pineapple body, green crown leaves as the finger
 * loops. (x, y) = pivot; `open` 0 shut .. 1 wide; `k` scale (1 = 40 px body); `tilt` radians about the pivot (droop).
 */
export const paintScissors = (p: Painter, s: number, x: number, y: number, open: number, k = 1, tilt = 0) => {
  const R = rot([x, y], tilt), T = (pts: Pt[]) => pts.map(R);
  const bl = (sx: number): Pt[] => T([[x, y], [x + sx * (2 + 14 * open) * k, y + 34 * k], [x + sx * (-1 + 12 * open) * k, y + 38 * k], [x - sx * 2 * k, y + 4 * k]]);
  hardFill(p, s, '#c9d0d6', bl(-1)); hardFill(p, s + 1, '#dfe4e8', bl(1));
  inkLine(p, s + 2, bl(-1), {weight: 0.6, color: '#6e7680'}); inkLine(p, s + 3, bl(1), {weight: 0.6, color: '#6e7680'});
  const body = T(ell(x, y - 6 * k, 15 * k, 20 * k, 16));
  hardFill(p, s + 4, PINEAPPLE.flesh, body);
  for (let i = -2; i <= 2; i++) {
    inkLine(p, s + 5 + i + 2, T([[x - 13 * k, y - 18 * k + i * 7 * k], [x + 13 * k, y + 4 * k + i * 7 * k]]), {closed: false, weight: 0.4, color: '#b8862a', still: true});
    inkLine(p, s + 10 + i + 2, T([[x + 13 * k, y - 18 * k + i * 7 * k], [x - 13 * k, y + 4 * k + i * 7 * k]]), {closed: false, weight: 0.4, color: '#b8862a', still: true});
  }
  inkLine(p, s + 15, body, {weight: 0.7, color: '#8a6420'});
  for (const sx of [-1, 1]) {
    const loop = T(ell(x + sx * 11 * k, y - 34 * k, 8 * k, 12 * k, 12, sx * 0.4));
    hardFill(p, s + 16 + (sx > 0 ? 1 : 0), '#5aa04a', loop);
    hardFill(p, s + 18 + (sx > 0 ? 1 : 0), INSERT_PAPER, T(ell(x + sx * 11 * k, y - 34 * k, 3.5 * k, 6 * k, 10, sx * 0.4)));
    inkLine(p, s + 20 + (sx > 0 ? 1 : 0), loop, {weight: 0.6, color: '#2f6a2c'});
  }
  hardFill(p, s + 22, '#4a8a3c', T([[x - 3 * k, y - 26 * k], [x, y - 50 * k], [x + 3 * k, y - 26 * k]]));
};

const drop = (x: number, y: number, r = 7): Pt[] => [[x, y - 16 * r / 7], [x + r, y - 2], [x + r * 0.85, y + 6], [x, y + 9 * r / 7], [x - r * 0.85, y + 6], [x - r, y - 2]];

// ------------------------------------------------------------------------------------------------------------------- INSERT-MARINADE
/** B01-SH06 [231, 289), 58 f. Bowl centre (540, 720); fork enters L 6–20 to (700, 640); stiff press L 27 (6 px bounce L 27–33); time-skip
 *  wipe L 31–37 (glisten, juice pool); soft press L 38 sinks 18 px, the slice wobbles L 38–50 (6 -> 0 px). No blood, no red juice. */
export const paintMarinade = (p: Painter, L: number) => {
  ground(p, 49000);
  const cx = 540, rimY = 640;
  // enamel bowl seen from about 30 deg above: body below the rim ellipse, blue rim, pale inside
  const bowl: Pt[] = Array.from({length: 25}, (_, i) => { const a = Math.PI - (Math.PI * i) / 24; return [cx + 380 * Math.cos(a), rimY + 340 * Math.sin(a) ** 1.4] as Pt; });
  washAt(p, 49001, '#3b3226', 60, ell(cx, 1000, 360, 40, 24), 0.2, 0.3);
  hardFill(p, 49002, '#fbfaf6', bowl); inkLine(p, 49003, bowl, {weight: 0.9, color: INK});
  hardFill(p, 49004, '#3f6fb4', ell(cx, rimY, 380, 190, 40));
  hardFill(p, 49005, '#eef0ec', ell(cx, rimY + 6, 360, 174, 40));
  washAt(p, 49006, '#d8dcd6', 120, ell(cx, rimY + 40, 330, 130, 30), 0.2, 0.3);
  // juice pool after the time-skip (pale yellow, not red)
  const skip = ease(L, 31, 37);
  if (skip > 0) washAt(p, 49007, PINEAPPLE.juice, 150 * skip, ell(cx + 10, rimY + 70, 270, 95, 28), 0.3, 0.3);
  // four pork slices: pale pink with a cream fat edge; the near slice (index 3) is the one the fork presses
  const press1 = L >= 27 && L < 33 ? Math.sin(Math.PI * span(L, 27, 33)) : 0; // stiff bounce
  const sink = 18 * ease(L, 38, 42);
  const wob = L >= 38 && L <= 50 ? 6 * (1 - span(L, 38, 50)) * Math.sin((L - 38) * 1.6) : 0;
  const slices: [number, number, number, number][] = [[420, 610, 120, 52], [640, 600, 120, 50], [470, 700, 130, 56], [690, 690, 140, 60]];
  slices.forEach(([x, y, rx, ry], i) => {
    const near = i === 3, dy = near ? press1 * 6 + sink * 0.35 : 0, sx = near ? 1 + wob / 140 : 1, sy = near ? 1 - wob / 100 : 1;
    const sl = ell(x, y + dy, rx * sx, ry * sy, 22, i % 2 ? 0.12 : -0.1);
    hardFill(p, 49010 + i * 4, '#f7ead8', sl);
    hardFill(p, 49011 + i * 4, '#efb4a8', ell(x - 4, y + dy + 3, (rx - 14) * sx, (ry - 10) * sy, 20, i % 2 ? 0.12 : -0.1));
    inkLine(p, 49012 + i * 4, sl, {weight: 0.7, color: '#a0705a'});
  });
  // chopped pineapple pieces over the meat (the near slice's fork spot left clear)
  const pcs: Pt[] = [[370, 640], [530, 625], [600, 670], [790, 650], [450, 750], [570, 745], [330, 705], [820, 720], [500, 575], [740, 580]];
  pcs.forEach(([x, y], i) => {
    const w = 62 + (i % 3) * 10, a = i * 0.7, q: Pt[] = [[-w / 2, -w / 3], [w / 2, -w / 2.6], [w / 2.2, w / 3], [-w / 2.3, w / 2.8]].map(([u, v]) => [x + u * Math.cos(a) - v * Math.sin(a), y + u * Math.sin(a) + v * Math.cos(a)] as Pt);
    hardFill(p, 49040 + i * 3, i % 2 ? PINEAPPLE.flesh : '#f3cf4a', q);
    inkLine(p, 49041 + i * 3, q, {weight: 0.5, color: PINEAPPLE.ink});
    if (skip > 0.3) hardFill(p, 49042 + i * 3, '#fffbe6', ell(x - 8, y - 8, 7 * skip, 4 * skip, 8)); // glisten
  });
  // time-skip wipe: a soft cream band sweeping left to right
  if (L >= 31 && L <= 37) washAt(p, 49090, INSERT_PAPER, 150 * Math.sin(Math.PI * span(L, 31, 37)), [[100, 380], [980, 380], [980, 1060], [100, 1060]], 0.3, 0.2);
  // fork: enters from (860, 430) to rest with its tips at (700, 640); presses on L 27 and sinks on L 38
  const enter = ease(L, 6, 20);
  if (L >= 6) {
    const tip: Pt = [mix(860 + 200, 700, enter), mix(430 - 200, 640, enter) + press1 * 6 + sink];
    const dir: Pt = [0.62, -0.78], n: Pt = [0.78, 0.62];
    const at = (a: number, b: number): Pt => [tip[0] + dir[0] * a + n[0] * b, tip[1] + dir[1] * a + n[1] * b];
    const handle: Pt[] = [at(70, -9), at(340, -13), at(352, 0), at(340, 13), at(70, 9)];
    const head: Pt[] = [at(24, -30), at(72, -12), at(72, 12), at(24, 30)];
    hardFill(p, 49100, '#cfd5da', handle); inkLine(p, 49101, handle, {weight: 0.7, color: '#6e7680'});
    hardFill(p, 49102, '#dfe4e8', head); inkLine(p, 49103, head, {weight: 0.6, color: '#6e7680'});
    const hide = Math.min(18, sink); // the tines go into the soft slice
    for (let i = 0; i < 4; i++) { const b = -22 + i * 14.5; inkLine(p, 49104 + i, [at(26, b), at(hide * 0.9, b)], {closed: false, weight: 3, color: '#9aa2aa'}); }
    rec('B01-SH06', {'fork tip x': Math.round(tip[0]), 'fork tip y': Math.round(tip[1])});
  }
  rec('B01-SH06', {'bowl rim y': rimY, 'bowl bottom y': 980, 'content x': '160-920'});
};

// ------------------------------------------------------------------------------------------------------------------- INSERT-TONGUE
const T_PATCHES = [330, 540, 750];
const fieldTop = (x: number) => 690 - 40 * Math.sin(((x - 120) / 840) * Math.PI);
/** Snip frames per scissors (left, centre, right, then again). */
const SNIPS = [31, 37, 43, 49, 55, 61];
/** B02-SH03 [408, 551), 143 f: pink field x 120–960, y 620–1040; gel 30 px; scissors drop in L 18–26; snips L 31..61 leave three 60 px
 *  patches in the gel only; hover L 62–85; 12 sour drops L 86–112 seep through the patches only; flinch L 113–119 (2 px); wince lines L 115+. */
export const paintTongueInsert = (p: Painter, L: number) => {
  ground(p, 49500);
  const jit = L >= 113 && L < 119 ? (L % 2 ? 2 : -2) : 0;
  const top = (x: number) => fieldTop(x - jit);
  const field: Pt[] = [];
  for (let i = 0; i <= 24; i++) { const x = 120 + i * 35; field.push([x + jit, top(x + jit)]); }
  field.push([960 + jit, 1000], [900 + jit, 1040], [180 + jit, 1040], [120 + jit, 1000]);
  hardFill(p, 49501, '#f2a7a0', field);
  for (let i = 0; i < 7; i++) washAt(p, 49502 + i, '#e8928c', 40, ell(190 + i * 115 + jit, 850 + (i % 2) * 70, 60, 34, 14), 0.3, 0.3);
  inkLine(p, 49510, field, {weight: 1.0, color: '#8a5a3a'});
  // gel blanket: 30 px; each patch thins after its snips (first snip 60 %, second full)
  const cut = T_PATCHES.map((_, i) => (L >= SNIPS[i] + 1 ? 0.6 : 0) + (L >= SNIPS[i + 3] + 1 ? 0.4 : 0));
  const thin = (x: number) => T_PATCHES.reduce((m, px, i) => Math.max(m, Math.abs(x - jit - px) < 30 ? 25 * cut[i] : Math.abs(x - jit - px) < 38 ? 25 * cut[i] * (38 - Math.abs(x - jit - px)) / 8 : 0), 0);
  const gel: Pt[] = [];
  for (let x = 120; x <= 960; x += 6) gel.push([x + jit, top(x + jit) - 30 + thin(x + jit)]);
  for (let x = 960; x >= 120; x -= 6) gel.push([x + jit, top(x + jit) + 2]);
  const n = gel.length / 2;
  hardFill(p, 49520, '#d6ecf4', gel);
  inkLine(p, 49521, gel.slice(0, n), {closed: false, weight: 1.4, color: '#5f9ab4'});
  inkLine(p, 49522, gel.slice(0, n).map(([x, y]) => [x, y + 5] as Pt), {closed: false, weight: 0.6, color: '#ffffff'});
  // scissors: drop in L 18–26 to hover; each dips to the gel on its snip frames and closes
  T_PATCHES.forEach((px, i) => {
    if (L < 18) return;
    const inn = ease(L, 18 + i, 24 + i), hover = top(px) - 120;
    let y = mix(hover - 140, hover, inn), open = 0.7;
    for (const s of [SNIPS[i], SNIPS[i + 3]]) {
      const d = L >= s - 3 && L <= s + 3 ? 1 - Math.abs(L - s) / 3 : 0;
      y += 58 * d; open = Math.min(open, L >= s - 1 && L <= s + 1 ? 0.05 : 0.7);
    }
    if (L >= 62) y += 4 * Math.sin((L - 62) / 6 + i);
    paintScissors(p, 49600 + i * 30, px + jit, y, open, 1.9);
  });
  // sour drops: 12 from y 400, two each at L 86, 91, ..., 111; fall to the patch, then seep in (shrink and fade)
  for (let i = 0; i < 12; i++) {
    const t0 = 86 + Math.floor(i / 2) * 5, px = T_PATCHES[i % 3], x = px - 14 + ((i * 17) % 28) + jit;
    if (L < t0) continue;
    const land = top(px) - 10, y = Math.min(land, 400 + 0.9 * (L - t0) ** 2 * 6), seep = y >= land ? span(L, t0 + Math.sqrt((land - 400) / 5.4), t0 + Math.sqrt((land - 400) / 5.4) + 8) : 0;
    if (seep >= 1) continue;
    const r = 11 * (1 - 0.7 * seep), d = drop(x, y + seep * 20, r);
    hardFill(p, 49700 + i, seep > 0 ? '#f2cf5a' : '#f6c431', d);
    inkLine(p, 49720 + i, d, {weight: 0.5, color: '#b88a1c'});
  }
  // seeped drops leave a soft yellow tint under each patch (on the pink, not red)
  if (L >= 96) T_PATCHES.forEach((px, i) => washAt(p, 49740 + i, '#f2cf5a', 70 * span(L, 96, 112), ell(px + jit, top(px) + 22, 34, 12, 14), 0.3, 0.3));
  // wince lines beside the patches (comic flinch)
  if (L >= 115) T_PATCHES.forEach((px, i) => { for (let k = 0; k < 3; k++) inkLine(p, 49800 + i * 5 + k, [[px - 48 - k * 9, top(px) + 18 - k * 10], [px - 60 - k * 12, top(px) + 8 - k * 14]], {closed: false, weight: 1.1, color: '#8a5a3a'}); });
  rec('B02-SH03', {'field top y': Math.round(fieldTop(540)), 'field bottom y': 1040, 'patch cut': cut.map((c) => c.toFixed(1)).join('/')});
};

// ------------------------------------------------------------------------------------------------------------------- INSERT-CAN
/** B05-SH02 [1406, 1510), 104 f: can centre (540, 720), 420 x 560, label on the outer (left) half, cutaway right half with rings in syrup;
 *  scissors idle-snip L 0–55; flame lit L 56; warm glow + steam L 59–80; blades droop and fold shut, sinking, L 71–90; flame out L 89. */
export const paintCanInsert = (p: Painter, L: number) => {
  ground(p, 50000);
  const x0 = 330, x1 = 750, yT = 460, yB = 980, cx = 540, ry = 44;
  const lit = L >= 56 && L < 92 ? Math.min(1, (L - 56) / 3) * (L >= 89 ? 1 - (L - 89) / 3 : 1) : 0;
  const warm = L >= 59 ? Math.min(1, (L - 59) / 8) * (L >= 89 ? Math.max(0, 1 - (L - 89) / 14) : 1) : 0;
  // burner: grey ring and blue flame under the can (y 1000–1040)
  hardFill(p, 50001, '#5c6064', [[cx - 190, 1040], [cx + 190, 1040], [cx + 170, 1060], [cx - 170, 1060]]);
  inkLine(p, 50002, [[cx - 190, 1040], [cx + 190, 1040], [cx + 170, 1060], [cx - 170, 1060]], {weight: 0.6, color: '#3a3634'});
  if (lit > 0) for (let i = 0; i < 9; i++) {
    const fx = cx - 160 + i * 40, h = (26 + 10 * Math.sin(L * 1.7 + i * 2.1)) * lit;
    hardFill(p, 50010 + i, '#5a8ee0', [[fx - 12, 1040], [fx, 1040 - h], [fx + 12, 1040]]);
    hardFill(p, 50020 + i, '#bcd6ff', [[fx - 5, 1040], [fx, 1040 - h * 0.5], [fx + 5, 1040]]);
  }
  // warm glow around the can
  if (warm > 0) washAt(p, 50030, '#ffb060', 55 * warm, ell(cx, 740, 250, 300, 30), 0.5, 0.3);
  washAt(p, 50031, '#3b3226', 50, ell(cx, yB + 12, 230, 24, 20), 0.2, 0.3);
  // can body: outer wall (left half label), the cut face, the open inside (right half)
  const wall: Pt[] = [[x0, yT], [x0, yB], ...ell(cx, yB, 210, ry, 30).filter(([, y]) => y > yB), [x1, yB], [x1, yT]];
  hardFill(p, 50040, '#c9cfd4', wall);
  const inside: Pt[] = [[cx, yT + 4], [x1 - 8, yT + 4], [x1 - 8, yB - 4], [cx, yB + ry - 6]];
  hardFill(p, 50041, '#9aa3aa', inside);
  // syrup (pale, translucent) and a stack of pineapple rings in the open half
  const syrup: Pt[] = [[cx + 4, 520], [x1 - 12, 520], [x1 - 12, yB - 6], [cx + 4, yB + ry - 10]];
  washAt(p, 50042, '#f7e6a0', 190, syrup, 0.05, 0.15);
  for (let i = 0; i < 4; i++) {
    const ry2 = 730 + i * 66, rc: Pt = [645, ry2];
    hardFill(p, 50050 + i * 3, PINEAPPLE.flesh, ell(rc[0], rc[1], 82, 26, 22));
    hardFill(p, 50051 + i * 3, '#f7e6a0', ell(rc[0], rc[1], 22, 8, 14));
    inkLine(p, 50052 + i * 3, ell(rc[0], rc[1], 82, 26, 22), {weight: 0.5, color: PINEAPPLE.ink});
  }
  // label on the outer half: yellow band with ring marks (no text)
  const lab: Pt[] = [[x0, 580], [cx, 580], [cx, 880], [x0, 880]];
  hardFill(p, 50070, '#f2c234', lab);
  for (let j = 0; j < 2; j++) { const q = ell(435, 670 + j * 120, 40, 40, 20); hardFill(p, 50071 + j * 2, '#fbe7a0', q); hardFill(p, 50072 + j * 2, '#f2c234', ell(435, 670 + j * 120, 13, 13, 12)); }
  inkLine(p, 50076, [[x0, 580], [cx, 580]], {closed: false, weight: 0.6, color: '#b8862a'});
  inkLine(p, 50077, [[x0, 880], [cx, 880]], {closed: false, weight: 0.6, color: '#b8862a'});
  // rim, outline, the cut edge
  hardFill(p, 50080, '#e3e7ea', ell(cx, yT, 210, ry, 30)); hardFill(p, 50081, '#b2b9bf', ell(cx, yT, 196, ry - 8, 30));
  inkLine(p, 50082, ell(cx, yT, 210, ry, 30), {weight: 0.8, color: '#5c6064'});
  inkLine(p, 50083, wall, {weight: 0.9, color: '#5c6064'});
  inkLine(p, 50084, [[cx, yT], [cx, yB + ry]], {closed: false, weight: 1.2, color: '#5c6064'});
  // glow lines (short orange arcs) and three steam curls while hot
  if (warm > 0) {
    for (const s of [-1, 1]) for (let k = 0; k < 3; k++) inkLine(p, 50090 + (s > 0 ? 3 : 0) + k, [[cx + s * (245 + k * 18), 640 + k * 90], [cx + s * (262 + k * 18), 670 + k * 90], [cx + s * (250 + k * 18), 700 + k * 90]], {closed: false, weight: 1.0 * warm, color: '#e8822a'});
    for (let k = 0; k < 3; k++) {
      const sx = cx - 90 + k * 90, rise = ((L - 59 + k * 5) % 20) * 3;
      inkLine(p, 50100 + k, [[sx, yT - 30 - rise], [sx + 18, yT - 60 - rise], [sx - 10, yT - 95 - rise], [sx + 12, yT - 130 - rise]], {closed: false, weight: 1.1 * warm, color: '#b8b2a8'});
    }
  }
  // scissors in the syrup: idle snipping L 0–55, then droop, fold shut and sink to the bottom L 71–90, still after
  const spots: [number, number][] = [[600, 570], [700, 610], [640, 670]];
  const sinkU = ease(L, 71, 90);
  spots.forEach(([sx, sy], i) => {
    const idle = L < 56 ? 0.35 + 0.35 * Math.abs(Math.sin((L + i * 7) / 4)) : 0.5;
    const open = mix(idle, 0, ease(L, 71, 84));
    const tilt = mix(0, i % 2 ? -1.35 : 1.35, sinkU), y = mix(sy + (L < 71 ? 5 * Math.sin((L + i * 9) / 7) : 0), 690 - i * 4, sinkU), x = mix(sx, 595 + i * 50, sinkU);
    paintScissors(p, 50200 + i * 30, x, y, open, 1.45, tilt);
  });
  rec('B05-SH02', {'can top y': yT, 'can bottom y': yB + ry, 'flame on': lit > 0 ? 1 : 0});
};
