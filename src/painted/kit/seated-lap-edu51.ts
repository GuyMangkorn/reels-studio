// Kit intake (KIT-P01, W8.4, 29 Nov 2026) from EDU-EP51-SHORT: a front-view seated figure on a low sofa or armchair with legs built in world
// metres (`new: sofa-slouch`; kit cast `man-spiky + home-lounge`, line-up `woman-bob`, `man-buzz`, `woman-curly`). A copy of
// src/painted/edu51/{jay,lap3d}.ts; the episode keeps its own code. World axes: +x screen right at yaw 0, +y up, +z toward the camera,
// the seat top at y 0.46 and its front edge at z 0. Two leg painters: `paintLap3D` (kit `seatedLegs3D` + `paintLegs3D`) and `paintLap`
// (flat capsule legs; skirt drape). Both are opt-in, nothing here changes `FigPose.sit`.
//
// Known weaknesses (EP51 fixlist Y4 "improved, not solved"; judge the frame before reuse):
// - the knee can read like standing: the thighs aim at the lens and show short, so a framing that hides or flattens them (B01-SH01 far
//   thigh; a raised knee-clamp with the knees lifted) reads as a perched or standing figure;
// - the shins read long (about 2x the visible thigh) in close, low-camera frames (true perspective; B01 and the line-up V3);
// - a waist-up framing (no legs in frame) was what the episode used where neither could be fixed.
// Tuned for a 1.72 m card at lap scale 1.12; other bodies scale by height only.
import type {CastDef, FigAnchors, FigPose} from './cast';
import {bodyFrame, shoulderPoint} from './cast';
import {ell, hardFill, inkLine, INK, washAt} from './draw';
import type {ExpressionId} from './expressions';
import {paintFigureAt} from './figure-at';
import type {FaceState} from './head';
import {charBasis, paintLegs3D, seatedLegs3D} from './interact-3d';
import {mixColor, type Painter, type Pt} from './painter';
import {PEOPLE} from './people';
import type {V3} from './space';
import {flatCircle} from './world';
import {camPoint, camUnit, type YCam} from './ycam';

/** Height the lap bones were measured on (`man-spiky`). */
export const LAP_REF_HEIGHT = PEOPLE['man-spiky'].height;
/** EP51's trouser retint of `home-lounge` (dark espresso, so the legs stand clear of a mid-blue sofa). */
export const SOFA_PANTS_ESPRESSO = '#3b302c';

export type ArmM = {via: Pt; to: Pt};
/** Front-view seated arm offsets from each shoulder, metres in the picture plane (x screen right, y up). r = the character's right (screen left). */
export const SEAT_ARMS = {
  // RIGHT hand holds the phone upright in front of the chest (elbow at the waist, forearm toward the lens); LEFT hand on the bowl's rim on the thighs
  // fix round L6 (VD51-02): the RIGHT hand holds the phone low and out to screen left at lap height, so the pop-out card's lower right corner sits
  // over it (was at the chest, about 130 px from the corner); elbow at the waist, forearm down and out
  phoneBowl: {r: {via: [-0.10, -0.23], to: [-0.14, -0.36]}, l: {via: [0.07, -0.23], to: [-0.07, -0.37]}},
  // phone in the RIGHT hand, LEFT hand on the thigh (line-up)
  phoneThigh: {r: {via: [-0.05, -0.23], to: [0.07, -0.17]}, l: {via: [0.08, -0.225], to: [-0.045, -0.43]}},
  // line-up jolt (fix round L2): RIGHT hand pulls the phone up to the chest, LEFT hand grips the armrest (x +0.31 from the chair centre, top 0.60 m)
  jolt: {r: {via: [-0.06, -0.20], to: [0.05, -0.11]}, l: {via: [0.15, -0.19], to: [0.13, -0.38]}},
  // spill: both hands up, elbows out and down, mittens at ear height (P45 seated variant)
  handsUp: {r: {via: [-0.20, -0.08], to: [-0.17, 0.17]}, l: {via: [0.20, -0.08], to: [0.17, 0.17]}},
  // ---- W5.2 (Boss, G1, 28 Nov 2026). `handsUpFit`: `handsUp` with the mittens 0.03 m lower and in, so both bones stay within 1.05 x
  // (handsUp measures 1.08 x; it stays for the locked LS-JAY-SPILL still). B02-SH03 62-127.
  handsUpFit: {r: {via: [-0.19, -0.07], to: [-0.15, 0.14]}, l: {via: [0.19, -0.07], to: [0.15, 0.14]}},
  // ---- Shoulder height of the seated card is about 0.94 m, so y -0.36 = 0.58 m.
  // B02-SH01 dip: the LEFT hand lifts the bowl 0.04 m toward his chin; the RIGHT keeps the phone low
  dipBowl: {r: {via: [-0.10, -0.23], to: [-0.14, -0.36]}, l: {via: [0.08, -0.22], to: [-0.07, -0.33]}},
  // B02-SH03 flinch (0-6): the RIGHT hand lifts the phone to about 0.95 m (hand 0.88 m, elbow down and out at the ribs); the LEFT jerks up and
  // out to 0.75 m, elbow out (the bowl leaves it at local 2)
  flinch: {r: {via: [-0.17, -0.19], to: [-0.20, -0.06]}, l: {via: [0.22, -0.13], to: [0.30, -0.19]}},
  // B02-SH04 / B04-SH01 (G2/G4): phone low in the RIGHT hand, LEFT hand resting open on the thigh at 0.52 m
  phoneThighWet: {r: {via: [-0.10, -0.23], to: [-0.14, -0.36]}, l: {via: [0.08, -0.225], to: [-0.045, -0.43]}},
  // B02-SH04 (G2): LEFT hand pinches the noodle on his left knee (0.50 m, forward over the knee), then `noodleLift` holds it up at the chest
  noodlePick: {r: {via: [-0.10, -0.23], to: [-0.14, -0.36]}, l: {via: [0.10, -0.22], to: [0.0, -0.44]}},
  // W5.2 G2 (Boss, sheet r1): the old lift (elbow (0.12, -0.20), hand (0.02, -0.16)) folded the forearm onto the upper arm over the cardigan and
  // the mitten read detached (AN03). Now the elbow sits at the waist just outside the torso and the forearm rises beside the body to the mitten
  // at about 0.84 m, so the dangling noodle hangs against the sofa, not the beige cardigan.
  noodleLift: {r: {via: [-0.10, -0.23], to: [-0.14, -0.36]}, l: {via: [0.12, -0.24], to: [0.14, -0.13]}},
  // B03-SH02 (G2): LEFT hand up beside the left temple, the RIGHT keeps the phone low. W5.2 G2 (Boss, measured): the head centre is 0.14 m in from
  // the left shoulder and 0.32 m above it, so the temple's outer edge is at (+0.05, 0.30); the mitten (hand anchor) sits just outside it at (+0.07, 0.27) =
  // 1.21 m. The board's "elbow down and 30 deg out" cannot reach that with a 0.26 m bone (the old target measured 1.53 x), so the elbow is out to
  // the side at shoulder height (0.24, 0.07): solved from the shoulder, wrist under the temple, both bones 0.25-0.26 m (hand-drawing 8.6).
  templeTap: {r: {via: [-0.10, -0.23], to: [-0.14, -0.36]}, l: {via: [0.24, 0.07], to: [0.09, 0.245]}},
  // B03-SH04 (G3): RIGHT hand up open beside his head (hand 1.11 m; the board's 1.20 m with the elbow at the ribs is out of reach, so the elbow
  // is out at chest height), LEFT hand covers the lap over the phone at 0.50 m
  raiseSheepish: {r: {via: [-0.20, -0.08], to: [-0.12, 0.17]}, l: {via: [0.07, -0.23], to: [-0.10, -0.44]}},
} satisfies Record<string, {r: ArmM; l: ArmM}>;

/** Round 3 D1 (Film, 28 Nov 2026; draft viewer check: "stands in front of the sofa"). The kit front `sit` card paints its thighs as a short
 *  vertical stroke and stands at the seat's FRONT edge (z 0), so hip, knees and feet line up as a standing body in front of the cushion. The
 *  lap staging instead: (1) the torso card stands back on the cushion at `zCard` (hip depth) with its hip line at `hipY` (sunk 0.04 m into the
 *  0.46 m cushion), scaled `scale` so its picture size stays within about 4 % of the approved look frames; the kit paints no legs (`seated`).
 *  (2) the legs are episode-built in world metres and projected through the shot camera: thighs from the hip forward and slightly up to round
 *  knees in front of the seat's front edge (z +0.12, y 0.58: a low sofa puts the knees above the hips), shins hanging from the knees to socks
 *  on the floor, a contact dent on the cushion round the hips and a shade on the seat front under the knees. Each leg is a capsule (convex hull
 *  of two discs) so the knee reads as a form. World: SET-SOFA / SET-LINEUP axes (+x screen right at yaw 0, +y up, +z toward the camera). */
export type Lap = {
  /** 0..1 knees pull together (B01-SH02 twinge, B03-SH03 jolt). */ kneesIn?: number;
  /** Seat hop, m (rides the kit `lift`): thighs lift with the hips, knees half. */ lift?: number;
  /** Knees swung toward world +x, m at the knee (a slight three-quarter of the legs; 0 = straight at the room's +z). */ swing?: number;
  /** Round 4 E1 (all opt-in; absent = Round 3 legs): knees raised, m (a guarding pull toward the chest). */ kneeUp?: number;
  /** Round 4 E1: 0..1 the feet pull in under the knees, toes turn in and the heels lift off the floor (pigeon-toed cringe). */ feetIn?: number;
  /** Round 4 E1: swing of the ankles/feet, m (default = `swing`), so the knees can swing in while the feet stay planted. */ feetSwing?: number;
  /** Round 4 E1: keep each thigh at its Round 3 rest length (the knee moves forward in z when the swing or knee gap closes). */ keepLen?: boolean;
  /** Round 4 E2: the figure's outfit skirt drapes over both thighs from the hips to `skirt` (0..1 of the thigh) as one shape, knees bare below
   *  the hem; no knee-cap highlight ring. Ignored when the outfit has no skirt. */ skirt?: number;
};
export const LAP = {zCard: -0.30, hipY: 0.50, scale: 1.12, kneeZ: 0.04, kneeY: 0.58, footY: 0.035, swing: 0.20};
const hullOf = (pts: Pt[]): Pt[] => {
  const s = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]), cr = (o: Pt, a: Pt, b: Pt) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo: Pt[] = [], up: Pt[] = [];
  for (const q of s) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (const q of [...s].reverse()) { while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return [...lo.slice(0, -1), ...up.slice(0, -1)];
};
/** Picture-space thighs of the last paint: roots and knees (his RIGHT first) and px per metre at the LEFT knee. */
export type LapPx = {roots: Pt[]; knees: Pt[]; uk: number};
/** Card ground point for the lap staging: the kit seated hip (bodyFrame hipV) lands at world (hip x, LAP.hipY, LAP.zCard). */
export const lapCard = (def: CastDef, hip: V3): {at: V3; scale: number} => {
  const s = LAP.scale * def.height / LAP_REF_HEIGHT, hv = bodyFrame(def, {view: 'front', sit: 1}).hipV;
  return {at: [hip[0], LAP.hipY - hv * s, LAP.zCard], scale: s};
};

/** The legs, cushion dent and floor shadows of the lap staging (paint after the seat, before the seated card). */
export const paintLap = (p: Painter, c: YCam, def: CastDef, hip: V3, o: Lap & {/** One solid silhouette per leg (the episode lead); absent = the Round 3/4 legs (the other seated viewers). */ solid?: boolean} = {}): LapPx | null => {
  const s = def.height / LAP_REF_HEIGHT, hx = hip[0], lift = o.lift ?? 0, kin = Math.max(0, Math.min(1, o.kneesIn ?? 0)), sw = o.swing ?? LAP.swing;
  const fit = def.outfit as {pants: string; shoes: string; skirt?: string}, pants = fit.pants, sock = fit.shoes, skirt = o.skirt != null ? fit.skirt : undefined, edge = (col: string) => mixColor(col, INK, 0.55);
  const P = (v: V3) => camPoint(c, v), U = (v: V3) => camUnit(c, v);
  // Round 5: Jay's legs are painted solid (see below); other figures keep the Round 3/4 legs unchanged
  const solid = !!o.solid && !skirt;
  // cushion dent round the hips and the shade on the seat front under the knees (Round 5, Jay: a tighter dent that stays under the lap, so
  // no dark ring shows past the thighs like a shadow seen through them)
  const dent = flatCircle(c, [hx, 0.462, LAP.zCard + 0.04], (solid ? 0.19 : 0.26) * s, 22); if (dent.length > 2) washAt(p, 51960, '#24303c', solid ? 70 : 100, dent, 0.4, 0);
  const front = [[hx - 0.24 * s, 0.46, 0.025], [hx + 0.24 * s, 0.46, 0.025], [hx + 0.20 * s, 0.30, 0.025], [hx - 0.20 * s, 0.30, 0.025]].map((v) => P(v as V3));
  if (front.every(Boolean)) washAt(p, 51961, '#1e2834', 110, front as Pt[], 0.4, 0);
  const fin = Math.max(0, Math.min(1, o.feetIn ?? 0)), fsw = o.feetSwing ?? sw;
  const L2 = 0.46 * LAP.scale * s, legs = ([-1, 1] as const).map((sg) => {
    const kx = sg * (0.115 - 0.06 * kin) * LAP.scale * s + sw, kneeY = LAP.kneeY + lift * 0.5 + 0.015 * kin + (o.kneeUp ?? 0);
    const root: V3 = [hx + sg * 0.095 * LAP.scale * s, LAP.hipY + 0.01 + lift, LAP.zCard + 0.06];
    let kz = LAP.kneeZ;
    if (o.keepLen) {
      // rest length = the Round 3 default knee (kin 0, LAP.swing, no lift) from this root
      const rx = sg * 0.115 * LAP.scale * s + LAP.swing - sg * 0.095 * LAP.scale * s, ry = LAP.kneeY - (LAP.hipY + 0.01), rz = LAP.kneeZ - root[2];
      const L = Math.hypot(rx, ry, rz), dx = kx - sg * 0.095 * LAP.scale * s, dy = kneeY - root[1];
      kz = root[2] + Math.sqrt(Math.max(0.01, L * L - dx * dx - dy * dy));
    }
    const knee: V3 = [hx + kx, kneeY, kz];
    const dy = kneeY - 0.09, az = LAP.kneeZ + Math.sqrt(Math.max(0, L2 * L2 - dy * dy)) * 0.3 + (kz - LAP.kneeZ) * fin * 0.5;
    // feetIn: ankles come in toward the middle and the heels lift 0.05 m; toes turn in and stay on the floor
    const ankle: V3 = [hx + sg * (0.12 - 0.08 * fin) * LAP.scale * s + fsw * 0.8, 0.09 + 0.05 * fin, az];
    const toe: V3 = [ankle[0] + sg * (0.015 - 0.05 * fin), LAP.footY, az + 0.13 * s - 0.02 * fin];
    return {sg, root, knee, ankle, toe};
  });
  // floor contact under the socks
  for (const [i, l] of legs.entries()) { const q = flatCircle(c, [l.ankle[0], 0.004, l.ankle[2] + 0.05], 0.09 * s, 16); if (q.length > 2) washAt(p, 51962 + i, '#4a2c1c', 120, q, 0.35, 0); }
  const disc = (v: V3, r: number) => { const q = P(v); return q ? ell(q[0], q[1], r * U(v), r * U(v) * 0.92, 16) : []; };
  const capsule = (a: V3, ra: number, b: V3, rb: number) => { const pa = disc(a, ra), pb = disc(b, rb); return pa.length && pb.length ? hullOf([...pa, ...pb]) : []; };
  // shins (under the knees: in the lap's shadow) and socks; the leg nearer the camera last
  const near = [...legs].sort((a, b) => Math.hypot(c.x - b.knee[0], c.z - b.knee[2]) - Math.hypot(c.x - a.knee[0], c.z - a.knee[2]));
  if (solid) {
    // Round 5 U1/U2 (Jay only): each leg is one solid silhouette. The outline goes UNDER the fills (all strokes of a leg first, then its
    // fills), so only the outer edge of the thigh + knee + shin union keeps a line: no thigh/knee/shin inner edges crossing each other and
    // no translucent shade or highlight washes inside the leg. A lap mass joins the two thigh roots under the cardigan hem. The far leg is
    // finished before the near one, so the near leg's edge is the only line where they overlap.
    const ow = 2.4, oc = mixColor(pants, INK, 0.6), lit = mixColor(pants, '#e8dccb', 0.14), shinC = mixColor(pants, '#000000', 0.10);
    const [rA, rB] = [legs[0].root, legs[1].root];
    const lapM = hullOf([...disc([rA[0], rA[1] + 0.015, rA[2] - 0.03], 0.095 * s), ...disc([rB[0], rB[1] + 0.015, rB[2] - 0.03], 0.095 * s),
      ...disc([(rA[0] + rB[0]) / 2, rA[1] - 0.03, rA[2] + 0.04], 0.08 * s)]);
    if (lapM.length > 2) { inkLine(p, 51958, lapM, {color: oc, weight: ow}); hardFill(p, 51959, pants, lapM); }
    for (const l of [...near].reverse()) {
      const i = l.sg < 0 ? 0 : 1;
      const sh = capsule(l.knee, 0.058 * s, l.ankle, 0.043 * s), th = capsule(l.root, 0.092 * s, l.knee, 0.07 * s);
      const ft = capsule([l.ankle[0], 0.06 + 0.05 * fin, l.ankle[2] + 0.01], 0.04 * s, l.toe, 0.035 * s);
      if (sh.length) inkLine(p, 51966 + i, sh, {color: oc, weight: ow});
      if (th.length) inkLine(p, 51980 + i, th, {color: oc, weight: ow});
      if (ft.length) { inkLine(p, 51970 + i, ft, {color: edge(sock), weight: 0.9}); hardFill(p, 51968 + i, sock, ft); }
      if (sh.length) hardFill(p, 51964 + i, shinC, sh);
      if (th.length) hardFill(p, 51972 + i, pants, th);
      // the lit top of the thigh (the lap catches the lamp): an opaque lighter plane inside the thigh, no outline
      const tp = capsule([l.root[0], l.root[1] + 0.03, l.root[2] - 0.01], 0.05 * s, [l.knee[0], l.knee[1] + 0.03, l.knee[2] - 0.01], 0.035 * s);
      if (tp.length) hardFill(p, 51976 + i, lit, tp);
    }
  } else {
  for (const l of near) {
    const i = l.sg < 0 ? 0 : 1, sh = capsule(l.knee, 0.055 * s, l.ankle, 0.04 * s);
    if (sh.length) { hardFill(p, 51964 + i, mixColor(pants, '#1c2230', 0.22), sh); inkLine(p, 51966 + i, sh, {color: edge(pants), weight: 0.7}); }
    const ft = capsule([l.ankle[0], 0.06 + 0.05 * fin, l.ankle[2] + 0.01], 0.04 * s, l.toe, 0.035 * s);
    if (ft.length) { hardFill(p, 51968 + i, sock, ft); inkLine(p, 51970 + i, ft, {color: edge(sock), weight: 0.7}); }
  }
  for (const l of near) {
    const i = l.sg < 0 ? 0 : 1, th = capsule(l.root, 0.088 * s, l.knee, 0.066 * s);
    if (!th.length) continue;
    hardFill(p, 51972 + i, mixColor(pants, INK, 0.10), th);
    // lit top of the thigh (the lap) and the knee cap
    const k = P(l.knee), r = P(l.root), uk = U(l.knee);
    if (k && r && !skirt) {
      // underside of the thigh in shade (the lower half of the capsule), lit top left as the pants colour, a small highlight on the knee cap
      washAt(p, 51974 + i, '#1c2230', 70, th.filter((q) => q[1] > (k[1] + r[1]) / 2 + 0.01 * uk), 0.3, 0);
      washAt(p, 51976 + i, '#ffffff', 40, ell(k[0] + 0.01 * uk, k[1] - 0.02 * uk, 0.035 * uk, 0.025 * uk, 12), 0.3, 0);
      inkLine(p, 51978 + i, [[k[0] - 0.05 * uk, k[1] + 0.035 * uk], [k[0], k[1] + 0.05 * uk], [k[0] + 0.05 * uk, k[1] + 0.035 * uk]], {color: edge(pants), weight: 0.6, closed: false, curve: 0.5});
    }
    inkLine(p, 51980 + i, th, {color: edge(pants), weight: 1.2});
  }
  }
  if (skirt) {
    // one skirt over both thighs: hips to the hem, so the thighs read joined to the hips (no gap under the blouse, no open knee ends)
    const t = Math.max(0.3, Math.min(0.95, o.skirt ?? 0.7)), m = (a: V3, b: V3): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const pts = legs.flatMap((l) => [...disc([l.root[0], l.root[1] + 0.02, l.root[2] - 0.02], 0.10 * s), ...disc(m(l.root, l.knee), 0.078 * s)]);
    const sk = pts.length > 2 ? hullOf(pts) : [];
    if (sk.length) {
      hardFill(p, 51990, skirt, sk);
      inkLine(p, 51992, sk, {color: edge(skirt), weight: 1.2});
      // bare knees below the hem, painted over it (the knee is nearer the lens than the hem when the thigh points at the camera)
      for (const l of near) {
        const kn = capsule(m(l.root, l.knee), 0.07 * s, l.knee, 0.066 * s), i = l.sg < 0 ? 0 : 1;
        if (kn.length) { hardFill(p, 51993 + i, mixColor(pants, INK, 0.10), kn); inkLine(p, 51995 + i, kn, {color: edge(pants), weight: 1.0}); }
      }
    }
  }
  const pr = legs.map((l) => P(l.root)), pk = legs.map((l) => P(l.knee));
  const px: LapPx | null = pr.every(Boolean) && pk.every(Boolean) ? {roots: pr as Pt[], knees: pk as Pt[], uk: U(legs[1].knee)} : null;
  return px;
};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
/** Cast-card bones of the seated legs at card scale 1 (bodyFrame: hip0 0.721, knee 0.380, ankle 0.038), metres. */
export const LEG3D = {thigh: 0.34, shin: 0.34, ankleY: 0.06, hipHalf: 0.095, kneeHalf: 0.21, kneeHalfIn: 0.09, drop: 0.06, foot: 0.14, footIn: 0.08};
/** Jay's seated legs: thigh and shin both the cast card's 0.34 m x the card scale (0.38 m), constant on every frame (AN04). The shin stands on
 *  the sock (ankle 0.06 m) with the foot `foot` m ahead of the knee, so the knee height follows from the shin; the hip root sits `drop` m above
 *  the knee (sunk into the 0.46 m cushion under the cardigan hem), and the thigh runs forward along +z far enough to keep its length.
 *  `kneesIn` 0..1 clamps the spread knees together (0.10 m apart) while the feet stay planted apart and draws the feet back a little (B01-SH02 flinch; the Round 8 lift of the
 *  knees hid the thighs behind them and the clamp read as standing); `lift` (seat hop) raises the hip roots with the torso (the thighs tilt, the feet stay planted). */
export const legs3DAt = (def: CastDef, hip: V3, o: Lap = {}, cam?: {x: number; z: number}) => {
  const s = def.height / LAP_REF_HEIGHT, S = LAP.scale * s, kin = Math.max(0, Math.min(1, o.kneesIn ?? 0)), lift = o.lift ?? 0;
  const TH = LEG3D.thigh * S, SH = LEG3D.shin * S, ff = lerp(LEG3D.foot, LEG3D.footIn, kin), kneeHalf = lerp(LEG3D.kneeHalf, LEG3D.kneeHalfIn, kin) * S;
  // the feet stay planted at the rest spread while the knees close (pigeon-toed clamp: knees in, feet apart), so the shin length takes the gap
  const dl = (LEG3D.kneeHalf * S) - kneeHalf, kneeY = LEG3D.ankleY + Math.sqrt(SH * SH - ff * ff - dl * dl), rootY = kneeY + LEG3D.drop;
  const root: V3 = [hip[0], rootY + lift, LAP.zCard + 0.06], drop = root[1] - kneeY, lat = kneeHalf - LEG3D.hipHalf * S;
  const depth = Math.sqrt(Math.max(0.01, TH * TH - drop * drop - lat * lat));
  // fix round 2: the legs are squared to the lens like the torso card (facing = toward the camera on the floor plane, not the room's +z), so
  // a yawed camera sees both thighs as a symmetric V instead of the near thigh as a side bar (B02-SH01 wide)
  const facing: [number, number] = cam ? [cam.x - root[0], cam.z - root[2]] : [0, 1];
  const seated = seatedLegs3D(root, facing, {seatDepth: depth, hipSpread: LEG3D.hipHalf * S, kneeSpread: kneeHalf, kneeDrop: drop, footForward: ff, floorY: 0, stagger: 0});
  // fix round 1: the sock 0.09 m long instead of 0.14 (a toe aimed at the lens drew a long white tag)
  for (const l of seated.legs) l.toe = [l.ankle[0] + (l.toe[0] - l.ankle[0]) * 0.65, l.toe[1], l.ankle[2] + (l.toe[2] - l.ankle[2]) * 0.65];
  const {right} = charBasis(facing);
  for (const l of seated.legs) {
    const k = (l.side === 'r' ? 1 : -1) * dl, kt = k * 0.6; // toes turn in: the toe moves out less than the heel
    l.ankle = [l.ankle[0] + right[0] * k, l.ankle[1], l.ankle[2] + right[2] * k];
    l.toe = [l.toe[0] + right[0] * kt, l.toe[1], l.toe[2] + right[2] * kt];
  }
  seated.footR = seated.legs[0].ankle; seated.footL = seated.legs[1].ankle;
  return seated;
};
export type Lap3DResult = {kneeR: V3; kneeL: V3; px: LapPx | null; /** Repaint the knees over the torso card (pass as `held`). */ knees: (p: Painter) => void};
export const paintLap3D = (p: Painter, c: YCam, def: CastDef, hip: V3, o: Lap = {}): Lap3DResult => {
  const s = def.height / LAP_REF_HEIGHT, S = LAP.scale * s;
  // cushion dent round the hips and the shade on the seat front under the knees (as Round 5 paintLap, Jay)
  const dent = flatCircle(c, [hip[0], 0.462, LAP.zCard + 0.04], 0.19 * s, 22);
  if (dent.length > 2) washAt(p, 51960, '#24303c', 70, dent, 0.4, 0);
  const front = [[hip[0] - 0.24 * s, 0.46, 0.025], [hip[0] + 0.24 * s, 0.46, 0.025], [hip[0] + 0.20 * s, 0.30, 0.025], [hip[0] - 0.20 * s, 0.30, 0.025]].map((v) => camPoint(c, v as V3));
  if (front.every(Boolean)) washAt(p, 51961, '#1e2834', 110, front as Pt[], 0.4, 0);
  const seated = legs3DAt(def, hip, o, c);
  // far leg first, each leg on its own so the far one is shaded and the near one keeps the only edge where they overlap
  const order = [...seated.legs].sort((a, b) => Math.hypot(c.x - b.knee[0], c.z - b.knee[2]) - Math.hypot(c.x - a.knee[0], c.z - a.knee[2]));
  order.forEach((leg, i) => {
    const d = i === 0 ? {...def, outfit: {...def.outfit, pants: mixColor(def.outfit.pants, '#000000', 0.14)}} : def;
    paintLegs3D(p, c, d, [leg], {seed: def.seed + i, scale: S, round: true, flatTubes: true});
    // the lit top of the thigh (the lap catches the lamp): a lighter plane along the thigh's upper face, no outline
    const a = camPoint(c, [leg.hip[0], leg.hip[1] + 0.035, leg.hip[2] + 0.02]), b = camPoint(c, [leg.knee[0], leg.knee[1] + 0.035, leg.knee[2] - 0.02]);
    if (a && b) {
      const ua = camUnit(c, leg.hip) * S, ub = camUnit(c, leg.knee) * S, n = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = -(b[1] - a[1]) / n, ny = (b[0] - a[0]) / n;
      const wa = 0.035 * ua, wb = 0.026 * ub; // fix round 2: narrower, softer (0.05/0.04 at 0.24 read as a plank)
      hardFill(p, 51976 + i, mixColor(d.outfit.pants, '#e8dccb', 0.12), [[a[0] + nx * wa, a[1] + ny * wa], [b[0] + nx * wb, b[1] + ny * wb], [b[0] - nx * wb, b[1] - ny * wb], [a[0] - nx * wa, a[1] - ny * wa]]);
    }
  });
  const pr = [seated.legs[0].hip, seated.legs[1].hip].map((v) => camPoint(c, v)), pk = [seated.kneeR, seated.kneeL].map((v) => camPoint(c, v));
  const px: LapPx | null = pr.every(Boolean) && pk.every(Boolean) ? {roots: pr as Pt[], knees: pk as Pt[], uk: camUnit(c, seated.kneeL)} : null;
  // the knees are nearer the lens than the top's hem, so the caller paints them again over the torso card
  const knees = (q: Painter) => order.forEach((leg, i) => paintLegs3D(q, c, i === 0 ? {...def, outfit: {...def.outfit, pants: mixColor(def.outfit.pants, '#000000', 0.14)}} : def, [leg], {seed: def.seed + i, flatTubes: true, scale: S, kneesOnly: 0.35}));
  return {kneeR: seated.kneeR, kneeL: seated.kneeL, px, knees};
};

export type SeatedLapOpts = {def: CastDef; hip: V3; face: ExpressionId; faceState?: Partial<FaceState>; arms: {r: ArmM; l: ArmM}; lap?: Lap; legs3d?: boolean; solid?: boolean;
  fig?: Partial<FigPose>; held?: (p: Painter, a: FigAnchors, u: number) => void; armsRide?: boolean; roll?: number; seed?: number; t?: number};
/** The whole seated figure: legs, then the front torso card on the cushion with arm targets in metres from each shoulder. */
export const paintSeatedLap = (p: Painter, c: YCam, o: SeatedLapOpts): {a: FigAnchors | null; u: number; lap: LapPx | null} => {
  const def = o.def, {at, scale} = lapCard(def, o.hip), legs = {lift: o.fig?.lift, kneesIn: o.fig?.kneesIn, ...o.lap};
  const d3 = o.legs3d ? paintLap3D(p, c, def, o.hip, legs) : null;
  const lap = d3 ? d3.px : paintLap(p, c, def, o.hip, {...legs, solid: o.solid});
  const g = camPoint(c, at)!, u = camUnit(c, at) * scale, body = {view: 'front' as const, sit: 1, ...(o.armsRide && o.fig?.lift ? {lift: o.fig.lift} : {})};
  const px = (side: 'r' | 'l', q: Pt): Pt => { const sh = shoulderPoint(def, g, u, body, side); return [sh[0] + q[0] * u, sh[1] - q[1] * u]; };
  const arm = (side: 'r' | 'l') => ({via: px(side, o.arms[side].via), to: px(side, o.arms[side].to)});
  const a = paintFigureAt(p, c, def, {at, scale, view: 'front', pose: 'P31', face: o.face, faceState: o.faceState, t: o.t ?? 0.31, seed: o.seed,
    fig: {sit: 1, rArm: arm('r'), lArm: arm('l'), ...o.fig, seated: true}, held: d3 ? (q: Painter, fa: FigAnchors, fu: number) => { d3.knees(q); o.held?.(q, fa, fu); } : o.held, ...(o.roll ? {roll: o.roll} : {})});
  return {a, u, lap};
};
