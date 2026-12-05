import type {V3} from '../../kit/space';
import {filler, lens} from '../cast63';
import {bundleTopY, paintThigh, paintThighNear, THIGH_PAL} from '../set-thigh';
import {bump, camLine, clamp01, easeOut, mix, seg, type Pic63, type ShotFn63} from '../shots63';

// EDU-EP63-SHORT B04-SH02 "threads fray" (batch E, Boss W5.2, 5 Dec 2026; BOARD-R3 shot file B04-SH02): inside the thigh, no figure.
// CAM-THIGH-PUSH (0, 0, 2.20) -> (0.15, 0.02, 1.60), f 1500, hy 960, ease in-out over local 0-105. Jolt on "ท่าที่ไม่คุ้น" (local 3-15, the
// set drops 0.06 m and back: the camera rises by the same). Five threads spring loose from the hero bundle at local 51, 58, 65, 72, 79
// ("เสียหายจิ๋ว ๆ"); the built-in cords on the bundle's top edge (`fray`) grow with them, ending at 1 for B04-SH04.
const START = lens(0, 0, 2.2, 0, 0, 1500, 960), END = lens(0.15, 0.02, 1.6, 0, 0, 1500, 960);
export const THREAD_ON = [51, 58, 65, 72, 79] as const;
/** [x, y, z] the loose end rests at (storyboard Staging), the curl's turn (+1 anticlockwise) and its length in metres. */
const THREADS: {at: V3; len: number; turn: number; lean: number}[] = [
  {at: [0.10, 0.18, 0.18], len: 0.17, turn: 1, lean: 75}, {at: [-0.05, 0.19, 0.12], len: 0.14, turn: -1, lean: 105}, {at: [0.22, 0.15, 0.16], len: 0.19, turn: 1, lean: 65},
  {at: [0.30, 0.17, 0.10], len: 0.13, turn: -1, lean: 98}, {at: [-0.18, 0.16, 0.15], len: 0.16, turn: 1, lean: 112},
];
const back = (t: number) => { const u = clamp01(t) - 1; return 1 + 2.7 * u * u * u + 1.7 * u * u; }; // ease-out with a small overshoot

export const jolt = (local: number) => seg(local, 3, 9) * (1 - seg(local, 9, 15));
export const cam = (local: number) => { const c = camLine(START, END, local, 0, 105); return {...c, y: c.y + 0.06 * jolt(local)}; };

export const shot: ShotFn63 = (local): Pic63 => {
  const c = cam(local), n = THREAD_ON.filter((t) => local >= t).length;
  return {paper: THIGH_PAL.paper, label: true, paint: (p) => {
    paintThigh(p, c, {heroR: 0.2, fray: mix(0, 1, clamp01((n + seg(local, 51, 80, easeOut)) / 6)), puff: 0, tape: 0});
    const {ink} = filler(p, c, 67000);
    const heads: number[][] = [];
    THREADS.forEach((th, k) => {
      const t0 = THREAD_ON[k];
      if (local < t0) return;
      const g = back((local - t0) / 7), wob = 1 + 0.08 * Math.sin((local - t0) * 0.7) * Math.max(0, 1 - (local - t0) / 30);
      const pts: V3[] = [];
      // a curl: rises from the bundle's top line at the thread's x, bends over by `turn` and ends in a small hook
      const base: V3 = [th.at[0], bundleTopY(0, 0.2, th.at[0]) - 0.05, th.at[2]];
      let ang = (th.lean * Math.PI) / 180;
      let q: V3 = [base[0], base[1], base[2]];
      pts.push(q);
      for (let i = 1; i <= 9; i++) { ang += th.turn * 0.32 * (i / 9) ** 1.2 * 2; q = [q[0] + Math.cos(ang) * th.len * g * wob / 9 * 1.6, q[1] + Math.sin(ang) * th.len * g * wob / 9 * 1.6, q[2]]; pts.push(q); }
      ink(10 + k * 4, pts, {color: '#6e2a20', weight: 11, curve: 0.5} as never);
      ink(11 + k * 4, pts, {color: '#f6cdb8', weight: 6.5, curve: 0.5} as never);
      heads.push([k, Math.round(g * 100) / 100]);
    });
    paintThighNear(p, c);
    return {n, jolt: Math.round(jolt(local) * 100) / 100, cam: [c.x, c.y, c.z].map((v) => Math.round(v * 1000) / 1000), threads: heads, ping: THREAD_ON.includes(local as never) ? local : undefined, bump: bump(local, 51, 3)};
  }};
};
