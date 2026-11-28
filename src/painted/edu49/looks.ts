import {activityFace} from '../kit/activity-mouths';
import {type Arm, type CastDef} from '../kit/cast';
import {ell, hardFill, inkLine, rectPts, washAt} from '../kit/draw';
import {paintFigureAt} from '../kit/figure-at';
import {paintFogBank} from '../kit/fog';
import {bodyAt, bodyFor, MID_HAND_SIZE, MID_POLE, midHands3D, openEyesT, placeMidHand, type Body, type MidCell, type MidPlaced} from '../kit/mid-hands';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import {CAR, paintCarExterior} from '../kit/sedan';
import {SEDAN_DRIVER_HIP} from '../kit/sedan-cabin';
import {seatedGround} from '../kit/car-seat';
import type {V3} from '../kit/space';
import {camDist, camPoint, camPoly, camUnit, orbitYCam, type YCam} from '../kit/ycam';

// EDU-EP49-SHORT W3.1 look frames (Boss, 28 Nov 2026; EDU-EP49-BRIEF-R1 & EDU-EP49-BOARD-R1):
// 5 planned look frames (LF01–LF05) + 2 feasibility checks (FS01: Hands3D + mist/bush leaves, FS02: B04-SH03 mist-veil occlusion FC-OPT-01).
// Every frame is a pure function of `t` with seeded washes (`still`) and no Math.random().

export const KONG: CastDef = PEOPLE['man-spiky'];
export const FRIEND: CastDef = PEOPLE['man-parted'];

const C = {
  // SET-FOREST-MIST (EDU-EP49-BRIEF-R1)
  skyMist: '#6c8594',
  skyTop: '#243542',
  pineDeep: '#1e2d38',
  pineMid: '#2b3e4c',
  trunkMid: '#354b59',
  mossDark: '#262e24',
  mossMid: '#33402f',
  mud: '#3b352c',
  mudDark: '#25201a',
  mistLight: '#8ea6b4',
  mistPale: '#b8cad4',
  ribbon: '#e03131',
  ribbonDark: '#8c1a1a',
  // INSERT-RESEARCH
  slateBg: '#1b2631',
  slateMid: '#263544',
  slateText: '#e8eef2',
  amber: '#f59f00',
  greenOk: '#51cf66',
  blueRef: '#74c0fc',
  // INSERT-MAP
  canopyDark: '#1d2b24',
  canopyMid: '#2f4438',
  trailGlow: '#ff6b35',
  // SET-PARKING-LOT
  warmSky: '#f7e6c4',
  warmSkyLow: '#fcefd6',
  sunLeaf: '#7fa668',
  sunLeafDark: '#4f6e3f',
  asphalt: '#5a5e66',
  asphaltLight: '#707580',
};

export type LookDef = {
  paper: string;
  t: number;
  caption?: string;
  label: boolean;
  paint: (p: Painter) => void;
};

const W = 1080;
const H = 1920;

const poly2 = (c: YCam, pts: V3[]): Pt[] => camPoly(c, pts);
const pt2 = (c: YCam, v: V3): Pt | null => camPoint(c, v);

/** Pine silhouette column in world space for SET-FOREST-MIST. */
const paintPine = (p: Painter, c: YCam, seed: number, x: number, z: number, h: number, r: number, col: string) => {
  const base = pt2(c, [x, 0, z]);
  const top = pt2(c, [x, h, z]);
  if (!base || !top) return;
  const u = camUnit(c, [x, 0, z]);
  const tw = Math.max(4, u * r * 0.22);
  // Trunk
  hardFill(p, seed, mixColor(col, '#10181f', 0.35), [
    [base[0] - tw, base[1]],
    [base[0] + tw, base[1]],
    [top[0] + tw * 0.4, top[1]],
    [top[0] - tw * 0.4, top[1]],
  ]);
  // Layered boughs
  for (let tier = 0; tier < 3; tier++) {
    const ty = h * (0.35 + tier * 0.22);
    const tyTop = h * (0.62 + tier * 0.2);
    const bw = r * (1.15 - tier * 0.25);
    const l = pt2(c, [x - bw, ty, z]);
    const ri = pt2(c, [x + bw, ty, z]);
    const pk = pt2(c, [x, tyTop, z]);
    if (l && ri && pk) washAt(p, seed + 10 + tier, col, 225, [l, pk, ri], 0.2, 0.3);
  }
};

/** Crooked hero tree at (0, 0, 0) with bright red ribbon (#e03131) tied at y = 1.35 m. */
const paintHeroTree = (p: Painter, c: YCam, seed: number, ribbonScale = 1) => {
  // Trunk segments with slight organic crook (leans right at mid, back at top)
  const segs: [number, number, number][] = [
    [0, 0, 0.23],
    [0.08, 0.7, 0.19],
    [-0.12, 1.35, 0.17],
    [-0.04, 2.2, 0.14],
    [0.18, 3.2, 0.10],
  ];
  const leftPts: Pt[] = [];
  const rightPts: Pt[] = [];
  for (const [wx, wy, rad] of segs) {
    const lp = pt2(c, [wx - rad, wy, 0]);
    const rp = pt2(c, [wx + rad, wy, 0]);
    if (lp && rp) {
      leftPts.push(lp);
      rightPts.unshift(rp);
    }
  }
  const trunkPoly = [...leftPts, ...rightPts];
  if (trunkPoly.length >= 4) {
    hardFill(p, seed, '#2d3b44', trunkPoly);
    // Bark texture strokes (UT12)
    for (let i = 0; i < 4; i++) {
      const y0 = 0.2 + i * 0.65;
      const a = pt2(c, [-0.08 + (i % 2) * 0.1, y0, 0.12]);
      const b = pt2(c, [-0.05 + (i % 2) * 0.08, y0 + 0.45, 0.12]);
      if (a && b) inkLine(p, seed + 10 + i, [a, b], {closed: false, color: '#1b242a', weight: 2.2});
    }
    inkLine(p, seed + 20, trunkPoly, {color: '#171f24', weight: 2.5});
  }
  // Crooked side branch & upper canopy boughs (so it reads as a living crooked tree, not a cut pole)
  const b0 = pt2(c, [-0.04, 2.0, 0]);
  const b1 = pt2(c, [-0.85, 2.55, 0.2]);
  const b2 = pt2(c, [-1.25, 2.75, 0.3]);
  if (b0 && b1 && b2) {
    inkLine(p, seed + 25, [b0, b1, b2], {closed: false, color: '#26333b', weight: 18});
  }
  const b3 = pt2(c, [0.10, 2.6, 0]);
  const b4 = pt2(c, [0.75, 3.05, 0.1]);
  if (b3 && b4) {
    inkLine(p, seed + 26, [b3, b4], {closed: false, color: '#26333b', weight: 14});
  }
  const crown = pt2(c, [0.05, 3.1, 0]);
  if (crown) {
    const cu = camUnit(c, [0.05, 3.1, 0]);
    washAt(p, seed + 27, '#1b2a26', 215, ell(crown[0], crown[1], cu * 1.1, cu * 0.55, 14), 0.25, 0.35);
    washAt(p, seed + 28, '#23352f', 200, ell(crown[0] - cu * 0.75, crown[1] + cu * 0.25, cu * 0.7, cu * 0.38, 12), 0.25, 0.35);
  }
  // Vivid red ribbon tied around trunk at y = 1.35 m (x = -0.12)
  const rx = -0.12;
  const ry = 1.35;
  const u = camUnit(c, [rx, ry, 0]);
  const ribBand = poly2(c, [
    [rx - 0.19, ry + 0.045 * ribbonScale, 0.18],
    [rx + 0.19, ry + 0.045 * ribbonScale, 0.18],
    [rx + 0.19, ry - 0.045 * ribbonScale, 0.18],
    [rx - 0.19, ry - 0.045 * ribbonScale, 0.18],
  ]);
  if (ribBand.length >= 3) {
    hardFill(p, seed + 30, C.ribbon, ribBand);
    inkLine(p, seed + 31, ribBand, {color: C.ribbonDark, weight: 2});
  }
  // Bow loops & fluttering tails (right side of trunk so it silhouettes cleanly against mist)
  const bowC = pt2(c, [rx + 0.16, ry, 0.19]);
  if (bowC) {
    const s = Math.max(18, u * 0.13 * ribbonScale);
    const loop1 = ell(bowC[0] + s * 0.65, bowC[1] - s * 0.25, s * 0.7, s * 0.42, 12, -0.35);
    const loop2 = ell(bowC[0] + s * 0.55, bowC[1] + s * 0.25, s * 0.65, s * 0.38, 12, 0.35);
    const tail1: Pt[] = [bowC, [bowC[0] + s * 1.4, bowC[1] + s * 0.55], [bowC[0] + s * 1.2, bowC[1] + s * 0.85], [bowC[0] + s * 0.2, bowC[1] + s * 0.2]];
    const tail2: Pt[] = [bowC, [bowC[0] + s * 1.1, bowC[1] + s * 1.15], [bowC[0] + s * 0.75, bowC[1] + s * 1.25], [bowC[0] + s * 0.1, bowC[1] + s * 0.25]];
    hardFill(p, seed + 32, C.ribbon, tail1);
    hardFill(p, seed + 33, C.ribbon, tail2);
    hardFill(p, seed + 34, '#ef4444', loop1);
    hardFill(p, seed + 35, C.ribbon, loop2);
    inkLine(p, seed + 36, loop1, {color: C.ribbonDark, weight: 2});
    inkLine(p, seed + 37, tail1, {color: C.ribbonDark, weight: 1.8});
  }
};

/** SET-FOREST-MIST shared environment: sky, ground, pines, mist banks. */
const paintForestMistSet = (p: Painter, c: YCam, t: number, seedBase: number, {mistDensity = 1, footprints = false, boulder = true, bush = true}: {mistDensity?: number; footprints?: boolean; boulder?: boolean; bush?: boolean} = {}) => {
  // 1. Sky & mist backdrop (opaque fills first per DF-20261030 / DF-20261120)
  hardFill(p, seedBase + 1, C.skyTop, rectPts(0, 0, W, H));
  washAt(p, seedBase + 2, C.skyMist, 190, rectPts(0, 320, W, 1180), 0.3, 0.25);
  // 2. Ground plane (moss + mud)
  const gnd = poly2(c, [[-18, 0, -18], [18, 0, -18], [18, 0, 12], [-18, 0, 12]]);
  if (gnd.length >= 3) {
    hardFill(p, seedBase + 5, C.mossDark, gnd);
    const midPatch = poly2(c, [[-6, 0.002, -4], [6, 0.002, -4], [6, 0.002, 5], [-6, 0.002, 5]]);
    if (midPatch.length >= 3) washAt(p, seedBase + 6, C.mossMid, 160, midPatch, 0.35, 0.4);
  }
  // 3. Background pines (r = 6..12 m)
  const bgPines: [number, number, number, number][] = [
    [-4.5, -8.5, 7.5, 1.4], [-1.8, -9.5, 8.2, 1.5], [1.6, -8.8, 7.8, 1.3], [4.8, -7.8, 7.2, 1.4],
    [-6.2, -5.2, 6.8, 1.2], [5.8, -5.0, 6.9, 1.2], [-3.2, -5.5, 6.4, 1.1], [3.1, -5.8, 6.5, 1.1],
  ];
  bgPines.forEach(([x, z, h, r], i) => paintPine(p, c, seedBase + 20 + i * 15, x, z, h, r, C.pineDeep));
  // Far mist bank
  paintFogBank(p, {y: 720, height: 340, width: W, color: C.mistLight, density: 0.75 * mistDensity, t, seed: seedBase + 200});
  // 4. Optional muddy circular footprints around (0, 0, 0)
  if (footprints) {
    const track = poly2(c, Array.from({length: 16}, (_, i): V3 => {
      const a = (i / 16) * Math.PI * 2;
      return [Math.cos(a) * 1.55, 0.005, Math.sin(a) * 1.55];
    }));
    if (track.length >= 3) inkLine(p, seedBase + 220, track, {color: C.mud, weight: 28});
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      const r = 1.48 + (i % 2 === 0 ? 0.14 : -0.14);
      const fp = pt2(c, [Math.cos(a) * r, 0.008, Math.sin(a) * r]);
      if (fp) {
        const u = camUnit(c, [Math.cos(a) * r, 0, Math.sin(a) * r]);
        hardFill(p, seedBase + 230 + i, C.mudDark, ell(fp[0], fp[1], Math.max(6, u * 0.075), Math.max(4, u * 0.045), 8, a + Math.PI / 2));
      }
    }
  }
  // 5. Landmarks (boulder / fern bush)
  if (boulder) {
    const bPts = poly2(c, [[-2.9, 0, 1.8], [-2.1, 0, 1.7], [-2.0, 0.65, 2.0], [-2.4, 0.88, 2.0], [-2.95, 0.55, 2.1]]);
    if (bPts.length >= 3) {
      hardFill(p, seedBase + 260, '#3a4248', bPts);
      inkLine(p, seedBase + 261, bPts, {color: '#1b2024', weight: 2});
    }
  }
  if (bush) {
    const fPts = poly2(c, [[1.7, 0, 2.3], [2.7, 0, 2.3], [2.85, 0.72, 2.4], [2.2, 0.95, 2.5], [1.6, 0.68, 2.4]]);
    if (fPts.length >= 3) {
      hardFill(p, seedBase + 270, '#2e4535', fPts);
      inkLine(p, seedBase + 271, fPts, {color: '#18261c', weight: 2});
    }
  }
  // Mid mist bank
  paintFogBank(p, {y: 1020, height: 280, width: W, color: C.mistPale, density: 0.55 * mistDensity, t, seed: seedBase + 290});
};

// ---------------------------------------------------------------------------
// LF01: SET-FOREST-MIST / Hook (B01-SH01)
// ER15 frame 0: crooked tree + vivid red ribbon + muddy circular footprints + distant hiker silhouette
// เรื่องสมมุติ: OFF | Caption K01: "ทำไมคนหลงป่า"
// ---------------------------------------------------------------------------
export const LF01_CAM: YCam = orbitYCam([0, 0, 0], 3.6, (14 * Math.PI) / 180, 0.95, 900, 960);

const paintLF01 = (p: Painter) => {
  const c = LF01_CAM;
  paintForestMistSet(p, c, 0, 1000, {mistDensity: 1.0, footprints: true, boulder: false, bush: false});
  // Distant lone hiker silhouette in thick mist behind tree (0.45, 0, -2.6), back view, blurred/tinted into mist
  paintFigureAt(p, c, KONG, {
    at: [0.45, 0, -2.6],
    view: 'back',
    pose: 'P01',
    face: 'neutral',
    t: 0.5,
    tint: {to: C.mistLight, u: 0.68},
    shadow: {color: '#1a2329', op: 45},
  });
  // Extra mist veil partially wrapping the distant hiker
  paintFogBank(p, {y: 940, height: 240, width: W, color: C.mistLight, density: 0.42, t: 0, seed: 1350});
  // Hero crooked tree + vivid red ribbon (#e03131) at (0, 0, 0)
  paintHeroTree(p, c, 1400, 1.15);
  // Foreground dark framing branches (UT12 / UT12a: darker, lower contrast)
  hardFill(p, 1500, '#141e26', [[0, 0], [260, 0], [180, 240], [40, 320], [0, 290]]);
  hardFill(p, 1501, '#141e26', [[W, 0], [W - 220, 0], [W - 140, 210], [W, 270]]);
};

// ---------------------------------------------------------------------------
// LF02: SET-FOREST-MIST / Kong (B02-SH01)
// Kong (man-spiky) strutting into the misty forest, smug face
// เรื่องสมมุติ: ON | Caption: "อย่างก้อง เดินเข้าป่า\nแบบไม่ดูแผนที่"
// ---------------------------------------------------------------------------
export const LF02_CAM: YCam = orbitYCam([0, 0, 0], 2.55, (24 * Math.PI) / 180, 1.25, 900, 820);

const paintLF02 = (p: Painter) => {
  const c = LF02_CAM;
  paintForestMistSet(p, c, 0.5, 2000, {mistDensity: 0.9, footprints: false, boulder: true, bush: true});
  // Midground pines on sides
  paintPine(p, c, 2320, -2.8, -1.8, 5.8, 1.1, C.pineMid);
  paintPine(p, c, 2340, 2.9, -1.6, 5.6, 1.0, C.pineMid);
  // Kong strutting: mid-stride P01/walk pose, smug expression
  paintFigureAt(p, c, KONG, {
    at: [-0.15, 0, 0.2],
    view: 'front',
    pose: 'P01',
    face: 'smug',
    t: openEyesT(KONG.seed),
    fig: {
      lean: 0.04,
      step: 0.24,
    },
    shadow: {color: '#18201b', op: 70},
  });
  // Low mist drift around ankles
  paintFogBank(p, {y: 1360, height: 180, width: W, color: C.mistLight, density: 0.32, t: 0.5, seed: 2500});
};

// ---------------------------------------------------------------------------
// LF03: INSERT-RESEARCH (B04-SH01)
// Overcast forest field-trial diagram: 4 walkers curving off-line on dark-slate canvas
// เรื่องสมมุติ: ON | Caption: "นักวิจัยจับคนเดินกลางป่ามืดครึ้ม"
// ---------------------------------------------------------------------------
const paintLF03 = (p: Painter) => {
  // Dark-slate canvas with subtle painted forest & overcast cloud silhouettes
  hardFill(p, 3001, C.slateBg, rectPts(0, 0, W, H));
  washAt(p, 3002, C.slateMid, 160, rectPts(60, 240, W - 60, 1280), 0.35, 0.35);
  // Subtle pine & cloud texture in background (UT12a: low contrast, stays under diagram)
  for (let i = 0; i < 6; i++) {
    const cx = 140 + i * 160;
    washAt(p, 3010 + i, '#151e27', 180, [[cx - 50, 420], [cx, 290], [cx + 50, 420]], 0.2, 0.3);
  }
  // Straight target reference line (dashed green/blue)
  for (let y = 340; y < 1040; y += 52) {
    inkLine(p, 3030 + y, [[540, y], [540, y + 28]], {closed: false, color: C.blueRef, weight: 4});
  }
  // Target beacon at top
  hardFill(p, 3050, C.greenOk, ell(540, 310, 22, 22, 16));
  inkLine(p, 3051, ell(540, 310, 38, 38, 18), {color: C.greenOk, weight: 3});
  // 4 curving amber walker paths from baseline (y = 1040)
  const paths: Pt[][] = [
    [[540, 1040], [500, 900], [410, 780], [290, 700], [220, 790], [270, 910], [410, 930]],
    [[540, 1040], [585, 910], [670, 790], [790, 710], [860, 810], [810, 920], [670, 940]],
    [[540, 1040], [520, 860], [470, 710], [370, 590], [280, 560], [260, 650]],
    [[540, 1040], [565, 870], [620, 720], [720, 580], [820, 550], [840, 640]],
  ];
  paths.forEach((pts, idx) => {
    inkLine(p, 3100 + idx * 10, pts, {closed: false, color: C.amber, weight: 7, curve: 0.4});
    const end = pts[pts.length - 1];
    hardFill(p, 3105 + idx * 10, C.amber, ell(end[0], end[1], 14, 14, 12));
  });
  // Baseline start marker
  hardFill(p, 3200, C.slateText, ell(540, 1040, 16, 16, 12));
};

// ---------------------------------------------------------------------------
// LF04: INSERT-MAP (B05-SH01)
// Overhead painted dark-pine canopy with glowing figure-8 GPS trail + phone frame + P pin
// เรื่องสมมุติ: ON | Caption: "เส้นทางม้วนเป็นเลขแปด"
// ---------------------------------------------------------------------------
const paintLF04 = (p: Painter) => {
  // Overhead dark pine canopy
  hardFill(p, 4001, C.canopyDark, rectPts(0, 0, W, H));
  for (let i = 0; i < 18; i++) {
    const cx = 120 + ((i * 237) % 840);
    const cy = 180 + ((i * 313) % 1450);
    const r = 90 + (i % 4) * 35;
    washAt(p, 4010 + i, i % 2 === 0 ? C.canopyMid : '#24362c', 190, ell(cx, cy, r, r * 0.9, 14), 0.35, 0.45);
  }
  // Subtle contour / trail grid lines
  for (let i = 0; i < 5; i++) {
    const y = 350 + i * 210;
    inkLine(p, 4060 + i, [[140, y], [540, y - 40], [940, y + 30]], {closed: false, color: '#395244', weight: 2});
  }
  // Parking lot asphalt patch on bottom-right of map
  const lotRect = rectPts(670, 960, 880, 1120);
  hardFill(p, 4080, '#464b53', lotRect);
  inkLine(p, 4081, lotRect, {color: '#88929e', weight: 3});
};

// ---------------------------------------------------------------------------
// LF05: SET-PARKING-LOT (B05-SH03)
// Warm golden-afternoon parking lot: sedan-red + Friend (man-parted) in window + Kong (man-spiky) stunned at bush edge
// เรื่องสมมุติ: ON | Caption: "อ้าวก้อง วนอยู่ตรงนี้สี่สิบนาทีแล้วนะ"
// ---------------------------------------------------------------------------
export const LF05_CAM: YCam = {x: 0.0, y: 1.35, z: 5.8, yaw: 0, f: 920, hy: 900};

/** Transform world camera `cw` into sedan-red's local space at `carAt` facing `+x` (so right-hand-drive driver sits on +z facing camera!). */
const sedanLocalCam = (cw: YCam, carAt: V3): YCam => ({
  ...cw,
  x: cw.x - carAt[0],
  z: cw.z - carAt[2],
});

const paintLF05 = (p: Painter) => {
  const c = LF05_CAM;
  // 1. Warm golden afternoon sky
  hardFill(p, 5001, C.warmSky, rectPts(0, 0, W, H));
  washAt(p, 5002, C.warmSkyLow, 200, rectPts(0, 520, W, 1120), 0.3, 0.25);
  // Distant sunlit tree line behind parking lot
  for (let i = 0; i < 9; i++) {
    const x = -7 + i * 1.8;
    const base = pt2(c, [x, 0, -3.5]);
    const top = pt2(c, [x, 3.6 + (i % 3) * 0.7, -3.5]);
    if (base && top) {
      const r = camUnit(c, [x, 1.5, -3.5]) * 1.1;
      washAt(p, 5010 + i, i % 2 === 0 ? '#5c7c4d' : '#6c8d5a', 220, ell(top[0], (top[1] + base[1]) * 0.5, r, r * 0.9, 14), 0.3, 0.35);
    }
  }
  // 2. Warm asphalt ground
  const gnd = poly2(c, [[-14, 0, -2], [14, 0, -2], [14, 0, 10], [-14, 0, 10]]);
  if (gnd.length >= 3) {
    hardFill(p, 5030, C.asphalt, gnd);
    const sunPatch = poly2(c, [[-3, 0.002, 0.5], [4, 0.002, 0.5], [4, 0.002, 4.2], [-3, 0.002, 4.2]]);
    if (sunPatch.length >= 3) washAt(p, 5031, C.asphaltLight, 140, sunPatch, 0.35, 0.3);
  }
  // Parking bay white stripe
  const stripe = poly2(c, [[-0.2, 0.004, 1.1], [2.6, 0.004, 1.1], [2.6, 0.004, 1.22], [-0.2, 0.004, 1.22]]);
  if (stripe.length >= 3) hardFill(p, 5035, '#e8e2d5', stripe);
  // 3. Sunlit bush edge at z = 0 (left side where Kong emerges)
  for (let i = 0; i < 4; i++) {
    const bx = -2.2 + i * 0.65;
    const bp = pt2(c, [bx, 0.75, 0.1]);
    if (bp) {
      const r = camUnit(c, [bx, 0.75, 0.1]) * 0.55;
      hardFill(p, 5040 + i, i % 2 === 0 ? C.sunLeafDark : C.sunLeaf, ell(bp[0], bp[1], r, r * 0.85, 14));
      inkLine(p, 5050 + i, ell(bp[0], bp[1], r, r * 0.85, 14), {color: '#2c4022', weight: 1.8});
    }
  }
  // 4. sedan-red parked at (1.55, 0, 2.2) with Friend (man-parted) in driver's window
  const carAt: V3 = [1.55, 0, 2.2];
  const carCam = sedanLocalCam(c, carAt);
  paintCarExterior(p, carCam, {
    seed: 5100,
    glassOp: 24,
    inkBreakWheels: true,
    inside: (ip, ic) => {
      const hip = SEDAN_DRIVER_HIP;
      const g = seatedGround(FRIEND, hip, 'front');
      paintFigureAt(ip, ic, FRIEND, {
        at: g,
        view: 'front',
        pose: 'P01',
        face: 'happy',
        t: openEyesT(FRIEND.seed),
        shadow: false,
        fig: {
          sit: 1,
        },
      });
    },
  });
  // 5. Kong (man-spiky) stunned at bush edge (-1.75, 0, 2.2), clear to the left of the car
  paintFigureAt(p, c, KONG, {
    at: [-1.75, 0, 2.2],
    view: 'front',
    pose: 'P12',
    face: 'surprised',
    t: openEyesT(KONG.seed),
    shadow: {color: '#2d3036', op: 75},
  });
};

// ---------------------------------------------------------------------------
// FS01: Feasibility 1 — Hands3D (midHands3D) + ENV-FOG & foreground bush leaves (B02-SH02 / B05-SH02)
// ---------------------------------------------------------------------------
export const FS01_CAM: YCam = {x: 0, y: 1.15, z: 1.3, yaw: 0, f: 760, hy: 1020, near: 0.1};
const fs01Body: Body = bodyFor(FS01_CAM, KONG, [0, 0, 0], 'front');
const fs01Placed: MidPlaced[] = [
  placeMidHand(fs01Body, 'right', {gesture: 'point', w: [0.34, -0.05, 0.25], f: [-1, 0.12, 0.12], b: [0, 0, -1], pole: MID_POLE}, 5000, MID_HAND_SIZE),
  placeMidHand(fs01Body, 'left', {gesture: 'relaxed', w: [0.03, -0.53, 0.03], f: [0, -1, 0.06], b: [0.85, 0, 0.5]}, 5240, MID_HAND_SIZE),
];
export const FS01_CELL: MidCell = {
  face: 'smug',
  view: 'front',
  cam: FS01_CAM,
  body: fs01Body,
  placed: fs01Placed,
  hands: fs01Placed.map((q) => q.hand),
  props: [],
  box: [0, 0, W, H],
};
export const FS01_HANDS3D = midHands3D(FS01_CELL);

const paintFS01 = (p: Painter) => {
  paintForestMistSet(p, FS01_CAM, 0.2, 6000, {mistDensity: 1.0, footprints: false, boulder: false, bush: false});
  // Paint Kong at 1.3 m with Arm.noHand: true so Hands3D attaches to his wrists cleanly
  const rArm: Arm = {to: camPoint(FS01_CAM, fs01Placed[0].hand.wrist)!, via: camPoint(FS01_CAM, fs01Placed[0].E)!, noHand: true};
  const lArm: Arm = {to: camPoint(FS01_CAM, fs01Placed[1].hand.wrist)!, via: camPoint(FS01_CAM, fs01Placed[1].E)!, noHand: true};
  paintFigureAt(p, FS01_CAM, KONG, {
    at: [0, 0, 0],
    view: 'front',
    face: 'smug',
    t: openEyesT(KONG.seed),
    shadow: false,
    fig: {rArm, lArm},
  });
};

// ---------------------------------------------------------------------------
// FS02: Feasibility 2 — B04-SH03 (FC-OPT-01) mist-veil occlusion hiding sun & distant landmarks at phone size
// ---------------------------------------------------------------------------
const paintFS02 = (p: Painter) => {
  hardFill(p, 7001, C.slateBg, rectPts(0, 0, W, H));
  // Faint sun + distant mountain & horizon pine silhouettes in upper zone
  washAt(p, 7002, '#e8eef2', 110, ell(540, 320, 56, 56, 20), 0.4, 0.3);
  washAt(p, 7003, '#263544', 180, [[0, 600], [220, 420], [480, 540], [740, 390], [W, 560], [W, 640], [0, 640]], 0.3, 0.3);
  // Thick painted mist-veil obscuring both the sun and the distant landmarks (FC-OPT-01)
  paintFogBank(p, {y: 340, height: 320, width: W, color: '#6c8594', density: 1.55, t: 0, seed: 7100});
  paintFogBank(p, {y: 490, height: 280, width: W, color: '#8ea6b4', density: 1.45, t: 0, seed: 7120});
  // Crisp vector drift diagram below: straight dashed reference vs accumulated tiny angle ticks curving into a closed circle
  for (let y = 680; y < 1060; y += 44) {
    inkLine(p, 7200 + y, [[240, y], [240, y + 24]], {closed: false, color: C.blueRef, weight: 4});
  }
  const driftLoop: Pt[] = Array.from({length: 19}, (_, i): Pt => {
    const a = -Math.PI / 2 + (i / 18) * Math.PI * 1.92;
    return [620 + Math.cos(a) * 190, 860 + Math.sin(a) * 190];
  });
  inkLine(p, 7300, driftLoop, {closed: false, color: C.amber, weight: 9, curve: 0.35});
  const end = driftLoop[driftLoop.length - 1];
  hardFill(p, 7310, C.amber, ell(end[0], end[1], 18, 18, 12));
};

export const LOOK_DEFS: Record<string, () => LookDef> = {
  LF01: () => ({paper: C.skyTop, t: 0, caption: 'ทำไมคนหลงป่า', label: false, paint: paintLF01}),
  LF02: () => ({paper: C.skyTop, t: 0.5, caption: 'อย่างก้อง เดินเข้าป่า\nแบบไม่ดูแผนที่', label: true, paint: paintLF02}),
  LF03: () => ({paper: C.slateBg, t: 0, caption: 'นักวิจัยจับคนเดินกลางป่ามืดครึ้ม', label: true, paint: paintLF03}),
  LF04: () => ({paper: C.canopyDark, t: 0, caption: 'เส้นทางม้วนเป็นเลขแปด', label: true, paint: paintLF04}),
  LF05: () => ({paper: C.warmSky, t: 0, caption: 'อ้าวก้อง วนอยู่ตรงนี้\nสี่สิบนาทีแล้วนะ', label: true, paint: paintLF05}),
  FS01: () => ({paper: C.skyTop, t: 0.2, caption: 'เชื่อดิ… เซนส์เราตรงกว่าจีพีเอส', label: true, paint: paintFS01}),
  FS02: () => ({paper: C.slateBg, t: 0, caption: 'ไม่มีแดด ไม่มีจุดสังเกตไกล ๆ', label: true, paint: paintFS02}),
};
