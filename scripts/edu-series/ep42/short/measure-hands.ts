// EDU-EP42 fix batch 3 (Boss, 2026-11-24): screen size of the 3D hands of an EDU42 plate, through the shot's own Overlay camera.
// Prints per frame and hand: `handFacing` (shows, thumb screen side), bbox w x h, palm width (index base -> little base), length (wrist -> middle tip), all 1080x1920 px;
// forearm elbow -> wrist in metres (constant = attached, no stretch).
//   npx tsx scripts/edu-series/ep42/short/measure-hands.ts B05-SH04:40,60,136 B06-SH03:0,156
import type {ReactElement} from 'react';
import {handFacing} from '../../../../src/painted/kit/hand-gestures';
import {macroSkeleton, type HandMacro} from '../../../../src/painted/kit/hands';
import {camPoint, type YCam} from '../../../../src/painted/kit/ycam';
import type {Pt} from '../../../../src/painted/kit/painter';
import {MEASURE} from '../../../../src/painted/edu42/measure';
import {edu42Shots} from '../../../../src/painted/shots/edu42';

const r = (n: number) => Math.round(n);
for (const a of process.argv.slice(2)) {
  const [id, fs] = a.split(':'), shot = edu42Shots.find((s) => s.id === `EDU42-${id}`) as unknown as {Overlay?: (o: {tl: number}) => ReactElement | null};
  if (!shot?.Overlay) throw new Error(`no overlay plate EDU42-${id}`);
  for (const f of (fs ?? '0').split(',').map(Number)) {
    const el = shot.Overlay({tl: f / 30}), pr = el?.props as {cam: YCam; arms: {hand: HandMacro; elbow: [number, number, number]}[]} | undefined;
    if (!pr) { console.log(id, `L${f}`, 'no hand'); continue; }
    pr.arms.forEach(({hand, elbow}) => {
      const sk = macroSkeleton(hand), P = (v: [number, number, number]) => camPoint(pr.cam, v) as Pt;
      const pts = [sk.wrist, ...Object.values(sk.fingers).flatMap((c) => c.joints)].map(P);
      const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
      const d = (u: Pt, v: Pt) => Math.hypot(u[0] - v[0], u[1] - v[1]);
      const palm = d(P(sk.fingers.index.joints[0]), P(sk.fingers.little.joints[0])), len = d(P(sk.wrist), P(sk.fingers.middle.joints[3]));
      console.log(id, `L${f}`, hand.side > 0 ? 'R' : 'L', `size ${hand.size?.toFixed(3)}`, `bbox ${r(Math.max(...xs) - Math.min(...xs))}x${r(Math.max(...ys) - Math.min(...ys))}`, `x ${r(Math.min(...xs))}-${r(Math.max(...xs))}`, `y ${r(Math.min(...ys))}-${r(Math.max(...ys))}`, `palm ${r(palm)}`, `len ${r(len)}`, `forearm ${Math.hypot(...elbow.map((e, i) => e - hand.wrist[i])).toFixed(3)} m`, `facing ${JSON.stringify(handFacing(pr.cam, hand))}`);
    });
  }
}
for (const [k, v] of Object.entries(MEASURE)) if (!k.startsWith('LF-')) console.log(k, JSON.stringify(v));
