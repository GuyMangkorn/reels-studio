// EDU-EP51-SHORT cast, seated staging and held props (Film, W3.1, 28 Nov 2026; EDU-EP51-BRIEF-R1 "Cast", "Actor and prop anchors", VD51-06/11/14).
// Casting: JAY `man-spiky + home-lounge`; line-up V1 `woman-bob`, V2 `man-buzz`, V3 `woman-curly` (default outfits).
// Seated arms are authored (DF-20261128-paintFigureAt-seated-arm-targets): every arm target here is an offset in metres from the seated shoulder.
// Seat cheat: the front-view seated card is flat, so it stands at the feet's depth (z of the real feet) and is scaled so its hip lands on the
// projected real hip on the seat (`seatCard`). Without it the shins stand at the hip's depth and the feet float on the sofa's front panel.
import type {CastDef, FigAnchors, FigPose} from '../kit/cast';
import {bodyFrame, shoulderPoint} from '../kit/cast';
import {ell, hardFill, inkLine, INK, washAt} from '../kit/draw';
import type {ExpressionId} from '../kit/expressions';
import type {FaceState} from '../kit/head';
import {paintFigureAt} from '../kit/figure-at';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import {PEOPLE} from '../kit/people';
import type {V3} from '../kit/space';
import {flatCircle} from '../kit/world';
import {dress} from '../kit/wardrobe';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {LAP3D, paintLap3D} from './lap3d';

/** Round 5 U1/U2 (Film, 29 Nov 2026; user: "แก้ต้นขาที่ดูโปร่งแสง"): Jay's trousers are a dark espresso for this episode only, instead of the
 *  outfit's mid grey `#8d8f96`, which sat within a few value steps of the blue sofa so the seat edges and shadows seemed to run through his legs.
 *  Dark warm trousers stand clear of the mid blue sofa, the mustard cushion and the cream socks, and the broth and noodles read on them. */
export const JAY_PANTS = '#3b302c';
const JAY_BASE = dress(PEOPLE['man-spiky'], 'home-lounge');
export const JAY: CastDef = {...JAY_BASE, outfit: {...JAY_BASE.outfit, pants: JAY_PANTS}};
export const VIEWERS: CastDef[] = [PEOPLE['woman-bob'], PEOPLE['man-buzz'], PEOPLE['woman-curly']];

export const PROP = {bowl: '#f4f1ea', bowlRim: '#3a6ea5', noodle: '#f2d58a', broth: '#d9893a', chop: '#c89a5a', phone: '#2a2d33'};

/** Ground point for a flat seated front card (EP51 seat cheat): the card stands at the seat's front edge (z `feetZ`, true size, scale 1), so its feet
 *  land on the floor in front of the seat and its hip sits at the front of the cushion (the kit seated hip is 0.38 m; the cushion sags to it). */
export const seatCard = (def: CastDef, c: YCam, hip: V3, feetZ: number): {at: V3; scale: number} => {
  void def; void c;
  return {at: [hip[0], Math.max(0, hip[1] - 0.45), feetZ], scale: 1};
};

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

// ---------------------------------------------------------------------------------------------------------------- D1 seated lap (Film, Round 3)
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
/** Card ground point for the lap staging: the kit seated hip (bodyFrame hipV) lands at world (hip x, LAP.hipY, LAP.zCard). */
export const lapCard = (def: CastDef, hip: V3): {at: V3; scale: number} => {
  const s = LAP.scale * def.height / JAY.height, hv = bodyFrame(def, {view: 'front', sit: 1}).hipV;
  return {at: [hip[0], LAP.hipY - hv * s, LAP.zCard], scale: s};
};
/** The legs, cushion dent and floor shadows of the lap staging (paint after the seat, before the seated card). */
export const paintLap = (p: Painter, c: YCam, def: CastDef, hip: V3, o: Lap = {}) => {
  const s = def.height / JAY.height, hx = hip[0], lift = o.lift ?? 0, kin = Math.max(0, Math.min(1, o.kneesIn ?? 0)), sw = o.swing ?? LAP.swing;
  const fit = def.outfit as {pants: string; shoes: string; skirt?: string}, pants = fit.pants, sock = fit.shoes, skirt = o.skirt != null ? fit.skirt : undefined, edge = (col: string) => mixColor(col, INK, 0.55);
  const P = (v: V3) => camPoint(c, v), U = (v: V3) => camUnit(c, v);
  // Round 5: Jay's legs are painted solid (see below); other figures keep the Round 3/4 legs unchanged
  const solid = def === JAY && !skirt;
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
  LAP_PX.on = pr.every(Boolean) && pk.every(Boolean);
  if (LAP_PX.on) { LAP_PX.roots = pr as Pt[]; LAP_PX.knees = pk as Pt[]; LAP_PX.uk = U(legs[1].knee); }
  return legs.map((l) => ({knee: P(l.knee), ankle: P(l.ankle)}));
};
/** Picture points of the last painted lap (D3: the spill lies on the thighs, not on the card's hip line). [0] = his RIGHT leg (screen left). */
export const LAP_PX: {on: boolean; roots: Pt[]; knees: Pt[]; uk: number} = {on: false, roots: [], knees: [], uk: 1};
/** A point on the lap: `t` 0 (thigh root) .. 1 (knee), `side` 0 = his RIGHT thigh, 1 = LEFT, 0.5 = between. Null when no lap was painted. */
export const lapAt = (t: number, side: number): Pt | null => {
  if (!LAP_PX.on) return null;
  const r = LAP_PX.roots, k = LAP_PX.knees, m = (a: Pt, b: Pt, e: number): Pt => [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e];
  return m(m(r[0], k[0], t), m(r[1], k[1], t), side);
};
/** Where spilled food lands on the lap (picture px): the middle of the lap on the lap staging, else the old hip-line point. */
export const lapPx = (a: FigAnchors, u: number): Pt => lapAt(0.5, 0.5) ?? [(a.rShoulder[0] + a.lShoulder[0]) / 2, a.feet[1] - 0.43 * u];

export type SeatedOpts = {def?: CastDef; hip: V3; feetZ: number; face: ExpressionId; faceState?: Partial<FaceState>; arms: {r: ArmM; l: ArmM}; seed?: number; t?: number;
  /** Round 3 D1: the lap staging (torso on the cushion, episode legs). Absent = the look frames' seat cheat, unchanged. */ lap?: Lap;
  /** extra pose fields (headCock, lean ...) */ fig?: Partial<FigPose>; held?: (p: Painter, a: FigAnchors, u: number) => void; mittens?: {r?: 'open' | 'fist'; l?: 'open' | 'fist'};
  /** W5.2: arm targets ride with `fig.lift` (a seat hop lifts the hands with the shoulders). Default false = the look frames' targets. */ armsRide?: boolean;
  /** W5.2 G2: whole-card roll in degrees about the hips (kit `paintFigureAt` `roll`; + = head toward screen right): the B04-SH03 tip-over. */ roll?: number;
  /** Round 9: Jay's legs are the kit 3D seated legs (`paintLap3D`) instead of the Round 5 `paintLap` (needs `lap`). */ legs3d?: boolean};

/** A seated front figure on a seat (sofa or armchair). Returns the anchors and the lens scale (px per metre at the card). */
export const paintSeated = (p: Painter, c: YCam, o: SeatedOpts): {a: FigAnchors | null; u: number} => {
  const def = o.def ?? JAY, {at, scale} = o.lap ? lapCard(def, o.hip) : seatCard(def, c, o.hip, o.feetZ);
  // Round 9 (user, 29 Nov 2026): Jay's sofa shots (`legs3d`) paint the kit 3D seated legs (lap3d.ts); the line-up, the look frames and the
  // shots the user kept as they were (B04-SH02, B04-SH03) keep the Round 5 lap legs
  LAP3D.on = false; LAP3D.knees = undefined;
  if (o.lap) (def === JAY && o.legs3d ? paintLap3D : paintLap)(p, c, def, o.hip, {lift: o.fig?.lift, kneesIn: o.fig?.kneesIn, ...o.lap});
  else LAP_PX.on = false;
  const g = camPoint(c, at)!, u = camUnit(c, at) * scale, body = {view: 'front' as const, sit: 1, ...(o.armsRide && o.fig?.lift ? {lift: o.fig.lift} : {})};
  const px = (side: 'r' | 'l', q: Pt): Pt => { const sh = shoulderPoint(def, g, u, body, side); return [sh[0] + q[0] * u, sh[1] - q[1] * u]; };
  const arm = (side: 'r' | 'l') => ({via: px(side, o.arms[side].via), to: px(side, o.arms[side].to)});
  const a = paintFigureAt(p, c, def, {at, scale, view: 'front', pose: 'P31', face: o.face, faceState: o.faceState, t: o.t ?? 0.31, seed: o.seed,
    ...(o.lap ? {} : {shadow: {op: 70}}), fig: {sit: 1, rArm: arm('r'), lArm: arm('l'), ...o.fig, ...(o.lap ? {seated: true} : {})}, held: LAP3D.on && LAP3D.knees ? (q: Painter, fa: FigAnchors, fu: number) => { LAP3D.knees?.(q); o.held?.(q, fa, fu); } : o.held, ...(o.roll ? {roll: o.roll} : {})});
  return {a, u};
};

// ---------------------------------------------------------------------------------------------------------------- props (picture space, from anchors)
/** Steaming noodle bowl held at the LEFT hand (the hand grips the bowl's +x side, so the bowl sits screen-left of the hand). */
export const paintBowlHeld = (p: Painter, lHand: Pt, u: number, {steam = true}: {steam?: boolean} = {}) => {
  const cx = lHand[0] - 0.085 * u, cy = lHand[1] - 0.005 * u, rx = 0.09 * u, ry = 0.032 * u, h = 0.075 * u;
  paintBowl(p, cx, cy, rx, ry, h, 51700, {full: true});
  // steam (fix round L6): three short broken wisps, 0.10 m tall, drifting to screen right away from the phone, so no stroke runs from the bowl to the phone
  if (steam) for (let i = 0; i < 3; i++) {
    const x0 = cx + (i - 1) * 0.035 * u, pts: Pt[] = Array.from({length: 4}, (_, k) => [x0 + k * 0.012 * u + Math.sin(k * 1.6 + i) * 0.010 * u, cy - 0.035 * u - k * 0.03 * u - (i === 1 ? 0.015 * u : 0)]);
    inkLine(p, 51720 + i, pts, {color: '#fffaf0', weight: 1.1, closed: false, curve: 0.5});
  }
};
/** A bowl at picture centre (cx, cy) = the rim's centre. `full` adds broth and noodles and chopsticks across the rim. */
export const paintBowl = (p: Painter, cx: number, cy: number, rx: number, ry: number, h: number, seed: number, {full = false, tilt = 0}: {full?: boolean; tilt?: number} = {}) => {
  const body: Pt[] = [...Array.from({length: 11}, (_, i): Pt => { const t = Math.PI * (i / 10); return [cx + rx * Math.cos(t), cy + Math.sin(t) * (ry + h * Math.sin(t) ** 0.6)]; })];
  hardFill(p, seed, PROP.bowl, body);
  washAt(p, seed + 1, '#c8c2b4', 120, body.filter((q) => q[0] > cx - rx * 0.1), 0.2, 0);
  inkLine(p, seed + 2, body, {color: mixColor(PROP.bowl, INK, 0.6), weight: 0.8, closed: false});
  // blue rim band under the lip
  const band: Pt[] = Array.from({length: 11}, (_, i): Pt => { const t = Math.PI * (i / 10); return [cx + rx * 0.98 * Math.cos(t), cy + ry * Math.sin(t) + h * 0.18]; });
  inkLine(p, seed + 3, band, {color: PROP.bowlRim, weight: 1.6, closed: false});
  const rim = ell(cx, cy, rx, ry, 22, tilt);
  hardFill(p, seed + 4, full ? PROP.broth : '#e9e2d4', rim);
  if (full) {
    for (let i = 0; i < 5; i++) inkLine(p, seed + 10 + i, Array.from({length: 5}, (_, k): Pt => [cx - rx * 0.7 + k * rx * 0.35, cy - ry * 0.4 + (i - 2) * ry * 0.22 + Math.sin(k * 2 + i) * ry * 0.18]), {color: PROP.noodle, weight: 1.6, closed: false, curve: 0.5});
    inkLine(p, seed + 20, [[cx - rx * 1.05, cy - ry * 0.9], [cx + rx * 1.25, cy - ry * 1.6]], {color: PROP.chop, weight: 1.5, closed: false});
    inkLine(p, seed + 21, [[cx - rx * 1.0, cy - ry * 0.5], [cx + rx * 1.3, cy - ry * 1.1]], {color: PROP.chop, weight: 1.5, closed: false});
  }
  inkLine(p, seed + 5, rim, {color: mixColor(PROP.bowl, INK, 0.6), weight: 0.8});
};
/** The phone in the RIGHT hand: its back to the camera, upright, the mitten over its lower half (painted before the figure's hand is not possible here,
 *  so the case is drawn above the hand point and the hand reads as holding its lower edge). */
/** W5.2 G4: `tilt` (radians, + = top toward screen right) turns the phone about the mitten (B02-SH02 feed flick, B04-SH01 tap). 0 = unchanged. */
export const paintPhoneHeld = (p: Painter, rHand: Pt, u: number, tilt = 0) => {
  const T = ([px, py]: Pt): Pt => { if (!tilt) return [px, py]; const dx = px - rHand[0], dy = py - rHand[1], cs = Math.cos(tilt), sn = Math.sin(tilt); return [rHand[0] + dx * cs - dy * sn, rHand[1] + dx * sn + dy * cs]; };
  const w = 0.072 * u, h = 0.15 * u, x = rHand[0] + 0.005 * u, y1 = rHand[1] - 0.025 * u, y0 = y1 - h * 0.85;
  const pts: Pt[] = [[x - w / 2, y1], [x - w / 2, y0 + 0.01 * u], [x - w / 2 + 0.01 * u, y0], [x + w / 2 - 0.01 * u, y0], [x + w / 2, y0 + 0.01 * u], [x + w / 2, y1]].map((q) => T(q as Pt));
  hardFill(p, 51740, PROP.phone, pts);
  hardFill(p, 51741, '#4a4f58', ell(x - w * 0.22, y0 + 0.022 * u, 0.008 * u, 0.008 * u, 10).map(T));
  inkLine(p, 51742, pts, {color: '#15171a', weight: 0.8, closed: false});
};
/** Spill state on the figure: broth stain on the lap, noodles draped on the thighs and knees, a chopstick with a noodle in the hair. */
/** W5.2 G2: the knee noodle on his LEFT knee (drape 51773): top point and length, picture px. B02-SH04 picks it off from here. */
export const kneeNoodleAt = (a: FigAnchors, u: number): {top: Pt; len: number} => {
  // D3: on the lap staging the noodle drapes over his LEFT knee and hangs down the front of the shin
  const kn = lapAt(0.92, 1); if (kn) return {top: [kn[0] - 0.01 * u, kn[1] - 0.03 * u], len: 0.16 * u};
  const hipY = a.feet[1] - 0.47 * u, cx = (a.rShoulder[0] + a.lShoulder[0]) / 2;
  return {top: [cx + 0.13 * u, hipY + 0.02 * u], len: 0.20 * u};
};
/** Spill options. W5.2 G2 (Boss): `kneeNoodle` false = picked off (B02-SH04 from local 128; gone from B03-SH01); `lapNoodle` true = the noodle that
 *  slid off the chopstick lies on the lap (B02-SH04 from local 80 onward); a mitten resting on the lap is repainted over the stain (the washes
 *  are painted after the figure, so a hand on the thigh stays on top; a hand away from the lap changes nothing). */
export type SpillParts = {lap?: boolean; chop?: boolean; chopNoodle?: boolean; headNoodle?: boolean; kneeNoodle?: boolean; lapNoodle?: boolean;
  /** Round 6 W3 (Film, 29 Nov 2026; waist-up close shots, the lap out of frame): the spill also soaks his shirt front and cardigan hem (a wet
   *  patch and two noodles across the belly), the knee noodle hangs on his cardigan front (`bellyNoodleAt`) and the lap noodle lies on the shirt
   *  front (`bellyPx`). Absent = unchanged (the wide shots). */
  belly?: boolean};
/** Round 6 W3: where food lands on his shirt front (picture px), about 0.25 m below the shoulder line (0.69 m), the middle of the body. */
export const bellyPx = (a: FigAnchors, u: number): Pt => [(a.rShoulder[0] + a.lShoulder[0]) / 2 + 0.01 * u, a.rShoulder[1] + 0.25 * u];
/** Round 6 W3: the noodle hanging on the front of his cardigan at his LEFT side (lower chest), top point and length (px); B02-SH04 picks it. */
export const bellyNoodleAt = (a: FigAnchors, u: number): {top: Pt; len: number} => ({top: [a.lShoulder[0] - 0.07 * u, a.rShoulder[1] + 0.13 * u], len: 0.12 * u});
export const paintSpillOn = (p: Painter, a: FigAnchors, u: number, parts: SpillParts = {}) => {
  if (LAP_PX.on) return paintSpillLap(p, a, u, parts);
  const {lap = true, chop = true, chopNoodle = true, headNoodle = true, kneeNoodle = true, lapNoodle = false} = parts;
  const hipY = a.feet[1] - 0.47 * u, cx = (a.rShoulder[0] + a.lShoulder[0]) / 2;
  if (lap) {
  washAt(p, 51760, PROP.broth, 150, ell(cx - 0.02 * u, hipY + 0.02 * u, 0.17 * u, 0.06 * u, 18), 0.4, 0.3);
  washAt(p, 51761, PROP.broth, 110, ell(cx + 0.09 * u, hipY + 0.12 * u, 0.07 * u, 0.09 * u, 14), 0.4, 0.3);
  const drape = (seed: number, x0: number, y0: number, len: number, s: number) => inkLine(p, seed, Array.from({length: 6}, (_, k): Pt => [x0 + Math.sin(k * 1.4) * 0.015 * u * s, y0 + k * len / 5]), {color: PROP.noodle, weight: 2.2, closed: false, curve: 0.6});
  drape(51770, cx - 0.12 * u, hipY - 0.02 * u, 0.16 * u, 1); drape(51771, cx - 0.04 * u, hipY, 0.22 * u, -1); drape(51772, cx + 0.06 * u, hipY - 0.01 * u, 0.13 * u, 1);
  if (kneeNoodle) drape(51773, cx + 0.13 * u, hipY + 0.02 * u, 0.20 * u, -1);
  drape(51774, cx - 0.17 * u, hipY + 0.05 * u, 0.25 * u, 1);
  // mittens resting on the lap go back on top of the stain (W5.2 G2: B03-SH01 / B02-SH04 LEFT mitten on the thigh)
  const skin = JAY.head.skin;
  for (const [i, h] of [a.lHand, a.rHand].entries()) if (Math.abs(h[0] - cx) < 0.26 * u && h[1] > hipY - 0.08 * u && h[1] < hipY + 0.25 * u) {
    const m = ell(h[0], h[1], 0.047 * u, 0.047 * u, 14); hardFill(p, 51777 + i * 2, skin, m); inkLine(p, 51778 + i * 2, m, {color: mixColor(skin, INK, 0.55), weight: 0.7});
  }
  if (lapNoodle) inkLine(p, 51775, [[cx - 0.07 * u, hipY + 0.06 * u], [cx - 0.03 * u, hipY + 0.04 * u], [cx + 0.0, hipY + 0.07 * u], [cx + 0.04 * u, hipY + 0.05 * u], [cx + 0.03 * u, hipY + 0.10 * u]], {color: PROP.noodle, weight: 2.2, closed: false, curve: 0.6});
  }
  // chopstick stuck up in the hair, a noodle hanging off it
  const top: Pt = [a.head[0] + 0.05 * u, a.headTop + 0.03 * u];
  if (chop) inkLine(p, 51780, [top, [top[0] + 0.06 * u, top[1] - 0.20 * u]], {color: PROP.chop, weight: 2.0, closed: false});
  if (chop && chopNoodle) inkLine(p, 51781, [[top[0] + 0.045 * u, top[1] - 0.15 * u], [top[0] + 0.07 * u, top[1] - 0.08 * u], [top[0] + 0.06 * u, top[1] - 0.02 * u], [top[0] + 0.08 * u, top[1] + 0.06 * u]], {color: PROP.noodle, weight: 2.0, closed: false, curve: 0.6});
  // a noodle on the head
  if (headNoodle) inkLine(p, 51782, [[a.head[0] - 0.09 * u, a.headTop + 0.02 * u], [a.head[0] - 0.05 * u, a.headTop - 0.005 * u], [a.head[0] - 0.01 * u, a.headTop + 0.02 * u], [a.head[0] - 0.02 * u, a.headTop + 0.12 * u]], {color: PROP.noodle, weight: 2.0, closed: false, curve: 0.6});
};

// ---------------------------------------------------------------------------------------------------------------- D3 spill on the lap (Film, Round 3)
/** Round 3 D3 (draft viewer check: "a translucent orange hoop or belt with threads"). On the lap staging the spill is painted on the thighs:
 *  one opaque wet broth patch over the top of both thighs (ragged edge, darker rim, two runs over the knee), thick noodles (dark-edged, 3.4 px+)
 *  lying across the lap and two hanging over the knees, a splash and two noodles on the cardigan and shirt front, broth drops on the chin and
 *  cheek, and the head noodle and chopstick drawn thick enough to read at 270 px. Same parts flags as `paintSpillOn`. */
const paintSpillLap = (p: Painter, a: FigAnchors, u: number, {lap = true, chop = true, chopNoodle = true, headNoodle = true, kneeNoodle = true, lapNoodle = false, belly = false}: SpillParts) => {
  const L = (t: number, sd: number) => lapAt(t, sd)!, uk = LAP_PX.uk, wet = mixColor(PROP.broth, '#5a3418', 0.25), rim = mixColor(PROP.broth, INK, 0.5);
  const noodle = (seed: number, pts: Pt[], w = 3.4) => { inkLine(p, seed + 100, pts, {color: mixColor(PROP.noodle, INK, 0.55), weight: w + 1.4, closed: false, curve: 0.6}); inkLine(p, seed, pts, {color: PROP.noodle, weight: w, closed: false, curve: 0.6}); };
  if (lap) {
    // Round 6 W3: with `belly` the thigh parts are skipped (the lap is below the waist-up frame; their top edge crept in at the bottom)
    // Round 9: on the 3D legs (`LAP3D.on`) the wet patch lies along his LEFT thigh, not centred between the thighs, so nothing ragged sits
    // at the crotch (user: nothing in the lap may read as genital); the line-up's Round 5 legs keep the centred patch
    const sd3 = LAP3D.on ? 0.85 : 0.5, ctr = L(0.5, sd3);
    if (!belly) {
    // the patch: a ragged outline round the top of both thighs, root to just short of the knees
    const ring: Pt[] = [];
    const n = 18;
    for (let i = 0; i < n; i++) {
      const t = (i / n) * Math.PI * 2, rag = 1 + 0.16 * Math.sin(i * 2.7) + 0.08 * Math.sin(i * 5.3);
      const ax = (L(0.85, sd3)[0] - L(0.1, sd3)[0]) / 2, ay = (L(0.85, sd3)[1] - L(0.1, sd3)[1]) / 2, len = Math.hypot(ax, ay) || 1, nx = -ay / len, ny = ax / len, w = (LAP3D.on ? 0.06 : 0.10) * uk;
      ring.push([ctr[0] + (ax * Math.cos(t) + nx * w * Math.sin(t)) * rag, ctr[1] + (ay * Math.cos(t) + ny * w * Math.sin(t)) * rag]);
    }
    hardFill(p, 51760, wet, ring); washAt(p, 51761, '#3a1e0c', 70, ring.filter((q) => q[1] > ctr[1]), 0.3, 0.3);
    inkLine(p, 51762, ring, {color: rim, weight: 0.9, curve: 0.4});
    // two runs over the knees down the shins
    for (const [i, sd] of [[0, 0.1], [1, 0.9]] as const) { const k = L(0.95, sd); hardFill(p, 51763 + i, wet, [[k[0] - 0.018 * uk, k[1] - 0.02 * uk], [k[0] + 0.018 * uk, k[1] - 0.02 * uk], [k[0] + 0.01 * uk, k[1] + 0.09 * uk], [k[0], k[1] + 0.11 * uk], [k[0] - 0.01 * uk, k[1] + 0.09 * uk]]); }
    // noodles across the lap
    const across = (seed: number, t0: number, s0: number, t1: number, s1: number, bow: number) => { const q0 = L(t0, s0), q1 = L(t1, s1); noodle(seed, Array.from({length: 6}, (_, k): Pt => { const e = k / 5; return [q0[0] + (q1[0] - q0[0]) * e, q0[1] + (q1[1] - q0[1]) * e + Math.sin(e * Math.PI * 2 + seed) * bow * uk]; })); };
    across(51770, 0.2, 0.0, 0.35, 1.0, 0.02); across(51771, 0.45, 0.05, 0.6, 0.95, -0.025); across(51772, 0.7, 0.0, 0.75, 1.0, 0.02);
    // a noodle hanging over his RIGHT knee (screen left)
    const kr = L(0.9, 0.05); noodle(51774, [[kr[0] + 0.02 * uk, kr[1] - 0.04 * uk], [kr[0], kr[1]], [kr[0] - 0.012 * uk, kr[1] + 0.06 * uk], [kr[0] - 0.004 * uk, kr[1] + 0.13 * uk]]);
    if (kneeNoodle && !belly) { const kn = kneeNoodleAt(a, u); noodle(51773, Array.from({length: 5}, (_, k): Pt => [kn.top[0] + Math.sin(k * 1.3) * 0.012 * uk, kn.top[1] + k * kn.len / 4])); }
    if (lapNoodle && !belly) { const q = L(0.4, 0.5); noodle(51775, [[q[0] - 0.07 * uk, q[1]], [q[0] - 0.03 * uk, q[1] - 0.02 * uk], [q[0], q[1] + 0.01 * uk], [q[0] + 0.04 * uk, q[1] - 0.01 * uk], [q[0] + 0.05 * uk, q[1] + 0.03 * uk]]); }
    }
    // on him: a broth splash on the shirt front and two noodles stuck to the cardigan
    const cx = (a.rShoulder[0] + a.lShoulder[0]) / 2, sy = a.rShoulder[1];
    washAt(p, 51765, PROP.broth, 200, ell(cx + 0.01 * u, sy + 0.24 * u, 0.06 * u, 0.08 * u, 14, 0.3), 0.2, 0.2);
    for (const [i, x, y] of [[0, 0.03, 0.28], [1, -0.07, 0.30], [2, 0.06, 0.18]] as const) hardFill(p, 51766 + i, PROP.broth, ell(cx + x * u, sy + y * u, 0.012 * u, 0.016 * u, 8));
    noodle(51776, [[a.rShoulder[0] + 0.03 * u, sy + 0.10 * u], [a.rShoulder[0] + 0.05 * u, sy + 0.16 * u], [a.rShoulder[0] + 0.035 * u, sy + 0.22 * u]], 2.8);
    noodle(51777, [[a.lShoulder[0] - 0.05 * u, sy + 0.20 * u], [a.lShoulder[0] - 0.02 * u, sy + 0.26 * u], [a.lShoulder[0] - 0.04 * u, sy + 0.33 * u]], 2.8);
    // Round 6 W3: the soaked shirt front and hem (the lap is below the waist-up frame): one opaque ragged wet patch, darker rim, two noodles
    // across it, the knee noodle on his cardigan front and the lap noodle on the shirt
    if (belly) {
      // a wet stain (no outline) with two runs down to the hem, noodles at 6 px so they read at 270 px in the 1.5-2x waist-up lens
      const bc = bellyPx(a, u), W = 6, ring: Pt[] = Array.from({length: 16}, (_, i): Pt => { const t = (i / 16) * Math.PI * 2, rag = 1 + 0.12 * Math.sin(i * 2.9) + 0.06 * Math.sin(i * 5.1); return [bc[0] + Math.cos(t) * 0.10 * u * rag, bc[1] + Math.sin(t) * 0.055 * u * rag]; });
      hardFill(p, 51756, wet, ring); washAt(p, 51757, '#3a1e0c', 60, ring.filter((q) => q[1] > bc[1]), 0.3, 0.3);
      for (const [i, dx, len] of [[0, -0.05, 0.13], [1, 0.04, 0.10]] as const) hardFill(p, 51758 + i, wet, [[bc[0] + (dx - 0.016) * u, bc[1]], [bc[0] + (dx + 0.016) * u, bc[1]], [bc[0] + (dx + 0.009) * u, bc[1] + len * u], [bc[0] + dx * u, bc[1] + (len + 0.015) * u], [bc[0] + (dx - 0.009) * u, bc[1] + len * u]]);
      noodle(51752, [[bc[0] - 0.09 * u, bc[1] - 0.01 * u], [bc[0] - 0.05 * u, bc[1] + 0.02 * u], [bc[0] - 0.01 * u, bc[1] - 0.005 * u], [bc[0] + 0.02 * u, bc[1] + 0.025 * u]], W);
      noodle(51753, [[bc[0] + 0.01 * u, bc[1] - 0.035 * u], [bc[0] + 0.05 * u, bc[1] - 0.015 * u], [bc[0] + 0.08 * u, bc[1] - 0.03 * u], [bc[0] + 0.09 * u, bc[1] + 0.02 * u]], W);
      if (kneeNoodle) { const kn = bellyNoodleAt(a, u); noodle(51773, Array.from({length: 5}, (_, k): Pt => [kn.top[0] + Math.sin(k * 1.3) * 0.012 * u, kn.top[1] + k * kn.len / 4]), W); }
      if (lapNoodle) noodle(51775, [[bc[0] - 0.05 * u, bc[1] + 0.035 * u], [bc[0] - 0.02 * u, bc[1] + 0.015 * u], [bc[0], bc[1] + 0.045 * u], [bc[0] + 0.03 * u, bc[1] + 0.025 * u], [bc[0] + 0.04 * u, bc[1] + 0.055 * u]], W);
    }
    // broth on the chin and a cheek drop: the face is wet too
    hardFill(p, 51768, PROP.broth, ell(a.head[0] + 0.01 * u, a.chin - 0.008 * u, 0.02 * u, 0.012 * u, 10));
    hardFill(p, 51769, PROP.broth, [[a.head[0] - 0.07 * u, a.chin - 0.10 * u], [a.head[0] - 0.062 * u, a.chin - 0.07 * u], [a.head[0] - 0.07 * u, a.chin - 0.06 * u], [a.head[0] - 0.078 * u, a.chin - 0.07 * u]]);
    // mittens resting on the lap go back on top
    const skin = JAY.head.skin;
    for (const [i, h] of [a.lHand, a.rHand].entries()) if (!belly && Math.hypot(h[0] - ctr[0], h[1] - ctr[1]) < 0.22 * uk) {
      const m = ell(h[0], h[1], 0.047 * u, 0.047 * u, 14); hardFill(p, 51777 + i * 2 + 10, skin, m); inkLine(p, 51778 + i * 2 + 10, m, {color: mixColor(skin, INK, 0.55), weight: 0.7});
    }
  }
  const top: Pt = [a.head[0] + 0.05 * u, a.headTop + 0.03 * u];
  if (chop) { inkLine(p, 51783, [top, [top[0] + 0.06 * u, top[1] - 0.20 * u]], {color: mixColor(PROP.chop, INK, 0.5), weight: 4.2, closed: false}); inkLine(p, 51780, [top, [top[0] + 0.06 * u, top[1] - 0.20 * u]], {color: PROP.chop, weight: 3.0, closed: false}); }
  if (chop && chopNoodle) noodle(51781, [[top[0] + 0.045 * u, top[1] - 0.15 * u], [top[0] + 0.07 * u, top[1] - 0.08 * u], [top[0] + 0.06 * u, top[1] - 0.02 * u], [top[0] + 0.08 * u, top[1] + 0.06 * u]], 3.0);
  if (headNoodle) noodle(51782, [[a.head[0] - 0.10 * u, a.headTop + 0.03 * u], [a.head[0] - 0.05 * u, a.headTop - 0.005 * u], [a.head[0] - 0.01 * u, a.headTop + 0.025 * u], [a.head[0] - 0.03 * u, a.headTop + 0.13 * u], [a.head[0] - 0.02 * u, a.headTop + 0.17 * u]], 3.2);
};

// ---------------------------------------------------------------------------------------------------------------- new: sofa-curl (fix round L5)
/** `new: sofa-curl` (Film, look fix round 1, 28 Nov 2026; replaces the turned kit card, which read as lying flat and floating). Jay lies on his RIGHT
 *  side on the seat with his back to the lens, curled into a ball: the cardigan back one round hump, the jeans seat at screen left, socked feet tucked
 *  behind it, the top (LEFT) upper arm over his side toward his knees (forearm and both mittens hidden in front of him, between his knees), the back
 *  of his spiky head pushed into the pillow at screen right (face hidden). Episode-built in picture space from one seat point `base` (metres; x screen
 *  right, y up): every offset is a metre value scaled by the lens unit at `base`. Body lengths follow the 1.72 m card (back hump 0.68 m wide, hips 0.34 m). */
/** W5.2 G2: `squash` scales the curl's height about the seat (B04-SH03 lands 0.92 -> 1.00); `rise` lifts the body above the seat line (breathing, m). */
export const paintSofaCurl = (p: Painter, c: YCam, base: V3, {shiver = true, squash = 1, rise = 0}: {shiver?: boolean; squash?: number; rise?: number} = {}): {anchors: Record<string, Pt>; u: number} | null => {
  const g = camPoint(c, base); if (!g) return null;
  const u = camUnit(c, base), tl = 0.12, P = (x: number, y: number): Pt => { const xr = x * Math.cos(tl) - y * Math.sin(tl), yr = x * Math.sin(tl) + y * Math.cos(tl) + Math.max(0, x) * 0.0; return [g[0] + xr * u, g[1] - (yr * squash + rise * Math.min(1, Math.max(0, yr / 0.12))) * u]; };
  const o = JAY.outfit as {sleeve: string; pants: string; shoes: string}, skin = JAY.head.skin, hair = JAY.head.hair;
  const edge = (col: string) => mixColor(col, INK, 0.55);
  const arc = (cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, n = 14): Pt[] => Array.from({length: n + 1}, (_, i) => { const t = a0 + (a1 - a0) * i / n; return P(cx + rx * Math.cos(t), cy + ry * Math.sin(t)); });
  // contact shade on the cushion along his underside
  washAt(p, 51900, '#2e3a44', 90, ell(...P(0.26, 0.0), 0.56 * u, 0.05 * u, 20), 0.3, 0);
  // socked feet tucked behind the seat (shins come back toward the hips from knees pointed at the backrest)
  for (const [i, x, y] of [[0, -0.25, 0.07], [1, -0.21, 0.035]] as const) { const f = ell(...P(x, y), 0.065 * u, 0.036 * u, 14, -0.2); hardFill(p, 51902 + i, o.shoes, f); inkLine(p, 51904 + i, f, {color: edge(o.shoes), weight: 0.7}); }
  // jeans seat (hips), 0.34 m wide
  const hips = ell(...P(-0.05, 0.15), 0.17 * u, 0.15 * u, 20);
  hardFill(p, 51906, o.pants, hips); washAt(p, 51907, '#3a3c44', 90, ell(...P(-0.07, 0.07), 0.13 * u, 0.07 * u, 14), 0.3, 0.2); inkLine(p, 51908, hips, {color: edge(o.pants), weight: 0.8});
  // back seam and a back pocket: reads as the seat of his trousers
  inkLine(p, 51909, [P(-0.03, 0.29), P(-0.06, 0.18), P(-0.05, 0.03)], {color: edge(o.pants), weight: 0.6, closed: false, curve: 0.5});
  const pk = [P(-0.17, 0.20), P(-0.09, 0.21), P(-0.09, 0.12), P(-0.13, 0.10), P(-0.17, 0.12)]; inkLine(p, 51915, pk, {color: edge(o.pants), weight: 0.6});
  // cardigan back: one round hump from the hem (over the hips) to the shoulders
  const back: Pt[] = [...arc(0.28, 0.03, 0.32, 0.29, Math.PI, Math.PI * 0.18, 16), P(0.64, 0.17), P(0.65, 0.08), P(0.60, 0.0), P(-0.04, 0.0)];
  hardFill(p, 51910, o.sleeve, back);
  washAt(p, 51911, mixColor(o.sleeve, '#3a2a1c', 0.35), 110, [...arc(0.27, 0.03, 0.30, 0.14, Math.PI, 0, 12), P(0.57, 0.0), P(0.0, 0.0)], 0.35, 0.2);
  inkLine(p, 51912, back, {color: edge(o.sleeve), weight: 0.9});
  // spine crease just inside the hump (the curve of the back) and the hem over the hips
  inkLine(p, 51913, arc(0.27, 0.03, 0.26, 0.19, Math.PI * 0.88, Math.PI * 0.25, 10), {color: edge(o.sleeve), weight: 0.6, closed: false, curve: 0.5});
  inkLine(p, 51914, [P(-0.07, 0.02), P(-0.04, 0.10), P(0.02, 0.16)], {color: edge(o.sleeve), weight: 0.7, closed: false, curve: 0.5});
  // top (LEFT) upper arm: from the shoulder down over his side toward his knees, the elbow at the cushion edge, forearm hidden in front of him
  const sh = P(0.50, 0.22), el = P(0.36, 0.03), w = 0.05 * u;
  const nx = (el[1] - sh[1]), ny = -(el[0] - sh[0]), nl = Math.hypot(nx, ny), ox = nx / nl * w, oy = ny / nl * w;
  const sleeve: Pt[] = [[sh[0] - ox, sh[1] - oy], [el[0] - ox, el[1] - oy], [el[0] + ox * 0.9, el[1] + oy * 0.9], [sh[0] + ox, sh[1] + oy]];
  hardFill(p, 51916, mixColor(o.sleeve, '#ffffff', 0.08), sleeve); inkLine(p, 51917, sleeve, {color: edge(o.sleeve), weight: 0.7, curve: 0.4});
  // nape skin, then the back of the spiky head pushed into the pillow
  const nape = ell(...P(0.60, 0.21), 0.045 * u, 0.04 * u, 12); hardFill(p, 51918, skin, nape); inkLine(p, 51919, nape, {color: edge(skin), weight: 0.6});
  const hc = P(0.72, 0.25), hr = 0.125 * u, H = (t: number, r: number): Pt => [hc[0] + r * Math.cos(t), hc[1] + r * Math.sin(t)];
  // ear (skin) low on the head's left, half under the hair: the back of a head, not a ball
  const ear = ell(...H(Math.PI * 0.80, hr * 0.92), 0.028 * u, 0.04 * u, 12, 0.3); hardFill(p, 51922, skin, ear); inkLine(p, 51923, ear, {color: edge(skin), weight: 0.6});
  // hair: a round mass with a few broad tufts on the crown and back (screen up-left), smooth where it meets the pillow
  const head: Pt[] = Array.from({length: 40}, (_, i) => { const t = (i / 40) * Math.PI * 2, tuft = t > Math.PI * 0.95 && t < Math.PI * 1.85 ? 1 + 0.16 * Math.max(0, Math.sin((t - Math.PI * 0.95) * 7.8)) : 1; return H(t, hr * tuft); });
  hardFill(p, 51920, hair, head); inkLine(p, 51921, head, {color: '#0f0c0a', weight: 0.7, curve: 0.3});
  hardFill(p, 51922, skin, ear); inkLine(p, 51923, ear, {color: edge(skin), weight: 0.6});
  // cardigan collar at the nape
  inkLine(p, 51925, [P(0.53, 0.30), P(0.58, 0.26), P(0.62, 0.17)], {color: edge(o.sleeve), weight: 0.8, closed: false, curve: 0.5});
  // shiver marks above the back (pain, not motion)
  if (shiver) [[0.14, 0.36, 0.30], [0.32, 0.38, 0.0], [0.48, 0.33, -0.3]].forEach(([x, y, a], i) => inkLine(p, 51926 + i, [P(x - 0.03, y), P(x, y + 0.025 + a * 0), P(x + 0.03, y)], {color: '#3a2a1c', weight: 0.6, closed: false, curve: 0.6}));
  return {anchors: {hips: P(-0.05, 0.15), backTop: P(0.27, 0.30), shoulder: sh, elbow: el, head: hc, feet: P(-0.23, 0.05)}, u};
};
// ---------------------------------------------------------------------------------------------------------------- D2 sofa-fetal (Film, Round 3)
/** Round 3 D2 (Film, 28 Nov 2026; draft viewer check: the back-to-lens `sofa-curl` "reads as stacked shapes with a detached head"). The shots
 *  replace it with a clearer "folded up in pain" read: Jay lies on his LEFT side along the seat FACING the lens, curled. His kit front card
 *  (`man-spiky + home-lounge`, seated torso, no kit legs) is rolled `FETAL.roll` deg about the hips, so the torso runs from the hips at screen
 *  left to the head at screen right, the head resting on the pillow, bowed (nod) with the wince face (`ouch`, eyes shut) turned down toward it.
 *  Episode legs in the rolled picture frame (metres from the hip pixel, x toward his head, y up): both knees pulled up in front of his belly
 *  (round forms nearest the lens), shins folded back along the seat to socked feet behind the hips, both mittens squeezed between the knees.
 *  Hands never on the stomach (brief). `rise` lifts the body (breathing, m), `shake` adds to the roll (deg), `squash` 0.92..1 lands him. */
export const FETAL = {hip: [-0.38, 0.60, -0.30] as V3, roll: 84, scale: 1.12};
export const paintSofaFetal = (p: Painter, c: YCam, {rise = 0, shake = 0, squash = 1}: {rise?: number; shake?: number; squash?: number} = {}): {anchors: Record<string, Pt>; u: number} | null => {
  const def = JAY, s = FETAL.scale, body = {view: 'front' as const, sit: 1};
  const hv = bodyFrame(def, body).hipV, hipW: V3 = [FETAL.hip[0], 0.46 + (FETAL.hip[1] - 0.46) * squash + rise, FETAL.hip[2]];
  const at: V3 = [hipW[0], hipW[1] - hv * s, hipW[2]];
  const g = camPoint(c, at), H = camPoint(c, hipW); if (!g || !H) return null;
  const u = camUnit(c, at) * s, roll = FETAL.roll + shake;
  const o = def.outfit as {pants: string; shoes: string}, skin = def.head.skin, edge = (col: string) => mixColor(col, INK, 0.55);
  // contact shade on the cushion along his underside
  const dent = flatCircle(c, [hipW[0] + 0.30, 0.462, hipW[2] + 0.04], 0.40, 22); if (dent.length > 2) washAt(p, 51960, '#24303c', 110, dent, 0.4, 0);
  // unrolled arm targets (front card, metres from each shoulder): elbows in at the ribs, both hands together low in front (between the knees once rolled)
  const px = (side: 'r' | 'l', q: Pt): Pt => { const sh = shoulderPoint(def, g, u, body, side); return [sh[0] + q[0] * u, sh[1] - q[1] * u]; };
  const a = paintFigureAt(p, c, def, {at, scale: s, view: 'front', pose: 'P31', face: 'ouch', faceState: {eyes: 'shut', mouth: 'clench'}, t: 0.31,
    fig: {sit: 1, seated: true, rArm: {via: px('r', [0.02, -0.22]), to: px('r', [0.12, -0.42])}, lArm: {via: px('l', [-0.02, -0.22]), to: px('l', [-0.10, -0.43])}, nod: [0, 0.10], rise: 0.04}, roll});
  if (!a) return null;
  // legs in the rolled frame: R(x, y) = hip pixel + rotated metres (x toward the head, y up)
  const rad = ((roll - 90) * Math.PI) / 180, R = (x: number, y: number): Pt => [H[0] + (x * Math.cos(rad) + y * Math.sin(rad)) * u, H[1] + (x * Math.sin(rad) - y * Math.cos(rad)) * u];
  const disc = (q: Pt, r: number) => ell(q[0], q[1], r * u, r * u * 0.95, 16);
  const hull = (pts: Pt[]) => hullOf(pts);
  const leg = (i: number, root: Pt, knee: Pt, foot: Pt, shade: number) => {
    // Round 5 U1/U2: one solid silhouette per leg as in `paintLap` (outline under the fills, no translucent knee highlight); the lower leg
    // is a shade darker toward the warm pants black (was toward the sofa navy) so the two legs separate by value, not by a see-through line
    const col = mixColor(o.pants, '#000000', shade), oc = mixColor(o.pants, INK, 0.6);
    const shin = hull([...disc(knee, 0.062), ...disc(foot, 0.042)]), th = hull([...disc(root, 0.09), ...disc(knee, 0.072)]);
    const sock = hull([...disc(foot, 0.042), ...disc([foot[0] + (foot[0] - knee[0]) * 0.28, foot[1] + (foot[1] - knee[1]) * 0.28], 0.036)]);
    inkLine(p, 51942 + i, shin, {color: oc, weight: 2.4}); inkLine(p, 51950 + i, th, {color: oc, weight: 2.4});
    inkLine(p, 51946 + i, sock, {color: edge(o.shoes), weight: 0.9}); hardFill(p, 51944 + i, o.shoes, sock);
    hardFill(p, 51940 + i, mixColor(col, '#000000', 0.08), shin); hardFill(p, 51948 + i, col, th);
  };
  // lower (LEFT) leg first, then the upper (RIGHT) leg nearer the lens
  leg(0, R(0.04, -0.06), R(0.36, -0.13), R(0.08, -0.24), 0.25);
  // mittens squeezed between the knees (painted between the two legs so the upper knee overlaps them)
  for (const [k, q] of [R(0.36, -0.03), R(0.33, 0.0)].entries()) { const m = ell(q[0], q[1], 0.045 * u, 0.04 * u, 14, rad); hardFill(p, 51954 + k, skin, m); inkLine(p, 51956 + k, m, {color: edge(skin), weight: 0.7}); }
  leg(1, R(0.04, 0.03), R(0.34, 0.06), R(0.0, -0.19), 0.0);
  return {anchors: {head: a.head, hips: H, knee: R(0.34, 0.06), feet: R(0.0, -0.19)}, u};
};
/** The phone face-down on the seat (B04-SH03 → B05): a flat dark slab at `at` (centre), 0.075 × 0.15 m. */
export const paintPhoneDown = (p: Painter, c: YCam, at: V3) => {
  const q = ([dx, dz]: [number, number]) => camPoint(c, [at[0] + dx, at[1], at[2] + dz]);
  const pts = ([[-0.0375, -0.075], [0.0375, -0.075], [0.0375, 0.075], [-0.0375, 0.075]] as [number, number][]).map(q);
  if (pts.some((x) => !x)) return;
  hardFill(p, 51930, PROP.phone, pts as Pt[]); inkLine(p, 51931, pts as Pt[], {color: '#15171a', weight: 0.7});
};
