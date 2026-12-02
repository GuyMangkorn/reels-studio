// EDU-EP56-LONG C06-S06-SH04 [18036, 18103), SET04-B, Z6, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C06-S06-SH04.md).
// Boss G14 (30 Nov 2026). L129 "รอดแล้ว! โพสต์เลย!": f0-1 Jo kneels turned away, arms crossed, eyes shut (SH02's pose); f2 a three-quarter
// smear, f3 he has spun to face the front left (profile, head turned to the lens), eyes open (surprised), and his arms open from P03
// toward P10 by f12 (the sheet's 'front' is a profile with the head to the lens: see the view note below). The phone (A2 magic case, lit) flies up
// from the ooze at the front left (`PHONE_AT`, below the frame here), meets the front glass at f12 with a bloop (VD56-13; F29: a soft
// broken-arc ripple on the glass that is gone by f24, cue -a), passes through and lands in his hands by f15; f15-20 he hugs it to his chest (kit P10 on the kneel
// body), laughing, a small bounce. Push z 3.40 -> 3.20 (in-out, f0-66).
// Hands: rig mittens. The sheet names `Hands3D` for both; the hands are 3.0 m from the lens (hand-drawing s.4: mitten beyond 1.5 m),
// so they stay mittens (change request to Film, as A1's C02-S02-SH02 note). Hand line: JO RIGHT hand, mitten on the phone, shows back;
// JO LEFT hand, mitten over the right, shows back (kit P10).
import {hardFill, inkLine, washAt} from '../../kit/draw';
import type {Pt} from '../../kit/painter';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {logDisc} from '../bubble';
import {circlePts} from '../cast56';
import {paintBagAt} from '../props-floor';
import {PHONE56, paintPhone} from '../props-top';
import {FLOOR_BUBBLE} from '../set-floor';
import {easeIn, easeIO, easeOut, mix, mixP, seg, type Pic56} from '../shots56';
import {floorBack, floorFront, r2, Z6} from './C06-S03-SH01';
import {floorB} from './C06-S03-SH03';
import {PHONE_AT} from './C06-S06-SH01';
import {BAG_B, kneelPose, paintJo} from './C06-S06-SH02';

const N = 67, JO_AT: V3 = [-0.1, 0.3, 0.2];
/** Where the phone meets the front glass: on the sphere (R 1.2) between the phone and Jo's chest, toward the lens. */
const GLASS_HIT: V3 = (() => { const d: V3 = [-0.45, -0.3, 0.84], n = Math.hypot(...d), R = 1.2;
  return [FLOOR_BUBBLE[0] + (R * d[0]) / n, FLOOR_BUBBLE[1] + (R * d[1]) / n, FLOOR_BUBBLE[2] + (R * d[2]) / n]; })();

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = floorB(mix(3.4, 3.2, easeIO(local / (N - 1)))), o = FLOOR_BUBBLE;
  const turned = local < 2, open = seg(local, 3, 12), hug = seg(local, 15, 20), bounce = local >= 15 ? Math.max(0, Math.sin((local - 15) * 0.55)) * 0.012 * (1 - seg(local, 40, 66)) : 0;
  const fly = seg(local, 3, 12, easeIn), inside = seg(local, 12, 15, easeOut), inHands = local >= 15, ripple = seg(local, 11, 24, (x) => x);
  return {paper: Z6.bottom, paint: (p) => {
    const L: Record<string, unknown> = {}, log = (q: object) => Object.assign(L, q);
    logDisc(log, floorBack(p, c, t, o));
    // f3 on: profile facing screen LEFT (toward the phone coming from the front left), head turned to the lens: a front kneel reads as a
    // short man standing (LF56-06 R1), the profile shows the folded shins. f2: the front view as the spin's smear frame.
    const view = turned ? 'right' : local === 2 ? 'front' : 'left';
    const base = turned ? kneelPose(c, JO_AT, 'P03', 'P03', 0, 'right') : local === 2 ? kneelPose(c, JO_AT, 'P03', 'P03', 0, 'front') : kneelPose(c, JO_AT, 'P03', 'P10', open, 'left');
    const fig = {...base, rHold: inHands ? base.rHold : undefined, rise: bounce + 0.01 * hug, nod: [0, 0.03 * hug] as Pt, ...(turned || local === 2 ? {} : {head: 'front' as const})};
    const face = turned ? 'suspicious' : local < 13 ? 'surprised' : 'laugh';
    const a = paintJo(p, c, fig, {view, face, faceState: turned ? {eyes: 'shut'} : undefined, t, log});
    const hands: Pt | null = a ? mixP(a.rHand, a.lHand, 0.5) : null;
    if (a && inHands) { // the magic case's back above his fists (the kit P10 phone is a dark slab): teal rim and the gold star
      const u = camUnit(c, [-0.1, 0.9, 0.2]), [x, y] = a.rHand;
      hardFill(p, 61400, PHONE56.case, [[x - 0.04 * u, y - 0.078 * u], [x + 0.04 * u, y - 0.078 * u], [x + 0.04 * u, y - 0.04 * u], [x - 0.04 * u, y - 0.04 * u]]);
      inkLine(p, 61401, [[x - 0.04 * u, y - 0.04 * u], [x - 0.04 * u, y - 0.078 * u], [x + 0.04 * u, y - 0.078 * u], [x + 0.04 * u, y - 0.04 * u]], {closed: false, weight: 2, color: '#0a2a2a', curve: 0.1, still: true});
      hardFill(p, 61402, PHONE56.star, circlePts(x + 0.022 * u, y - 0.062 * u, 0.008 * u, 0.008 * u, 8));
    }
    // the phone inside the glass, f12-15: from the glass point to his hands (picture space, shrinking with the distance)
    const hit = camPoint(c, GLASS_HIT);
    if (hit && hands && local >= 12 && !inHands) {
      const q = mixP(hit, hands, inside), u = camUnit(c, GLASS_HIT) * mix(1, 0.85, inside);
      washAt(p, 61500, '#e8f4ff', 90, circlePts(q[0], q[1], 0.12 * u, 0.12 * u, 20), 0.1, 0.1);
      const box = (w: number, h: number): Pt[] => [[q[0] - w * u, q[1] - h * u], [q[0] + w * u, q[1] - h * u], [q[0] + w * u, q[1] + h * u], [q[0] - w * u, q[1] + h * u]];
      hardFill(p, 61510, PHONE56.case, box(0.044, 0.082)); hardFill(p, 61511, PHONE56.lit, box(0.034, 0.068));
      inkLine(p, 61512, box(0.044, 0.082), {weight: 2, color: '#0a2a2a', curve: 0.1, still: true});
    }
    floorFront(p, c, o);
    // outside, f3-12: up off the ooze at the front left to the glass, tumbling a little, lit
    if (local >= 3 && local < 12) {
      const at: V3 = [mix(PHONE_AT[0], GLASS_HIT[0], fly), mix(PHONE_AT[1], GLASS_HIT[1], fly) + 0.25 * Math.sin(fly * Math.PI), mix(PHONE_AT[2], GLASS_HIT[2], fly)];
      const ph = paintPhone(p, c, {at, yaw: mix(20, -10, fly), pitch: mix(58, 5, fly), roll: mix(0, 25, fly), screen: 'on', glow: 0.8}, 61600);
      if (ph) log({phone: ph.centre.map(Math.round)});
    }
    // the bloop on the glass (F29): a soft ripple in the surface, broken arcs that widen and thin out, gone by f24 (no closed outline: it read
    // as a UI marker)
    if (hit && ripple > 0 && ripple < 0.9) {
      const u = camUnit(c, GLASS_HIT), fade = (1 - ripple / 0.9) ** 1.4;
      const arc = (r: number, a0: number, a1: number, w: number): Pt[] => { const out: Pt[] = [], back: Pt[] = [];
        for (let i = 0; i <= 14; i++) { const k = i / 14, a = a0 + (a1 - a0) * k, half = (w * Math.sin(Math.PI * k) * u) / 2, R = r * u;
          out.push([hit[0] + Math.cos(a) * (R + half), hit[1] + Math.sin(a) * (R + half) * 0.8]); back.push([hit[0] + Math.cos(a) * (R - half), hit[1] + Math.sin(a) * (R - half) * 0.8]); }
        return [...out, ...back.reverse()]; };
      let n = 0;
      for (const [ring, lag, op] of [[0, 0, 150], [1, 0.22, 100]] as const) {
        const g = ripple - lag;
        if (g <= 0) continue;
        const r = 0.07 + 0.17 * g;
        for (const [a0, a1] of [[-2.9, -1.7], [-0.9, 0.35], [1.1, 2.35]]) washAt(p, 61700 + n++, '#d8ecf6', Math.round(op * fade), arc(r + ring * 0.005, a0 + ring * 0.5, a1 + ring * 0.5, 0.022), 0.08, 0.15);
      }
      log({bloop: hit.map(Math.round), ripple: Math.round(fade * 100) / 100});
    }
    const b = paintBagAt(p, c, [BAG_B[0] + 0.03 * Math.sin(t * 0.5), BAG_B[1] + 0.02 * Math.sin(t * 0.7), BAG_B[2]], t, 59600);
    if (b) log({bag: {centre: b.centre.map(Math.round), h: Math.round(b.h)}});
    return {...L, camZ: r2(c.z), open: r2(open), hug: r2(hug)};
  }};
};
