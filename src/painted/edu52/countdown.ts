import {ell, hardFill, washAt} from '../kit/draw';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';

// LS-COUNTDOWN (Film W3.1 look still, 28 Nov 2026; EDU-EP52-BRIEF-R2 colour key and SET-STREET SP-1): the traffic countdown box on its
// pole beside Non's door at the stop line. Matte black box 1.4 x 0.7 m, centre y 1.70, three red seven-segment digits 0.50 m tall and a red
// lamp disc on the left; the face is turned 60 deg from -x toward the lane (normal (-0.5, 0, 0.87), a picture cheat so it reads through
// Non's window). The digits are the one emitting element in the film: a soft bloom on the lit strokes only, unlit strokes a faint dark red.
// Space Oₛ (metres). `value` null = blank (the lamp stays lit); a number shows up to three digits, right-aligned, no leading zeros.

export const COUNTDOWN = {at: [-2.95, 0, -3.0] as V3, y: 1.7, w: 1.4, h: 0.7, digitH: 0.5, normal: [-0.5, 0, 0.87] as V3,
  box: '#141416', rim: '#26262a', lit: '#ff3b2f', bloom: '#ff6a4a', off: '#1d1617', pole: '#6c6e72'};

// segments a..g on a unit digit (x 0..0.5, y 0..1 up), each a thin hexagon-ish bar
const SEG: Record<string, [number, number, number, number]> = {
  a: [0.06, 0.94, 0.44, 0.94], b: [0.47, 0.9, 0.47, 0.54], c: [0.47, 0.46, 0.47, 0.1], d: [0.06, 0.06, 0.44, 0.06],
  e: [0.03, 0.46, 0.03, 0.1], f: [0.03, 0.9, 0.03, 0.54], g: [0.06, 0.5, 0.44, 0.5],
};
const DIGITS = ['abcdef', 'bc', 'abdeg', 'abcdg', 'bcfg', 'acdfg', 'acdefg', 'abc', 'abcdefg', 'abcdfg'];

export type CountdownState = {value: number | null; seed?: number; /** W5.2 (Boss): false = the lamp disc unlit (the BOX insert: the post hides all but a red sliver of it, read as a stray fourth digit; Film's CK-WINDOW-PLATE-9 check) */ lamp?: boolean};

/** Pole, signal head (red lit) and the box with its digits, through the shot camera. */
export const paintCountdown = (p: Painter, c: YCam, st: CountdownState) => {
  const s = st.seed ?? 52800, [x, , z] = COUNTDOWN.at, n = COUNTDOWN.normal, t: V3 = [n[2], 0, -n[0]];
  const fill = (k: number, col: string, pts: V3[]) => { const q = camPoly(c, pts); if (q.length >= 3) hardFill(p, k, col, q); return q; };
  fill(s, COUNTDOWN.pole, [[x - 0.05, 0.15, z], [x + 0.05, 0.15, z], [x + 0.05, 3.3, z], [x - 0.05, 3.3, z]]);
  // signal head on top, facing -x (the driver's light), red lamp lit
  fill(s + 1, '#1c1c1e', [[x - 0.1, 2.7, z - 0.15], [x - 0.1, 2.7, z + 0.15], [x - 0.1, 3.4, z + 0.15], [x - 0.1, 3.4, z - 0.15]]);
  const rl = camPoint(c, [x - 0.12, 3.28, z]);
  if (rl) { const u = camUnit(c, [x - 0.12, 3.28, z]); hardFill(p, s + 2, COUNTDOWN.lit, ell(rl[0], rl[1], 0.08 * u, 0.08 * u, 14)); }
  // box: plane point (a along t, y) offset 0.08 m off the pole toward the face normal
  const P = (a: number, y: number, dz = 0.08): V3 => [x + n[0] * dz + t[0] * a, y, z + n[2] * dz + t[2] * a];
  const hw = COUNTDOWN.w / 2, y0 = COUNTDOWN.y - COUNTDOWN.h / 2, y1 = COUNTDOWN.y + COUNTDOWN.h / 2;
  fill(s + 3, COUNTDOWN.rim, [P(-hw - 0.03, y0 - 0.03, 0.07), P(hw + 0.03, y0 - 0.03, 0.07), P(hw + 0.03, y1 + 0.03, 0.07), P(-hw - 0.03, y1 + 0.03, 0.07)]);
  fill(s + 4, COUNTDOWN.box, [P(-hw, y0), P(hw, y0), P(hw, y1), P(-hw, y1)]);
  // lamp disc on the left
  const lc = P(-hw + 0.17, COUNTDOWN.y, 0.081), lp = camPoint(c, lc);
  if (lp && st.lamp !== false) { const u = camUnit(c, lc); washAt(p, s + 5, COUNTDOWN.bloom, 90, ell(lp[0], lp[1], 0.16 * u, 0.16 * u, 18), 0.4, 0.2); hardFill(p, s + 6, COUNTDOWN.lit, ell(lp[0], lp[1], 0.1 * u, 0.1 * u, 18)); }
  // three digit cells right of the lamp; each 0.24 m wide, 0.50 m tall, 0.09 m apart (0.14 m margin on the right). W5.2 S5 (Boss): were
  // 0.26 / 0.05, which left 0.011 m between a `1` and the next digit's left strokes, so `180` read as one block through the window
  // (CK-WINDOW-180, s5-r3); strokes 0.06 m thick (were 0.07), bloom 1.6x (was 1.9x) so neighbouring blooms do not join
  const str = st.value === null ? '' : String(Math.max(0, Math.min(999, Math.round(st.value))));
  const cells = ['', '', ''].map((_, i) => str.length >= 3 - i ? str[str.length - (3 - i)] : '');
  const dw = 0.24, gap = 0.09, a0 = -hw + 0.36, dy0 = COUNTDOWN.y - COUNTDOWN.digitH / 2;
  cells.forEach((ch, i) => {
    const on = ch === '' ? '' : DIGITS[Number(ch)];
    for (const [k, [u0, v0, u1, v1]] of Object.entries(SEG)) {
      const lit = on.includes(k), th = 0.03, ax = a0 + i * (dw + gap);
      const A = (uu: number, vv: number, du: number, dv: number) => P(ax + uu * dw / 0.5 + du, dy0 + vv * COUNTDOWN.digitH + dv, 0.082);
      const horiz = v0 === v1;
      const pts = horiz ? [A(u0, v0, 0, -th), A(u1, v1, 0, -th), A(u1, v1, 0, th), A(u0, v0, 0, th)] : [A(u0, v0, -th, 0), A(u1, v1, -th, 0), A(u1, v1, th, 0), A(u0, v0, th, 0)];
      if (lit) { const q = camPoly(c, pts.map((v, j) => v)); if (q.length >= 3) { const cx = q.reduce((m, v) => m + v[0], 0) / q.length, cy = q.reduce((m, v) => m + v[1], 0) / q.length; washAt(p, s + 100 + i * 10 + k.charCodeAt(0), COUNTDOWN.bloom, 70, q.map(([qx, qy]) => [cx + (qx - cx) * 1.6, cy + (qy - cy) * 1.6] as [number, number]), 0.5, 0.2); } }
      fill(s + 200 + i * 10 + k.charCodeAt(0), lit ? COUNTDOWN.lit : COUNTDOWN.off, pts);
    }
  });
};

/** BOARD-R4 countdown clock (global frames): blank until the flip, then `180`, one less every 30 frames. Day 1 flips at 482 (B02-SH04),
 *  day 2 at 1749 (B05-SH02). Returns the `paintCountdown` value (null = blank). */
export const COUNTDOWN_FLIP = {1: 482, 2: 1749} as const;
export const countdownAt = (frame: number, day: 1 | 2): number | null => (frame < COUNTDOWN_FLIP[day] ? null : Math.max(0, 180 - Math.floor((frame - COUNTDOWN_FLIP[day]) / 30)));
