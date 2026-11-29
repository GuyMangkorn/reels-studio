// EDU-EP51-SHORT Jay's seated legs on the sofa (Film; Round 8 trial 29 Nov 2026, made the default in Round 9 the same day, user: "use the
// new interact-3d seated legs in every sofa shot, in the original framings"). Painted by `paintSeated` when a sofa frame asks for `legs3d`
// (sofa51 `paintSofaFrame`, default on; the line-up and the shots kept as they were use the Round 5 `paintLap`). The legs are the kit
// `seatedLegs3D` + `paintLegs3D` (src/painted/kit/interact-3d.ts) in SET-SOFA metres (+x screen right at yaw 0, +y up, +z toward the camera;
// Jay faces +z). The torso card is the Round 3 lap card (`lapCard`, scale 1.12), so the legs are drawn 1.12x wide (`paintLegs3D` `scale`) and
// their bones are the cast card's (thigh = shin = 0.34 m card height, `bodyFrame` hip0 0.72 / knee 0.38 / ankle 0.04) times the same scale.
import type {CastDef} from '../kit/cast';
import {hardFill, washAt} from '../kit/draw';
import {charBasis, paintLegs3D, seatedLegs3D} from '../kit/interact-3d';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {flatCircle} from '../kit/world';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {JAY, LAP, LAP_PX, type Lap} from './jay';

/** World knees of the last painted lap (B02-SH03 taps the bowl on the RIGHT knee); `knees` repaints them over the torso card. */
export const LAP3D: {kneeR: V3; kneeL: V3; on: boolean; knees?: (p: Painter) => void} = {kneeR: [0, 0, 0], kneeL: [0, 0, 0], on: false};

const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

/** Cast-card bones of the seated legs at card scale 1 (bodyFrame: hip0 0.721, knee 0.380, ankle 0.038), metres. */
export const LEG3D = {thigh: 0.34, shin: 0.34, ankleY: 0.06, hipHalf: 0.095, kneeHalf: 0.21, kneeHalfIn: 0.09, drop: 0.06, foot: 0.14, footIn: 0.08};

/** Jay's seated legs: thigh and shin both the cast card's 0.34 m x the card scale (0.38 m), constant on every frame (AN04). The shin stands on
 *  the sock (ankle 0.06 m) with the foot `foot` m ahead of the knee, so the knee height follows from the shin; the hip root sits `drop` m above
 *  the knee (sunk into the 0.46 m cushion under the cardigan hem), and the thigh runs forward along +z far enough to keep its length.
 *  `kneesIn` 0..1 clamps the spread knees together (0.10 m apart) while the feet stay planted apart and draws the feet back a little (B01-SH02 flinch; the Round 8 lift of the
 *  knees hid the thighs behind them and the clamp read as standing); `lift` (seat hop) raises the hip roots with the torso (the thighs tilt, the feet stay planted). */
export const legs3DAt = (def: CastDef, hip: V3, o: Lap = {}, cam?: {x: number; z: number}) => {
  const s = def.height / JAY.height, S = LAP.scale * s, kin = Math.max(0, Math.min(1, o.kneesIn ?? 0)), lift = o.lift ?? 0;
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
export const paintLap3D = (p: Painter, c: YCam, def: CastDef, hip: V3, o: Lap = {}) => {
  const s = def.height / JAY.height, S = LAP.scale * s;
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
  LAP_PX.on = pr.every(Boolean) && pk.every(Boolean);
  if (LAP_PX.on) { LAP_PX.roots = pr as Pt[]; LAP_PX.knees = pk as Pt[]; LAP_PX.uk = camUnit(c, seated.kneeL); }
  Object.assign(LAP3D, {kneeR: seated.kneeR, kneeL: seated.kneeL, on: true});
  // fix round 1: the knees are nearer the lens than the cardigan hem, so they are painted again over the torso card (`held` start in paintSeated)
  LAP3D.knees = (q: Painter) => order.forEach((leg, i) => paintLegs3D(q, c, i === 0 ? {...def, outfit: {...def.outfit, pants: mixColor(def.outfit.pants, '#000000', 0.14)}} : def, [leg], {seed: def.seed + i, flatTubes: true, scale: S, kneesOnly: 0.35}));
};
