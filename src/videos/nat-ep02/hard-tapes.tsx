import {useCurrentFrame} from 'remotion';
import {EASE, stickerLand} from '../../photo/kit/camera';
const clamp01 = (u: number) => Math.min(1, Math.max(0, u));

/**
 * NAT-EP02 tapes and the curved arrow (Boss W5.2, scene sheets B03-SH01/SH02, B06-SH02..SH04). Geometry is pure and exported so a test can
 * check the ratio rule; drawing is a function of the shot-local frame. `unit` = PNG px per stage px when drawn in a view's PNG space
 * (1 on the stage), so thickness stays the sheet's stage px whatever the view scale.
 */
export type Pt = {x: number; y: number};

// ------------------------------------------------------------------ polyline helpers
export const cumulative = (p: readonly Pt[]) => p.reduce<number[]>((a, pt, i) => [...a, i === 0 ? 0 : a[i - 1] + Math.hypot(pt.x - p[i - 1].x, pt.y - p[i - 1].y)], []);
export const polyLength = (p: readonly Pt[]) => cumulative(p).at(-1) ?? 0;
/** Point and unit tangent at path length `len` (clamped). */
export const pointAtLen = (p: readonly Pt[], len: number) => {
  const c = cumulative(p), L = c.at(-1) ?? 0, d = Math.min(L, Math.max(0, len));
  let i = 1;
  while (i < p.length - 1 && c[i] < d) i++;
  const seg = Math.max(1e-6, c[i] - c[i - 1]), u = (d - c[i - 1]) / seg;
  const tx = (p[i].x - p[i - 1].x) / seg, ty = (p[i].y - p[i - 1].y) / seg;
  return {x: p[i - 1].x + (p[i].x - p[i - 1].x) * u, y: p[i - 1].y + (p[i].y - p[i - 1].y) * u, tx, ty};
};
/** The polyline up to path length `len`. */
export const partialPoly = (p: readonly Pt[], len: number): Pt[] => {
  const c = cumulative(p), out: Pt[] = [p[0]];
  for (let i = 1; i < p.length; i++) {
    if (c[i] <= len) out.push(p[i]);
    else { out.push(pointAtLen(p, len)); break; }
  }
  return out;
};
const pathD = (p: readonly Pt[]) => p.map((q, i) => `${i ? 'L' : 'M'} ${q.x.toFixed(2)} ${q.y.toFixed(2)}`).join(' ');

// ------------------------------------------------------------------ digit tab (die-cut)
/** Die-cut digit tab centred at `p`, landing at shot-local `at` (scale 0 -> 1.15 -> 1.00, rotation -14 -> rot). */
export const DigitTab = ({p, text, at, rot = 0, unit = 1}: {p: Pt; text: string; at: number; rot?: number; unit?: number}) => {
  const l = useCurrentFrame(), st = stickerLand(l, at, rot);
  if (st.scale <= 0) return null;
  const w = 84 * unit, h = 92 * unit, sw = 10 * unit;
  return <g transform={`translate(${p.x} ${p.y}) rotate(${st.rot}) scale(${st.scale})`} style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))'}}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={26 * unit} fill="#ffd23f" stroke="#fff" strokeWidth={sw}/>
    <text x={0} y={h * 0.2} textAnchor="middle" fontFamily="Noto Sans Thai" fontWeight={800} fontSize={72 * unit} fill="#2b1a12" lang="th">{text}</text>
  </g>;
};

// ------------------------------------------------------------------ yellow body tape
/**
 * Yellow body tape from `a` toward `b` (PNG px of the view), drawn by `draw` 0..1 from `a`; black ticks every `D1/10` where `D1 = |ab|` is the
 * "1 m" (nose to rump on the cutout). Render inside an svg in the view's PNG space (PhotoAnimal children).
 */
export const BodyTape = ({a, b, draw, unit, thick = 44}: {a: Pt; b: Pt; draw: number; unit: number; thick?: number}) => {
  const D1 = Math.hypot(b.x - a.x, b.y - a.y), tx = (b.x - a.x) / D1, ty = (b.y - a.y) / D1;
  const len = D1 * clamp01(draw), n = Math.floor(len / (D1 / 10) + 1e-6);
  if (len < 1) return null;
  const e = {x: a.x + tx * len, y: a.y + ty * len}, T = thick * unit;
  return <g style={{filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.4))'}}>
    <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke="#b8890a" strokeWidth={T + 6 * unit}/>
    <line x1={a.x} y1={a.y} x2={e.x} y2={e.y} stroke="#ffd23f" strokeWidth={T}/>
    {Array.from({length: n + 1}, (_, i) => {
      const q = {x: a.x + tx * i * D1 / 10, y: a.y + ty * i * D1 / 10}, h = T * (i % 5 === 0 ? 0.42 : 0.28);
      return <line key={i} x1={q.x - ty * h} y1={q.y + tx * h} x2={q.x + ty * h} y2={q.y - tx * h} stroke="#111" strokeWidth={3.5 * unit} strokeLinecap="round"/>;
    })}
  </g>;
};

// ------------------------------------------------------------------ pink gut tape (switchbacks)
/** Rows of the switchback polyline (stage px): row 0 runs right from the belly point to `xR`, then rows alternate xR <-> xL stacking upward by `pitch`. */
export const gutTapePoly = (rows = 7, o: {x0?: number; y0?: number; xL?: number; xR?: number; pitch?: number} = {}): Pt[] => {
  const {x0 = 440, y0 = 1330, xL = 400, xR = 1160, pitch = 58} = o;
  const pts: Pt[] = [{x: x0, y: y0}, {x: xR, y: y0}];
  for (let r = 1; r < rows; r++) {
    const y = y0 - pitch * r, x = r % 2 === 1 ? xL : xR;
    pts.push({x: pts[pts.length - 1].x, y}, {x, y});
  }
  return pts;
};

/** Head position along the path in units of D1 (B03-SH02): 0 -> 6 over l2-l59 easeOutCubic, 6 -> 9 over l59-l77 easeOutQuad, then held. */
export const gutHeadUnits = (l: number) => l < 59 ? 6 * EASE.easeOutCubic(clamp01((l - 2) / 57)) : 6 + 3 * EASE.easeOutQuad(clamp01((l - 59) / 18));

export const GutTape = ({poly, D1, head, l, tabAt = 77}: {poly: readonly Pt[]; D1: number; head: number; l: number; tabAt?: number}) => {
  const len = head * D1, T = 44, tickEvery = D1 / 10;
  if (len < 1) return null;
  const part = partialPoly(poly, len), n = Math.floor(len / tickEvery + 1e-6);
  // Tab at the head: jolts 8 px back on the snap frame, damped over 5 frames.
  const t = l - tabAt, jolt = t >= 0 ? -8 * Math.exp(-t * 0.7) * Math.cos(t * 1.2) : 0;
  const h = pointAtLen(poly, len + jolt);
  return <g style={{filter: 'drop-shadow(0 5px 8px rgba(0,0,0,0.4))'}}>
    <path d={pathD(part)} fill="none" stroke="#b97d70" strokeWidth={T + 6} strokeLinejoin="round"/>
    <path d={pathD(part)} fill="none" stroke="#f0b7ad" strokeWidth={T} strokeLinejoin="round"/>
    {Array.from({length: n + 1}, (_, i) => {
      const q = pointAtLen(poly, i * tickEvery), hh = T * (i % 10 === 0 ? 0.42 : 0.28);
      return <line key={i} x1={q.x - q.ty * hh} y1={q.y + q.tx * hh} x2={q.x + q.ty * hh} y2={q.y - q.tx * hh} stroke="#8a4b45" strokeWidth={3.5} strokeLinecap="round"/>;
    })}
    <g transform={`translate(${h.x} ${h.y}) rotate(${(Math.atan2(h.ty, h.tx) * 180) / Math.PI})`}><rect x={-4} y={-T * 0.62} width={16} height={T * 1.24} rx={4} fill="#8a4b45"/></g>
  </g>;
};

// ------------------------------------------------------------------ curved arrow
/**
 * Curved yellow arrow (white 10 px border, shaft 26, head 60 stage px) on a quadratic p0 -> c -> p1. `draw` 0..1 draws the shaft by length;
 * `head` is the head's scale (0 = hidden; the caller drives the sticker Land). Points are in the drawing space (stage px or a view's PNG px), `unit` converts sizes.
 */
export const quadPoints = (p0: Pt, c: Pt, p1: Pt, n = 28): Pt[] => Array.from({length: n + 1}, (_, i) => {
  const t = i / n;
  return {x: (1 - t) ** 2 * p0.x + 2 * t * (1 - t) * c.x + t * t * p1.x, y: (1 - t) ** 2 * p0.y + 2 * t * (1 - t) * c.y + t * t * p1.y};
});
export const CurvedArrow = ({p0, c, p1, draw, head, unit = 1, size = 1}: {p0: Pt; c: Pt; p1: Pt; draw: number; head: number; unit?: number; size?: number}) => {
  const poly = quadPoints(p0, c, p1), L = polyLength(poly), H = 60 * unit * size, shaft = 26 * unit * size, bw = 10 * unit * size;
  // The shaft stops under the head (half the head length before p1).
  const len = clamp01(draw) * L, part = len > 1 ? partialPoly(poly, Math.min(len, L - H * 0.45)) : null;
  const e = pointAtLen(poly, L);
  const ang = (Math.atan2(e.ty, e.tx) * 180) / Math.PI;
  return <g style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.45))'}}>
    {part ? <path d={pathD(part)} fill="none" stroke="#fff" strokeWidth={shaft + 2 * bw} strokeLinecap="round" strokeLinejoin="round"/> : null}
    {part ? <path d={pathD(part)} fill="none" stroke="#ffd23f" strokeWidth={shaft} strokeLinecap="round" strokeLinejoin="round"/> : null}
    {head > 0 ? <g transform={`translate(${e.x} ${e.y}) rotate(${ang}) scale(${head})`}>
      <path d={`M 0 0 L ${-H} ${-H * 0.58} L ${-H} ${H * 0.58} Z`} fill="#ffd23f" stroke="#fff" strokeWidth={bw} strokeLinejoin="round"/>
    </g> : null}
  </g>;
};
