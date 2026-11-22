import {hardFill, inkLine, INK} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camDepth, camPoint, camUnit, type YCam} from '../kit/ycam';
import {hull} from '../kit/world';

// `new: scorpion` (EDU-EP35-SHORT B03-SH03, Film W5.1 look asset, 2026-11-22; scene sheet EDU-EP35-SCENES-R1). A small sand-yellow desert
// scorpion walking on the ground plane, built in world metres so any 3D camera (the low start camera at 1 m, the end camera at 3 m) projects it
// with perspective. Light, not menacing (care set VD35-13 R2: Seba is helped, never laughed at; no sting cue): a rounded body, short legs, the tail
// curled over the back with a small dark tip, the claws held forward. Each body part is an ellipsoid sampled on three rings and filled as its
// projected hull, sorted far to near; legs and claw fingers are ink chains. Pure function of its inputs (deterministic, no clock).
// Boss hardens it (kit intake: `ANIMALS` has no arthropods; a walk cycle beyond the `walk` phase is not built).

export const SCORP = {body: '#d7b25a', shade: '#b28a3a', rim: '#f0d48a', dark: '#6a4b22', tip: '#3a2a18', shadow: '#a88c62'} as const;

export type ScorpionOpts = {
  /** Ground point under the body centre (x, z), metres. */
  at: [number, number];
  /** Heading in radians in the ground plane: 0 = toward +x, PI/2 = toward +z (the street). */
  heading: number;
  /** Body length from the claw tips to the back of the abdomen, metres (default 0.08). */
  len?: number;
  /** Walk phase in cycles (legs alternate); 0 = all feet planted. */
  walk?: number;
  /** Ground colour for the contact shadow (default sand shadow). */
  shadow?: string | false;
  seed: number;
};

type Part = {c: V3; a: number; b: number; h: number; col: string; seam?: boolean};

/** Paint the scorpion; returns its picture box [x0, y0, x1, y1] (null when off camera) for the lead measure. */
export const paintScorpion = (p: Painter, cam: YCam, o: ScorpionOpts): [number, number, number, number] | null => {
  const L = o.len ?? 0.08, h = o.heading, fx = Math.cos(h), fz = Math.sin(h), lx = -Math.sin(h), lz = Math.cos(h);
  const W = (s: number, y: number, l: number): V3 => [o.at[0] + (s * fx + l * lx) * L, y * L, o.at[1] + (s * fz + l * lz) * L];
  const P = (v: V3) => camPoint(cam, v);
  const parts: Part[] = [];
  // prosoma (head plate) and the five mesosoma plates, front to back
  parts.push({c: W(0.14, 0.06, 0), a: 0.1, b: 0.075, h: 0.04, col: SCORP.body});
  for (let i = 0; i < 5; i++) parts.push({c: W(0.02 - i * 0.055, 0.058, 0), a: 0.036, b: 0.085 - i * 0.006, h: 0.042, col: i % 2 ? SCORP.body : mixColor(SCORP.body, SCORP.shade, 0.25), seam: true});
  // metasoma: five knobbly tail segments curling up and over the back, the telson (bulb and dark tip) forward
  const tail: [number, number][] = [[-0.29, 0.07], [-0.36, 0.15], [-0.38, 0.25], [-0.33, 0.34], [-0.24, 0.39]];
  tail.forEach(([s, y], i) => parts.push({c: W(s, y, 0), a: 0.04, b: 0.032 - i * 0.002, h: 0.036, col: i % 2 ? SCORP.body : mixColor(SCORP.body, SCORP.shade, 0.3)}));
  parts.push({c: W(-0.16, 0.38, 0), a: 0.045, b: 0.03, h: 0.032, col: mixColor(SCORP.body, SCORP.dark, 0.25)});
  // claws (chelae) held forward and a little apart
  for (const sd of [1, -1]) parts.push({c: W(0.44, 0.04, sd * 0.13), a: 0.075, b: 0.04, h: 0.032, col: mixColor(SCORP.body, SCORP.shade, 0.15)});

  const depth = (v: V3) => camDepth(cam, v);
  const px = camUnit(cam, W(0, 0, 0)) * L; // picture px per body length
  const inkW = Math.max(0.35, Math.min(1.6, px / 120));
  // contact shadow first (ground, under everything)
  if (o.shadow !== false) {
    const ring: V3[] = Array.from({length: 14}, (_, k) => W(0.05 + 0.34 * Math.cos(k / 14 * 6.283), 0.002, 0.2 * Math.sin(k / 14 * 6.283)));
    const q = ring.map(P).filter((v): v is Pt => !!v);
    if (q.length >= 3) hardFill(p, o.seed, o.shadow ?? SCORP.shadow, q);
  }
  // legs: four per side, femur up and out, tibia down to the foot; the walk lifts alternate feet
  const legs: {pts: V3[]; d: number}[] = [];
  [0.14, 0.08, 0.02, -0.05].forEach((s0, i) => {
    for (const sd of [1, -1]) {
      const ph = (o.walk ?? 0) + (i % 2 ? 0.5 : 0) + (sd > 0 ? 0 : 0.5);
      const swing = (o.walk ? Math.sin(ph * 6.283) : 0) * 0.03, lift = o.walk ? Math.max(0, Math.cos(ph * 6.283)) * 0.025 : 0;
      const foot = W([0.26, 0.12, -0.03, -0.17][i] + swing, lift, sd * 0.22);
      const pts = [W(s0, 0.04, sd * 0.06), W((s0 + [0.26, 0.12, -0.03, -0.17][i]) / 2 + swing / 2, 0.1, sd * 0.16), foot];
      legs.push({pts, d: depth(pts[1])});
    }
  });
  // pedipalp arms (to the claws)
  for (const sd of [1, -1]) {
    const pts = [W(0.22, 0.05, sd * 0.05), W(0.3, 0.07, sd * 0.15), W(0.38, 0.05, sd * 0.14)];
    legs.push({pts, d: depth(pts[1])});
  }
  type Draw = {d: number; fn: () => void};
  const draws: Draw[] = [];
  legs.forEach((lg, i) => draws.push({d: lg.d + 0.0001, fn: () => {
    const q = lg.pts.map(P).filter((v): v is Pt => !!v);
    if (q.length >= 2) inkLine(p, o.seed + 10 + i, q, {color: mixColor(SCORP.shade, SCORP.dark, 0.35), weight: inkW * 2.2, curve: 0.2, still: true});
  }}));
  parts.forEach((pt, i) => draws.push({d: depth(pt.c), fn: () => {
    const pts: V3[] = [];
    for (const yy of [-1, 0, 1]) for (let k = 0; k < 12; k++) {
      const a = k / 12 * 6.283, rr = Math.sqrt(1 - yy * yy * 0.8);
      pts.push([pt.c[0] + (pt.a * Math.cos(a) * fx + pt.b * Math.sin(a) * lx) * L * rr, pt.c[1] + yy * pt.h * L, pt.c[2] + (pt.a * Math.cos(a) * fz + pt.b * Math.sin(a) * lz) * L * rr]);
    }
    const q = pts.map(P).filter((v): v is Pt => !!v);
    if (q.length < 3) return;
    const hl = hull(q);
    hardFill(p, o.seed + 40 + i * 3, pt.col, hl);
    // upper rim light (sun from the upper left, VD35 village light): a smaller hull of the top ring, nudged up
    const top = pts.slice(24).map(P).filter((v): v is Pt => !!v);
    if (top.length >= 3) hardFill(p, o.seed + 41 + i * 3, mixColor(pt.col, SCORP.rim, 0.45), hull(top.map(([x, y]) => [x, y - 0.2 * inkW] as Pt)));
    inkLine(p, o.seed + 42 + i * 3, hl, {color: mixColor(SCORP.dark, INK, 0.3), weight: inkW, curve: 0.25, closed: true, still: true});
  }}));
  // claw fingers (two short prongs per claw) and the sting tip, drawn last on their part
  for (const sd of [1, -1]) draws.push({d: depth(W(0.5, 0.04, sd * 0.13)) - 0.0001, fn: () => {
    const a = P(W(0.5, 0.045, sd * 0.11)), b = P(W(0.58, 0.04, sd * 0.1)), c = P(W(0.5, 0.035, sd * 0.155)), d = P(W(0.57, 0.035, sd * 0.14));
    if (a && b) inkLine(p, o.seed + 80 + (sd > 0 ? 0 : 2), [a, b], {color: SCORP.dark, weight: inkW * 2, still: true});
    if (c && d) inkLine(p, o.seed + 81 + (sd > 0 ? 0 : 2), [c, d], {color: SCORP.dark, weight: inkW * 2, still: true});
  }});
  draws.push({d: depth(W(-0.1, 0.36, 0)) - 0.001, fn: () => {
    const a = P(W(-0.12, 0.37, 0)), b = P(W(-0.08, 0.32, 0)), c = P(W(-0.1, 0.29, 0));
    if (a && b && c) inkLine(p, o.seed + 90, [a, b, c], {color: SCORP.tip, weight: inkW * 2.4, curve: 0.3, still: true});
  }});
  draws.sort((a, b) => b.d - a.d).forEach((d) => d.fn());
  const all = [...parts.map((q) => q.c), ...legs.flatMap((q) => q.pts)].map(P).filter((v): v is Pt => !!v);
  if (!all.length) return null;
  const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
};
