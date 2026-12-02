// EDU-EP56-LONG C05-S03-SH04 [12857, 13061), SET03-A, Z5, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C05-S03-SH04.md).
// Boss G11 (30 Nov 2026). L095 time-lapse on the SH03 plate, held at x 0.60 (where SH03 ends): the flesh layer (A3 `flesh`) fades f4-57
// (months), the bones stay crowded, the scavengers run fast-forward (time-lapse clock 6x), marine snow settles (A3 `snow`, plus `snowCaps`:
// pale caps on the spine and rib tops, because A3's 3 px flakes do not read at 640 px) from f20, a little by f57 and more by the end
// (years). Cast "no character": the bubble and Jo are left out of the time-lapse (years pass; the lamp light stays as the plate's light).
import {hardFill} from '../../kit/draw';
import type {Painter} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {circlePts, h01} from '../cast56';
import {SET03_A, slopeY} from '../set-slope';
import {easeIO, easeOut, mix, seg, type Pic56} from '../shots56';
import {r2, slopeA, Z5} from './C05-S03-SH03';

/** Settled snow on the bones: soft pale caps on the spine and on the rising part of each rib (A3's skeleton geometry), `amt` 0..1. */
const snowCaps = (p: Painter, c: YCam, amt: number, S = 57400) => {
  if (amt <= 0.01) return 0;
  const tops: V3[] = [];
  for (let i = 0; i < 23; i++) { const x = -7 + i * 0.5; tops.push([x, slopeY(x) + 0.35 + 0.06, 0]); }
  for (let i = 0; i < 9; i++) for (const sz of [-1, 1]) for (const u of [0.25, 0.45]) {
    const x = -3.4 + i * 0.66;
    tops.push([x - 0.55 * u * u, slopeY(x) + 0.35 + 0.75 * Math.sin(u * Math.PI * 0.85) - 0.3 * u * u + 0.05, sz * 1.25 * Math.sin(u * 1.45)]);
  }
  let n = 0;
  tops.forEach((v, i) => {
    const q = camPoint(c, v), k = Math.min(1, Math.max(0, amt * 1.6 - h01(S + i) * 0.6));
    if (!q || k <= 0) return;
    const r = camUnit(c, v) * (0.05 + 0.04 * h01(S + 100 + i)) * k;
    hardFill(p, S + i, '#e6e2d6', circlePts(q[0], q[1], r, r * 0.45, 10));
    n++;
  });
  return n;
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET03_A, x: 0.6}, tl = 3 + t * 6;
  const flesh = 1 - seg(local, 4, 57, easeIO), snow = mix(0, 0.45, seg(local, 20, 57, easeOut)) + mix(0, 0.45, seg(local, 57, 190, easeIO));
  return {paper: Z5.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    let caps = 0;
    slopeA(p, c, tl, log, {flesh, snow}, undefined, tl, (q) => { caps = snowCaps(q, c, snow); });
    return {...L, flesh: r2(flesh), snow: r2(snow), caps};
  }};
};
