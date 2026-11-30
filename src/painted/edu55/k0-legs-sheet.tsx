// EDU-EP55-SHORT K0 kit proof (Boss, 30 Nov 2026; EDU-EP55-BRIEF-R1 "Smallest spike", dependency D1): `new: knock-knees bounce`,
// `new: cross-leg stand` and `new: waddle` on `man-spiky + office-shirt` (BANK) in the painted 3D camera, front (0 deg) and
// three-quarter front (46 deg, facing screen left as LF-PORCH). Standalone entry, not a deliverable; one figure per 1080x1920 still so a
// 270 px tile is a phone-size read. Stands for every porch and hall shot (B01-SH01..B02, B05-SH01.., B06); no specific shot frame.
// Render and tile: sh scripts/edu-series/ep55/short/render-k0.sh <version>  -> out/qa/edu55/k0/<version>/K0_<cell>_<view>.png + sheet-k0.png
import {createElement, useCallback, useMemo} from 'react';
import {AbsoluteFill, Composition, registerRoot, useCurrentFrame} from 'remotion';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {inkLine} from '../kit/draw';
import {paintFigureAt, viewAtCam} from '../kit/figure-at';
import type {FigPose} from '../kit/cast';
import type {MotionCtx} from '../kit/motions';
import {makePainter} from '../kit/painter';
import {camPoint, type YCam} from '../kit/ycam';
import {BANK, bankLanyard} from './cast55';
import {CROSS_LEG, KNOCK_KNEES, peeBounce, waddle, WADDLE_CADENCE, WADDLE_SPEED} from './pee-dance';

const PAPER = '#efe8dc';
const R = 3.5, F = 2600, EYE = 0.9;
const WT = 2 / WADDLE_CADENCE;
type Cell = {name: string; label: string; t: number; fig: (t: number) => Partial<FigPose>; walk?: boolean};
const CTX: MotionCtx = {view: 'front', k: 1, seed: 1};
const bounce = peeBounce();
const CELLS: Cell[] = [
  {name: 'rest', label: 'knock-knees rest', t: 0, fig: () => ({knock: KNOCK_KNEES})},
  ...[0, 1 / 6, 0.5].map((t, i): Cell => ({name: `bounce-${['mid', 'Rheel', 'Lheel'][i]}`, label: `knock-knees bounce 3 Hz, t ${t.toFixed(3)} s (${['both down', 'R heel up', 'L heel up'][i]})`, t, fig: (tt) => bounce(tt, CTX).body as Partial<FigPose>})),
  {name: 'cross', label: 'cross-leg stand (R over L)', t: 0, fig: () => ({knock: CROSS_LEG})},
  ...[0, 0.25, 0.5, 0.75].map((u): Cell => ({name: `waddle-${Math.round(u * 100)}`, label: `waddle, t ${(u * WT).toFixed(3)} s (cycle ${u})`, t: u * WT, walk: true, fig: (tt) => waddle(tt, CTX).body as Partial<FigPose>})),
];
const VIEWS = [{name: 'front', az: 0}, {name: '3q46', az: 46}];
export const K0_FRAMES = CELLS.map((c, i) => VIEWS.map((v, j) => ({frame: i * VIEWS.length + j, file: `K0_${c.name}_${v.name}.png`}))).flat();

const cam = (azDeg: number): YCam => {
  const az = (azDeg * Math.PI) / 180;
  return {x: R * Math.sin(az), y: EYE, z: R * Math.cos(az), yaw: -az, pitch: 0, f: F, hy: 1010, near: 0.05};
};

const Sheet = () => {
  const f = useCurrentFrame();
  const cell = CELLS[Math.floor(f / VIEWS.length) % CELLS.length], view = VIEWS[f % VIEWS.length];
  const c = cam(view.az);
  const az = cell.walk ? WADDLE_SPEED * cell.t : 0;
  const at = useMemo((): [number, number, number] => [0, 0, az], [az]);
  const vf = viewAtCam(c, {at, facing: [0, 1]});
  const paint = useCallback(({brush}: PaintContext) => {
    const p = makePainter(brush, {t: cell.t, frame: f, fade: PAPER});
    // floor grid 0.3 m (judges contact and the planted feet of the waddle)
    for (let k = -4; k <= 4; k++) {
      const a = camPoint(c, [k * 0.3, 0, -1.2], 0.05), b = camPoint(c, [k * 0.3, 0, 1.5], 0.05);
      if (a && b) inkLine(p, 900 + k, [a, b], {closed: false, weight: 1, color: '#c9bba3', curve: 0});
      const d = camPoint(c, [-1.2, 0, k * 0.3], 0.05), e = camPoint(c, [1.2, 0, k * 0.3], 0.05);
      if (d && e) inkLine(p, 950 + k, [d, e], {closed: false, weight: 1, color: '#c9bba3', curve: 0});
    }
    paintFigureAt(p, c, BANK, {at, facing: [0, 1], pose: 'P01', face: 'scared', t: cell.t + 0.3, seed: 55500, shadow: {op: 70},
      fig: {rise: 0.02, ...cell.fig(cell.t)}, held: (q, an, u) => bankLanyard(q, an, u)});
  }, [f, cell, c, at]);
  return (
    <AbsoluteFill style={{background: PAPER}}>
      <BrushCanvas paint={paint} paper={PAPER} />
      <div style={{position: 'absolute', left: 30, top: 30, right: 30, fontFamily: 'sans-serif', fontSize: 34, color: '#3b3226', lineHeight: 1.3}}>
        EDU-EP55 K0 · BANK man-spiky + office-shirt<br />
        {cell.label}<br />
        {view.name === 'front' ? 'front 0°' : `three-quarter ${Math.abs(view.az)}° (${vf.quarter ?? vf.view})`} · kit FigPose.knock
      </div>
    </AbsoluteFill>
  );
};

registerRoot(() => createElement(Composition, {id: 'EDU55-K0', component: Sheet, width: 1080, height: 1920, fps: 30, durationInFrames: K0_FRAMES.length}));
