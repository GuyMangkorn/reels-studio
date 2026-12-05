import type {ReactNode} from 'react';
import {useCallback} from 'react';
import {AbsoluteFill, getInputProps} from 'remotion';
import {CAPTION_OUTLINE, channelLabelLook, defaultChrome} from '../../scenes/media';
import {Subtitles} from '../../scenes/Subtitles';
import {BrushCanvas, type PaintContext} from '../BrushCanvas';
import {armBones, shoulderPoint, type FigAnchors} from '../kit/cast';
import {hipAnchor} from '../kit/figure-at';
import {paintFigureAt} from '../kit/figure-at';
import {makePainter, type Painter} from '../kit/painter';
import {Grain} from '../kit/screen';
import {mittenThumbSide} from '../kit/hand-gestures';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {JAE, PAL63, PONG_GYM, PONG_OFFICE, PONG_SLEEP, lens, paintAnkleBoxers, paintBangle, paintHeadband, paintTeePrint} from './cast63';
import {BATH_GRIP, BATH_PAL, paintBath} from './set-bath';
import {GYM_PAL, paintGym, paintGymNear} from './set-gym';
import {STAIR_PAL, paintStairs, paintStairsNear, railAt, treadAt} from './set-stairs';
import {THIGH_PAL, paintThigh, paintThighNear} from './set-thigh';
import {CREW_MID, paintCrew, paintSirenCart} from './crew63';

// EDU-EP63-SHORT W3.1 look frames (Film, 5 Dec 2026; EDU-EP63-BRIEF-R1 "Look stills and look frames needed", EDU-EP63-BOARD-R1 shot blocks
// B01-SH01 f0, B02-SH03, B03-SH02 mid, B04-SH04). Same still frame as EDU-EP62: one BrushCanvas per still, light Grain, the edu outline caption
// at scale 1.4 (71.4 px) with its bottom edge at y 1344, chrome (channel label; "เรื่องสมมุติ" under it from L02, so not on frame 0). Props:
// {"caption": false} drops caption and chrome; {"guides": true} adds the caption band 1090-1344. Anchors are logged as `LOOK63 <id> {...}`.

export const CAPTION_BOTTOM = 1344;
export const STORY_LABEL = 'เรื่องสมมุติ';
const K01 = 'ชักโครกอยู่แค่คืบ…', K08 = 'จ้า… พรุ่งนี้มาเล่าใหม่นะลูก', K12 = 'เดินถอยหลังลงบันได', K22 = 'แล้วบวมกับอักเสบเบา ๆ';

/** CAM-BATH-DOOR start (BOARD-R1 B01-SH01): pos (0, 0.60, 2.05), yaw 0, pitch 0, f 1450, hy 900. */
export const CAM_BATH_DOOR = lens(0, 0.6, 2.05, 0, 0, 1450, 900);
/** CAM-GYM-SIDE mid-push (BOARD-R1 B02-SH03): pos (2.35, 1.15, 0.25), yaw -90, pitch 0, f 1400, hy 760. */
export const CAM_GYM_SIDE = lens(2.35, 1.15, 0.25, -90, 0, 1400, 760);

/** CAM-STAIRS-SIDE mid-truck (BOARD-R1 B03-SH02): pos (1.375, 0.55, 3.20), yaw 0, pitch 0, f 1250, hy 760. */
/** LF63-07: y 0.55 -> 1.30, pitch 0 -> -10, hy 760 -> 700: from 0.55 m the 0.45 m upstand hid every tread and nosing (no stair read, v4); from
 *  1.30 m the far strip of each tread and its yellow nosing show over the upstand while both figures' feet stay hidden. */
export const CAM_STAIRS_SIDE = lens(1.375, 1.3, 3.2, 0, -10, 1250, 700);
/** CAM-THIGH-WIDE mid-truck (BOARD-R1 B04-SH04): pos (0.05, 0.10, 2.52), yaw 0, pitch 0, f 1400, hy 900.
 *  LF63-06: z 2.52 -> 2.15, x 0.05 -> 0.1, hy 900 -> 790 (at 2.52 the toy crew was about 150 px and the cart sat off the left edge, v3; at
 *  hy 900 the caption covered the cart, v5). */
export const CAM_THIGH_WIDE = lens(0.1, 0.1, 2.15, 0, 0, 1400, 790);

type Kind = 'bath' | 'gym' | 'stairs' | 'thigh';
export type Look = {paper: string; caption?: string; label?: boolean; kind: Kind; cam: YCam};
export const LOOK_DEFS: Record<string, Look> = {
  'LF-BATH': {paper: BATH_PAL.paper, caption: K01, label: false, kind: 'bath', cam: CAM_BATH_DOOR},
  'LF-GYM': {paper: GYM_PAL.paper, caption: K08, kind: 'gym', cam: CAM_GYM_SIDE},
  'LF-STAIRS': {paper: STAIR_PAL.paper, caption: K12, kind: 'stairs', cam: CAM_STAIRS_SIDE},
  'LF-THIGH': {paper: THIGH_PAL.paper, caption: K22, kind: 'thigh', cam: CAM_THIGH_WIDE},
};

const r = (n: number) => Math.round(n);
const box = (a: FigAnchors | null) => a && {rHand: a.rHand.map(r), lHand: a.lHand.map(r), rSh: a.rShoulder.map(r), lSh: a.lShoulder.map(r), top: r(a.top), bottom: r(a.bottom), h: r(a.bottom - a.top), head: a.head.map(r), headTop: r(a.headTop), chin: r(a.chin)};
const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1]);

/** LF-BATH (B01-SH01 f0): Pong hovering in front of the toilet, front crouch 0.30, RIGHT fist on the basin rim, LEFT fist round the towel rail. */
export const BATH_PONG = {at: [0, 0, -0.09] as V3, crouch: 0.3};
const lfBath = (p: Painter, c: YCam) => {
  const m = paintBath(p, c);
  // LF63-08: the arm target is the wrist; the kit fist reaches past it, so the rail wrist sits 0.04 m below and 0.03 m toward the room from the grip point
  const sink = camPoint(c, BATH_GRIP.sink)!, rail = camPoint(c, [BATH_GRIP.rail[0] - 0.03, BATH_GRIP.rail[1] - 0.04, BATH_GRIP.rail[2]])!;
  const a = paintFigureAt(p, c, PONG_SLEEP, {at: BATH_PONG.at, view: 'front', pose: 'P01', face: 'ouch', faceState: {look: [0, 0.7]}, t: 0.3, seed: 63100,
    fig: {crouch: BATH_PONG.crouch, rArm: {to: sink, exact: true, fist: mittenThumbSide('right', 'back')}, lArm: {to: rail, exact: true, fist: mittenThumbSide('left', 'back')}},
    held: (q, an, u) => { paintAnkleBoxers(q, an, u, 63300); paintTeePrint(q, an, u, 63320); }});
  const u = camUnit(c, BATH_PONG.at), [bu, bf] = armBones(PONG_SLEEP);
  return {m, a, grips: {sink: sink.map(r), rail: rail.map(r)}, armMax: r(((bu + bf) * u)), reach: a && {r: r(dist(a.rShoulder, sink)), l: r(dist(a.lShoulder, rail))}};
};

/** LF-GYM (B02-SH03): side two-shot facing the (off-screen) mirror at screen left. Jae Muay deep squat 0.90 + bend 0.30 in the foreground, phone
 *  at the ear in the near hand (LF63-01), far arm forward at shoulder height as the counterweight; Pong behind holding his flex (P22). */
export const GYM_JAE = {at: [0.45, 0, 0] as V3, squat: 0.9, bend: 0.3};
export const GYM_PONG = {at: [-0.45, 0, 0.55] as V3};
const lfGym = (p: Painter, c: YCam) => {
  paintGym(p, c);
  const b = paintFigureAt(p, c, PONG_GYM, {at: GYM_PONG.at, view: 'left', pose: 'P22', face: 'smug', t: 0.4, seed: 63500,
    held: (q, an, u) => paintHeadband(q, an, u, PAL63.headRed, 'left', 63560)});
  const g = camPoint(c, GYM_JAE.at)!, u = camUnit(c, GYM_JAE.at);
  const body = {view: 'left' as const, squat: GYM_JAE.squat, bend: GYM_JAE.bend};
  const sh = shoulderPoint(JAE, g, u, body, 'r'), [bu, bf] = armBones(JAE);
  const fwd: [number, number] = [sh[0] - 0.92 * (bu + bf) * u, sh[1] + 0.03 * u];
  // near LEFT hand at the ear: the kit P20 side target is for a standing shoulder (v1 put the phone above her head in the squat); elbow
  // forward and up from the shoulder, wrist under the ear (hand-drawing section 8.6: solve from the shoulder)
  const ear: [number, number] = [sh[0] - 0.03 * u, sh[1] - 0.27 * u], elb: [number, number] = [sh[0] - 0.17 * u, sh[1] - 0.1 * u];
  const a = paintFigureAt(p, c, JAE, {at: GYM_JAE.at, view: 'left', pose: 'P01', face: 'happy', t: 0.4, seed: 63600,
    fig: {...body, rArm: {to: fwd, exact: true, open: mittenThumbSide('right', 'back')}, lArm: {to: ear, via: elb, exact: true, fist: mittenThumbSide('left', 'back')}, lHold: {kind: 'phone'}},
    held: (q, an, uu) => { paintHeadband(q, an, uu, PAL63.headPink, 'left', 63660); paintBangle(q, an.lHand, [0.3, 1], uu, 63670); }});
  paintGymNear(p, c);
  return {a, b, sh: sh.map(r), fwd: fwd.map(r), u: r(u), ear: ear.map(r), elb: elb.map(r), armL: r((bu + bf) * u)};
};

/** LF-STAIRS (B03-SH02 mid): Pong backing down on tread 4 (faces up the flight, screen left), LEFT hand on the near rail, RIGHT hand on his
 *  lower back, butt out; Jae Muay walking down forwards on tread 6 behind him, phone at the ear in her near RIGHT hand. Feet behind the upstand. */
export const STAIRS_PONG = {k: 4, z: 0.25}, STAIRS_JAE = {k: 6, z: -0.2};
const lfStairs = (p: Painter, c: YCam) => {
  paintStairs(p, c);
  const j = paintFigureAt(p, c, JAE, {at: treadAt(STAIRS_JAE.k, STAIRS_JAE.z), view: 'right', pose: 'P20', face: 'happy', t: 0.4, seed: 64600, fig: {walk: 0.15, stride: 0.8},
    held: (q, an, u) => { paintHeadband(q, an, u, PAL63.headPink, 'right', 64660); paintBangle(q, an.lHand, [-0.3, -1], u, 64670); }});
  const at = treadAt(STAIRS_PONG.k, STAIRS_PONG.z), g = camPoint(c, at)!, u = camUnit(c, at);
  const body = {view: 'left' as const, bend: 0.22, walk: 0.4, stride: 0.55};
  const rail = camPoint(c, railAt(at[0] - 0.08))!, shR = shoulderPoint(PONG_OFFICE, g, u, body, 'r'), hip = hipAnchor(PONG_OFFICE, g, u, body);
  const back: [number, number] = [hip[0] + 0.1 * u, hip[1] - 0.1 * u], elb: [number, number] = [shR[0] + 0.17 * u, shR[1] + 0.17 * u];
  const a = paintFigureAt(p, c, PONG_OFFICE, {at, view: 'left', pose: 'P01', face: 'ouch', t: 0.4, seed: 64100,
    fig: {...body, lArm: {to: rail, exact: true, fist: mittenThumbSide('left', 'back')}, rArm: {to: back, via: elb, exact: true, open: mittenThumbSide('right', 'back')}}});
  paintStairsNear(p, c);
  const [bu, bf] = armBones(PONG_OFFICE);
  return {a, j, rail: rail.map(r), back: back.map(r), armL: r((bu + bf) * u), reachRail: a && r(dist(a.lShoulder, rail)), upstandTop: camPoint(c, [at[0], -0.63 * at[0] + 0.25, 0.62])?.map(r)};
};

/** LF-THIGH (B04-SH04 mid): hero bundle mid-puff (radius 0.225, puff 0.5) with frayed threads and two tape patches; the toy crew of five
 *  (two carriers walking in with tape rolls, two taping, one riding) behind the orange siren cart on the lower bundle's top line. */
export const THIGH_MID = {heroR: 0.225, puff: 0.5, fray: 1, tape: 2, cartX: -0.23, light: 0.15};
const lfThigh = (p: Painter, c: YCam) => {
  const T = THIGH_MID;
  paintThigh(p, c, {heroR: T.heroR, puff: T.puff, fray: T.fray, tape: T.tape});
  const cart = paintSirenCart(p, c, T.cartX, T.light, 66500, T.heroR);
  const crew = paintCrew(p, c, CREW_MID, T.heroR);
  paintThighNear(p, c);
  return {cart: cart && cart.dome.map(r), crew: crew.map((m) => ({i: m.i, h: m.a && r(m.a.bottom - m.a.top), top: m.a && r(m.a.top), head: m.a?.head.map(r)}))};
};

const Painted = ({id, look}: {id: string; look: Look}) => {
  const paint = useCallback(({brush, frame: fr}: PaintContext) => {
    const p = makePainter(brush, {t: 0, frame: fr, seedBase: 63000, fade: look.paper});
    const log = (o: unknown) => console.log(`LOOK63 ${id} ${JSON.stringify(o)}`);
    if (look.kind === 'bath') { const x = lfBath(p, look.cam); log({pong: box(x.a), grips: x.grips, armMax: x.armMax, reach: x.reach, seatFront: x.m.seatFront?.map(r), lidTop: x.m.lidTop?.map(r), cisternTop: x.m.cisternTop?.map(r)}); }
    if (look.kind === 'gym') { const x = lfGym(p, look.cam); log({jae: box(x.a), pong: box(x.b), jaeSh: x.sh, fwd: x.fwd, ear: x.ear, elb: x.elb, armL: x.armL, u: x.u}); }
    if (look.kind === 'stairs') { const x = lfStairs(p, look.cam); log({pong: box(x.a), jae: box(x.j), rail: x.rail, back: x.back, armL: x.armL, reachRail: x.reachRail, upstandTop: x.upstandTop}); }
    if (look.kind === 'thigh') { const x = lfThigh(p, look.cam); log(x); }
  }, [id, look]);
  return <BrushCanvas paint={paint} paper={look.paper} />;
};

const Still = ({id}: {id: string}) => {
  const look = LOOK_DEFS[id];
  const props = getInputProps() as {caption?: boolean; guides?: boolean};
  const lab = {fontSize: 22, fontFamily: 'Noto Sans Thai', ...channelLabelLook('outline', '#2f4a2a')};
  return (
    <AbsoluteFill style={{background: look.paper}}>
      <Painted id={id} look={look} />
      <Grain opacity={0.05} />
      {props.caption !== false && look.caption && <>
        <Subtitles text={look.caption} style={{preset: 'outline', bottomEdgeY: CAPTION_BOTTOM, scale: 1.4, ...CAPTION_OUTLINE}} />
        <span lang="th" style={{position: 'absolute', top: 128, left: 120, ...lab}}>{defaultChrome.channelLabel}</span>
        {look.label !== false && <span lang="th" style={{position: 'absolute', top: 158, left: 120, ...lab}}>{STORY_LABEL}</span>}
      </>}
      {props.guides && <div style={{position: 'absolute', left: 0, right: 0, top: 1090, height: 254, borderTop: '2px dashed rgba(255,255,255,0.8)', borderBottom: '2px dashed rgba(255,255,255,0.8)'}} />}
    </AbsoluteFill>
  );
};

export const LOOKS = Object.fromEntries(Object.keys(LOOK_DEFS).map((id) => [id, () => <Still id={id} />])) as Record<string, () => ReactNode>;
