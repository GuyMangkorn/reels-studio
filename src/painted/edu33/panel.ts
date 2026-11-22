import type {Brush} from '../BrushCanvas';
import {makePainter, type Painter, type Pt} from '../kit/painter';
import {clip, type Rect} from '../kit/world';

type Matrix = readonly [number, number, number, number, number, number];

const product = ([a, b, c, d, x, y]: Matrix, [e, f, g, h, u, v]: Matrix): Matrix => [
  a * e + c * f, b * e + d * f, a * g + c * h, b * g + d * h,
  a * u + c * v + x, b * u + d * v + y,
];

const clipLine = (a: Pt, b: Pt, [x0, y0, x1, y1]: Rect): [Pt, Pt] | undefined => {
  let enter = 0;
  let leave = 1;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  for (const [p, q] of [[-dx, a[0] - x0], [dx, x1 - a[0]], [-dy, a[1] - y0], [dy, y1 - a[1]]]) {
    if (p === 0) {
      if (q < 0) return;
      continue;
    }
    const crossing = q / p;
    if (p < 0) enter = Math.max(enter, crossing);
    else leave = Math.min(leave, crossing);
    if (enter >= leave) return;
  }
  return [[a[0] + enter * dx, a[1] + enter * dy], [a[0] + leave * dx, a[1] + leave * dy]];
};

const panelBrush = (brush: Brush, bounds: Rect, initial: Matrix): Brush => {
  let matrix = initial;
  const stack: Matrix[] = [];
  const place = ([x, y]: Pt): Pt => [
    matrix[0] * x + matrix[2] * y + matrix[4],
    matrix[1] * x + matrix[3] * y + matrix[5],
  ];
  const polygon = (points: Pt[]) => {
    const inside = clip(points.map(place), bounds);
    if (inside.length >= 3) brush.polygon(inside);
  };
  const spline = (points: Pt[], tension?: number) => {
    const mapped = points.map(place);
    const [x0, y0, x1, y1] = bounds;
    if (mapped.every(([x, y]) => x >= x0 && y >= y0 && x <= x1 && y <= y1)) {
      brush.spline(mapped, tension);
      return;
    }
    let run: Pt[] = [];
    for (let i = 1; i < mapped.length; i++) {
      const segment = clipLine(mapped[i - 1], mapped[i], bounds);
      const last = run.at(-1);
      if (segment && last && Math.hypot(last[0] - segment[0][0], last[1] - segment[0][1]) < 1e-5) {
        run.push(segment[1]);
        continue;
      }
      if (run.length >= 2) brush.spline(run, 0);
      run = segment ?? [];
    }
    if (run.length >= 2) brush.spline(run, 0);
  };
  const operations = {
    push: () => { stack.push(matrix); },
    pop: () => { matrix = stack.pop() ?? initial; },
    translate: (x: number, y: number) => { matrix = product(matrix, [1, 0, 0, 1, x, y]); },
    rotate: (angle: number) => {
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      matrix = product(matrix, [c, s, -s, c, 0, 0]);
    },
    scale: (x: number, y = x) => { matrix = product(matrix, [x, 0, 0, y, 0, 0]); },
    polygon,
    spline,
    line: (x0: number, y0: number, x1: number, y1: number) => spline([[x0, y0], [x1, y1]], 0),
  };
  return new Proxy(brush, {
    get: (target, key: keyof typeof operations) => Reflect.get(operations, key) ?? Reflect.get(target, key),
  });
};

/** Paint one independently projected picture inside its screen-space aperture on the shared BrushCanvas. */
export const paintPanel = (
  p: Painter,
  bounds: Rect,
  draw: (panel: Painter) => void,
  {x = 0, y = 0, scale = 1, seed = 0}: {x?: number; y?: number; scale?: number; seed?: number} = {},
) => {
  if (bounds[0] >= bounds[2] || bounds[1] >= bounds[3]) return;
  const brush = panelBrush(p.brush, bounds, [scale, 0, 0, scale, x, y]);
  draw(makePainter(brush, {t: p.t, frame: p.frame, alpha: p.alpha, seedBase: seed}));
};
