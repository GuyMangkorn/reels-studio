import type {MeasuredPainter} from './measure';
import {ell, hardFill, inkLine, INK, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull} from '../kit/world';
import {taper} from './props';

// `new: rat-cartoon` (Film, EDU-EP38 W3.1, 2026-11-22; EDU-EP38-BRIEF-R2 VD38-09, VD38-04): a round, friendly warm grey-brown rat with a
// lighter belly, big pink ears, pink hands and feet, black bead eyes with a glint and short whiskers. Tailed and tailless variants; the
// tailless rump is rounded with a small fur tuft (no wound, no stump, no red). Size: the brief's x1.4 stylisation (body 0.32 m nose to rump,
// back 0.13 m, sit-up 0.26 m); `scale` 0.5 for babies. Drawn as a side card squared to the lens like the kit figures (`squareToCam`): the
// ground point `at` under the belly centre, `dir` +1 faces screen right, -1 screen left. States are the brief's proposed motions as key
// poses: trot and run take a phase `ph` (0..1) so a crowd can offset them; sit-up, sniff, shrug, look (look-to-camera, sitting up), stand-look
// (on all fours, head turned to the lens: the B04-SH01 pause, rump in profile), curl (curl-sleep), hop.
// Kit intake (KIT-P01): file as a kit animal; the motions become `animalMotion` entries.

export const RAT = {
  fur: '#8b7360', furLit: '#a68b74', shade: '#6a5546', belly: '#d2bea6', ear: '#e7a39c', earIn: '#d4807e', pink: '#eba9a2', pinkDark: '#c97f7a',
  eye: '#17110e', nose: '#d77b7b', whisker: '#4a3a30', tail: '#d6a497', tailDark: '#b47f74', tuft: '#b49a82',
} as const;

export type RatState = 'trot' | 'run' | 'sit-up' | 'sniff' | 'shrug' | 'look' | 'curl' | 'hop' | 'stand' | 'stand-look' | 'nibble' | 'yawn-stretch' | 'sunbathe';
export type RatOpts = {
  at: V3; dir?: 1 | -1; state?: RatState; ph?: number; tail?: boolean; scale?: number; seed: number;
  /** Colour shift of the coat (crowd jitter, -1..1: darker..lighter). */
  tone?: number;
  /** Ground-relative height for a ballistic leap; keeps the shadow on the ground. */
  air?: number;
  /** Reverse footfalls for a backward walk. */
  backward?: boolean;
  /** Skip figures outside the 1080×1920 viewport. */
  cull?: boolean;
  /** Tint toward a light colour (tunnel cool, sepia stage) by u. */
  tint?: {to: string; u: number};
  /** Eyes shut (sleep) or half (shrug). */
  shadow?: number | false;
};

export type RatOut = {box: [number, number, number, number]; lengthPx: number; heightPx: number; nose: Pt; ground: Pt};

/**
 * Paint one rat. Local frame in metres: x forward (toward the nose), y up, origin on the ground under the belly. Returns the picture box,
 * the nose-to-rump length in px (the rat-lead measure of VD38-04) and the height.
 */
export const paintRat = (p: Painter, c: YCam, o: RatOpts): RatOut | null => {
  const g = camPoint(c, o.at);
  if (!g) return null;
  const S = o.scale ?? 1, u = camUnit(c, o.at) * S, d = o.dir ?? 1, st = o.state ?? 'stand', ph = o.ph ?? 0, seed = o.seed;
  if (o.cull && (g[0] < -0.34 * u || g[0] > 1080 + 0.34 * u || g[1] < -0.14 * u || g[1] > 1920 + 0.65 * u)) return null;
  const tone = o.tone ?? 0;
  const col = (x: string) => {
    let v = tone > 0 ? mixColor(x, '#f4e6d4', tone * 0.4) : tone < 0 ? mixColor(x, '#2a2018', -tone * 0.4) : x;
    if (o.tint) v = mixColor(v, o.tint.to, o.tint.u);
    return v;
  };
  const P = (v: readonly number[]): Pt => [g[0] + d * v[0] * u, g[1] - (v[1] + (o.air ?? 0)) * u];
  const box = {x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9};
  const fill = (s: number, color: string, pts: Pt[]) => {
    const q = pts.map(P);
    q.forEach(([x, y]) => { box.x0 = Math.min(box.x0, x); box.y0 = Math.min(box.y0, y); box.x1 = Math.max(box.x1, x); box.y1 = Math.max(box.y1, y); });
    hardFill(p, seed + s, col(color), q);
    return q;
  };
  const line = (s: number, pts: Pt[], color: string = INK, w = 1, closed = true, curve = 0.25) =>
    inkLine(p, seed + s, pts.map(P), {color: col(mixColor(color, INK, color === INK ? 0 : 0.5)), weight: Math.max(0.6, w * u * 0.0045), closed, still: true, curve});
  const lw = 1;

  // --- key pose numbers: body centre (bx, by), radii, tilt; head centre, head tilt; leg offsets
  const phase = ph * (o.backward ? -1 : 1) * Math.PI * 2;
  const cyc = Math.sin(phase), cyc2 = Math.cos(phase);
  let bx = 0, by = 0.07, rx = 0.12, ry = 0.062, tilt = 0, hx = 0.13, hy = 0.085, ht = -0.15, lift = 0;
  let legs: {front: [number, number]; back: [number, number]} = {front: [0.07, 0], back: [-0.07, 0]};
  let upright = false, curl = false, look = false, eyes: 'open' | 'shut' | 'half' = 'open', paws: 'down' | 'chest' | 'shrug' = 'down';
  switch (st) {
    case 'trot':
      lift = Math.abs(cyc) * 0.012; tilt = cyc * 0.04;
      legs = {front: [0.07 + cyc * 0.035, Math.max(0, cyc) * 0.02], back: [-0.07 - cyc * 0.035, Math.max(0, -cyc) * 0.02]};
      break;
    case 'run':
      rx = 0.135 + Math.abs(cyc) * 0.012; ry = 0.056; lift = 0.02 + Math.max(0, cyc) * 0.035; tilt = cyc * 0.12; hx = 0.15; hy = 0.08; ht = -0.05;
      legs = {front: [0.1 + cyc2 * 0.06, 0.01 + Math.max(0, -cyc2) * 0.04], back: [-0.1 - cyc2 * 0.06, 0.01 + Math.max(0, cyc2) * 0.04]};
      break;
    case 'hop':
      lift = 0.09; tilt = -0.25; rx = 0.13; ry = 0.058; hx = 0.135; hy = 0.1; ht = -0.25;
      legs = {front: [0.11, 0.03], back: [-0.12, 0.0]};
      break;
    case 'sniff':
      tilt = 0.05; hx = 0.15 + 0.008 * cyc; hy = 0.06 + 0.009 * cyc; ht = 0.1 + 0.12 * cyc;
      break;
    case 'sit-up': case 'shrug': case 'look':
      upright = true; bx = -0.02; by = 0.1; rx = 0.07; ry = 0.1; hx = 0.0; hy = 0.205; ht = 0;
      legs = {front: [0.035, 0], back: [-0.05, 0]};
      paws = st === 'shrug' ? 'shrug' : 'chest';
      look = st !== 'sit-up';
      if (st === 'shrug') eyes = 'half';
      break;
    case 'stand-look':
      look = true; hx = 0.14; hy = 0.1;
      break;
    case 'nibble':
      hx = 0.12; hy = 0.047 + 0.006 * cyc; ht = 0.27 + 0.10 * cyc;
      break;
    case 'yawn-stretch':
      rx = 0.12 + 0.042 * Math.abs(cyc); hy = 0.085 + 0.045 * Math.abs(cyc); ht = -0.23 * Math.abs(cyc);
      legs = {front: [0.07 + 0.055 * Math.abs(cyc), 0], back: [-0.08, 0]};
      break;
    case 'sunbathe':
      curl = true; rx = 0.135; by = 0.052; ry = 0.052; hx = -0.14; hy = 0.048; ht = -0.6; eyes = 'shut';
      break;
    case 'curl':
      curl = true; bx = 0; by = 0.06 + 0.004 * cyc; rx = 0.1; ry = 0.06 + 0.004 * cyc; hx = 0.07; hy = 0.045; ht = 0.5; eyes = 'shut';
      break;
    default:
      break;
  }
  by += lift; hy += lift;

  // contact shadow
  if (o.shadow !== false) {
    const sop = typeof o.shadow === 'number' ? o.shadow : 55;
    washAt(p, seed + 1, '#2e2620', sop * (1 - Math.min(0.7, (lift + (o.air ?? 0)) * 6)), ell(g[0], g[1], 0.13 * u, 0.025 * u, 16), 0.2, 0.2);
  }

  // tail (behind the body): a long tapered curve; tailless: nothing here, a tuft on the rump later
  const rump: Pt = upright ? [bx - rx * 0.9, by - ry * 0.75] : [bx - rx * 0.95, by + Math.sin(tilt) * -rx * 0.9];
  if (o.tail) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 14; i++) {
      const v = i / 14, wave = Math.sin(v * 3.2 + ph * 6.28) * 0.03 * v;
      pts.push(P(upright ? [rump[0] - 0.2 * v, 0.006 + 0.02 * (1 - v) * (1 - v) + wave * 0.3] : [rump[0] - 0.22 * v, rump[1] - 0.05 * v + 0.06 * v * v + wave]));
    }
    const poly = taper(pts, 0.022 * u, 0.004 * u);
    hardFill(p, seed + 3, col(RAT.tail), poly);
    inkLine(p, seed + 4, poly, {color: col(mixColor(RAT.tailDark, INK, 0.5)), weight: Math.max(0.6, u * 0.0035), still: true, curve: 0.2});
  }

  // far legs (darker), then body, near legs
  const foot = (s: number, x: number, yLift: number, far: boolean) => {
    const top: Pt = [x * 0.7 + bx * 0.3, by - ry * 0.4];
    const leg: Pt[] = [[top[0] - 0.018, top[1]], [top[0] + 0.018, top[1]], [x + 0.012, yLift + 0.012], [x - 0.012, yLift + 0.012]];
    fill(s, far ? RAT.shade : RAT.fur, leg);
    const f = fill(s + 1, far ? RAT.pinkDark : RAT.pink, ell(x + 0.012, yLift + 0.006, 0.022, 0.009, 10));
    if (!far) inkLine(p, seed + s + 2, f, {color: col(mixColor(RAT.pinkDark, INK, 0.4)), weight: Math.max(0.5, u * 0.003), still: true});
  };
  if (!curl) {
    foot(10, legs.front[0] + 0.02, legs.front[1], true);
    foot(13, legs.back[0] - 0.015, legs.back[1], true);
  }

  // body
  // on all fours the body is one pear outline: the hull of the body ellipse and a rounder haunch at the rear (R3.1: the haunch was a separate
  // un-inked lobe, so the tailless rump read as a squared stub in run and hop)
  const haunch = ell(bx - rx * 0.45, by + ry * 0.05, rx * 0.58, ry * 1.12, 18, -tilt);
  const bodyPts = !upright && !curl ? hull([...ell(bx, by, rx, ry, 22, -tilt), ...haunch]) : ell(bx, by, rx, ry, 22, upright ? 0 : -tilt);
  const bq = fill(20, RAT.fur, bodyPts);
  // belly (lower front), lit back
  if (upright) fill(21, RAT.belly, ell(bx + rx * 0.35, by - ry * 0.1, rx * 0.55, ry * 0.75, 16));
  else fill(21, RAT.belly, ell(bx + rx * 0.2, by - ry * 0.45, rx * 0.7, ry * 0.42, 16, -tilt));
  fill(22, RAT.furLit, ell(bx - rx * 0.1, by + ry * 0.55, rx * 0.6, ry * 0.25, 14, upright ? 0.3 : -tilt));
  inkLine(p, seed + 23, bq, {color: col(mixColor(RAT.shade, INK, 0.6)), weight: Math.max(0.7, u * 0.0045 * lw), still: true, curve: 0.3});

  // tailless rump tuft: a soft rounded fur flick (no stump, no red)
  if (!o.tail && !curl) {
    // R3.1: a small round fur puff tucked inside the rump outline (was an angular inked flag that read as a cut stub)
    const t0: Pt = upright ? rump : [bx - rx * 0.45 - rx * 0.5, by + ry * 0.15];
    const tuft = ell(t0[0] + 0.004, t0[1], 0.02, 0.017, 14);
    fill(25, RAT.tuft, tuft);
    line(26, tuft.slice(4, 13), RAT.shade, 0.6, false);
  }

  // near legs
  if (!curl) {
    foot(30, legs.back[0], legs.back[1], false);
    if (!upright) foot(33, legs.front[0], legs.front[1], false);
    else foot(33, legs.front[0] + 0.02, 0, false);
  }

  // head: a round skull with a cone snout; look = turned to the lens (two ears, two eyes, snout centred)
  const H: Pt = [bx + hx, hy];
  const hr = 0.058;
  if (!look) {
    const ca = Math.cos(ht), sa = Math.sin(ht);
    const R = (v: readonly number[]): Pt => [H[0] + v[0] * ca + v[1] * sa, H[1] - v[0] * sa + v[1] * ca];
    // far ear
    fill(40, mixColor(RAT.ear, RAT.shade, 0.3), ell(R([-0.02, 0.052])[0] + 0.012, R([-0.02, 0.052])[1], 0.034, 0.038, 14));
    const skull = [...ell(0, 0, hr, hr * 0.88, 18).slice(0), ].map(R);
    const snout: Pt[] = [[0.03, 0.035], [0.1, 0.006], [0.108, -0.006], [0.095, -0.018], [0.03, -0.042]].map(R);
    const sq = fill(41, RAT.fur, skull);
    const nq = fill(42, RAT.fur, snout);
    fill(43, RAT.belly, [[0.02, -0.03], [0.09, -0.012], [0.1, -0.016], [0.03, -0.05]].map(R));
    inkLine(p, seed + 44, sq, {color: col(mixColor(RAT.shade, INK, 0.6)), weight: Math.max(0.7, u * 0.0045), still: true, curve: 0.3});
    inkLine(p, seed + 45, nq.slice(1, 4), {color: col(mixColor(RAT.shade, INK, 0.6)), weight: Math.max(0.7, u * 0.0045), closed: false, still: true, curve: 0.3});
    fill(46, RAT.nose, ell(R([0.104, -0.004])[0], R([0.104, -0.004])[1], 0.011, 0.009, 10));
    if (st === 'yawn-stretch') {
      const mouth = R([0.08, -0.023]);
      fill(61, RAT.eye, ell(mouth[0], mouth[1], 0.018, 0.018 * Math.abs(cyc) + 0.002, 12));
    }
    // near ear: big pink disc with a darker inner
    const ec = R([-0.03, 0.05]);
    const eq = fill(47, RAT.ear, ell(ec[0], ec[1], 0.04, 0.045, 16));
    fill(48, RAT.earIn, ell(ec[0] + 0.004, ec[1] - 0.003, 0.025, 0.03, 14));
    inkLine(p, seed + 49, eq, {color: col(mixColor(RAT.pinkDark, INK, 0.5)), weight: Math.max(0.6, u * 0.004), still: true, curve: 0.3});
    // eye
    const e = R([0.035, 0.012]);
    if (eyes === 'open') {
      fill(50, RAT.eye, ell(e[0], e[1], 0.0125, 0.014, 12));
      fill(51, '#ffffff', ell(e[0] + 0.004, e[1] + 0.005, 0.0042, 0.0042, 8));
    } else line(50, [[e[0] - 0.012, e[1] + (eyes === 'half' ? 0.003 : 0)], [e[0], e[1] - 0.006], [e[0] + 0.012, e[1] + (eyes === 'half' ? 0.003 : 0)]], INK, 1.2, false, 0.4);
    // whiskers
    const wb = R([0.085, -0.008]);
    [[0.06, 0.018], [0.065, 0.0], [0.058, -0.016]].forEach(([dx, dy], i) => line(52 + i, [wb, [wb[0] + dx, wb[1] + dy]], RAT.whisker, 0.55, false, 0));
  } else {
    // front head (look-to-camera, shrug)
    const sk = ell(H[0], H[1], hr, hr * 0.95, 18);
    fill(40, RAT.ear, ell(H[0] - 0.05, H[1] + 0.05, 0.04, 0.044, 16));
    fill(41, RAT.ear, ell(H[0] + 0.05, H[1] + 0.05, 0.04, 0.044, 16));
    fill(42, RAT.earIn, ell(H[0] - 0.05, H[1] + 0.048, 0.025, 0.029, 14));
    fill(43, RAT.earIn, ell(H[0] + 0.05, H[1] + 0.048, 0.025, 0.029, 14));
    const sq = fill(44, RAT.fur, sk);
    fill(45, RAT.belly, ell(H[0], H[1] - 0.03, 0.035, 0.028, 14));
    inkLine(p, seed + 46, sq, {color: col(mixColor(RAT.shade, INK, 0.6)), weight: Math.max(0.7, u * 0.0045), still: true, curve: 0.3});
    fill(47, RAT.nose, ell(H[0], H[1] - 0.018, 0.011, 0.009, 10));
    [-1, 1].forEach((s, i) => {
      const e: Pt = [H[0] + s * 0.024, H[1] + 0.008];
      if (eyes === 'open') {
        fill(48 + i * 2, RAT.eye, ell(e[0], e[1], 0.011, 0.013, 12));
        fill(49 + i * 2, '#ffffff', ell(e[0] + 0.003, e[1] + 0.005, 0.0038, 0.0038, 8));
      } else line(48 + i * 2, [[e[0] - 0.011, e[1]], [e[0], e[1] + 0.004], [e[0] + 0.011, e[1]]], INK, 1.2, false, 0.4);
      [[0.055, 0.012], [0.06, -0.004]].forEach(([dx, dy], k) => line(56 + i * 2 + k, [[H[0] + s * 0.02, H[1] - 0.022], [H[0] + s * (0.02 + dx), H[1] - 0.022 + dy]], RAT.whisker, 0.55, false, 0));
    });
    if (st === 'shrug') line(60, [[H[0] - 0.012, H[1] - 0.036], [H[0], H[1] - 0.032], [H[0] + 0.014, H[1] - 0.04]], INK, 0.8, false, 0.4);
  }

  // paws in front (upright states)
  if (upright) {
    if (paws === 'chest') {
      fill(70, RAT.pink, ell(bx + rx * 0.75, by + ry * 0.35, 0.016, 0.012, 10));
      fill(71, RAT.pink, ell(bx + rx * 0.6, by + ry * 0.3, 0.016, 0.012, 10));
    } else {
      // shrug: forearms out, paws palm-up at the sides
      [-1, 1].forEach((s, i) => {
        const sh: Pt = [bx + s * rx * 0.7, by + ry * 0.4], hand: Pt = [bx + s * (rx + 0.05), by + ry * 0.55];
        fill(72 + i * 2, RAT.fur, taper([sh, hand], 0.024, 0.016));
        fill(73 + i * 2, RAT.pink, ell(hand[0] + s * 0.008, hand[1] + 0.006, 0.017, 0.01, 10));
      });
    }
  }
  if (curl) {
    // tucked head arc and the curled tail (if any) wrapped round the front
    line(80, [[bx + rx * 0.4, by - ry * 0.2], [bx + rx * 0.7, by + ry * 0.2], [bx + rx * 0.5, by + ry * 0.6]], RAT.shade, 0.8, false, 0.4);
  }

  if (st === 'sunbathe') {
    for (const x of [-0.035, 0.04, 0.09]) fill(84 + Math.round(x * 100), RAT.pink, ell(x, 0.11, 0.023, 0.012, 12));
  }
  const nose = P(look ? [H[0], H[1] - 0.018] : [H[0] + Math.cos(ht) * 0.104, H[1] - Math.sin(ht) * 0.104]);
  const anchors: RatOut = {box: [box.x0, box.y0, box.x1, box.y1], lengthPx: Math.round(Math.abs(box.x1 - box.x0)), heightPx: Math.round(box.y1 - box.y0), nose, ground: g};
  (p as MeasuredPainter).observe?.({kind: 'rat', seed, anchors});
  return anchors;
};
