// EDU-EP56-LONG C06-S06-SH03 [17847, 18036), SET04-C, Z6, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH03.md).
// Boss G14 (30 Nov 2026). L128 "รอบนี้ของจริงจ้ะ มือถือโจ้ จอยังติด ซองวิเศษ…": the phone close on the ooze in its magic case (teal, gold
// star), screen on, propped on a hummock as in SH01. SET04-C at the sheet's push z 2.0 -> 1.7, the lens moved onto the phone's line (yaw
// -20, x follows z) and tipped down 12 deg so the phone stays above the caption band at 0.9-1.2 m (A3: level SET04-C floor points nearer
// than 1.42 m reach the band). A soft shimmer runs over the case at f101 (cue -b, the magic case keeps its promise). The label pulse at
// f168 is the Editor's `Hud56` (A7 `LABEL_PULSES56`), not drawn here. The bag has drifted out of this frame.
import type {YCam} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {lens56} from '../cast56';
import {paintSparkle} from '../props-top';
import {FLOOR_BUBBLE} from '../set-floor';
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, r2, Z6} from './C06-S03-SH01';
import {paintFloorPhone, PHONE_AT} from './C06-S06-SH01';

const N = 189, YAW = -20, PITCH = -12;
/** SET04-C on the phone's line: lens at height 0.35, `z` the sheet's push value, x so the phone sits on the centre line. */
const camAt = (z: number): YCam => {
  const k = Math.tan((-YAW * Math.PI) / 180);
  return lens56(PHONE_AT[0] + (z - PHONE_AT[2]) * k, 0.35, z, YAW, 1300, PITCH);
};

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = camAt(mix(2.0, 1.7, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE, shimmer = seg(local, 101, 131, (x) => x);
  const lit = 1 + 0.25 * bump(local, 6, 8); // a small swell with the twinkle at f4 (cue -a)
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o, {n: 80}));
    const ph = paintFloorPhone(p, c, lit);
    if (ph) {
      log({phone: {centre: ph.centre.map(Math.round), px: Math.round(ph.px), top: Math.round(Math.min(...ph.corners.map((q) => q[1]))), bottom: Math.round(Math.max(...ph.corners.map((q) => q[1])))}});
      if (shimmer > 0 && shimmer < 1) paintSparkle(p, ph.centre, ph.px * 1.25, shimmer, 7, 61800);
    }
    floorFront(p, c, o);
    return {...L, camZ: r2(c.z), shimmer: r2(shimmer)};
  }};
};
