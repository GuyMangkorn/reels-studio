import {hardFill} from '../../kit/draw';
import {mixColor, type Pt} from '../../kit/painter';
import {camPoint} from '../../kit/ycam';
import {airLine, CAP, flatGlow, lookCam, MACRO, macroGround, paintMacroCap} from '../inserts';
import {rec} from '../measure';
import {bump, easeIn, lerp, lerp3, lin, shot48} from '../shot48';

// B01-SH03 (Boss W5.2; BOARD-R4): the cap's hole is for breathing. Side view (tip at frame left). The air line enters the wide open end from
// frame right, runs the axis (40 % inside the shell) and leaves the narrow tip toward frame left: appears f59, pulses f59 and f77; the
// backlight cools a step f89-99; the cap tips off its stand and falls out of frame f100-112; the glow stays.
export const camAt = (f: number) => {
  const x = lin(f, 0, 144), u = 0.5 * x + 0.5 * x * x * (3 - 2 * x);
  return lookCam(lerp3([0.055, 0.02, 0.008], [0.05, 0.019, 0.004], u), [0, 0.012, 0]);
};
export const shot = shot48('B01-SH03', '#fff6e0', (p, f, sec) => {
  const c = camAt(f), cool = lin(f, 89, 99), P = (z: number, y = MACRO.y): Pt => camPoint(c, [0, y, z]) ?? [-9999, -9999];
  macroGround(p, c);
  // The cool step stays above the caption band, fading out toward it (EC02: the band keeps its dark table).
  if (cool > 0) for (const [i, y] of [880, 940, 1000, 1060].entries()) hardFill(p.layer(0.067 * cool, 4810 + i), 4811 + i, '#8398c2', [[-10, -10], [1090, -10], [1090, y], [-10, y]]);
  flatGlow(p, 4820, [540, 740], 470, mixColor('#fffbea', '#dce9fb', cool), 0.75 - 0.2 * cool, 36);
  const fall = lin(f, 100, 112), pivot = P(0, MACRO.y - CAP.dw / 2), a = -1.3 * easeIn(fall), drop = 2300 * easeIn(fall);
  const xform = fall > 0 ? (q: Pt): Pt => {
    const dx = q[0] - pivot[0], dy = q[1] - pivot[1];
    return [pivot[0] + dx * Math.cos(a) - dy * Math.sin(a), pivot[1] + dx * Math.sin(a) + dy * Math.cos(a) + drop];
  } : undefined;
  paintMacroCap(p, c, 'B01-SH03', {xform, shadow: fall < 0.35});
  const on = lin(f, 57, 59) * (1 - lin(f, 100, 103));
  if (on <= 0) return;
  // Path from off-frame right (behind the wide end) along the axis to off-frame left past the tip, in three stretches.
  const L2 = CAP.len / 2, pts = [P(-L2 - 0.026), P(-L2), P(L2), P(L2 + 0.024)];
  const len = (i: number) => Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
  const pk = Math.max(bump(f, 59, 9), bump(f, 77, 9)), op = on * lerp(0.8, 1, pk), style = {core: 5 + 2.5 * pk, key: 2, speed: 110};
  let before = 0;
  for (let i = 0; i < 3; i++) {
    const alpha = i === 1 ? 0.4 * op : op;
    airLine(p.layer(alpha, 4830 + i * 90), 4830 + i * 90, [pts[i], pts[i + 1]], sec, {...style, offset: -before});
    before += len(i);
  }
  rec('B01-SH03', {'air': pts.map((q) => `${Math.round(q[0])},${Math.round(q[1])}`).join(' > '), 'air op': Math.round(op * 100) / 100, 'air core px': style.core});
});
