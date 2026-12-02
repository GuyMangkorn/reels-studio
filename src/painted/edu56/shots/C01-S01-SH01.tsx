// EDU-EP56-LONG C01-S01-SH01 [0, 39), SET02-HD, Z1, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S01-SH01.md). Boss G01,
// 30 Nov 2026. HERO, the fall line into depth: the phone in its case, screen lit with the unposted selfie, tumbles past the lens and away
// down into blue, bubbles trailing. No bubble, no figure.
// Camera: SET02-HD (1.5 m under the surface, pitch -60), sinking 0.4 m with the phone over f0-38 (eased in-out).
// Phone path (camera space: right, up, depth along the view axis): f0 0.42 m from the lens (about 45 % of the frame height, the selfie
// readable), f18 0.6 m as it rolls across the lens, then away to 6 m by f38 (geometric, so it shrinks steadily). Decision (value nearest the
// sheet): the sheet's "0.3 -> 6 m" and "largest at f18" cannot both hold on a distance that only grows; the phone is largest f0-f8 and still
// about a third of the frame at f18. A straight vertical fall from a -60 lens would leave the frame at the bottom (vanishing point y 1290,
// under the caption band), so the phone glides along the view axis (a sinking phone flutters sideways) and ends near y 650.
import {easeIO, mix, mixV, seg, type Pic56} from '../shots56';
import type {V3} from '../../kit/space';
import {camPoint, camUnit, type YCam} from '../../kit/ycam';
import {hardFill, inkLine, washAt} from '../../kit/draw';
import {circlePts, lens56, paintHalo} from '../cast56';
import {paintParticles, paintShafts, paintWater, ZONES} from '../column';
import {SET02} from '../bubble';
import {paintPhone} from '../props-top';

const Z = ZONES.Z1;
const CAM0 = SET02.HD;
const camAt = (local: number): YCam => {
  const u = seg(local, 0, 38, easeIO);
  return lens56(CAM0.x, mix(0, -0.4, u), CAM0.z, 0, CAM0.f, -60);
};
/** Camera space (r, u, d) -> world for a yaw-0 camera with pitch. */
const toWorld = (c: YCam, [r, u, d]: V3): V3 => {
  const cs = Math.cos(c.pitch ?? 0), sn = Math.sin(c.pitch ?? 0);
  const wu = cs * u + sn * d, wd = -sn * u + cs * d;
  return [c.x + r, c.y + wu, c.z - wd];
};
/** The phone in camera space at a (fractional) shot-local frame. */
const phoneCam = (t: number): V3 => {
  if (t <= 18) { const k = seg(t, 0, 18, (x) => x); return [mix(-0.12, 0.03, easeIO(k)), mix(0.045, 0.0, k), mix(0.42, 0.6, k)]; }
  const k = seg(t, 18, 38, easeIO);
  return [mix(0.03, 0.12, k), mix(0.0, -0.48, k), 0.6 * Math.pow(10, k)];
};

export const shot = (local: number): Pic56 => ({paper: Z.top, paint: (p) => {
  const c = camAt(local);
  paintWater(p, Z);
  // the deep under the lens: dark blue pooling toward the bottom of the frame (the fall line's vanishing point is under the frame, y 1290)
  for (let i = 0; i < 16; i++) { const r = 1250 - i * 62; washAt(p, 58700 + i, '#0e3a66', 13, circlePts(960, 1290, r * 1.3, r, 48), 0.02, 0.02); }
  paintShafts(p, 0.9, local / 30);
  paintParticles(p, c, Z, {n: 220, t: local / 30, box: [[-4, -9, -5], [4, 1.2, 4]], rise: 0.25});
  // bubbles trail the phone: released along its path over the last 10 frames, rising and spreading
  const P = (t: number) => toWorld(c, phoneCam(Math.max(0, t)));
  for (let i = 0; i < 16; i++) {
    const age = 1 + i * 0.7, born = P(local - age), rise = 0.012 * age;
    const v: V3 = [born[0] + Math.sin(i * 2.3) * 0.012 * age, born[1] + rise, born[2] + Math.cos(i * 1.7) * 0.012 * age];
    const q = camPoint(c, v, 0.12); if (!q) continue;
    const r = Math.max(2, camUnit(c, v) * (0.004 + 0.003 * ((i * 7) % 3)));
    washAt(p, 58800 + i * 3, '#f4ffff', 90, circlePts(q[0], q[1], r, r, 12), 0.05, 0.05);
    inkLine(p, 58801 + i * 3, circlePts(q[0], q[1], r, r, 12), {weight: Math.max(1, r * 0.18), color: '#ffffff', curve: 0, still: true});
    hardFill(p, 58802 + i * 3, '#ffffff', circlePts(q[0] - r * 0.35, q[1] - r * 0.35, r * 0.22, r * 0.22, 6));
  }
  // the phone: screen tipped to face the lens (pitch 60), tumbling (roll spins, pitch wobbles toward the back near f18)
  const at = P(local), cp = phoneCam(local), far = seg(cp[2], 1, 6, (x) => x);
  const out = paintPhone(p, c, {at, pitch: 60 + 55 * Math.sin(local * 0.16), roll: -25 + local * 13, screen: 'selfie',
    glow: 1 - 0.6 * far, tint: {to: Z.bottom, u: 0.65 * far}});
  if (out) paintHalo(p, 58900, out.centre, out.px * 0.5, '#ffffff', 40 * (1 - far), 3);
  return {phone: out ? {c: out.centre, h: out.px * 2, d: cp[2]} : null, cam: mixV([0, 0, 0], [0, -0.4, 0], seg(local, 0, 38, easeIO))};
}});
