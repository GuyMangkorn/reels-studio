import {armBones, bodyFrame, shoulderPoint, type Arm, type CastDef, type FigAnchors} from '../kit/cast';
import {hipAnchor, paintFigureAt} from '../kit/figure-at';
import {mittenThumbSide} from '../kit/hand-gestures';
import {inkLine} from '../kit/draw';
import {type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {paintClimber, swingHand} from '../edu62/climb62';
import {blobB0401, BLOB_THIGH, paintBlob} from './blob63';
import {frayB0403, paintBubble, thighMid} from './bubble63';
import {JAE, lens, PAL63, PONG_GYM, PONG_OFFICE, PONG_SLEEP, paintAnkleBoxers, paintBangle, paintBareToes, paintHeadband, paintTeePrint, paintTrackStripes} from './cast63';
import {paintCrew, paintSirenCart} from './crew63';
import {BATH_GRIP, BATH_PAL, paintBath} from './set-bath';
import {GYM_PAL, paintGym, paintGymNear} from './set-gym';
import {STAIR_PAL, paintStairs, paintStairsNear} from './set-stairs';
import {paintThigh, paintThighNear, THIGH_PAL} from './set-thigh';
import {crewAt, eyeRoll, handOnBack, JAE_STROLL_B0501, JAE_TROT_B0302, jaeCrouchB0201, jaeCycle, jaeSideSquat, PONG_BACK_B0302, pointK, pointOwnLegs, pongBob, railGrip, ropeLower, walkAt, worldArm} from './motion63';
import {bump, camLine, keysAt, mixV, talkOpen, type Pic63} from './shots63';

// EDU-EP63-SHORT K0 kit proof plates (Boss W5.2, 5 Dec 2026; EDU-EP63-BOARD-R3 batch K0, D1-D4). Each proof runs a board shot's camera, range
// and staging so batches H and E start from it, but it is NOT the shot file (those belong to H and E): only the motions, the new items and
// the camera checks (C4, C5 bath) are proved here. Registered in `k0-index.tsx` (`EDU63K-<id>`), shot-local frames of the shot named.
//   K0-BATH-CAMS   -> B01-SH01 f0 / B01-SH03 start, end / B01-SH02 (4 frames, one camera each): bare toes, C5 lid and tank tops.
//   K0-ROPE        -> B03-SH01: `new: rope-lower`, profile bare toes, C5 lid and tank tops in the wide profile.
//   K0-SQUAT-FRONT -> B02-SH01: Jae Muay's front sink to 0.90 (slow) beside Pong's fast bob; headbands, stripes.
//   K0-SQUAT-SIDE  -> B02-SH03 (run to local 129 past the cut at 91, to prove the rise): profile squat 0.90 + bend 0.30 and the rise.
//   K0-POINT       -> B05-SH02: `new: point-own-legs` after the bobs.
//   K0-EYEROLL     -> B05-SH03: `new: eye-roll`.
//   K0-STAIRS      -> B03-SH02: backward stair walk with `new: hand-on-back` and the rail; Jae Muay's 10 f trot (C1).
//   K0-STAIRS-LOW  -> B05-SH01: Jae Muay's 18 f stroll off the flight onto the landing (C2); Pong stuck, back view, knee dip.
//   K0-BLOB        -> B04-SH01: `new: LACTIC blob` peek, suitcase, hop, wave, toddle out.
//   K0-BUBBLE      -> B04-SH03: magnifier bubble tracking the near thigh through the squat; fray steps.
//   K0-CREW        -> B04-SH04: crew walk-in and siren cart; C4 thigh camera start and end.

const r1 = (n: number) => Math.round(n);
const fig = (a: FigAnchors | null) => a && {top: r1(a.top), bottom: r1(a.bottom), h: r1(a.bottom - a.top), head: a.head.map(r1), chin: r1(a.chin), rHand: a.rHand.map(r1), lHand: a.lHand.map(r1)};
const dist = (a: Pt, b: Pt) => Math.hypot(a[0] - b[0], a[1] - b[1]);
/** Measured arm ratio (shoulder -> via -> to over the cast's bones) of an authored arm, for AN04. */
const armRatio = (def: CastDef, sh: Pt, a: Arm | undefined, u: number) => { if (!a) return null; const [bu, bf] = armBones(def); const v = a.via ?? a.to; return Math.round(((dist(sh, v) + dist(v, a.to)) / ((bu + bf) * u)) * 100) / 100; };
const jaeHeld = (view: 'front' | 'left' | 'right', S: number) => (q: Painter, an: FigAnchors, u: number) => {
  paintTrackStripes(q, an, u, view, S + 10); paintHeadband(q, an, u, PAL63.headPink, view, S + 20); paintBangle(q, an.lHand, [0.3, view === 'front' ? -1 : 1], u, S + 30); };

// ---- K0-BATH-CAMS: one camera per frame ----
const BATH_CAMS: [string, YCam, boolean][] = [
  ['B01-SH01 f0 CAM-BATH-DOOR', lens(0, 0.6, 2.05, 0, 0, 1450, 900), true],
  ['B01-SH03 start CAM-BATH-FRONT', lens(0, 1.3, 1.65, 0, 0, 1500, 700), true],
  ['B01-SH03 end CAM-BATH-FRONT', lens(0, 1.3, 1.55, 0, 0, 1500, 700), true],
  ['B01-SH02 CAM-BATH-PROFILE close (set only)', lens(-1.55, 0.55, -0.2, 90, 0, 1900, 760), false],
];
const bathCams = (local: number): Pic63 => {
  const [name, c, pong] = BATH_CAMS[Math.min(3, local)];
  return {paper: BATH_PAL.paper, label: local > 0, paint: (p) => {
    const m = paintBath(p, c);
    let a: FigAnchors | null = null;
    if (pong) {
      const sink = camPoint(c, BATH_GRIP.sink)!, rail = camPoint(c, [BATH_GRIP.rail[0] - 0.03, BATH_GRIP.rail[1] - 0.04, BATH_GRIP.rail[2]])!;
      a = paintFigureAt(p, c, PONG_SLEEP, {at: [0, 0, -0.09], view: 'front', pose: 'P01', face: 'ouch', t: 0.3, seed: 63100,
        fig: {crouch: 0.3, rArm: {to: sink, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: rail, exact: true, fist: mittenThumbSide('left', 'back')}},
        held: (q, an, u) => { paintAnkleBoxers(q, an, u, 63300); paintTeePrint(q, an, u, 63320); paintBareToes(q, an, u, 'front', 63340); }});
    }
    return {cam: name, lidTop: m.lidTop?.map(r1), cisternTop: m.cisternTop?.map(r1), seatFront: m.seatFront?.map(r1), pong: fig(a)};
  }};
};

// ---- K0-ROPE (B03-SH01) ----
const ropeProof = (local: number): Pic63 => {
  const c = camLine(lens(-1.95, 1.0, 0.25, 90, 0, 1100, 820), lens(-1.9, 1.0, 0.25, 90, 0, 1100, 820), local, 0, 93), R = ropeLower(local);
  return {paper: BATH_PAL.paper, label: true, paint: (p) => {
    const m = paintBath(p, c), q = R.rope.map((v) => camPoint(c, v)).filter(Boolean) as Pt[], at: V3 = [0, 0, -0.09], u = camUnit(c, at);
    const run = q.slice(0, 3), tail = q.slice(2);
    inkLine(p, 63900, run, {weight: Math.max(3, 0.026 * u), color: '#7a6040', curve: 0.2});
    inkLine(p, 63901, run, {weight: Math.max(2, 0.018 * u), color: '#d8c08a', curve: 0.2});
    const body = {view: 'right' as const, squat: R.squat, lean: R.lean};
    const rq = camPoint(c, R.r)!, lq = camPoint(c, R.l)!;
    const a = paintFigureAt(p, c, PONG_SLEEP, {at, view: 'right', pose: 'P01', face: 'tired', faceState: {look: [1, -0.2]}, t: (512 + local) / 30 + 0.3, seed: 63100,
      fig: {...body, rArm: {to: rq, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: lq, exact: true, fist: mittenThumbSide('left', 'back')}},
      held: (qq, an, uu) => paintBareToes(qq, an, uu, 'right', 63340)});
    inkLine(p, 63902, tail, {weight: Math.max(3, 0.026 * u), color: '#7a6040', curve: 0.5});
    inkLine(p, 63903, tail, {weight: Math.max(2, 0.018 * u), color: '#d8c08a', curve: 0.5});
    const g = camPoint(c, at)!, [bu, bf] = armBones(PONG_SLEEP), shR = shoulderPoint(PONG_SLEEP, g, u, body, 'r'), shL = shoulderPoint(PONG_SLEEP, g, u, body, 'l');
    return {pong: fig(a), squat: Math.round(R.squat * 100) / 100, hipM: Math.round(bodyFrame(PONG_SLEEP, body).hipV * 100) / 100, reachR: r1(dist(shR, rq)), reachL: r1(dist(shL, lq)), arm: r1((bu + bf) * u),
      gripR: rq.map(r1), gripL: lq.map(r1), lidTop: m.lidTop?.map(r1), cisternTop: m.cisternTop?.map(r1), seatFront: m.seatFront?.map(r1)};
  }};
};

// ---- gym helpers ----
const CAM_MIRROR = (l: number) => camLine(lens(0, 1.4, 3.4, 0, 0, 1500, 760), lens(0, 1.4, 3.25, 0, 0, 1500, 760), l, 0, 97);
const pongFront = (p: Painter, c: YCam, crouch: number, global: number, extra: {point?: number; face?: string} = {}) => {
  const at: V3 = [-0.45, 0, 0], g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'front' as const, crouch};
  const pt = extra.point !== undefined ? pointOwnLegs(PONG_GYM, g, u, body, extra.point) : undefined;
  const a = paintFigureAt(p, c, PONG_GYM, {at, view: 'front', pose: pt ? 'P01' : 'P09', face: (extra.face ?? 'smug') as 'smug', t: global / 30 + 0.3, seed: 63500,
    fig: {crouch, ...(pt ? {rArm: pt.rArm, lArm: pt.lArm} : {})}, held: (q, an, uu) => paintHeadband(q, an, uu, PAL63.headRed, 'front', 63560)});
  return {a, ratio: pt?.ratio};
};
const jaeFront = (p: Painter, c: YCam, crouch: number, global: number, face: Record<string, unknown> = {}, expr = 'happy') => {
  const at: V3 = [0.45, 0, 0], g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'front' as const, crouch}, sh = shoulderPoint(JAE, g, u, body, 'l');
  // LEFT arm forward at shoulder height, toward the lens (foreshortened, CP-P09 hand at most 1.3x): wrist 0.1 m out from the shoulder
  const lArm: Arm = {to: [sh[0] + 0.07 * u, sh[1] + 0.05 * u], via: [sh[0] + 0.035 * u, sh[1] + 0.025 * u], toCam: 0.85, exact: true, open: mittenThumbSide('left', 'back')};
  const a = paintFigureAt(p, c, JAE, {at, view: 'front', pose: 'P20', face: expr as 'happy', faceState: face, t: global / 30 + 0.7, seed: 63600, fig: {crouch, lArm}, held: jaeHeld('front', 63600)});
  return a;
};
const squatFront = (local: number): Pic63 => {
  const c = CAM_MIRROR(local), G = 173 + local;
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const b = pongFront(p, c, pongBob(local), G), j = jaeFront(p, c, jaeCrouchB0201(local), G, {open: talkOpen(local, [[0, 98]], 0.3, 0.1)});
    paintGymNear(p, c);
    return {pong: fig(b.a), jae: fig(j), crouchJ: Math.round(jaeCrouchB0201(local) * 100) / 100, crouchP: Math.round(pongBob(local) * 100) / 100};
  }};
};
const squatSide = (local: number): Pic63 => {
  const c = camLine(lens(2.4, 1.15, 0.25, -90, 0, 1400, 760), lens(2.3, 1.15, 0.25, -90, 0, 1400, 760), local, 0, 90), G = 421 + local, S = jaeSideSquat(local);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const bob = keysAt(local, [[62, 0], [69, 0.2], [75, 0]]);
    const b = paintFigureAt(p, c, PONG_GYM, {at: [-0.45, 0, 0.55], view: 'left', pose: 'P22', face: 'smug', t: G / 30 + 0.4, seed: 63500, fig: {squat: bob || undefined},
      held: (q, an, u) => paintHeadband(q, an, u, PAL63.headRed, 'left', 63560)});
    const at: V3 = [0.45, 0, 0], g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'left' as const, squat: S.squat, bend: S.bend};
    const sh = shoulderPoint(JAE, g, u, body, 'r'), [bu, bf] = armBones(JAE), shL = shoulderPoint(JAE, g, u, body, 'l');
    // far RIGHT arm forward at shoulder height (counterweight), lowering toward a relaxed hang as she rises; near LEFT hand at the ear (LF63-01)
    const fwdK = keysAt(local, [[85, 1], [125, 0]]);
    const fwd: Pt = [sh[0] - (0.92 * fwdK + 0.2 * (1 - fwdK)) * (bu + bf) * u, sh[1] + (0.03 * fwdK + 0.9 * (1 - fwdK)) * (bu + bf) * u * (1 - fwdK * 0.97)];
    const ear: Pt = [shL[0] - 0.03 * u, shL[1] - 0.27 * u], elb: Pt = [shL[0] - 0.17 * u, shL[1] - 0.1 * u];
    const a = paintFigureAt(p, c, JAE, {at, view: 'left', pose: 'P01', face: 'happy', faceState: {open: talkOpen(local, [[3, 85]], 0.4, 0.1)}, t: G / 30 + 0.4, seed: 63600,
      fig: {...body, rArm: {to: fwd, exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: ear, via: elb, exact: true, fist: mittenThumbSide('left', 'back')}, lHold: {kind: 'phone'}},
      held: jaeHeld('left', 63600)});
    paintGymNear(p, c);
    return {jae: fig(a), pong: fig(b), squat: Math.round(S.squat * 100) / 100, bend: Math.round(S.bend * 100) / 100, hipJ: hipAnchor(JAE, g, u, body).map(r1),
      armL: armRatio(JAE, shL, {to: ear, via: elb}, u)};
  }};
};
const pointProof = (local: number): Pic63 => {
  const c = CAM_MIRROR(local * 98 / 164), G = 1414 + local;
  const crouch = local < 38 ? pongBob(local) : keysAt(local, [[38, pongBob(38)], [46, 0]]), k = pointK(local);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const b = pongFront(p, c, crouch, G, {point: k, face: local >= 58 ? 'smug' : 'happy'});
    const j = jaeFront(p, c, jaeCycle(local, [[0, 0.3], [40, 0.9], [60, 0.9], [110, 0], [125, 0], [164, 0.6]]), G, {open: 0.1}, 'neutral');
    paintGymNear(p, c);
    return {pong: fig(b.a), jae: fig(j), k: Math.round(k * 100) / 100, armRatio: b.ratio && Math.round(b.ratio * 100) / 100};
  }};
};
const eyeRollProof = (local: number): Pic63 => {
  const c = camLine(lens(0.2, 1.05, 1.75, 0, 0, 1500, 760), lens(0.22, 1.05, 1.7, 0, 0, 1500, 760), local, 0, 57), G = 1578 + local;
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const b = pongFront(p, c, 0, G, {point: 1});
    const j = jaeFront(p, c, 0.9, G, eyeRoll(local), 'neutral');
    paintGymNear(p, c);
    return {jae: fig(j), pong: fig(b.a), look: eyeRoll(local).look?.map((v) => Math.round(v * 100) / 100), eyes: eyeRoll(local).eyes ?? 'dot'};
  }};
};

// ---- stairs ----
const stairsProof = (local: number): Pic63 => {
  const c = camLine(lens(1.2, 1.3, 3.2, 0, -10, 1250, 700), lens(1.55, 1.3, 3.2, 0, -10, 1250, 700), local, 0, 78), G = 606 + local;
  return {paper: STAIR_PAL.paper, label: true, paint: (p) => {
    paintStairs(p, c);
    const gJ = walkAt(JAE_TROT_B0302, local, JAE), gP = walkAt(PONG_BACK_B0302, local, PONG_OFFICE, 0.07);
    const j = paintClimber(p, c, {gait: gJ, facing: [1, 0], global: G, def: JAE, flipFlops: false, backQuarter: false, quarterFollow: false, pose: 'P20', face: 'happy', faceState: {open: talkOpen(local, [[0, 79]], 0.35, 0.1)},
      reachL: swingHand(JAE, gJ.at, [1, 0], 'l', Math.max(-1, Math.min(1, 1.3 * gJ.fwdR)), 0.2), seed: 64600, held: jaeHeld('right', 64600)});
    const pr = paintClimber(p, c, {gait: gP, facing: [-1, 0], global: G, def: PONG_OFFICE, flipFlops: false, backQuarter: false, quarterFollow: false, pose: 'P01', face: 'ouch', forwardLean: 0.25,
      // K0 v2: kit `reachR`/`reachL` flung the far arm out to screen right while the lens was behind his shoulder (local 0-25); the arms are
      // solved here from the world shoulder (`worldArm`) and passed as exact card arms
      fig: {lArm: worldArm(c, PONG_OFFICE, gP.at, [-1, 0], 'l', railGrip(gP.at[0]), {}, 0.25), rArm: worldArm(c, PONG_OFFICE, gP.at, [-1, 0], 'r', handOnBack(PONG_OFFICE, gP.at, [-1, 0], 'r', {lean: 0.25}), {}, 0.25)}, seed: 64100});
    paintStairsNear(p, c);
    const ft = (v: V3) => v.map((x) => Math.round(x * 1000) / 1000);
    return {pong: fig(pr.anchors), jae: fig(j.anchors), pongFeet: {r: ft(pr.feet.r), l: ft(pr.feet.l), sw: [pr.swing.r, pr.swing.l].map((s) => Math.round(s * 100) / 100)},
      jaeFeet: {r: ft(j.feet.r), l: ft(j.feet.l), sw: [j.swing.r, j.swing.l].map((s) => Math.round(s * 100) / 100)}, headDx: pr.anchors && j.anchors ? r1(j.anchors.head[0] - pr.anchors.head[0]) : null,
      jaeShoe: camPoint(c, j.feet.r)?.map(r1), pongFoot: camPoint(c, pr.feet.r)?.map(r1), upTopAtPong: camPoint(c, [pr.feet.r[0], -0.6869 * pr.feet.r[0] + 0.45, 0.6])?.map(r1),
      upTopAtJae: camPoint(c, [j.feet.r[0], -0.6869 * j.feet.r[0] + 0.45, 0.6])?.map(r1)};
  }};
};
const stairsLowCam = (l: number) => {
  const A: V3 = [4.1, -0.166, 0], B: V3 = [4.955, -0.704, 0], C: V3 = [6.576, -0.704, 0], v = l <= 57 ? mixV(A, B, l / 57) : mixV(B, C, (l - 57) / 73);
  return lens(v[0], v[1], v[2], -90, 0, 1900, 860);
};
const stairsLow = (local: number): Pic63 => {
  const c = stairsLowCam(local), G = 1283 + local;
  return {paper: STAIR_PAL.paper, label: true, paint: (p) => {
    paintStairs(p, c);
    paintStairsNear(p, c);
    const at: V3 = [1.485, -1.02, 0.25], dip = 0.09 * bump(local, 64, 6), body = {crouch: 0.15 + dip};
    const lA = worldArm(c, PONG_OFFICE, at, [-1, 0], 'l', railGrip(at[0]), body), rA = worldArm(c, PONG_OFFICE, at, [-1, 0], 'r', handOnBack(PONG_OFFICE, at, [-1, 0], 'r', {drop: 0.47 * body.crouch * (PONG_OFFICE.height / 1.7)}), body);
    const b = paintFigureAt(p, c, PONG_OFFICE, {at, view: 'back', pose: 'P01', face: 'ouch', t: G / 30, seed: 64100, pitchCue: false, fig: {...body, lArm: lA, rArm: rA}});
    const gJ = walkAt(JAE_STROLL_B0501, local, JAE);
    const j = paintClimber(p, c, {gait: gJ, facing: [1, 0], global: G, def: JAE, flipFlops: false, backQuarter: false, quarterFollow: false, pose: 'P10', face: 'happy', faceState: {open: talkOpen(local, [[3, 125]], 0.35, 0.1), eyes: 'half'},
      reachL: swingHand(JAE, gJ.at, [1, 0], 'l', gJ.fwdR, 0.15), seed: 64600, held: jaeHeld('front', 64600)});
    const ft = (v: V3) => v.map((x) => Math.round(x * 1000) / 1000);
    return {jae: fig(j.anchors), pong: fig(b), dip: Math.round(dip * 100) / 100, jaeFeet: {r: ft(j.feet.r), l: ft(j.feet.l), sw: [j.swing.r, j.swing.l].map((s) => Math.round(s * 100) / 100)}, pelvisX: Math.round(gJ.at[0] * 1000) / 1000};
  }};
};

// ---- K0-BLOB (B04-SH01) ----
const blobProof = (local: number): Pic63 => {
  const c = camLine(lens(-0.4, 1.4, 2.2, 0, 0, 1500, 700), lens(-0.55, 1.2, 2.1, 0, 0, 1500, 760), local, 0, 90), G = 762 + local;
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const a = paintFigureAt(p, c, PONG_GYM, {at: [-0.45, 0, 0], view: 'front', pose: 'P22', face: 'smug', t: 0.4 + 0.05 * Math.sin(local / 20), seed: 63500, fig: {rise: 0.006 * Math.sin((G / 30) * 2)},
      held: (q, an, uu) => paintHeadband(q, an, uu, PAL63.headRed, 'front', 63560)});
    const s = blobB0401(local, camPoint(c, BLOB_THIGH)?.[1]), bl = paintBlob(p, c, s);
    paintGymNear(p, c);
    return {pong: fig(a), blob: bl && {g: bl.ground.map(r1), top: r1(bl.top), h: r1(bl.ground[1] - bl.top)}, at: s.at.map((v) => Math.round(v * 1000) / 1000), facing: s.facing, feet: s.feet && [s.feet.lx, s.feet.rx].map((v) => Math.round((v + s.at[0]) * 1000) / 1000)};
  }};
};

// ---- K0-BUBBLE (B04-SH03) ----
const bubbleProof = (local: number): Pic63 => {
  const c = lens(-2.2, 0.95, 0.1, 90, 0, 1300, 620), G = 971 + local;
  const sq = keysAt(local, [[25, 0], [55, 0.45], [61, 0.45], [85, 0]]), sqJ = jaeCycle(local);
  return {paper: GYM_PAL.paper, label: true, paint: (p) => {
    paintGym(p, c);
    const jb = {view: 'right' as const, squat: sqJ || undefined, bend: 0.33 * sqJ};
    const j = paintFigureAt(p, c, JAE, {at: [0.45, 0, 0], view: 'right', pose: 'P20', face: 'neutral', t: G / 30 + 0.7, seed: 63600, fig: jb, held: jaeHeld('right', 63600)});
    const at: V3 = [-0.45, 0, 0], g = camPoint(c, at)!, u = camUnit(c, at), body = {view: 'right' as const, squat: sq || undefined};
    const a = paintFigureAt(p, c, PONG_GYM, {at, view: 'right', pose: 'P09', face: 'neutral', t: G / 30 + 0.3, seed: 63500, fig: body,
      held: (q, an, uu) => paintHeadband(q, an, uu, PAL63.headRed, 'right', 63560)});
    const hip = hipAnchor(PONG_GYM, g, u, body), legLen = (bodyFrame(PONG_GYM, {view: 'right'}).hip0 - 0.038) * u;
    const mid = thighMid(hip, [g[0], g[1] - 0.038 * u], legLen, 1), cen: Pt = [mid[0], mid[1] - 0.1 * u];
    paintBubble(p, cen, {fray: frayB0403(local)});
    return {pong: fig(a), jae: fig(j), squat: Math.round(sq * 100) / 100, thighMid: mid.map(r1), bubble: cen.map(r1), rimBottom: r1(cen[1] + 116), fray: frayB0403(local)};
  }};
};

// ---- K0-CREW (B04-SH04): C4 camera start/end ----
const crewProof = (local: number): Pic63 => {
  const c = camLine(lens(0.05, 0.1, 2.23, 0, 0, 1400, 790), lens(0.15, 0.1, 2.08, 0, 0, 1400, 790), local, 0, 120);
  const heroR = keysAt(local, [[59, 0.2], [105, 0.25]]), puff = keysAt(local, [[59, 0], [105, 1]]), K = crewAt(local);
  return {paper: THIGH_PAL.paper, label: true, paint: (p) => {
    paintThigh(p, c, {heroR, puff, fray: 1, tape: (local >= 38 ? 1 : 0) + (local >= 48 ? 1 : 0)});
    const cart = paintSirenCart(p, c, K.cartX, K.light, 66500, heroR), crew = paintCrew(p, c, K.members, heroR);
    paintThighNear(p, c);
    return {cartX: Math.round(K.cartX * 100) / 100, dome: cart?.dome.map(r1), hero: camPoint(c, [0, 0, 0.01])?.map(r1), heroTop: camPoint(c, [0, heroR, 0.01])?.map(r1),
      crew: crew.map((m) => ({i: m.i, h: m.a && r1(m.a.bottom - m.a.top), head: m.a?.head.map(r1)}))};
  }};
};

/** [proof id, board shot, shot start (global), frames, picture]. */
export const K0_SHOTS: [string, string, number, number, (local: number) => Pic63][] = [
  ['K0-BATH-CAMS', 'B01-SH01/SH03/SH02', 0, 4, bathCams],
  ['K0-ROPE', 'B03-SH01', 512, 94, ropeProof],
  ['K0-SQUAT-FRONT', 'B02-SH01', 173, 98, squatFront],
  ['K0-SQUAT-SIDE', 'B02-SH03', 421, 130, squatSide],
  ['K0-POINT', 'B05-SH02', 1414, 164, pointProof],
  ['K0-EYEROLL', 'B05-SH03', 1578, 58, eyeRollProof],
  ['K0-STAIRS', 'B03-SH02', 606, 79, stairsProof],
  ['K0-STAIRS-LOW', 'B05-SH01', 1283, 131, stairsLow],
  ['K0-BLOB', 'B04-SH01', 762, 91, blobProof],
  ['K0-BUBBLE', 'B04-SH03', 971, 99, bubbleProof],
  ['K0-CREW', 'B04-SH04', 1070, 121, crewProof],
];
