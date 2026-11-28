import {ell, hardFill, inkLine, washAt} from '../../kit/draw';
import {type Painter, type Pt} from '../../kit/painter';
import {C} from '../cast49';
import {paintSlate, pushPts} from '../insert';
import {bumpAt, clamp01, easeInOut, easeOut, lerp, lin, shot49} from '../shot49';

// B04-SH01 (Boss W5.2 easy; BOARD-R2; 125 f): INSERT-RESEARCH. Four walkers set off along the dashed straight line (f6) and each veers off
// into a curved loop; on "ไม่มีใครเดินตรงได้" (f72) the four trails flash and the empty target at the end of the line is ringed.
const START: Pt = [540, 1080];
const PATHS: Pt[][] = [
  [START, [538, 990], [510, 890], [420, 800], [300, 720], [215, 800], [250, 925], [380, 955], [430, 870]],
  [START, [545, 985], [580, 900], [670, 810], [800, 745], [865, 850], [810, 960], [690, 965], [660, 880]],
  [START, [538, 960], [525, 830], [470, 690], [370, 590], [260, 560], [215, 640], [290, 700], [390, 650]],
  [START, [545, 965], [565, 840], [620, 700], [720, 580], [830, 560], [860, 650], [780, 710], [700, 650]],
];
/** Catmull-Rom samples of a path, so a part-drawn trail stays smooth. */
const smooth = (pts: Pt[], per = 8): Pt[] => {
  const at = (i: number) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  const out: Pt[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < per; k++) {
      const t = k / per;
      const v = (j: 0 | 1) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t);
      out.push([v(0), v(1)]);
    }
  }
  out.push(pts[pts.length - 1]);
  return out;
};
const SMOOTH = PATHS.map((q) => smooth(q));
export const zoomAt = (f: number) => lerp(1, 1.07, lin(f, 0, 124));
export const walkAt = (f: number, i: number) => easeInOut(lin(f, 8 + i * 3, 96 + i * 4));

/** A walker seen from above: shoulders and head, nose toward the heading. */
const walker = (p: Painter, seed: number, z: (q: Pt[]) => Pt[], [x, y]: Pt, heading: number) => {
  const cs = Math.cos(heading), sn = Math.sin(heading);
  const turn = (pts: Pt[]): Pt[] => z(pts.map(([a, b]): Pt => [x + a * cs - b * sn, y + a * sn + b * cs]));
  const shoulders = turn(ell(0, 0, 17, 34, 16));
  hardFill(p, seed, C.amber, shoulders);
  inkLine(p, seed + 1, shoulders, {color: '#3a2600', weight: 3});
  hardFill(p, seed + 2, '#fff0c8', turn(ell(4, 0, 17, 17, 14)));
  hardFill(p, seed + 3, '#5a3a22', turn(ell(0, 0, 15, 15, 14)));
};

export const shot = shot49('B04-SH01', C.slateBg, (p, f) => {
  const s = zoomAt(f), z = pushPts(s);
  paintSlate(p, s);
  for (let y = 520; y < 1050; y += 52) inkLine(p, 3030 + y, z([[540, y], [540, y + 28]]), {closed: false, color: C.blueRef, weight: 6});
  const flag = bumpAt(f, 82, 16);
  hardFill(p, 3050, C.greenOk, z(ell(540, 492, 22 + 6 * flag, 22 + 6 * flag, 16)));
  inkLine(p, 3051, z(ell(540, 492, 40, 40, 18)), {color: C.greenOk, weight: 4});
  const ring = lin(f, 72, 96);
  if (ring > 0 && ring < 1) inkLine(p, 3052, z(ell(540, 492, 40 + 90 * easeOut(ring), 40 + 90 * easeOut(ring), 22)), {color: C.greenOk, weight: 6 * (1 - ring) + 1});
  hardFill(p, 3200, C.slateText, z(ell(START[0], START[1], 18, 18, 14)));
  SMOOTH.forEach((path, i) => {
    const n = walkAt(f, i) * (path.length - 1), k = Math.floor(n), u = n - k;
    const a = path[k], b = path[Math.min(path.length - 1, k + 1)];
    const tip: Pt = [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
    const trail: Pt[] = [...path.slice(0, k + 1), tip];
    const glow = clamp01(bumpAt(f, 80, 18));
    if (trail.length > 2) {
      if (glow > 0) inkLine(p, 3300 + i, z(trail), {closed: false, color: '#ffe08a', weight: 8 + 10 * glow});
      inkLine(p, 3100 + i * 10, z(trail), {closed: false, color: C.amber, weight: 8});
    }
    const prev = path[Math.max(0, Math.min(path.length - 2, k - 1))], next = path[Math.min(path.length - 1, k + 1)];
    const heading = n < 0.5 ? -Math.PI / 2 : Math.atan2(next[1] - prev[1], next[0] - prev[0]);
    // before they set off the four stand abreast on the start line
    const off = (1 - clamp01(walkAt(f, i) * 2.5)) * [-126, 126, -42, 42][i];
    walker(p, 3400 + i * 10, z, [tip[0] + off, tip[1]], heading);
    washAt(p, 3500 + i, C.amber, 50, z(ell(tip[0] + off, tip[1], 48, 48, 14)), 0.4, 0.3);
  });
});
