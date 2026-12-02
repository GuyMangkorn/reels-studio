// EDU-EP56-LONG C04-S05-SH05 [10350, 10447), SET02-C, Z4, easy (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S05-SH05.md).
// Boss G09 (30 Nov 2026). L077: close at J-GLASS (as G08's SET02-C shots). f0 the creak (cue -a): the lamp dips for a moment (pool and
// glass dim f0-10), Jo freezes, scared, eyes up. f4-28 a thin glint runs along the upper glass (a bright streak travelling round the rim
// arc 200 -> 335 deg; never a crack: no line stays behind it). f34-42 both hands come up to his mouth (kit `poseMix` P01 -> P12), terrified
// from f42, eyes darting left-right (every 7 frames). Camera holds to f42, then pushes z 2.55 -> 2.45.
import {inkLine, washAt} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import {poseFor} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {bubbleDisc, J_GLASS, logDisc, SET02} from '../bubble';
import {clamp01, easeIO, mix, seg, type Pic56} from '../shots56';
import {JO4, r2, Z4} from './C04-S03-SH02';
import {armMove56, armRatio56, joAt, sinkBack, sinkFront} from './C04-S05-SH01';

const N = 97, AT: V3 = J_GLASS;

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.C, z: mix(2.55, 2.45, seg(local, 42, N - 1, easeIO))};
  const dip = Math.sin(Math.PI * seg(local, 0, 10, clamp01)), glint = seg(local, 4, 28, (x) => x), hands = seg(local, 34, 42);
  const dart = local >= 42 ? (Math.floor((local - 42) / 7) % 2 === 0 ? 0.85 : -0.85) : 0;
  return {paper: Z4.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    logDisc(log, sinkBack(p, c, t, 0.35, 110 - 60 * dip));
    const g = camPoint(c, AT)!, u = camUnit(c, AT), a0 = poseFor('P01', JO4, g, u, 'front'), a1 = poseFor('P12', JO4, g, u, 'front');
    // both hands snap up to the mouth, each one chain on Jo's bones with the elbows kept down (`armMove56`), ending on kit P12
    const body = {rArm: armMove56(c, AT, 'r', a0.rArm!, a1.rArm!, hands, 0, {}, false, 'down'), lArm: armMove56(c, AT, 'l', a0.lArm!, a1.lArm!, hands, 0, {}, false, 'down')};
    log({...armRatio56(c, AT, body.rArm, 'r'), ...armRatio56(c, AT, body.lArm, 'l')});
    joAt(p, c, {at: AT, pose: 'P01', face: local >= 42 ? 'terrified' : 'scared', t, faceState: {look: local >= 42 ? [dart, -0.1] : [0.1, -0.8]},
      fig: {rArm: body.rArm, lArm: body.lArm}}, 56040, log);
    sinkFront(p, c, 0.5, {sheenFrom: 196, sheenTo: 232});
    // the lamp dip: a dark veil over the whole frame for a few frames
    if (dip > 0.02) washAt(p, 59880, '#05070c', 95 * dip, [[-20, -20], [1940, -20], [1940, 1100], [-20, 1100]], 0, 0);
    // the glint: a bright streak travelling round the upper rim (just inside the edge), tapered at both ends
    if (glint > 0 && glint < 1) {
      const d = bubbleDisc(c), r = d.r * 0.985, head = mix(200, 335, glint), span = 38, fade = Math.sin(Math.PI * glint);
      const pts: Pt[] = [];
      for (let i = 0; i <= 16; i++) { const a = ((head - span + (span * i) / 16) * Math.PI) / 180; pts.push([d.x + r * Math.cos(a), d.y + r * Math.sin(a)]); }
      const band: Pt[] = [...pts.map(([x, y]): Pt => [d.x + (x - d.x) * 1.01, d.y + (y - d.y) * 1.01]), ...pts.slice().reverse().map(([x, y]): Pt => [d.x + (x - d.x) * 0.985, d.y + (y - d.y) * 0.985])];
      washAt(p, 59890, '#dff6ff', 190 * fade, band, 0.15, 0.05);
      inkLine(p, 59895, pts.slice(4), {closed: false, weight: 4, color: '#ffffff', curve: 0.3, still: true});
      L.glintHead = pts[16].map(Math.round);
    }
    return {...L, dip: r2(dip), glint: r2(glint), hands: r2(hands), dart, camZ: r2(c.z)};
  }};
};
