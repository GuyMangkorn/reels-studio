import {shoulderHeight} from '../../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {rollPt} from '../../kit/figure-at';
import {elbowIK} from '../../kit/hand-place';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {COUNT, DOCTOR, armOver, fig} from '../looks';
import {rec} from '../measure';
import {C, SHOP, W, paintShop} from '../set';
import {camLook, easeIn, easeInOut, easeOut, keyed, lerp, lerp3, polar, shot47, span, type A4} from '../shot47';

// B03-SH02 (Boss, draft fix round 4, 26 Nov 2026; BOARD-R6 restage, R4-03). Front-of-counter camera A, push to B over f28-58, hold. The count
// walks in profile facing screen left on z +0.35 (purse in his LEFT, near, mitten; full-length cape behind him, hem dragging ahead of the lead
// shoe), f15 his LEFT shoe lands on the hem at PIN over the window light pool, the cape snaps taut shoulder -> shoe, he pitches forward stiff
// about the pinned foot (card roll 0 -> -80, P39 arms flung ahead), f20 the cape tears (a strip stays under the shoe, the rest falls along his
// back), f25 prone on the floor in front of the counter, f52-60 LEFT forearm up with the purse, f62 two shakes. Doctor behind the counter,
// front view, RIGHT mitten flat on the top, LEFT brings three packets out over the counter edge f40-55. Arms of the count are card-frame chains
// (m from the shoulder before the roll: +x behind him = sky once prone, +y toward the feet), blended by segment (polar, AN04).
const ID = 'B03-SH02', Z = 0.35, PIN: V3 = [0.25, 0, Z], DOC: V3 = [-0.7, 0, -0.95], TOP = SHOP.counter.top, DEG = Math.PI / 180;
const CAM_A = {pos: [-0.15, 1.35, 2.75] as V3, at: [-0.15, 0.8, -0.3] as V3, hy: 720}, CAM_B = {pos: [-0.68, 1.15, 1.95] as V3, at: [-0.68, 0.75, -0.3] as V3, hy: 600};
const cam = (f: number): YCam => { const e = easeInOut(span(f, 28, 58)); return camLook(lerp3(CAM_A.pos, CAM_B.pos, e), lerp3(CAM_A.at, CAM_B.at, e), 950, lerp(CAM_A.hy, CAM_B.hy, e)); };
const WALK = {l: [-0.04, 0.26, -0.14, 0.48] as A4, r: [0.03, 0.26, 0.05, 0.52] as A4};
const FLING = {l: [-0.25, -0.06, -0.49, -0.16] as A4, r: [-0.24, -0.1, -0.47, -0.2] as A4}; // P39 fall_stumble: both arms flung forward (toward the floor ahead)
const FLOOR = {l: [-0.04, 0.25, -0.03, -0.01] as A4, r: [-0.06, -0.25, -0.1, -0.51] as A4}; // LEFT forearm on the floor by the chest; RIGHT flat ahead
const UP: A4 = [0.18, 0.14, 0.42, 0.2]; // LEFT forearm upright, elbow toward the feet (the B02-SH01 letter arm on the near side)
const arms = (f: number): {l: A4; r: A4} => {
  if (f < 15) return WALK;
  if (f < 21) { const u = easeOut(span(f, 15, 20)); return {l: polar(WALK.l, FLING.l, u), r: polar(WALK.r, FLING.r, u)}; }
  const u = easeInOut(span(f, 21, 26)), l = polar(FLING.l, FLOOR.l, u), r = polar(FLING.r, FLOOR.r, u);
  if (f < 52) return {l, r};
  const lu = polar(FLOOR.l, UP, easeInOut(span(f, 52, 60))), sh = 0.05 * keyed(f, [[62, 0], [64, 1], [66, 0], [68, 1], [70, 0]]);
  return {l: [lu[0] + sh * 0.5, lu[1], lu[2] + sh, lu[3]], r};
};
/** Count body: tilt (deg, 0 upright -> 80 prone) about the pinned LEFT foot; hip world point; card roll (with a 4 deg jerk back on the snag). */
const body = (f: number) => {
  const u0 = span(f, 15, 25), th = 80 * (0.6 * u0 + 0.4 * easeIn(u0)), hipH = 0.5 * COUNT.height, c80 = Math.cos(80 * DEG);
  const x = f < 15 ? lerp(0.85, 0.4, f / 14) : 0.4 - (0.95 * Math.sin(th * DEG)) / Math.sin(80 * DEG);
  const y = 0.12 + ((hipH - 0.12) * (Math.cos(th * DEG) - c80)) / (1 - c80);
  const jerk = f >= 15 && f < 19 ? 4 * (1 - (f - 15) / 4) : 0;
  return {th, at: [x, y - hipH, Z] as V3, hip: [x, y, Z] as V3, roll: -th + jerk};
};
const reach = (sh: V3, h: V3, max = 0.5): V3 => { const d: V3 = [h[0] - sh[0], h[1] - sh[1], h[2] - sh[2]], L = Math.hypot(...d), k = Math.min(1, max / L); return [sh[0] + d[0] * k, sh[1] + d[1] * k, sh[2] + d[2] * k]; };
export const shot = shot47(ID, '#3b2a1e', (p, f) => {
  const c = cam(f), b = body(f), A = arms(f), shD = shoulderHeight(DOCTOR);
  // doctor (front view): RIGHT shoulder screen left; RIGHT mitten flat on the top, LEFT brings the packets out f40-55 (reach-limited, 0.50 m)
  const dRS: V3 = [DOC[0] - 0.18, shD, DOC[2]], dLS: V3 = [DOC[0] + 0.18, shD, DOC[2]];
  const dRH: V3 = [-0.9, TOP + 0.01, -0.7], dLH = reach(dLS, lerp3([-0.55, TOP + 0.01, -0.72], [-0.45, 1.05, -0.38], easeInOut(span(f, 40, 55))));
  const dRE = elbowIK(dRS, dRH, [-0.5, -1, -0.6], 0.26, 0.26), dLE = elbowIK(dLS, dLH, [0.5, -1, -0.6], 0.26, 0.26);
  const len = (v: A4) => Math.max(Math.hypot(v[0], v[1]), Math.hypot(v[2] - v[0], v[3] - v[1])) / 0.26;
  rec(ID, {[`f${f} count arm max / bone (card)`]: +Math.max(len(A.l), len(A.r)).toFixed(2)});
  const pool: V3[] = [[-0.1, 0, -0.25], [1.1, 0, -0.25], [1.1, 0, 0.5], [-0.1, 0, 0.5]];
  paintShop(p, c, {extra: [
    // window light pool on the floorboards behind the trip spot (the black hem and shoe read against it)
    {at: [0.5, 0, -0.26], draw: (q, cc) => washAt(q, 47590, '#b9a888', 150, pool.map((v) => W(cc, v)), 0.08, 0.08)},
    {at: DOC, draw: (q, cc) => { fig(q, cc, DOCTOR, {at: DOC, view: 'front', pose: 'P01', face: 'neutral', faceState: {look: f >= 45 ? [0.2, 0.7] : [0.3, 0.2]}, t: 0, seed: 4930, tint: {to: C.candle, u: 0.12},
      fig: {rArm: {to: W(cc, dRH), via: W(cc, dRE), exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: W(cc, dLH), via: W(cc, dLE), exact: true, open: mittenThumbSide('left', 'palm')}}},
    {id: 'physician-1600s', coif: true, wig: false}, ID, 'doctor'); }},
    {at: [b.hip[0], 0, Z + 0.05], draw: (q, cc) => {
      const u = camUnit(cc, b.at), g = W(cc, b.at), shY = g[1] - shoulderHeight(COUNT) * u, x = b.hip[0];
      const arm = (v: A4) => ({via: [g[0] + v[0] * u, shY + v[1] * u] as Pt, to: [g[0] + v[2] * u, shY + v[3] * u] as Pt});
      // contact shadow once he is low; the torn strip of cape left on the floor under the shoe from f20
      if (b.th > 40) { const s = W(cc, [x - 0.2, 0.004, Z]); washAt(q, 47591, '#1e150e', (70 * b.th) / 80, ell(s[0], s[1], 0.85 * u, 0.07 * u, 20), 0.25, 0.25); }
      if (f >= 20) { const s: Pt[] = [W(cc, [0.12, 0.006, Z - 0.05]), W(cc, [0.36, 0.006, Z - 0.04]), W(cc, [0.39, 0.006, Z + 0.03]), W(cc, [0.3, 0.006, Z + 0.06]), W(cc, [0.2, 0.006, Z + 0.02]), W(cc, [0.1, 0.006, Z + 0.05])]; hardFill(q, 47592, '#2e272c', s); inkLine(q, 47593, s, {weight: 1, color: '#0e0b0d'}); }
      // f15-19: the hem flattened on the floor under the LEFT shoe (0.16 m ahead of the pin, 0.14 m behind), under the figure so the shoe sits on it
      if (f >= 15 && f < 20) {
        const hem: Pt[] = [W(cc, [PIN[0] - 0.16, 0.006, Z - 0.06]), W(cc, [PIN[0] + 0.14, 0.006, Z - 0.07]), W(cc, [PIN[0] + 0.16, 0.006, Z + 0.07]), W(cc, [PIN[0] - 0.14, 0.006, Z + 0.08])];
        hardFill(q, 47594, '#2e272c', hem); inkLine(q, 47595, hem, {weight: 1, color: '#0e0b0d'}); inkLine(q, 47596, [hem[3], hem[0]], {closed: false, weight: 1.6, color: '#6a6470'});
      }
      // f0-14: the full-length cape behind him from the shoulders to the floor, the hem dragging ahead of the lead shoe, swinging with the stride
      // (f15-19 the same cloth with its front hem pinned under the shoe, so the snag reads as the cape he wore)
      if (f < 20) {
        const sh = shoulderHeight(COUNT), sw = 0.03 * Math.sin((f / 14) * 2 * Math.PI), xs = f < 15 ? x : 0.4, fh = f < 15 ? x - 0.27 : PIN[0] - 0.16;
        const cape: Pt[] = [W(cc, [xs - 0.03, sh + 0.02, Z]), W(cc, [xs + 0.08, sh, Z]), W(cc, [xs + 0.22 + sw, 0.8, Z]), W(cc, [xs + 0.34 + sw, 0.01, Z]), W(cc, [fh, 0.01, Z]), W(cc, [xs - 0.12, 0.3, Z])];
        hardFill(q, 47510, '#2e272c', cape); inkLine(q, 47511, cape, {weight: 1, color: '#0e0b0d'});
        inkLine(q, 47512, [cape[4], cape[5], cape[0]], {closed: false, weight: 1.6, color: '#6a6470'});
      }
      const face = f < 15 ? 'smug' : f < 45 ? 'shock' : 'smug';
      const a = fig(q, cc, COUNT, {at: b.at, view: 'left', pose: 'P01', face, faceState: f >= 45 ? {look: [-0.5, -0.8]} : undefined, t: 0, seed: 4920, roll: b.roll, shadow: b.th > 30 ? false : undefined, pitchCue: b.th > 0 ? false : undefined,
        fig: {walk: f < 15 ? f / 14 : undefined, stride: f < 15 ? 1 : 0, lArm: {...arm(A.l), exact: true, fist: mittenThumbSide('left', 'back')}, rArm: {...arm(A.r), exact: true, open: mittenThumbSide('right', 'back')}}},
      {id: 'count-1600s', look: {cape: false}, wig: {askew: lerp(0.05, 0.2, easeOut(span(f, 25, 40)))}, moustache: true, bruise: 3}, ID, 'count');
      if (!a) return;
      const sky = rollPt([1, 0], [0, 0], b.roll); // the card's +x (his back) on screen
      // f15-19: the cape snapped into one taut line from the LEFT shoulder to the pinned shoe, over the body; rip slash at the shoe
      if (f >= 15 && f < 20) {
        const s = a.lShoulder, pn = W(cc, [PIN[0] + 0.02, 0.01, Z]), dx = pn[0] - s[0], dy = pn[1] - s[1], l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 0.05 * u, ny = (dx / l) * 0.05 * u;
        const band: Pt[] = [[s[0] + nx, s[1] + ny], [pn[0] + nx * 1.6, pn[1] + ny * 1.6], [pn[0] - nx * 1.6, pn[1] - ny * 1.6], [s[0] - nx, s[1] - ny]];
        hardFill(q, 47513, '#2e272c', band); inkLine(q, 47514, band, {weight: 1, color: '#0e0b0d'}); inkLine(q, 47515, [band[3], band[2]], {closed: false, weight: 1.6, color: '#6a6470'});
        inkLine(q, 47516, [[pn[0] - 0.03 * u, pn[1] - 0.05 * u], [pn[0] + 0.03 * u, pn[1] - 0.09 * u]], {closed: false, weight: 1.6, color: '#e8dcc0'});
      }
      // f20+: the rest of the cape lies along his back (shoulder -> thighs), torn edge at the end
      if (f >= 20) {
        const s = a.lShoulder, e: Pt = [lerp(s[0], a.feet[0], 0.6), lerp(s[1], a.feet[1], 0.6)], o = (k: number): Pt => [sky[0] * k * u, sky[1] * k * u];
        const drape: Pt[] = [[s[0] + o(0.07)[0], s[1] + o(0.07)[1]], [e[0] + o(0.05)[0], e[1] + o(0.05)[1]], [e[0] + o(-0.02)[0] + 0.02 * u, e[1] + o(-0.02)[1]], [e[0] + o(-0.06)[0], e[1] + o(-0.06)[1]], [s[0] + o(-0.03)[0], s[1] + o(-0.03)[1]]];
        hardFill(q, 47517, '#2e272c', drape); inkLine(q, 47518, drape, {weight: 1, color: '#0e0b0d'}); inkLine(q, 47519, [drape[0], drape[1]], {closed: false, weight: 1.4, color: '#6a6470'});
      }
      // dust puffs at the chest on contact
      if (f >= 25 && f <= 32) for (let i = 0; i < 3; i++) { const d = W(cc, [x - 0.3 - i * 0.18, 0.04, Z + 0.12]), k = span(f, 25, 32); washAt(q, 47570 + i, '#8a7660', 90 * (1 - k), ell(d[0], d[1] - 0.04 * k * u, (0.05 + 0.06 * k) * u, (0.03 + 0.03 * k) * u, 12), 0.3, 0.3); }
      // the coin purse hanging from the LEFT fist by its neck (0.15 x 0.12 m), always in front of him; two glints on each shake
      // f25-55 the purse rests on the floor ahead of the fist (not hanging below it into the caption area)
      const hg = f >= 25 && f < 56 ? 0.01 : 0.08, h: Pt = [a.lHand[0] - (0.08 - hg) * u, a.lHand[1]], bag = ell(h[0], h[1] + hg * u, 0.075 * u, 0.06 * u, 16);
      hardFill(q, 47520, '#9a6a3a', bag); inkLine(q, 47521, bag, {weight: 1.2, color: '#2a1a10'});
      hardFill(q, 47522, '#7a5232', ell(h[0], h[1] + (hg - 0.06) * u, 0.03 * u, 0.015 * u, 10)); inkLine(q, 47523, [[h[0] - 0.035 * u, h[1] + (hg - 0.052) * u], [h[0] + 0.035 * u, h[1] + (hg - 0.052) * u]], {closed: false, weight: 1.2, color: '#e8d08a'});
      if ((f >= 63 && f <= 65) || (f >= 67 && f <= 69)) for (let i = 0; i < 2; i++) { const gx = h[0] + (i ? 0.1 : -0.09) * u, gy = h[1] + (i ? 0.03 : 0.1) * u, r = 0.025 * u; inkLine(q, 47580 + i * 2, [[gx - r, gy], [gx + r, gy]], {closed: false, weight: 1.2, color: '#e8d08a'}); inkLine(q, 47581 + i * 2, [[gx, gy - r], [gx, gy + r]], {closed: false, weight: 1.2, color: '#e8d08a'}); }
      rec(ID, {[`f${f} purse y`]: Math.round(h[1] + 0.14 * u), [`f${f} count head y`]: Math.round(a.head[1])});
    }},
  ]});
  // the doctor's mittens repainted over the counter top (the figure is sorted behind it), then the packets in the LEFT mitten from f40
  armOver(p, c, 47540, W(c, dRS), dRE, dRH, mittenThumbSide('right', 'back'), false, 'hand');
  armOver(p, c, 47545, W(c, dLS), dLE, dLH, mittenThumbSide('left', 'palm'), f >= 40, 'hand');
  if (f >= 40) {
    const h = W(c, dLH), u = 1.4 * camUnit(c, dLH); // packets drawn 1.4x (0.13 x 0.15 m paper packets) so they read at 270 px
    for (let i = 0; i < 3; i++) { const ox = (i - 1) * 0.045 * u, oy = -Math.abs(i - 1) * 0.012 * u, pts: Pt[] = [[h[0] + ox - 0.045 * u, h[1] + oy - 0.1 * u], [h[0] + ox + 0.045 * u, h[1] + oy - 0.11 * u], [h[0] + ox + 0.04 * u, h[1] + oy + 0.01 * u], [h[0] + ox - 0.04 * u, h[1] + oy + 0.01 * u]];
      hardFill(p, 47500 + i * 2, '#f0e4c4', pts); inkLine(p, 47501 + i * 2, pts, {weight: 1.1, color: '#5a4a34'}); inkLine(p, 47530 + i, [[h[0] + ox, h[1] + oy - 0.105 * u], [h[0] + ox, h[1] + oy + 0.01 * u]], {closed: false, weight: 0.9, color: '#a8242a'}); }
    rec(ID, {[`f${f} packets top y`]: Math.round(h[1] - 0.12 * u)});
  }
});
