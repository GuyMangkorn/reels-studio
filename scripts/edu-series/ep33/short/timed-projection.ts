// EDU-EP33 W5.1 timed-sheet projections (Film, 2026-11-22, EDU-EP33-SS-R1): every world-space camera key of the timed sheet through the
// kit camPoint/camUnit (the renderer's yaw camera). Lead heights are scaled from the measured W3 gate silhouettes (build notes, polish
// handoff): Khaotu 231 px and Som 155 px at ROOM_CAM, Khaotu head 560 px at FACE_CAM, DOG A 282 px at STUDY_CAM. People: 1.75 m.
//   node --import tsx scripts/edu-series/ep33/short/timed-projection.ts
import {camPoint, camUnit, type YCam} from '../../../../src/painted/kit/ycam';
import {ROOM_CAM, FACE_CAM} from '../../../../src/painted/edu33/room';
import {STUDY_CAM} from '../../../../src/painted/edu33/study';
type V3 = [number, number, number];
const D = Math.PI / 180;
const cam = (x: number, y: number, z: number, yaw: number, pitch: number, f: number, hy: number, cx = 0): YCam =>
  ({x, y, z, yaw: yaw * D, pitch: pitch * D, f, hy, cx});
const K: V3 = [-0.32, 0, 0], S: V3 = [0.32, 0, 0], A: V3 = [-0.6, 0, 0.3];
// Calibration: projected silhouette px per camUnit (px per metre at the ground point).
const kDog = 231 / camUnit(ROOM_CAM, K), kCat = 155 / (1.6 * camUnit(ROOM_CAM, S));
const kHead = 560 / camUnit(FACE_CAM, K), kThai = 282 / camUnit(STUDY_CAM, A);
const r = (p: number[] | null) => (p ? p.map((v) => Math.round(v)).join(',') : 'off');
type Probe = {pt: V3; kind: 'dog' | 'cat' | 'head' | 'thai' | 'man' | 'pt'; scale?: number};
const report = (name: string, c: YCam, probes: Record<string, Probe>) => {
  const out: string[] = [];
  for (const [k, p] of Object.entries(probes)) {
    const g = camPoint(c, p.pt), u = camUnit(c, p.pt) * (p.scale ?? 1);
    if (p.kind === 'pt') out.push(`${k} ${r(g)}`);
    else if (p.kind === 'man') out.push(`${k} feet ${r(g)} head ${r(camPoint(c, [p.pt[0], 1.75, p.pt[2]]))}`);
    else {
      const h = {dog: kDog, cat: kCat * 1.6, head: kHead, thai: kThai}[p.kind] * u;
      out.push(`${k} g ${r(g)} h ${Math.round(h)}px top ${g ? Math.round(g[1] - h) : '-'}`);
    }
  }
  console.log(name.padEnd(16), out.join(' | '));
};
const dog = (pt: V3, scale = 1): Probe => ({pt, kind: 'dog', scale});
const som = (pt: V3): Probe => ({pt, kind: 'cat'});
const man = (pt: V3): Probe => ({pt, kind: 'man'});
const pt = (p: V3): Probe => ({pt: p, kind: 'pt'});
console.log('calib kDog', kDog.toFixed(3), 'kCat', kCat.toFixed(3), 'kHead', kHead.toFixed(3), 'kThai', kThai.toFixed(3));

// Space L (brief set plan). Keys: S = start, E = end.
const LINEUP = cam(0.0, 0.55, 1.6, 0, -2, 1000, 640);
const MV_S = ROOM_CAM, MV_E = cam(-1.25, 0.8, 2.3, 26, -6, 810, 804, 228);
const L: [string, YCam, Record<string, Probe>][] = [
  ['B01-SH01 S', FACE_CAM, {headK: {pt: K, kind: 'head'}}],
  ['B01-SH01 E', cam(-0.32, 0.66, 0.84, 0, -1, 2050, 470), {headK: {pt: K, kind: 'head'}}],
  ['B01-SH02 S', cam(-0.32, 0.6, 1.15, 0, -1, 1500, 560), {K: dog(K), S: som(S)}],
  ['B01-SH02 E', LINEUP, {K: dog(K), S: som(S), chartL: pt([-0.35, 1.6, -1]), chartR: pt([0.35, 0, -1])}],
  ['B02-SH01 S', MV_S, {K: dog(K), S: som(S), C1: pt([-0.95, 0, 0.45]), tag1: pt([-0.6, 0.06, 0.75]), sofaBackArmTop: pt([-2.16, 0.59, -0.04]), sofaBackArmLow: pt([-2.16, 0.28, -0.2]), doorL: pt([-2.4, 2.05, -1]), shelfR: pt([1.7, 1.3, -1])}],
  ['B02-SH01 E', MV_E, {K: dog(K), S: som(S), C1: pt([-0.95, 0, 0.45]), sofaBackArmTop: pt([-2.16, 0.59, -0.04]), doorL: pt([-2.4, 2.05, -1]), shelfR: pt([1.7, 1.3, -1])}],
  ['B02-SH02 S', cam(0.3, 0.62, 1.3, -36, 3, 900, 900), {K: dog(K), owner: man([-1.95, 0, -0.85]), doorTop: pt([-1.95, 2.05, -1])}],
  ['B02-SH02 E', cam(0.22, 0.62, 1.15, -35, 3, 900, 900), {K: dog(K), owner: man([-1.95, 0, -0.85])}],
  ['B02-SH04 S', cam(-0.25, 0.5, 1.1, -4, -2, 1100, 760), {K: dog(K), S: som(S), owner3: man([0.05, 0, -0.65]), arm: pt([-0.15, 1.3, -0.45])}],
  ['B02-SH04 E', cam(0.32, 0.48, 0.95, 0, -2, 1100, 760), {S: som(S), K: dog(K), owner3: man([0.05, 0, -0.65]), arm: pt([-0.15, 1.3, -0.45])}],
  ['B04-SH01 S', cam(-0.2, 1.2, 0.35, 103, -6, 1000, 900), {plate: pt([2.45, 0.9, 0.95]), tail: pt([0.95, 0, 0.5]), tag2: pt([1.2, 0.06, 0.7])}],
  ['B04-SH01 E', cam(0.0, 1.12, 0.35, 98, -38, 1000, 900), {plate: pt([2.45, 0.9, 0.95]), tail: pt([0.95, 0, 0.5]), tag2: pt([1.2, 0.06, 0.7]), C2chalkFar: pt([1.25, 0, 0.75])}],
  ['B04-SH02 P1', cam(-1.95, 1.62, -0.05, 180, 0, 1600, 760), {ownerHead: pt([-1.95, 1.62, -0.85])}],
  ['B04-SH02 P2', cam(-0.32, 0.62, 0.9, 0, -1, 1500, 700), {headK: {pt: K, kind: 'head', scale: 1}}],
  ['B04-SH02 P3', cam(0.32, 0.5, 0.75, 0, -1, 1500, 760), {S: som(S)}],
  ['B04-SH03 S', cam(-0.32, 0.62, 1.0, -3, -1, 1500, 560), {headK: {pt: K, kind: 'head'}, K: dog(K)}],
  ['B04-SH03 E', cam(-0.32, 0.6, 0.9, 2, -1, 1500, 560), {headK: {pt: K, kind: 'head'}, K: dog(K)}],
  ['B05-SH01 S', cam(0.62, 0.55, 0.9, 17, -18, 1000, 760), {shards: pt([1.2, 0, -0.4]), tag3: pt([0.85, 0.06, -0.25]), shelfEdge: pt([1.2, 1.3, -0.75])}],
  ['B05-SH01 E', cam(0.7, 0.5, 0.75, 19, -20, 1000, 760), {shards: pt([1.2, 0, -0.4]), tag3: pt([0.85, 0.06, -0.25])}],
  ['B05-SH02 S', cam(-0.75, 0.62, 0.95, -38, -2, 1050, 900), {D: dog([-1.6, 0, -0.35]), knob: pt([-1.6, 0.95, -1])}],
  ['B05-SH02 E', cam(-0.85, 0.62, 0.75, -34, -2, 1050, 900), {D: dog([-1.6, 0, -0.35]), knob: pt([-1.6, 0.95, -1])}],
  ['B05-SH03 S', cam(1.0, 0.7, 1.4, 4, -10, 1100, 760), {shards: pt([1.2, 0, -0.4]), shelfSom: som([1.2, 1.3, -0.88])}],
  ['B05-SH03 E', cam(1.18, 1.38, 0.55, 0, 0, 1200, 760), {shelfSom: som([1.2, 1.3, -0.88]), ring: pt([1.2, 1.3, -0.88])}],
  ['B06-SH01 S', cam(1.55, 0.5, 1.5, 31, 12, 1000, 880), {posterC: pt([2.65, 1.25, -0.34]), Kf: dog([2.45, 0, 0.15]), owner: man([2.8, 0, 0.0])}],
  ['B06-SH01 E', cam(1.95, 0.55, 1.0, 28, 14, 1100, 820), {posterC: pt([2.65, 1.25, -0.34]), Kf: dog([2.45, 0, 0.15]), Kfhead: {pt: [2.45, 0, 0.15], kind: 'head'}}],
  ['B06-SH02 S', cam(-1.45, 0.45, 1.65, -140, 44, 950, 960), {camM: pt([-2.9, 2.45, 3.3]), stoolTop: pt([-2.55, 0.45, 3.05]), ownerHead: pt([-2.55, 2.2, 3.05]), Km: dog([-2.05, 0, 2.6])}],
  ['B06-SH02 E', cam(-1.5, 0.45, 1.72, -145, -2, 1050, 960), {camM: pt([-2.9, 2.45, 3.3]), stoolTop: pt([-2.55, 0.45, 3.05]), Km: dog([-2.05, 0, 2.6]), Kmhead: {pt: [-2.05, 0, 2.6], kind: 'head'}}],
  ['B07-SH04 S', cam(-0.05, 1.0, 2.6, -8, 4, 900, 740), {owner: man([-0.55, 0, 0.75]), S: som(S), K: dog(K)}],
  ['B07-SH04 E', cam(0.0, 0.98, 2.4, -6, 4, 900, 740), {owner: man([-0.55, 0, 0.75]), S: som(S), K: dog(K)}],
  ['B07-SH05 S', LINEUP, {K: dog(K), S: som(S)}],
  ['B07-SH05 E', cam(0.1, 0.53, 1.4, 1, -2, 1100, 640), {K: dog(K), S: som(S)}],
  ['B07-SH06 S', cam(0.05, 0.22, 0.62, -12, -18, 1000, 760), {tailC: pt([-0.08, 0, 0.02]), tipL: pt([-0.2, 0, 0.06]), tipR: pt([0.04, 0, 0.06]), hip: pt([-0.2, 0.15, -0.05])}],
  ['B07-SH06 E', cam(0.05, 0.22, 0.55, -12, -18, 1000, 760), {tailC: pt([-0.08, 0, 0.02]), tipL: pt([-0.2, 0, 0.06]), tipR: pt([0.04, 0, 0.06])}],
];
for (const [n, c, p] of L) report(n, c, p);

// Space B (bedroom, origin bed centre).
report('B02-SH03 S', cam(0.6, 0.6, 1.5, -20, -16, 1000, 760), {bed: dog([0, 0.08, 0], 0.62)});
report('B02-SH03 E', cam(0.5, 0.55, 1.2, -16, -18, 1000, 760), {bed: dog([0, 0.08, 0], 0.62)});

// Space S (study, origin the white X). Dog A at A; owner A (0.6, 0, 0.2); researcher gate spot (-0.31, 0, -1.4).
const SR = [-0.31, 0, -1.4] as V3;
report('B03-SH01 S', STUDY_CAM, {A: {pt: A, kind: 'thai'}, ownerA: man([0.6, 0, 0.2]), res: man(SR), door: pt([1.25, 0, -2])});
report('B03-SH01 E', cam(-1.0, 1.05, 2.6, 18, -10, 1000, 792, -100), {A: {pt: A, kind: 'thai'}, ownerDoor: man([1.25, 0, -1.9]), res: man(SR), X: pt([0, 0, 0])});
report('B03-SH02 S', cam(0.15, 1.15, 2.3, -6, -12, 1000, 760), {A: {pt: A, kind: 'thai'}, res: man(SR), resX: man([0.05, 0, -0.35]), X: pt([0, 0, 0]), ownerDoor: man([1.25, 0, -1.9])});
report('B03-SH02 E', cam(0.1, 1.1, 2.0, -2, -12, 1000, 760), {A: {pt: A, kind: 'thai'}, resX: man([0.05, 0, -0.35]), ownerIn: man([1.0, 0, -1.3])});
report('B03-SH03 A', cam(-0.6, 0.9, 1.9, 0, -8, 900, 760), {A: {pt: A, kind: 'thai'}, ownerBehind: man([-0.6, 0, -0.5])});
report('B03-SH03 A E', cam(-0.6, 0.88, 1.75, 0, -8, 900, 760), {A: {pt: A, kind: 'thai'}, ownerBehind: man([-0.6, 0, -0.5])});
report('B03-SH04 S', cam(-0.6, 0.45, 1.25, 0, -2, 1100, 760), {A: {pt: A, kind: 'thai'}});
report('B03-SH04 E', cam(-0.6, 0.45, 1.05, 0, -2, 1100, 760), {A: {pt: A, kind: 'thai'}, legs: pt([-0.8, 0.5, 0.55]), legsFoot: pt([-0.8, 0, 0.55])});
report('B03-SH05 S', cam(-0.475, 0.45, 1.19, -8, -2, 1050, 760), {A: {pt: A, kind: 'thai'}, mouth: pt([-0.6, 0.42, 0.42])});
report('B03-SH05 E', cam(-0.663, 0.45, 1.198, 4, -2, 1050, 760), {A: {pt: A, kind: 'thai'}, mouth: pt([-0.6, 0.42, 0.42])});

// CCTV: fixed M (gate M_CAM). Digital zoom is a picture crop on top (2.2x about (613, 580) for the shelf; K crop below).
const M = cam(-2.9, 2.45, 3.3, 43, -24, 1450, 860);
report('B07 M wide', M, {K: dog(K), C1: pt([-0.95, 0, 0.45]), C2: pt([0.95, 0, 0.5]), shelfSom: som([1.48, 1.3, -0.84]), vase: pt([1.2, 1.3, -0.88]), door: pt([-1.95, 1.0, -1])});
report('B07 M SomC1', M, {SomC1: som([-0.75, 0, 0.45]), SomTrot: som([0.3, 0, 0.6]), plate: pt([2.45, 0.9, 0.95]), C3: pt([1.2, 0, -0.4]), trotIn: pt([1.9, 0, 0.6]), trotOut: pt([-1.7, 0, 0.1]), trotMid: pt([0.2, 0, 0.45]), fishPick: pt([1.45, 0, 0.55])});
