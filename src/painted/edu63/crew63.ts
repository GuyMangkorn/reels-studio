import {armBones, shoulderPoint, type Arm, type CastDef, type FigAnchors} from '../kit/cast';
import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {poseFor} from '../kit/poses';
import type {V3} from '../kit/space';
import {dress} from '../kit/wardrobe';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {ik2} from './motion63';
import {bundleTopY} from './set-thigh';

// EDU-EP63-SHORT toy repair crew and siren cart (Film W3.1 look pass, 5 Dec 2026; EDU-EP63-BRIEF-R1 VD63-12; LF-THIGH = B04-SH04). Five kit
// people in `hard-hat-coverall` at toy scale 0.15 (about 0.25 m) and `new: siren-cart` (orange toy cart 0.30 x 0.18 m, red dome light, black
// wheels). A toy, never a real ambulance (fact-check gap a): no cross, no words, no blue light. They stand in front of the bundles (z +0.22)
// on the lower bundle's top line (the crew road).

export const CREW_SCALE = 0.15, CREW_Z = 0.22;
export const CREW: CastDef[] = (['man-buzz', 'woman-tied', 'man-crop', 'woman-bob', 'man-shaved'] as const).map((id) => dress(PEOPLE[id], 'hard-hat-coverall'));
const TAPE = '#fbf3df';

/** Ground point on the crew road (top of the lower bundle, axis -0.45 - (heroR - 0.20), radius 0.20) at x, a little in front of it. */
export const roadAt = (x: number, heroR = 0.2): V3 => [x, bundleTopY(-0.45 - (heroR - 0.2), 0.2, x) - 0.05, CREW_Z];

const tapeRoll = (p: Painter, at: Pt, u: number, seed: number) => {
  hardFill(p, seed, TAPE, ell(at[0], at[1], 0.035 * u, 0.035 * u, 14));
  hardFill(p, seed + 1, '#c9a76a', ell(at[0], at[1], 0.015 * u, 0.015 * u, 10));
  inkLine(p, seed + 2, ell(at[0], at[1], 0.035 * u, 0.035 * u, 14), {closed: true, weight: Math.max(1, 0.012 * u), color: '#6b5a3a', curve: 0.4});
};

/** The orange toy siren cart, its front at `x` on the road, tilted with the 20 deg slope; `light` 0..1 the dome's turn phase. */
export const paintSirenCart = (p: Painter, c: YCam, x: number, light: number, S = 66500, heroR = 0.2) => {
  const g = roadAt(x - 0.15, heroR), q = camPoint(c, g), u = camUnit(c, g);
  if (!q) return null;
  const a = -(20 * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  const P = (dx: number, dy: number): Pt => [q[0] + (dx * co + dy * si) * u, q[1] + (dx * si - dy * co) * u];
  washAt(p, S, '#5a2620', 40, ell(q[0], q[1] + 0.005 * u, 0.18 * u, 0.025 * u, 16, a), 0.3, 0.1);
  for (const [k, dx] of [[0, -0.1], [1, 0.1]] as const) { const w = P(dx, 0.035); hardFill(p, S + 1 + k, '#1d1f22', ell(w[0], w[1], 0.035 * u, 0.035 * u, 14)); hardFill(p, S + 3 + k, '#9aa3ab', ell(w[0], w[1], 0.012 * u, 0.012 * u, 10)); }
  const body = [P(-0.15, 0.05), P(0.15, 0.05), P(0.15, 0.15), P(0.05, 0.15), P(0.0, 0.2), P(-0.15, 0.2)];
  hardFill(p, S + 10, '#f07c1e', body);
  hardFill(p, S + 11, '#ffd23a', [P(-0.15, 0.09), P(0.15, 0.09), P(0.15, 0.11), P(-0.15, 0.11)]);
  inkLine(p, S + 12, body, {closed: true, weight: Math.max(1.2, 0.012 * u), color: '#6a3210', curve: 0.1});
  const d = P(-0.08, 0.215);
  hardFill(p, S + 20, '#e3262b', ell(d[0], d[1], 0.035 * u, 0.028 * u, 14));
  hardFill(p, S + 21, '#ff8a80', ell(d[0] - 0.01 * u, d[1] - 0.008 * u, 0.012 * u, 0.008 * u, 10));
  for (let i = 0; i < 4; i++) { const ang = light * Math.PI * 2 + (i * Math.PI) / 2, l0 = 0.05 * u, l1 = 0.11 * u; inkLine(p, S + 30 + i, [[d[0] + Math.cos(ang) * l0, d[1] - 0.02 * u + Math.sin(ang) * l0 * 0.6], [d[0] + Math.cos(ang) * l1, d[1] - 0.02 * u + Math.sin(ang) * l1 * 0.6]], {weight: Math.max(1.6, 0.012 * u), color: '#ffcf3a', curve: 0}); }
  return {dome: d, u};
};

export type CrewMember = {i: number; x: number; act: 'carry' | 'reach' | 'ride'; walk?: number; facing: 'left' | 'right' | 'front';
  /** `reach` only (Boss H4): carry -> reach blend 0..1 (default 1); the wrists travel from the P26 tape-roll hold up to the bundle on two-bone
   *  arms (one elbow side, the wrist arcing out past the shoulder), elbow from behind the torso (carry, CP-P02) out to the side (reach),
   *  the roll in the hands until the strip goes on at 1 */ reach?: number;
  /** head cock in degrees (the hard hat wobble on "เจ็บ", B04-SH04), default 0 */ wobble?: number};
const easeK = (t: number) => { const u = Math.min(1, Math.max(0, t)); return u * u * (3 - 2 * u); };
const lerpP = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
/** Front-view reach arms for crew member `def` at ground px `gq` (u px per m, crew scale included), blend `k` from the P26 hold. `ratio`:
 *  drawn chain over the bones (1.00 = bone exact), `solved` the ik2 ratio. */
export const crewReachArms = (def: CastDef, gq: Pt, u: number, k: number) => {
  const top = gq[1] - 1.75 * u, rx = gq[0], [bu, bf] = armBones(def), carry = poseFor('P26', def, gq, u, 'front'), e = easeK(k);
  const arm = (side: 'r' | 'l') => {
    const sd = side === 'r' ? -1 : 1, nm = side === 'r' ? 'right' : 'left', sh = shoulderPoint(def, gq, u, {view: 'front'}, side);
    const c0 = (side === 'r' ? carry.rArm : carry.lArm)?.to ?? [rx + sd * 0.03 * u, gq[1] - 0.9 * u];
    const reachTo: Pt = [rx + sd * 0.12 * u, top - 0.06 * u];
    // the wrist path arcs out past the shoulder, so the shoulder -> wrist line turns through the outward side and one fixed elbow side
    // serves the whole move: elbow in behind the torso on the carry (CP-P02), down under the arm at shoulder height, out overhead
    const w0 = lerpP(c0, reachTo, e), w: Pt = [w0[0] + sd * 0.2 * u * Math.sin(Math.PI * e), w0[1]];
    const low = ik2(sh, w, bu * u, bf * u, sd < 0 ? -1 : 1), via = low.via;
    const len = Math.hypot(via[0] - sh[0], via[1] - sh[1]) + Math.hypot(low.to[0] - via[0], low.to[1] - via[1]);
    const a: Arm = {to: low.to, via, exact: true, ...(e < 0.5 ? {behind: 'upper' as const, fist: mittenThumbSide(nm, 'back')} : {open: mittenThumbSide(nm, 'palm')})};
    return {a, ratio: len / ((bu + bf) * u), bone: low.ratio};
  };
  const r = arm('r'), l = arm('l');
  return {rArm: r.a, lArm: l.a, ratio: Math.max(r.ratio, l.ratio), solved: Math.max(r.bone, l.bone)};
};
/** LF-THIGH mid-shot crew staging (BOARD-R1 B04-SH04 mid, Film W3.1): two carriers walking in with tape rolls, two at the hero bundle
 *  reaching up with tape, one riding on the cart. */
export const CREW_MID: CrewMember[] = [
  {i: 0, x: -0.12, act: 'carry', walk: 0.15, facing: 'right'},
  {i: 1, x: 0.06, act: 'carry', walk: 0.62, facing: 'right'},
  {i: 2, x: 0.26, act: 'reach', facing: 'front'},
  {i: 3, x: 0.46, act: 'reach', facing: 'front'},
  {i: 4, x: -0.38, act: 'ride', facing: 'right'},
];

export const paintCrew = (p: Painter, c: YCam, crew: CrewMember[], heroR = 0.2, S = 66000) => {
  const out: {i: number; a: FigAnchors | null; ratio?: number; solved?: number}[] = [];
  for (const m of crew) {
    const g = roadAt(m.x, heroR) as V3, gq = camPoint(c, g), u = camUnit(c, g) * CREW_SCALE, seed = S + m.i * 40;
    if (!gq) continue;
    if (m.act === 'carry') {
      const a = paintFigureAt(p, c, CREW[m.i], {at: g, view: m.facing as 'right', pose: 'P26', face: 'happy', t: 0.3, seed, scale: CREW_SCALE, fig: {walk: m.walk, stride: 0.8, ...(m.wobble ? {headCock: m.wobble} : {})},
        held: (q, an) => tapeRoll(q, [(an.rHand[0] + an.lHand[0]) / 2 + 0.03 * u, (an.rHand[1] + an.lHand[1]) / 2], u, seed + 30)});
      out.push({i: m.i, a});
    } else if (m.act === 'reach') {
      // carry -> reach blend (Boss H4; K0 switched in one frame, AN12): both mittens rise from the tape-roll hold to the hero bundle's lower
      // edge, 0.10 m (figure) above the head, pressing a tape strip on (CP-P01 high reach)
      const k = m.reach ?? 1, arms = crewReachArms(CREW[m.i], gq, u, k);
      const a = paintFigureAt(p, c, CREW[m.i], {at: g, view: 'front', pose: k < 0.5 ? 'P26' : 'P01', face: 'neutral', t: 0.3, seed, scale: CREW_SCALE,
        fig: {rArm: arms.rArm, lArm: arms.lArm, ...(m.wobble ? {headCock: m.wobble} : {})},
        held: (q, an) => { if (k <= 0) { tapeRoll(q, [(an.rHand[0] + an.lHand[0]) / 2, (an.rHand[1] + an.lHand[1]) / 2 - 0.02 * u], u, seed + 30); return; }
          if (k < 1) { tapeRoll(q, [an.rHand[0], an.rHand[1] - 0.03 * u], u, seed + 30); return; } // the RIGHT mitten carries the roll up
          const mid: Pt = [(an.rHand[0] + an.lHand[0]) / 2, Math.min(an.rHand[1], an.lHand[1]) - 0.06 * u];
          hardFill(q, seed + 30, TAPE, [[mid[0] - 0.2 * u, mid[1] - 0.05 * u], [mid[0] + 0.2 * u, mid[1] - 0.1 * u], [mid[0] + 0.2 * u, mid[1] + 0.02 * u], [mid[0] - 0.2 * u, mid[1] + 0.07 * u]]); }});
      out.push({i: m.i, a, ratio: arms.ratio, solved: arms.solved});
    } else {
      const a = paintFigureAt(p, c, CREW[m.i], {at: [g[0], g[1] + 0.12, g[2] + 0.01], view: 'right', pose: 'P01', face: 'happy', t: 0.3, seed, scale: CREW_SCALE, fig: {sit: 0.9}, shadow: false});
      out.push({i: m.i, a});
    }
  }
  return out;
};
