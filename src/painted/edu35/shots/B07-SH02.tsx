import {clipHalf, inkLine} from '../../kit/draw';
import {paintFigureAt, type FigureAtOpts} from '../../kit/figure-at';
import type {Painter, Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {reachArm} from '../action35';
import {LF_VK_CAM, ROBBER3D} from '../looks3';
import {figRec} from '../looks4';
import {MEASURE} from '../measure';
import {defineEp35Plate} from '../plate';
import {paintVKBack, paintVKDoor, paintVKForeground, paintVKMid, VK, VK_DOORS} from '../sets2b';
import {dryAnchors} from '../village-cast';
import {easeInOut, lin} from '../village35';

const KEY = 'B07-SH02';
const FIGURES = [[4.35, 'right', 1], [9.7, 'back', -1], [14.65, 'left', -1]] as const;
const MOON = '#cfd8ea';
const RIM_OFFSET = Math.SQRT2;
const WORKER = {...ROBBER3D, outfit: {...ROBBER3D.outfit, skirt: '#e7dfc9'}};

/** Shift the existing upper-body silhouette two picture pixels toward the moon, under the normal paint. */
const moonRim = (p: Painter, bottom: number): Painter => ({
  ...p,
  brush: new Proxy(p.brush, {
    get: (brush, key) => {
      if (key === 'polygon') return (points: Pt[]) => {
        const upper = clipHalf(points, [0, -1], -bottom);
        if (upper.length) p.flat(MOON, upper.map(([x, y]) => [x - RIM_OFFSET, y - RIM_OFFSET]));
      };
      if (key === 'push' || key === 'pop' || key === 'translate' || key === 'scale') {
        return Reflect.get(brush, key, brush).bind(brush);
      }
      return () => undefined;
    },
  }),
});

// Three workers push stage poles with both fists, feet braced on the steps.
export default defineEp35Plate(KEY, {
  paper: VK.sky[2],
  paint: (p, L) => {
    const c = {...LF_VK_CAM, x: 18 - 15 * L / 108};
    paintVKBack(p, c);
    paintVKMid(p, c);
    const broken = L > 54, breakProgress = easeInOut(lin(L, 54, 60));
    VK_DOORS.forEach((x, i) => {
      const door = paintVKDoor(p, c, i, x, x === 9.5 && broken, breakProgress);
      if (door) MEASURE[KEY + '-door-' + i] = {x: Math.round(door[0]), open: Number(x === 9.5 && broken)};
    });
    FIGURES.forEach(([x, view, dir], i) => {
      const baseZ = -14 - 0.012 * (x - 9.5) ** 2;
      const at: V3 = [x, 0.48, baseZ + 1.25];
      const pulse = L < 47 ? 0 : Math.sin((L - 47) * Math.PI / 9);
      const seed = 37700 + i * 10;
      const base: FigureAtOpts = {at, view, pose: 'P01', scale: 0.94, t: 0, seed, tint: {to: '#1e2a4a', u: 0.65, mul: [0.87, 0.91, 1]}, shadow: {op: 35},
        fig: {bend: 0.16 + 0.09 * pulse}};
      const a = dryAnchors(c, ROBBER3D, base), tip = camPoint(c, [x + (view === 'back' ? -0.2 : dir * 0.95), 1 + pulse * 0.08, baseZ + 0.3]);
      if (!a || !tip) return;
      const hh = a.chin - a.headTop, u = camUnit(c, at);
      const hands: Pt = [a.head[0] + dir * (0.54 + 0.08 * pulse) * hh, a.chin + 0.93 * hh];
      const right = reachArm(a.rShoulder, hands, u, 'right', dir);
      const left = reachArm(a.lShoulder, [hands[0] - dir * 0.15 * hh, hands[1] + 0.06 * hh], u, 'left', dir);
      const back: Pt = [right.to[0] - (tip[0] - right.to[0]) * 0.58, right.to[1] - (tip[1] - right.to[1]) * 0.58];
      const litLever: Pt[] = [back, tip].map(([x, y]) => [x - RIM_OFFSET, y - RIM_OFFSET]);
      inkLine(p, seed + 3, litLever, {color: MOON, weight: 2, closed: false, still: true});
      inkLine(p, seed + 4, [back, tip], {color: '#786a57', weight: 0.8, still: true});
      const posed = {...base, fig: {...base.fig, rArm: right, lArm: left}};
      paintFigureAt(moonRim(p, a.chin + hh), c, WORKER, {...posed, shadow: false});
      figRec(KEY + '-R' + (i + 1), paintFigureAt(p, c, WORKER, posed));
      MEASURE[KEY + '-R' + (i + 1) + '-lever'] = {gripX: right.to[0], gripY: right.to[1], tipX: tip[0], tipY: tip[1]};
    });
    paintVKForeground(p, c);
    MEASURE[KEY + '-action'] = {cameraX: c.x, broken: Number(broken), breakProgress, moving: Number(L >= 47)};
  },
});
