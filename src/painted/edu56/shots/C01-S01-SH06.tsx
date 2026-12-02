// EDU-EP56-LONG C01-S01-SH06 [360, 438), SET01-D, Z0, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S01-SH06.md). Boss G01,
// 30 Nov 2026. Insert: Jo's RIGHT thumb hovers over the post button; f28 spray crosses the screen; f58 the wet phone slides out of his
// fingers and drops out of the bottom of the frame by f70; the hand stays open and frozen.
// Hand: five fingers in three.js (`Hands3D`, hand-drawing s.4: the hand is the subject), the kit one-hand grip `hold-phone` (pov-hands.ts,
// same spec and phone frame), switched to `relaxed` (open) when the phone has left the fingers (f61). The phone is painted on the canvas
// from the same frame (teal magic case, Jo's selfie, the blue post button under the thumb), with a depth-only box in its place so the
// fingers that wrap its far edge are hidden behind it.
// Camera decision (value nearest the sheet, recorded): A2's SET01-D looks inboard at the hand from outboard, which shows the phone's back;
// the beat needs the screen and the thumb, so the insert looks over Jo's right shoulder down the screen normal (the sea and the rail below),
// with the board's push 0.50 -> 0.42 m (f0-50, in-out), then holds as the phone exits.
// Hand line: JO RIGHT hand, hold-phone grip (then relaxed), thumb over the screen, fingers wrap the far edge (see the QA thumb check).
import {bump, easeIO, mix, seg, type Pic56, type Vec56} from '../shots56';
import type {Pt} from '../../kit/painter';
import {add3, scale3, sub3, type V3} from '../../kit/space';
import {hardFill, inkLine, washAt} from '../../kit/draw';
import {handFacing} from '../../kit/hand-gestures';
import {norm3, specHand, toneFromSkin, type Sk} from '../../kit/hand-place';
import {frameOf, type Frame3} from '../../kit/hand-props';
import {macroSkeleton, type HandMacro} from '../../kit/hands';
import {povElbow} from '../../kit/pov-hands';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {circlePts, h01, jo, lens56, paintRamp, W56} from '../cast56';
import {PHONE56} from '../props-top';
import {SEA56} from '../set-boat';

const TONE = toneFromSkin(jo().head.skin, '#c8302c');
const HOLD = {side: 'right' as const, size: 1.45, forward: [-1, 0.25, -0.45] as V3, back: [0, -1, -0.25] as V3, wrist: [0.13, 1.12, -0.3] as V3, tone: TONE, base: 4600};
const hand = (open: boolean): HandMacro => specHand({...HOLD, gesture: open ? 'relaxed' : 'hold-phone'});
const GRIP = hand(false);
const at = (sk: Sk, x: number, y: number, z: number): V3 => add3(add3(add3(sk.palmCentre, scale3(sk.toThumb, x)), scale3(sk.normal, y)), scale3(sk.forward, z));
/** The phone frame of the kit `hold-phone` (pov-hands.ts): long axis across the palm, screen on +z. */
const PHONE0: Frame3 = (() => {
  const sk = macroSkeleton(GRIP), face = norm3(scale3(sk.normal, -1)), o = add3(add3(at(sk, -0.004, 0, 0.02), scale3(face, 0.017)), scale3(sk.forward, 0.024));
  const f0 = frameOf(o, sub3(sk.fingers.index.joints[0], sk.fingers.little.joints[0]), face);
  return {...f0, o: add3(add3(o, scale3(f0.x, 0.024)), scale3(f0.y, 0.052))};
})();
const HW = 0.0375, HL = 0.075, TH = 0.008;
/** The camera: over the right shoulder, along the screen normal tipped toward the eye, `dist` m from the phone centre. */
const camOf = (dist: number): YCam => {
  const toEye = norm3(add3(scale3(PHONE0.z, 1), [0, 0.35, 0.25])), e = add3(PHONE0.o, scale3(toEye, dist)), f = scale3(toEye, -1);
  return lens56(e[0], e[1], e[2], (Math.atan2(f[0], -f[2]) * 180) / Math.PI, 1300, (Math.asin(f[1]) * 180) / Math.PI);
};
/** The phone frame at a shot-local frame: held until f58, then it slides out (along its long axis, toward the little finger) and falls. */
const phoneAt = (local: number): Frame3 => {
  const t = Math.max(0, local - 58) / 30, slide = Math.min(0.06, 0.6 * t * t + 0.02 * t), drop = 4.9 * t * t;
  if (t <= 0) return PHONE0;
  const o = add3(add3(PHONE0.o, scale3(PHONE0.y, -slide)), [0, -drop, 0.4 * t]);
  const tip = Math.min(1, t * 4) * 0.6, y = norm3(add3(PHONE0.y, scale3(PHONE0.z, tip))), z = norm3(sub3(PHONE0.z, scale3(PHONE0.y, tip)));
  return frameOf(o, y, z);
};
const Q = (f: Frame3, a: number, b: number, c = 0): V3 => add3(add3(add3(f.o, scale3(f.x, a)), scale3(f.y, b)), scale3(f.z, c));

export const shot = (local: number): Pic56 => {
  const c = camOf(mix(0.5, 0.42, seg(local, 0, 50, easeIO)));
  const open = local >= 61, h = open ? hand(true) : GRIP, ph = phoneAt(local), sk = macroSkeleton(h);
  const thumbTip = sk.fingers.thumb.joints[3];
  // the post button sits under the thumb tip (its foot on the screen plane), clamped inside the screen's lower half
  const rel = sub3(thumbTip, PHONE0.o), bu = Math.max(-HW * 0.6, Math.min(HW * 0.6, rel[0] * PHONE0.x[0] + rel[1] * PHONE0.x[1] + rel[2] * PHONE0.x[2]));
  const bv = Math.max(-HL * 0.85, Math.min(HL * 0.85, rel[0] * PHONE0.y[0] + rel[1] * PHONE0.y[1] + rel[2] * PHONE0.y[2]));
  const vec: Vec56[] = [];
  // spray f24-36: droplets streak across the frame right -> left, a mist flash at f28
  const sp = seg(local, 22, 38, (x) => x);
  if (sp > 0 && sp < 1) for (let i = 0; i < 34; i++) {
    const x0 = W56 + 200 - (sp * 2600) * (0.7 + 0.6 * h01(4700 + i)) + h01(4740 + i) * 600, y0 = 80 + h01(4780 + i) * 900 + sp * 220, r = 4 + h01(4820 + i) * 9;
    vec.push({pts: circlePts(x0, y0, r, r * 0.8, 10), fill: '#eaf6ff', stroke: '#7fb0d0', w: 1.2});
    vec.push({pts: [[x0 + r, y0], [x0 + r + 40 + r * 4, y0 - 8]], stroke: '#eaf6ffaa', w: r * 0.6, closed: false});
  }
  const log: Record<string, unknown> = {};
  return {paper: SEA56.near, vec, log,
    hands3d: {cam: c, arms: [{hand: h, elbow: povElbow(h), sleeve: '#c8302c'}],
      occluders: local < 76 ? [{frame: ph, half: [HW + 0.004, HL + 0.004, TH / 2 + 0.002]}] : []},
    paint: (p) => {
      // below the phone: the sea (glitter) and the rail top running across the lower frame
      paintRamp(p, 58000, SEA56.far, SEA56.near, undefined, 10);
      for (let i = 0; i < 40; i++) { const x = h01(58100 + i) * W56, y = h01(58150 + i) * 1080, w = 20 + h01(58200 + i) * 70;
        hardFill(p, 58100 + i, i % 3 ? SEA56.glit : '#fff4d4', [[x - w / 2, y], [x, y - 3], [x + w / 2, y], [x, y + 3]]); }
      const r0 = camPoint(c, [-1.2, 1.0, -0.35], 0.05), r1 = camPoint(c, [1.4, 1.0, -0.35], 0.05);
      if (r0 && r1) { const w = Math.max(18, camUnit(c, [0.1, 1, -0.35]) * 0.05);
        hardFill(p, 58300, '#f2f2ee', [[r0[0], r0[1] - w / 2], [r1[0], r1[1] - w / 2], [r1[0], r1[1] + w / 2], [r0[0], r0[1] + w / 2]]);
        inkLine(p, 58301, [[r0[0], r0[1] + w / 2], [r1[0], r1[1] + w / 2]], {closed: false, weight: 3, color: '#8a9aa8', curve: 0, still: true}); }
      // the phone from its frame: case back rim, case, black face, the selfie screen and the post button
      const F = (a: number, b: number, z = 0) => camPoint(c, Q(ph, a, b, z), 0.03);
      const quad = (a: number, b: number, z: number): Pt[] | null => { const q = [F(-a, -b, z), F(a, -b, z), F(a, b, z), F(-a, b, z)]; return q.every(Boolean) ? q as Pt[] : null; };
      const back = quad(HW + 0.004, HL + 0.004, -TH), front = quad(HW + 0.004, HL + 0.004, 0), face = quad(HW - 0.002, HL - 0.006, 0.0005);
      if (back && front && face) {
        hardFill(p, 58400, PHONE56.caseDark, back); hardFill(p, 58401, PHONE56.case, front);
        inkLine(p, 58402, front, {weight: 2.5, color: '#0a2a2a', curve: 0.1, still: true});
        hardFill(p, 58403, '#8ec3e6', face);
        const S = (u0: number, v0: number, u1: number, v1: number) => [F(u0, v0, 0.001), F(u1, v0, 0.001), F(u1, v1, 0.001), F(u0, v1, 0.001)] as Pt[];
        hardFill(p, 58404, '#2f6f9c', S(-HW + 0.002, -0.01, HW - 0.002, 0.03));
        hardFill(p, 58405, '#c8302c', S(-0.022, -0.045, 0.022, -0.012));
        const fc = F(0, 0.0, 0.001)!, fr = camUnit(c, ph.o) * 0.013;
        hardFill(p, 58406, '#9a6a44', circlePts(fc[0], fc[1], fr, fr, 16));
        hardFill(p, 58407, '#3a2a20', circlePts(fc[0], fc[1] - fr * 0.6, fr * 1.05, fr * 0.55, 12));
        if (local < 58) { // the post button: a blue pill with a white arrow, glowing under the hovering thumb
          const b = F(bu, bv, 0.0012)!, bw = camUnit(c, ph.o) * 0.016, glow = 0.6 + 0.4 * Math.sin(local * 0.4);
          washAt(p, 58410, '#7fc0ff', 120 * glow, circlePts(b[0], b[1], bw * 1.9, bw * 1.2, 20), 0.05, 0.05);
          hardFill(p, 58411, '#2f7fe8', circlePts(b[0], b[1], bw * 1.4, bw * 0.75, 20));
          inkLine(p, 58412, [[b[0] - bw * 0.5, b[1] + bw * 0.2], [b[0], b[1] - bw * 0.35], [b[0] + bw * 0.5, b[1] + bw * 0.2]], {closed: false, weight: Math.max(2, bw * 0.18), color: '#ffffff', curve: 0, still: true});
        }
        // wet after the spray: beads on the screen and case
        const wet = seg(local, 28, 34);
        for (let i = 0; i < 12 * wet; i++) { const d = F((h01(58500 + i) - 0.5) * 2 * HW, (h01(58520 + i) - 0.5) * 2 * HL, 0.0015)!, r = 3 + h01(58540 + i) * 6;
          washAt(p, 58500 + i, '#ffffff', 150, circlePts(d[0], d[1], r, r, 8), 0, 0); }
      }
      Object.assign(log, {thumb: camPoint(c, thumbTip)?.map(Math.round), button: [Math.round(bu * 1000), Math.round(bv * 1000)], facing: handFacing(c, h),
        phone: camPoint(c, ph.o, 0.03)?.map(Math.round), spray: Math.round(bump(local, 28, 6) * 100)});
      return log;
    }};
};
