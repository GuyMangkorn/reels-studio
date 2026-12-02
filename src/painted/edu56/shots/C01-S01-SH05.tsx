// EDU-EP56-LONG C01-S01-SH05 [281, 360), SET01-C, Z0, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C01-S01-SH05.md). Boss G01,
// 30 Nov 2026. A moment earlier (warmer grade): Jo's selfie at the rail, smug grin (hold 1, f0-38); then thumb-typing the caption at the
// chest, happy, tongue tip out in focus (hold 2, f44-78); f58 the thumb stops and he gives a proud nod. Pose `selfie56` (A1): k 0 -> 1 over
// f38-46. The phone in Jo's RIGHT hand at entry and exit, its back toward us (the screen faces him): the teal magic case with the gold star
// (A2's PHONE56 colours), drawn here as a picture-space back because `selfie56` places the phone in picture px. Camera: push z -1.20 ->
// -1.10 over f0-78 in-out. Warm grade: figure tint and one warm wash over the frame.
// Action line: JO takes a selfie, then types: weight on both feet at the rail, RIGHT hand grips the phone up at arm's length above his head
// (k 0) then at the chest (k 1, 1.08 m) with the thumb on the screen, LEFT hand hangs (k 0) then holds the phone's lower edge (k 1), looks
// at the phone.
// AN17: the tongue tip is placed from the rig's own mouth landmarks each frame (head centre, chin), so it travels with the nod.
import {bump, easeIO, mix, seg, type Pic56} from '../shots56';
import type {Painter, Pt} from '../../kit/painter';
import {hardFill, inkLine, washAt} from '../../kit/draw';
import {circlePts, jo, lens56} from '../cast56';
import {armBones} from '../../kit/cast';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {camPoint, camUnit} from '../../kit/ycam';
import {paintPosed56, selfie56, type PhonePainter56, type Place56} from '../poses56';
import {PHONE56} from '../props-top';
import {BOAT, JO_RAIL, paintBoatBack, paintBoatFore, paintBoatRail, SET01_C} from '../set-boat';

/** The magic case seen from the back: teal case, darker rim, gold star, camera lens (PHONE56 colours). `ang` = the long axis. */
const caseBack: PhonePainter56 = (p, S, [x, y], ang, w, h) => {
  const ca = Math.cos(ang), sa = Math.sin(ang), P = (a: number, b: number): Pt => [x + a * ca - b * sa, y + a * sa + b * ca];
  const rr = (k: number): Pt[] => Array.from({length: 24}, (_, i) => {
    const q = Math.floor(i / 6), t = ((i % 6) / 5) * (Math.PI / 2), r = w * 0.18 * k;
    const cxs = [h / 2 * k - r, -(h / 2 * k - r), -(h / 2 * k - r), h / 2 * k - r][q], cys = [w / 2 * k - r, w / 2 * k - r, -(w / 2 * k - r), -(w / 2 * k - r)][q];
    const a0 = q * (Math.PI / 2) + t;
    return P(cxs + r * Math.cos(a0), cys + r * Math.sin(a0));
  });
  hardFill(p, S, PHONE56.caseDark, rr(1.06));
  hardFill(p, S + 1, PHONE56.case, rr(1));
  inkLine(p, S + 2, rr(1.06), {weight: 2, color: '#0a2a2a', curve: 0.1, still: true});
  hardFill(p, S + 3, PHONE56.body, circlePts(...P(h * 0.32, -w * 0.22), w * 0.14, w * 0.14, 12));
  const star = Array.from({length: 10}, (_, i): Pt => { const an = (i / 10) * 2 * Math.PI, r = (i % 2 ? 0.1 : 0.24) * w; return P(-h * 0.05 + r * Math.cos(an), r * Math.sin(an)); });
  hardFill(p, S + 4, PHONE56.star, star);
};

export const shot = (local: number): Pic56 => ({paper: BOAT.sky0, paint: (p) => {
  const c = lens56(SET01_C.x, SET01_C.y, mix(-1.2, -1.1, seg(local, 0, 78, easeIO)), 180);
  const pl: Place56 = {c, def: jo(), at: JO_RAIL};
  const k = seg(local, 38, 46, easeIO), typing = local >= 42;
  const nod = bump(local, 62, 5);
  const posed = selfie56(pl, {k, phone: caseBack});
  const tongue = typing && local < 58 ? 1 : typing ? 1 - seg(local, 58, 62) : 0;
  const log: Record<string, unknown> = {};
  // fix R1 F14: short sleeves end at the elbow with a skin forearm showing on both arms. Hold 1 (k 0): the idle LEFT hand rests on the rail
  // top, elbow out above the rail. Hold 2 (k 1): both elbows out and above the rail, forearms running in to the phone.
  const u = camUnit(c, JO_RAIL), [b1, b2] = armBones(jo()), railY = camPoint(c, [JO_RAIL[0], 1.0, 0])![1];
  const A = posed.arms, sr = A.r!.sh, sl = A.l!.sh, r0 = posed.fig!.rArm!, l0 = posed.fig!.lArm!;
  const L2 = (a: Pt, b: Pt): Pt => [mix(a[0], b[0], k), mix(a[1], b[1], k)];
  // mid-switch the straight blend would stretch the forearm: keep it within the bone by sliding the elbow toward the wrist (AN04)
  const rv = L2(r0.via as Pt, [sr[0] - 0.13 * u, sr[1] + 0.19 * u]), rt = r0.to as Pt, fl = Math.hypot(rv[0] - rt[0], rv[1] - rt[1]);
  const keep = Math.min(1, (b2 * u) / (fl || 1)), rVia: Pt = [rt[0] + (rv[0] - rt[0]) * keep, rt[1] + (rv[1] - rt[1]) * keep];
  const lVia = L2([sl[0] + 0.2 * u, sl[1] + 0.12 * u], [sl[0] + 0.13 * u, sl[1] + 0.19 * u]);
  const lTo = L2([sl[0] + 0.14 * u, railY], l0.to as Pt);
  const grips: ((q: Painter) => void)[] = [];
  const lArm = {...l0, via: lVia, to: lTo, ...(k < 0.5 ? {fist: mittenThumbSide('left', 'back'), flatFist: true, noHand: false, onFlatFist: (g: (q: Painter) => void) => { grips.push(g); }} : {})};
  posed.fig = {...posed.fig, rArm: {...r0, via: rVia}, lArm};
  const ratio = (sh: Pt, via: Pt, to: Pt) => [Math.hypot(via[0] - sh[0], via[1] - sh[1]) / (b1 * u), Math.hypot(to[0] - via[0], to[1] - via[1]) / (b2 * u)].map((v) => Math.round(v * 100));
  log.bonePctR = ratio(sr, rVia, r0.to as Pt); log.bonePctL = ratio(sl, lVia, lTo);
  paintBoatBack(p, c);
  paintPosed56(p, pl, {...posed, fig: {...posed.fig, nod: [0, -0.012 * nod], headPitch: 0.3 * nod},
    held: (q, pp, a, u) => {
      posed.held?.(q, pp, a, u);
      if (tongue <= 0) return;
      // tongue tip out of the mouth's left corner (screen right), from the rig's face: mouth about 26 % of the face height above the chin
      const fh = a.chin - a.headTop, m: Pt = [a.head[0] + fh * 0.09, a.chin - fh * 0.2 - 0.3 * nod * fh * 0.1], s = fh * 0.05 * tongue;
      const lobe: Pt[] = [[m[0] - s * 0.7, m[1] - s * 0.2], [m[0] + s * 0.8, m[1] - s * 0.1], [m[0] + s * 0.9, m[1] + s * 0.8], [m[0] + s * 0.1, m[1] + s * 1.1], [m[0] - s * 0.6, m[1] + s * 0.6]];
      hardFill(q, 57090, '#e0707a', lobe); inkLine(q, 57091, lobe, {weight: 1.6, color: '#5a2420', curve: 0.4, still: true});
    }},
  {face: typing ? 'happy' : 'smug', S: 57010, tint: {to: '#ffc070', u: 0.12}}, (o) => Object.assign(log, o));
  paintBoatRail(p, c);
  posed.over?.(p);
  grips.forEach((g) => g(p));
  paintBoatFore(p);
  washAt(p, 57900, '#ffb45c', 34, [[-20, -20], [1940, -20], [1940, 1100], [-20, 1100]], 0, 0);
  return {...log, k: Math.round(k * 100), nod: Math.round(nod * 100)};
}});
