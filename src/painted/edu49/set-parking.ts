import {CAR_SEAT_HANDS, seatedGround} from '../kit/car-seat';
import {shoulderPoint, type FigPose} from '../kit/cast';
import {type ExpressionId} from '../kit/expressions';
import {ell, hardFill, inkLine, rectPts, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {paintFogBank} from '../kit/fog';
import {hash} from '../kit/hash';
import {openEyesT} from '../kit/mid-hands';
import {type Painter, type Pt} from '../kit/painter';
import {paintCarExterior, TONE_LIVE} from '../kit/sedan';
import {SEDAN_DRIVER_HIP} from '../kit/sedan-cabin';
import type {FaceState} from '../kit/head';
import type {V3} from '../kit/space';
import {camDepth, camPoint, camPoly, camUnit, type YCam} from '../kit/ycam';
import {C, FRIEND} from './cast49';
import {horizonY, paintPine} from './set-forest';

// SET-PARKING-LOT (Boss, 28 Nov 2026; EDU-EP49-BOARD-R2), world metres. `sedan-red` stands at CAR_AT facing +x (right-hand drive, so the
// driver sits on the +z side); the forest bush line runs absurdly close behind it at z -1.45 with cool misty pines beyond. Textured sky,
// foliage and asphalt (viewer check LF05, UT12). Friend (`man-parted`) is painted inside the cabin; the shot chooses his face.

const W = 1080;
const H = 1920;
export const CAR_AT: V3 = [0.45, 0, 0];
/** Friend's hip in car space: 18 cm forward of the kit driver hip, so his face sits clear of the B pillar in the front window. */
export const FRIEND_HIP: V3 = [SEDAN_DRIVER_HIP[0] + 0.18, SEDAN_DRIVER_HIP[1] + 0.03, SEDAN_DRIVER_HIP[2] + 0.1];

/** A leafy bush: dark base, then rows of leaf shapes, lighter toward the sun (upper left). */
export const paintBush = (p: Painter, c: YCam, seed: number, x: number, z: number, r: number, h: number) => {
  if (camDepth(c, [x, 0, z]) < 1) return;
  const q = camPoint(c, [x, 0, z]);
  if (!q) return;
  const u = camUnit(c, [x, 0, z]);
  if (q[0] < -u * r * 1.4 || q[0] > W + u * r * 1.4) return;
  const bumpy: Pt[] = Array.from({length: 22}, (_, i): Pt => {
    const a = Math.PI + (i / 21) * Math.PI, k = 0.9 + 0.18 * hash(seed + i);
    return [q[0] + Math.cos(a) * r * u * k, q[1] + Math.sin(a) * h * u * k];
  });
  hardFill(p, seed, '#3c5732', bumpy);
  for (let i = 0; i < 46; i++) {
    const a = Math.PI + hash(seed + i * 3) * Math.PI, d = Math.sqrt(hash(seed + i * 3 + 1)) * 0.98;
    const lx = q[0] + Math.cos(a) * r * u * d, ly = q[1] + Math.sin(a) * h * u * d - u * 0.03;
    const up = -Math.sin(a) * d - Math.cos(a) * d * 0.4;
    const col = up > 0.75 ? '#a2c374' : up > 0.4 ? C.sunLeaf : up > 0.1 ? C.sunLeafDark : '#466239';
    const s = u * (0.06 + 0.035 * hash(seed + i + 9)), th = (hash(seed + i + 5) - 0.5) * 2.4;
    const cs = Math.cos(th), sn = Math.sin(th);
    const leaf: Pt[] = ([[-1.25, 0], [-0.4, -0.55], [0.55, -0.45], [1.25, 0], [0.5, 0.5], [-0.45, 0.5]] as const).map(([a1, b1]): Pt => [lx + (a1 * cs - b1 * sn) * s, ly + (a1 * sn + b1 * cs) * s]);
    hardFill(p, seed + 100 + i, col, leaf);
    if (i % 3 === 0) inkLine(p, seed + 200 + i, [[lx - cs * s, ly - sn * s], [lx + cs * s, ly + sn * s]], {closed: false, color: '#2c4022', weight: 1.5});
  }
};

const paintSky = (p: Painter, c: YCam) => {
  const hz = horizonY(c);
  hardFill(p, 5001, C.warmSky, rectPts(-40, -40, W + 40, H + 40));
  [140, 260, 380].forEach((y, i) => washAt(p, 5060 + i, '#e9cfa0', 45, [[-90, -90], [W + 90, -90], [W + 90, y - 40], [760, y + 30], [430, y - 35], [180, y + 25], [-90, y - 10]], 0.3, 0.5));
  washAt(p, 5003, C.warmSkyLow, 220, rectPts(-60, hz - 420, W + 60, hz + 60), 0.3, 0.45);
  for (let i = 0; i < 6; i++) {
    const x = 80 + i * 210, y = 150 + 190 * hash(i + 12);
    washAt(p, 5004 + i, '#fff8ea', 160, ell(x, y, 130, 36, 14), 0.4, 0.55);
    washAt(p, 5012 + i, '#fffaf0', 140, ell(x + 55, y - 22, 70, 30, 12), 0.35, 0.55);
  }
  washAt(p, 5020, '#ffe3a1', 170, ell(150, 250, 90, 90, 18), 0.5, 0.35);
};

const paintAsphalt = (p: Painter, c: YCam) => {
  const gnd = camPoly(c, [[-30, 0, -2], [30, 0, -2], [30, 0, 14], [-30, 0, 14]]);
  if (gnd.length < 3) return;
  hardFill(p, 5030, C.asphalt, gnd);
  const patch = (x: number, z: number, rx: number, rz: number, n = 10) =>
    camPoly(c, Array.from({length: n}, (_, i): V3 => { const a = (i / n) * Math.PI * 2; return [x + Math.cos(a) * rx, 0.002, z + Math.sin(a) * rz]; }));
  for (let i = 0; i < 16; i++) {
    const x = -4 + hash(i + 301) * 9, z = -1 + hash(i + 303) * 6;
    if (camDepth(c, [x, 0, z]) > 1) washAt(p, 5031 + i, i % 2 ? C.asphaltLight : '#4e525a', 120, patch(x, z, 0.6 + hash(i) * 0.7, 0.35 + hash(i + 2) * 0.35), 0.25, 0.6);
  }
  for (let i = 0; i < 260; i++) {
    const x = -4 + hash(i + 401) * 9, z = -1 + hash(i + 601) * 6;
    if (camDepth(c, [x, 0, z]) < 1) continue;
    const q = camPoint(c, [x, 0.003, z]);
    if (!q || q[0] < 0 || q[0] > W || q[1] > H) continue;
    const u = camUnit(c, [x, 0, z]);
    hardFill(p, 5100 + i, i % 3 === 0 ? '#888d96' : i % 3 === 1 ? '#474a51' : '#6c7078', ell(q[0], q[1], Math.max(1.5, u * 0.012), Math.max(1, u * 0.006), 5));
  }
  // bay stripes (worn)
  for (const [i, x] of [-2.9, 3.3].entries()) {
    const s = camPoly(c, [[x, 0.004, -0.9], [x + 0.1, 0.004, -0.9], [x + 0.1, 0.004, 2.2], [x, 0.004, 2.2]]);
    if (s.length >= 3) { hardFill(p, 5400 + i, '#ddd6c6', s); washAt(p, 5410 + i, C.asphalt, 80, s, 0.05, 0.8); }
  }
};

/** `fig`: pose fields for Friend from the cabin camera (car space), e.g. an arm on the window sill (B05-SH03). `hip`: the shot's own seat hip
 *  in car space (default `FRIEND_HIP`; B05-SH03 leans him to the open window, fix R1 F-02). */
export type FriendState = {face?: ExpressionId; faceState?: Partial<FaceState>; fig?: (ic: YCam) => Partial<FigPose>; hip?: V3;
  /** R2 U-01 (opt-in): seated front arms, hands on the thighs (kit `CAR_SEAT_HANDS.thighs`, P31), hung from the seated shoulders. Without it
   *  the P01 targets are the standing ones (`poseFor` has no `sit`), so the upper arms rose from the seated shoulders to standing-elbow height
   *  beside his jaw and read as two slivers apart from the body. */
  seatedArms?: boolean;
  /** R2 U-01: card size factor (kit `scale`, uniform, so the cast proportions hold), so the shoulders clear the sill with the head under the roof rail. */
  scale?: number};

/** Front arms of a seated figure with its ground point `at` through `ic`, hands on the thighs (car-seat P31 offsets from each shoulder). */
const seatedThighArms = (ic: YCam, at: V3, scale = 1): Partial<FigPose> => {
  const g = camPoint(ic, at);
  if (!g) return {};
  const u = camUnit(ic, at) * scale, body = {view: 'front', sit: 1} as const, h = CAR_SEAT_HANDS.thighs;
  const px = (side: 'r' | 'l', q: Pt): Pt => { const sh = shoulderPoint(FRIEND, g, u, body, side); return [sh[0] + q[0] * u, sh[1] - q[1] * u]; };
  return {rArm: {via: px('r', h.r.via), to: px('r', h.r.to)}, lArm: {via: px('l', h.l.via), to: px('l', h.l.to)}};
};

/** Sky, cool pines, bush line, asphalt, the bushes and `sedan-red` with Friend inside. Figures outside the car are painted by the shot after this. */
export const paintParkingLot = (p: Painter, c: YCam, {t, friend = {}}: {t: number; friend?: FriendState}) => {
  paintSky(p, c);
  // the misty forest edge behind the lot
  for (let i = 0; i < 20; i++) {
    const x = -9 + i * 0.95 + (hash(i + 501) - 0.5) * 1.3, z = -4.2 - hash(i + 503) * 3.2;
    paintPine(p, c, 5500 + i * 70, x, z, 2.8 + hash(i + 505) * 3.4, 0.65 + hash(i + 507) * 0.5, i % 2 ? '#5a7568' : '#47635a');
  }
  paintFogBank(p, {y: horizonY(c) - 90, height: 190, width: W, color: '#cfd8cf', density: 0.55, t, seed: 5600});
  paintAsphalt(p, c);
  const verge = camPoly(c, [[-30, 0.003, -2.4], [30, 0.003, -2.4], [30, 0.003, -1.5], [-30, 0.003, -1.5]]);
  if (verge.length >= 3) hardFill(p, 5650, '#5d7342', verge);
  for (let i = 0; i < 15; i++) {
    const x = -6.6 + i * 0.92, z = -1.45 - 0.3 * hash(i + 701);
    paintBush(p, c, 5700 + i * 300, x, z, 0.64 + 0.18 * hash(i + 703), 1.15 + 0.6 * hash(i + 705));
  }
  const carCam: YCam = {...c, x: c.x - CAR_AT[0], z: c.z - CAR_AT[2]};
  paintCarExterior(p, carCam, {
    seed: 5100, glassOp: 24, inkBreakWheels: true, softShadow: true, dry: true, clearDriverWindow: true, bonnetBehind: true,
    // afternoon sun: the soft contact shadow (kit `softShadow`, hard batch) in a warm shade on the asphalt, darker at the tyres
    tone: (hex) => (hex === '#121519' ? '#2c2a2b' : hex === '#0d0f12' ? '#1d1c1e' : TONE_LIVE(hex)),
    inside: (ip, ic) => {
      const hip = friend.hip ?? FRIEND_HIP, sc = friend.scale ?? 1, g0 = seatedGround(FRIEND, hip, 'front');
      // a scaled card keeps its hip on the seat: the ground point rises by the hip height the scale removes
      const at: V3 = [g0[0], hip[1] - (hip[1] - g0[1]) * sc, g0[2]];
      paintFigureAt(ip, ic, FRIEND, {
        at, view: 'front', pose: 'P01', ...(friend.scale ? {scale: sc} : {}), face: friend.face ?? 'neutral', faceState: friend.faceState,
        t: openEyesT(FRIEND.seed), shadow: false, fig: {sit: 1, ...(friend.seatedArms ? seatedThighArms(ic, at, sc) : {}), ...friend.fig?.(ic)},
      });
    },
  });
};
