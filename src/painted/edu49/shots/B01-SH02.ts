import {blob} from '../../kit/draw';
import {paintFogBank} from '../../kit/fog';
import {type Painter, type Pt} from '../../kit/painter';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {C} from '../cast49';
import {paintForestBack, paintForestFront, paintHeroTree, RIBBON_Y} from '../set-forest';
import {clamp01, easeInOut, easeOut, lerp, lin, orbit, shot49} from '../shot49';

// B01-SH02 (Boss W5.2 easy; BOARD-R2; 41 f): medium-close on the trunk and ribbon. A pale veil of mist curls past the trunk like a ghost
// (f0-20), then snaps apart and is gone (f21-28) on "ไม่ใช่ผีบังตา" (shot-local f6-35).
export const camAt = (f: number) => {
  const u = easeOut(lin(f, 0, 40));
  return orbit([0, 0, 0], lerp(-10, -16, u), lerp(2.4, 2.1, u), 1.35, 950, 820);
};
/** The wisp: puffs strung along a curl in picture space about the ribbon. `front` = the half that passes in front of the trunk. */
const paintWisp = (p: Painter, c: YCam, f: number, front: boolean) => {
  const q = camPoint(c, [-0.1, RIBBON_Y, 0]);
  if (!q) return;
  const u = camUnit(c, [-0.1, RIBBON_Y, 0]);
  const travel = easeInOut(lin(f, 0, 21)), snap = lin(f, 21, 28);
  if (snap >= 1) return;
  const n = 16;
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1);
    // a rising S-curl that slides right to left past the trunk
    const head = lerp(0.95, -0.35, travel);
    const x = head + k * 0.85, y = 0.5 - k * 0.2 + 0.19 * Math.sin(k * 6.2 + f * 0.16);
    const depthFront = Math.cos(k * 4.4 - travel * 2.4) > -0.15;
    if (depthFront !== front) continue;
    const burst = easeOut(snap);
    const bx = q[0] + (x + burst * (x - head - 0.4) * 1.5) * u, by = q[1] - (y + burst * Math.sin(i * 2.4) * 0.45) * u;
    const r = u * (0.19 - 0.12 * k) * (1 - 0.6 * burst);
    // F-09: about five puffs overlap, so 38/255 each keeps the veil's combined opacity at or under 0.55
    const op = 38 * clamp01(0.45 + travel) * (1 - snap) * (1 - k * 0.5);
    p.wash('#e4eef4', op, blob(8100 + i, bx, by, r * 1.5, r, f / 30), 0.4, 0.4);
    if (i === 1 && front) {
      // two faint hollows near the head of the veil: the "ghost" read
      for (const s of [-1, 1]) p.wash('#33485a', 70 * (1 - snap) * clamp01(travel * 2), blob(8140 + s, bx + s * r * 0.42, by - r * 0.1, r * 0.17, r * 0.27, 0, 10), 0.2, 0.3);
    }
  }
  if (snap > 0 && front) {
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2, d = u * (0.22 + 0.6 * easeOut(snap));
      const s: Pt[] = blob(8200 + i, q[0] + u * 0.2 + Math.cos(a) * d, q[1] - u * 0.4 + Math.sin(a) * d * 0.7, u * 0.05, u * 0.03, 0, 10);
      p.wash('#e4eef4', 150 * (1 - snap), s, 0.3, 0.3);
    }
  }
};
export const shot = shot49('B01-SH02', C.skyTop, (p, f) => {
  const c = camAt(f), t = 2.83 + f / 30;
  paintForestBack(p, c, {t, boulder: false, bush: false});
  paintWisp(p, c, f, false);
  paintHeroTree(p, c, 1400, {ribbonScale: 1.7, flutter: t});
  paintWisp(p, c, f, true);
  paintFogBank(p, {y: 1500, height: 300, width: 1080, color: C.mistLight, density: 0.3, t, seed: 1360});
  paintForestFront(p, c, {t, corners: false});
});
