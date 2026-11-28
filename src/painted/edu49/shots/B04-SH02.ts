import {ell, hardFill, inkLine, rectPts, washAt} from '../../kit/draw';
import {type Painter, type Pt} from '../../kit/painter';
import {C} from '../cast49';
import {paintSlate, pushPts} from '../insert';
import {easeInOut, easeOut, lerp, lin, shot49} from '../shot49';

// B04-SH02 (Boss W5.2 easy; BOARD-R2; 126 f): INSERT-RESEARCH. Top card: uneven legs, crossed out with a red X (f15, "ขาไม่เท่ากัน"). Below:
// the same walker (one amber marker) loops LEFT on trial 1 (f40-78) and RIGHT on trial 2 (f80-118, "ซ้ายทีขวาที" f78), with turn arrows.
export const zoomAt = (f: number) => lerp(1, 1.06, lin(f, 0, 125));
const CX = [300, 780] as const, CY = 930, R = 128;
/** Loop `i` (0 = left turn, 1 = right turn): from its start dot up and round, u 0..1. */
export const loopPt = (i: number, u: number): Pt => {
  const dir = i === 0 ? -1 : 1; // -1: curves to the left of the walker
  // start at the bottom, heading up; the circle's centre is on the turning side
  const startX = CX[i] - dir * R * 0.62;
  const centre: Pt = [startX + dir * R, CY];
  const a0 = dir === -1 ? 0 : Math.PI;
  const a = a0 + dir * u * Math.PI * 1.93;
  return [centre[0] + Math.cos(a) * R * (1 - 0.08 * u), centre[1] + Math.sin(a) * R * (1 - 0.08 * u)];
};
const legs = (p: Painter, z: (q: Pt[]) => Pt[]) => {
  const card = rectPts(300, 330, 780, 700);
  washAt(p, 6000, '#31455a', 230, z(card), 0.04, 0.4);
  inkLine(p, 6001, z(card), {color: '#5a7186', weight: 3});
  const body = '#c8d2da';
  hardFill(p, 6002, body, z([[478, 350], [602, 350], [612, 430], [468, 430]]));
  // left leg reaches the ground line; right leg stops short
  hardFill(p, 6003, body, z([[470, 428], [535, 428], [520, 648], [482, 648]]));
  hardFill(p, 6004, body, z([[545, 428], [610, 428], [596, 592], [558, 592]]));
  hardFill(p, 6005, '#8fa0ad', z([[482, 640], [520, 640], [520, 650], [470, 668], [440, 668], [440, 652]]));
  hardFill(p, 6006, '#8fa0ad', z([[558, 584], [596, 584], [640, 596], [640, 612], [556, 612]]));
  for (let x = 380; x < 710; x += 38) inkLine(p, 6010 + x, z([[x, 670], [x + 20, 670]]), {closed: false, color: C.blueRef, weight: 3});
  inkLine(p, 6008, z([[680, 616], [680, 664]]), {closed: false, color: C.amber, weight: 4});
  for (const y of [616, 664]) inkLine(p, 6009 + y, z([[666, y], [694, y]]), {closed: false, color: C.amber, weight: 4});
};
const cross = (p: Painter, z: (q: Pt[]) => Pt[], f: number) => {
  const u = lin(f, 15, 21);
  if (u <= 0) return;
  const k = 1 + 0.35 * (1 - easeOut(u)), cx = 540, cy = 510;
  const stroke = (seed: number, dx: number, dy: number, v: number) => {
    if (v <= 0) return;
    const a: Pt = [cx - dx * k, cy - dy * k], b: Pt = [cx + dx * k, cy + dy * k];
    const e: Pt = [lerp(a[0], b[0], v), lerp(a[1], b[1], v)];
    const len = Math.hypot(dx, dy), nx = (-dy / len) * 17, ny = (dx / len) * 17;
    const q = z([[a[0] + nx, a[1] + ny], [e[0] + nx, e[1] + ny], [e[0] - nx, e[1] - ny], [a[0] - nx, a[1] - ny]]);
    hardFill(p, seed, C.ribbon, q);
    inkLine(p, seed + 1, q, {color: C.ribbonDark, weight: 3});
  };
  stroke(6100, 160, 130, easeOut(u * 1.6));
  stroke(6110, -160, 130, easeOut(u * 1.6 - 0.5));
};
export const shot = shot49('B04-SH02', C.slateBg, (p, f) => {
  const s = zoomAt(f), z = pushPts(s);
  paintSlate(p, s, {canopy: false});
  legs(p, z);
  cross(p, z, f);
  const runs = [easeInOut(lin(f, 40, 78)), easeInOut(lin(f, 80, 118))];
  runs.forEach((run, i) => {
    const start = loopPt(i, 0), dir = i === 0 ? -1 : 1;
    // the straight line he meant to walk
    for (let y = start[1] - 260; y < start[1] + 110; y += 46) inkLine(p, 6200 + i * 100 + Math.round(y), z([[start[0], y], [start[0], y + 24]]), {closed: false, color: '#46637d', weight: 4});
    hardFill(p, 6300 + i, C.slateText, z(ell(start[0], start[1] + 110, 14, 14, 12)));
    const stem: Pt[] = [[start[0], start[1] + 110], start];
    inkLine(p, 6310 + i, z(stem), {closed: false, color: run > 0 ? C.amber : '#5a7186', weight: 7});
    const n = Math.round(run * 48);
    if (n > 1) inkLine(p, 6400 + i, z(Array.from({length: n + 1}, (_, k) => loopPt(i, k / 48))), {closed: false, color: C.amber, weight: 8});
    const tip = loopPt(i, run);
    if (run > 0) {
      washAt(p, 6500 + i, C.amber, 60, z(ell(tip[0], tip[1], 46, 46, 14)), 0.4, 0.3);
      hardFill(p, 6510 + i, C.amber, z(ell(tip[0], tip[1], 22, 22, 14)));
      inkLine(p, 6520 + i, z(ell(tip[0], tip[1], 22, 22, 14)), {color: '#3a2600', weight: 3});
    }
    const arrow = lin(run, 0.55, 0.85);
    if (arrow > 0) {
      // turn arrow above the loop, pointing the way this trial bent
      const x = i === 0 ? 300 : 780, y = 752, w = 74 * easeOut(arrow);
      const head: Pt = [x + dir * w, y];
      inkLine(p, 6600 + i, z([[x - dir * 66, y], head]), {closed: false, color: '#ffe08a', weight: 12});
      hardFill(p, 6610 + i, '#ffe08a', z([[head[0] + dir * 36, y], [head[0] - dir * 6, y - 28], [head[0] - dir * 6, y + 28]]));
    }
  });
});
