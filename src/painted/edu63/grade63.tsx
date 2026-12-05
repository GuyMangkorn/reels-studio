import type {Pt} from '../kit/painter';
import type {Pic63} from './shots63';

// EDU-EP63-SHORT replay grade (Boss W5.2 batch H1, 5 Dec 2026; EDU-EP63-BRIEF-R1 "Replay grade (B04-SH01, SH03): cooler and about 30 % desaturated,
// a faint cream edge wash; the blob and the magnifier bubble at full colour. Picture-stage grade owned by the shot module").
// Wired once in `frame63.tsx` for every shot: a shot asks for it with `Pic63.grade: 'replay'` and may cut full-colour holes with `gradeKeep`
// (type `GradedPic63` below; the blob outline in B04-SH01, the bubble circle in B04-SH03). The grade is three overlay layers over the painted
// picture (canvas, vector marks, 3D hands) and under the grain, the chrome and Editor's captions; each layer is clipped by one even-odd path
// (the frame minus the keep holes), so the holes keep the paint's own colours exactly:
//   1. desaturate: a mid-grey layer in `mix-blend-mode: saturation` at 30 % opacity (= 30 % toward the luminance-preserving grey);
//   2. cool: a `multiply` layer #eef3ff (gains R 0.933 / G 0.953 / B 1.00, the EDU-EP62 replay balance without its blue lift);
//   3. cream edge wash: a radial gradient #f3e6c8 from 0 at 62 % of the half-diagonal to 22 % at the corners.
// CSS blend layers rather than an SVG filter so a keep hole needs no second copy of the picture (one BrushCanvas per page).
// Input prop {"grade": false} drops the grade (QA); {"grade": "replay"} forces it on any shot and {"gradeKeep": [Keep63...]} replaces the keep
// holes (QA of the grade itself; proof: B01-SH01 f0 with a circle hole, H1 build notes).

/** A full-colour hole in the grade, picture px: a circle or a closed polygon. */
export type Keep63 = {kind: 'circle'; cx: number; cy: number; r: number} | {kind: 'poly'; pts: Pt[]};
/** A `Pic63` that cuts full-colour holes in its grade. Shot files return this type; `ShotFn63` accepts it. */
export type GradedPic63 = Pic63 & {gradeKeep?: Keep63[]};

const W = 1080, H = 1920, HALF_DIAG = Math.hypot(W / 2, H / 2);
const f1 = (n: number) => Math.round(n * 10) / 10;
const holePath = (k: Keep63) => k.kind === 'circle'
  ? `M${f1(k.cx - k.r)} ${f1(k.cy)}a${f1(k.r)} ${f1(k.r)} 0 1 0 ${f1(2 * k.r)} 0a${f1(k.r)} ${f1(k.r)} 0 1 0 ${f1(-2 * k.r)} 0Z`
  : k.pts.length > 2 ? `M${k.pts.map(([x, y]) => `${f1(x)} ${f1(y)}`).join('L')}Z` : '';
/** CSS clip-path of the frame minus the keep holes (even-odd). */
export const gradeClip = (keep: Keep63[] = []) => keep.length ? `path(evenodd, "M0 0H${W}V${H}H0Z${keep.map(holePath).join('')}")` : undefined;

export const REPLAY = {desat: 0.3, cool: '#eef3ff', edge: '#f3e6c8', edgeFrom: 0.62, edgeAlpha: 0.22};

/** The replay grade over the painted picture; no grade = nothing. */
export const Grade63 = ({grade, keep}: {grade?: 'replay'; keep?: Keep63[]}) => {
  if (grade !== 'replay') return null;
  const clipPath = gradeClip(keep), base = {position: 'absolute' as const, left: 0, top: 0, width: W, height: H, clipPath};
  const [er, eg, eb] = [1, 3, 5].map((i) => parseInt(REPLAY.edge.slice(i, i + 2), 16));
  return <>
    <div style={{...base, background: '#808080', mixBlendMode: 'saturation', opacity: REPLAY.desat}} />
    <div style={{...base, background: REPLAY.cool, mixBlendMode: 'multiply'}} />
    <div style={{...base, background: `radial-gradient(circle at ${W / 2}px ${H / 2}px, rgba(${er},${eg},${eb},0) ${Math.round(REPLAY.edgeFrom * HALF_DIAG)}px, rgba(${er},${eg},${eb},${REPLAY.edgeAlpha}) ${Math.round(HALF_DIAG)}px)`}} />
  </>;
};
