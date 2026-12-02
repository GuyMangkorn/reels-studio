// EDU-EP56-LONG C04-S01-SH04 [7303, 7399), SET02-A, Z4, hard (EDU-EP56-BOARD-R2; sheet scripts/edu-series/ep56/long/shots/C04-S01-SH04.md).
// Boss G07 (30 Nov 2026). The light change is the action. Jo seated in the dark at `SIT56` (profile hug, as SH03) stands up f4-26 (kit `poseMix`
// P33 -> P01 side-on: the pelvis rises over the planted feet), turns to the lens f26-30 (three-quarter, then front; fix R1 F03), looks up at the lamp f26-40, his RIGHT arm rises to the chain f36-60 and the fist
// closes on its end at 1.55 m above the floor (f60); f64-69 he pulls it 4 cm down, click at f69 (cue -a), the chain springs back. f69-75 the
// lamp comes on: warm light floods the bubble and a 3 m pool of water around it (cue -b at f71), the tee warms from near-black toward the
// lamp red, face scared -> worried (looking up) -> relieved. Camera holds, then pushes z 3.40 -> 3.25 from f60. L056.
// Action line (film-brief "Cast"): Jo pulls the lamp chain: weight on both feet, RIGHT hand grips the chain at 1.55 m above the floor,
// LEFT arm hangs at rest, looks up at the lamp.
// Arm: solved each frame in the picture plane on the cast's own bones (`armBones`, AN04) from the rig's right shoulder; the chain end is
// at the shoulder's depth (z 0.05), so the picture solve is the world solve. Elbow out to the screen left (outside of the body).
// Decision (recorded in build-notes/boss-g07.md): the tee reaches only 40 % of the way to the lamp red here (`TEE_END` 0.4); SH05 completes it
// (its sheet: "f34 red reads fully"), so the "shirt red again" beat stays in L057.
import {armBones, shoulderPoint, type Arm} from '../../kit/cast';
import {washAt} from '../../kit/draw';
import {mittenThumbSide} from '../../kit/hand-gestures';
import {mixColor, type Painter, type Pt} from '../../kit/painter';
import {poseFor, poseMix} from '../../kit/poses';
import type {V3} from '../../kit/space';
import {camPoint, camUnit} from '../../kit/ycam';
import {bubbleDisc, bubbleOf, CHAIN_END, LAMP, logDisc, paintBubbleBack, paintBubbleFront, paintCup, paintLampPool, SET02} from '../bubble';
import {circlePts, jo, teeOf} from '../cast56';
import {paintParticles, ZONES} from '../column';
import {floorFoot56, floorHug56, paintPosed56, type Posed56} from '../poses56';
import {clamp01, easeIO, mix, seg, type Pic56} from '../shots56';
import {DARK_LOOK, DARK_TINT, paintDarkWater, SIT56} from './C04-S01-SH03';

const N = 96, TEE_END = 0.4;
const LIT_LOOK = bubbleOf('Z4', {lampOn: true});
const WARM_TINT = {to: '#3a2414', u: 0.08};

/** Two-bone picture solve: shoulder `s`, wrist target `w`, segment lengths `l1`, `l2` (px); elbow on the screen-left side. */
const solve2 = (s: Pt, w: Pt, l1: number, l2: number): {via: Pt; to: Pt; reach: number} => {
  let d = Math.hypot(w[0] - s[0], w[1] - s[1]), t = w;
  const max = (l1 + l2) * 0.985;
  if (d > max) { t = [s[0] + ((w[0] - s[0]) * max) / d, s[1] + ((w[1] - s[1]) * max) / d]; }
  const reach = d; d = Math.min(d, max);
  const ux = (t[0] - s[0]) / d, uy = (t[1] - s[1]) / d, a = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const e1: Pt = [s[0] + ux * a - uy * h, s[1] + uy * a + ux * h], e2: Pt = [s[0] + ux * a + uy * h, s[1] + uy * a - ux * h];
  return {via: e1[0] < e2[0] ? e1 : e2, to: t, reach};
};
const lerpP = (a: Pt, b: Pt, k: number): Pt => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];

export const shot = (local: number): Pic56 => {
  const t = local / 30, c = {...SET02.A, z: mix(3.4, 3.25, seg(local, 60, N - 1, easeIO))};
  const stand = seg(local, 4, 26), reachK = seg(local, 36, 60), lookUp = seg(local, 26, 40);
  const pull = 0.04 * (seg(local, 64, 69) - seg(local, 69, 76)), lampK = seg(local, 69, 75, clamp01);
  const lit = lampK > 0;
  const shiver = (1 - stand) * 0.004 * Math.sin(2 * Math.PI * 6.25 * t);
  // side-on until he is up (f0-25), a three-quarter turn f26-29, front from f30 for the reach
  const side = local < 26, turn = local >= 26 && local < 30;
  return {paper: '#03050a', paint: (p: Painter) => {
    const L: Record<string, unknown> = {}, log = (o: object) => Object.assign(L, o);
    paintDarkWater(p, c, t);
    if (lit) {
      paintLampPool(p, c, [0, 0, 0], 3, '#fff0d6', 110 * lampK);
      paintParticles(p, c, ZONES.Z4, {n: 160, t, op: 120 * lampK, lit: {at: LAMP, reach: 3, col: '#fff0d6'}});
    }
    const look = lampK > 0.3 ? LIT_LOOK : DARK_LOOK;
    logDisc(log, paintBubbleBack(p, c, look));
    // the warm flood inside the glass (the lamp's first light fills the bubble)
    if (lit) { const d = bubbleDisc(c); washAt(p, 57190, '#ffd9a0', 34 * lampK, circlePts(d.x, d.y - d.r * 0.1, d.r * 0.92, d.r * 0.88, 40), 0.08, 0.15); }
    // ---- Jo
    const def = jo(teeOf('black', 'lamp', TEE_END * lampK));
    // the feet stay planted on the SIT56 mark: the root moves forward onto them as he stands
    const at: V3 = [SIT56[0] - (side ? floorFoot56(def, 1 - stand) : 0) + shiver, SIT56[1], SIT56[2]];
    const g = camPoint(c, at)!, u = camUnit(c, at);
    const seat = local <= 4 ? floorHug56({c, def, at}).fig : null;
    const view = side ? 'right' : 'front';
    const body = seat ?? {...poseMix('P33', 'P01', stand, def, g, u, view), ...(turn ? {quarter: 'right' as const, quarterDeg: local < 28 ? 55 : 25} : {})};
    const nod: Pt = [0, mix(0.04, 0, stand) + 0.07 * lookUp * (1 - 0.5 * lampK)];
    const grip: V3 = [CHAIN_END[0], CHAIN_END[1] - pull, CHAIN_END[2]], gp = camPoint(c, grip)!;
    const [b1, b2] = armBones(def), sh = shoulderPoint(def, g, u, {view: 'front'}, 'r');
    let rArm: Arm | undefined = body.rArm, check: Posed56['arms']['r'];
    const grips: ((q: Painter) => void)[] = [];
    if (reachK > 0) {
      const rest = poseFor('P01', def, g, u, 'front').rArm!;
      // the wrist travels from the hang up past the chest to the chain (a slight outward arc), the fist closes from k 0.9
      const w0 = rest.to, arcOut: Pt = [-0.1 * u * Math.sin(Math.PI * reachK), 0];
      const w = lerpP(w0, gp, reachK), s = solve2(sh, [w[0] + arcOut[0], w[1] + arcOut[1]], b1 * u, b2 * u);
      // the elbow leaves the hang gradually (the IK elbow on exact bones sits further out than the rig's soft hang): blend over k 0-0.35
      const bl = easeIO(reachK / 0.35), via = lerpP(rest.via ?? s.via, s.via, bl), to = lerpP(rest.to, s.to, bl);
      const closed = reachK >= 0.9;
      rArm = closed ? {to: s.to, via: s.via, exact: true, fist: mittenThumbSide('right', 'back'), flatFist: true, onFlatFist: (f) => { grips.push(f); }}
        : {to, via, exact: true};
      const r1 = Math.hypot(via[0] - sh[0], via[1] - sh[1]) / (b1 * u), r2 = Math.hypot(to[0] - via[0], to[1] - via[1]) / (b2 * u);
      check = {sh: [Math.round(sh[0]), Math.round(sh[1])], via: [Math.round(via[0]), Math.round(via[1])], to: [Math.round(to[0]), Math.round(to[1])], ratio: Math.round(Math.max(r1, r2) * 1000) / 1000};
      L.ratio1000 = Math.round(Math.max(r1, r2) * 1000);
      const rv = rest.via ?? rest.to;
      L.rest1000 = Math.round(Math.max(Math.hypot(rv[0] - sh[0], rv[1] - sh[1]) / (b1 * u), Math.hypot(rest.to[0] - rv[0], rest.to[1] - rv[1]) / (b2 * u)) * 1000);
      L.gripGapPx = Math.round(Math.hypot(s.to[0] - gp[0], s.to[1] - gp[1])); L.reachPx = Math.round(s.reach); L.maxPx = Math.round((b1 + b2) * u);
    }
    const face = lampK > 0.5 ? 'relieved' : stand < 1 ? 'scared' : 'worried';
    // the torso leans forward over the feet as the seat leaves the floor (AN09); the arms travel with the shoulders
    const lean = side ? 0.22 * Math.sin(Math.PI * stand) : 0;
    const carry = (a: Arm | undefined, s: 'r' | 'l'): Arm | undefined => {
      if (!a || !lean) return a;
      const p0 = shoulderPoint(def, g, u, {...body, view}, s), p1 = shoulderPoint(def, g, u, {...body, view, lean}, s);
      const m = (q: Pt): Pt => [q[0] + p1[0] - p0[0], q[1] + p1[1] - p0[1]];
      return {...a, to: m(a.to), via: a.via && m(a.via)};
    };
    const posed: Posed56 = {pose: 'P01', view, fig: {...body, nod, ...(lean ? {lean, rArm: carry(rArm, 'r'), lArm: carry(body.lArm, 'l')} : {rArm})}, faceState: lookUp > 0 && lampK < 0.5 ? {look: [-0.25 * lookUp, -0.7 * lookUp]} : undefined,
      arms: {r: check}, marks: {grip: gp}};
    const tint = lit ? {to: mixColor(DARK_TINT.to, WARM_TINT.to, lampK), u: mix(DARK_TINT.u, WARM_TINT.u, lampK)} : DARK_TINT;
    paintPosed56(p, {c, def, at}, posed, {face, S: 57100, t, tint, shadow: lit ? '#3a2a1c' : '#05070c'}, log);
    // the chain: lamp -> grip point (moves with the pull), over the figure, then the fist again over the chain
    const lp = camPoint(c, LAMP)!, chainCol = lampK > 0.3 ? '#e7c27a' : '#8a6a2e';
    const end = reachK >= 0.9 ? gp : camPoint(c, CHAIN_END)!;
    washAt(p, 57195, chainCol, 255, [[lp[0] - 1, lp[1]], [lp[0] + 1, lp[1]], [end[0] + 1, end[1]], [end[0] - 1, end[1]]], 0, 0);
    grips.forEach((f) => f(p));
    paintBubbleFront(p, c, look);
    paintCup(p, c, [0, 0, 0], 1, 56300, mix(0.75, 0, lampK));
    return {...L, stand: Math.round(stand * 100) / 100, reach: Math.round(reachK * 100) / 100, lampK: Math.round(lampK * 100) / 100, camZ: Math.round(c.z * 100) / 100};
  }};
};
