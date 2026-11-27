import {shoulderHeight, type FigAnchors} from '../../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {elbowIK} from '../../kit/hand-place';
import {mittenThumbSide} from '../../kit/hand-gestures';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camUnit, type YCam} from '../../kit/ycam';
import {rec} from '../measure';
import {DOCTOR, MORTAR, armOver, paintMortarHand} from '../looks';
import {C, SHOP, W, paintGoblet, paintShop} from '../set';
import {camYaw, easeInOut, easeOut, keyed, lerp, lerp3, shot47, span} from '../shot47';

// B01-SH02 (Boss W5.2, 26 Nov 2026; BOARD-R5): along the counter top, no faces. COUNTER truck x -0.40 -> +0.20 (f0-90) -> +0.50 (f138) at z +0.30,
// crane eye 1.15 -> 1.55 and pitch -25 -> 0 from f90. Restaged (open items): the doctor stands at x 0.00 (not -0.25) so his LEFT hand reaches the
// MUMIA jar (0.48 m) and the goblet; the end lens goes f 900 -> 1600 with the crane so the doctor's head leaves frame and the shelves fill it.
// Doctor: RIGHT mitten fist on the pestle (two circles f35-65), LEFT mitten on the rim f0-40, takes the spoon f40-45, dips it in the jar f45-60,
// pours into the goblet f63-75 (stream), the powder swirls in the wine to f90.
const ID = 'B01-SH02', DOC: V3 = [0.0, 0, -0.95], GOB: V3 = [0.0, SHOP.counter.top, -0.5], JAR_TOP: V3 = [SHOP.jar[0], SHOP.counter.top + 0.24, SHOP.jar[2]];
// Pass 2 (26 Nov 2026): eye 1.50 just in front of the counter (z +0.10), pitch -40, f 1500 onto the work, so the counter TOP carries the mortar, jar and
// goblet and the counter front only shows under the caption band (it filled the lower two thirds from eye 1.15). The truck follows the LEFT hand to the
// jar (f50-60) so the spoon stays in frame; the crane (f90-138) rises to eye 1.55, pitch 0, f 1600, trucking to x 0.70 so the doctor stays off the left edge. The goblet
// stands at x 0.00, z -0.50 (was 0.20: the candle at (0.20, -0.75) stood in front of the pour).
const cam = (f: number): YCam => {
  const x = f < 90 ? keyed(f, [[0, -0.25], [35, -0.1], [50, 0.46], [58, 0.46], [68, 0.06], [90, 0.1]]) : lerp(0.1, 0.7, easeInOut((f - 90) / 48)), k = easeInOut(span(f, 90, 138));
  return camYaw([x, lerp(1.5, 1.55, k), 0.1], 0, lerp(1500, 1600, easeOut(span(f, 90, 128))), 1000, lerp(-40, 0, k));
};
const SH = (side: 1 | -1): V3 => [DOC[0] + side * 0.17, shoulderHeight(DOCTOR), DOC[2]];
const TOP0: V3 = [MORTAR[0] - 0.02, MORTAR[1] + 0.28, MORTAR[2] - 0.03];
const pestleTop = (f: number): V3 => { const a = f >= 35 && f <= 65 ? ((f - 35) / 15) * Math.PI * 2 : 0, r = f >= 35 && f <= 65 ? 0.03 : 0; return [TOP0[0] + r * Math.cos(a) - (r ? 0 : 0), TOP0[1], TOP0[2] + r * Math.sin(a)]; };
const leftHand = (f: number): V3 => {
  const rim: V3 = [MORTAR[0] + 0.19, MORTAR[1] + 0.09, MORTAR[2]], jarIn: V3 = [JAR_TOP[0] - 0.02, JAR_TOP[1] - 0.04, JAR_TOP[2] + 0.06], jarUp: V3 = [JAR_TOP[0] - 0.04, JAR_TOP[1] + 0.06, JAR_TOP[2] + 0.08], over: V3 = [GOB[0] + 0.06, GOB[1] + 0.24, GOB[2]];
  if (f < 40) return rim;
  if (f < 45) return lerp3(rim, jarUp, easeInOut((f - 40) / 5));
  if (f < 60) return lerp3(jarUp, jarIn, keyed(f, [[45, 0], [52, 1], [60, 0]]));
  return lerp3(jarUp, over, easeInOut(span(f, 60, 63)));
};
/** R3-01: the pestle shaft from the RIGHT fist down into the bowl, repainted over the sleeve (same line as looks `paintMortarHand`). */
const pestleOver = (p: Painter, c: YCam, top: V3, elb: V3) => {
  const u = camUnit(c, MORTAR), wr = W(c, top), el = W(c, elb), fl = Math.hypot(wr[0] - el[0], wr[1] - el[1]) || 1, fist: Pt = [wr[0] + ((wr[0] - el[0]) / fl) * 0.05 * u, wr[1] + ((wr[1] - el[1]) / fl) * 0.05 * u];
  const pb = W(c, [MORTAR[0], MORTAR[1] + 0.12, MORTAR[2] - 0.02]), al = Math.hypot(fist[0] - pb[0], fist[1] - pb[1]) || 1, ax: Pt = [(fist[0] - pb[0]) / al, (fist[1] - pb[1]) / al];
  const bar: Pt[] = [[pb[0] - ax[1] * 0.03 * u, pb[1] + ax[0] * 0.03 * u], [fist[0] - ax[1] * 0.024 * u, fist[1] + ax[0] * 0.024 * u], [fist[0] + ax[1] * 0.024 * u, fist[1] - ax[0] * 0.024 * u], [pb[0] + ax[1] * 0.03 * u, pb[1] - ax[0] * 0.03 * u]];
  hardFill(p, 47230, '#d9b77e', bar); inkLine(p, 47231, bar, {weight: 1.3, color: '#2a1a0e'});
};
export const shot = shot47(ID, '#3b2a1e', (p, f) => {
  const c = cam(f), top = pestleTop(f), lh0 = leftHand(f), away = 0.9 * easeInOut(span(f, 92, 110)), lh: V3 = [lh0[0] - away, lh0[1], lh0[2]], // the left arm and spoon withdraw as the crane rises
    rE = elbowIK(SH(-1), top, [-1, 0.4, -0.2], 0.26, 0.26), lE0 = elbowIK(SH(1), lh0, [0.6, -1, 0.3], 0.26, 0.26), lE: V3 = [lE0[0] - away, lE0[1], lE0[2]];
  const L = (a: V3, b: V3) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) / 0.26;
  rec(ID, {[`f${f} arm max / bone`]: +Math.max(L(SH(-1), rE), L(rE, top), L(SH(1), lE0), L(lE0, lh0)).toFixed(2)});
  let doc: FigAnchors | null = null;
  const tip = span(f, 63, 70), pour = f >= 63 && f <= 75, cloud = easeOut(span(f, 63, 80));
  paintShop(p, c, {mortarHand: true, extra: [
    // Pass 2: no faces. The upright figure card keeps its head above the hands at any pitch, so the doctor is painted as seen from above: his
    // gown projected in 3D (shoulders to the counter) and the sleeves from the projected shoulders (armOver); his head point is logged.
    {at: DOC, draw: (_q, cc) => {
      const hd = W(cc, [DOC[0], 1.56, DOC[2]]);
      rec(ID, {[`f${f} doctor head point y`]: Math.round(hd[1]), [`f${f} doctor head point x`]: Math.round(hd[0])});
      // R3-01: no gown mass; the sleeves enter from above the frame (as B03-SH03).
      const r = W(cc, SH(-1)), l = W(cc, SH(1));
      const out = 900 * easeInOut(span(f, 90, 110)); // the sleeves leave to screen left with the crane
      doc = {rShoulder: [r[0] - 120 - out, -60], lShoulder: [l[0] + 120 - out, -60]} as unknown as FigAnchors;
    }},
    // bias: from the pour on, the LEFT arm and spoon over the goblet are painted after the counter top (the hand is above it, nearer the lens).
    {at: [MORTAR[0], MORTAR[1], MORTAR[2] + 0.02], bias: f >= 40 ? -0.5 : 0, draw: (q, cc) => {
      paintMortarHand(q, cc, top, rE, false);
      const a = doc as FigAnchors | null;
      if (a) { armOver(q, cc, 4660, a.rShoulder, rE, top, mittenThumbSide('right', 'back'), true, 'sleeve'); pestleOver(q, cc, top, rE); armOver(q, cc, 4660, a.rShoulder, rE, top, mittenThumbSide('right', 'back'), true, 'hand'); armOver(q, cc, 4680, a.lShoulder, lE, lh, mittenThumbSide('left', 'back'), f < 40 ? false : true); }
      if (f >= 40) {
        // the spoon in the LEFT fist: handle from the fist forward, bowl tipping over the goblet on the pour
        const h = W(cc, lh), u = camUnit(cc, lh), ang = -0.2 - 1.2 * tip, bx = h[0] - Math.cos(ang) * 0.12 * u, by = h[1] + Math.sin(-ang) * 0.12 * u * 0.4 + 0.02 * u;
        inkLine(q, 47210, [[h[0], h[1]], [bx, by]], {closed: false, weight: 0.012 * u, color: '#c9ccd2'});
        hardFill(q, 47211, '#c9ccd2', ell(bx, by, 0.03 * u, 0.018 * u, 12, ang)); inkLine(q, 47212, ell(bx, by, 0.03 * u, 0.018 * u, 12, ang), {weight: 0.8, color: '#4a4440'});
        if (f > 52 && f < 66) hardFill(q, 47213, C.powder, ell(bx, by - 0.01 * u, 0.024 * u, 0.012 * u, 10, ang));
        if (pour) { const m = W(cc, [GOB[0], GOB[1] + 0.14, GOB[2]]) as Pt; washAt(q, 47214, C.powder, 160, [[bx - 0.006 * u, by], [bx + 0.006 * u, by], [m[0] + 0.01 * u, m[1]], [m[0] - 0.01 * u, m[1]]], 0.1, 0.1); }
      }
    }},
    {at: GOB, draw: (q, cc) => paintGoblet(q, cc, 47220, GOB, {s: 1.3, fill: 0.65, cloud: f >= 63 ? cloud : 0, swirl: (f - 63) / 30})},
  ]});
});
