import {capsule, hardFill, inkLine, INK} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';
import type {V3} from '../kit/space';
import {camPoint, camSpace, type YCam} from '../kit/ycam';
import {hull} from '../kit/world';

// `new: cat-air-righting` (EDU-EP34-BRIEF-R1 VD34-07, look-defining: Film, W3 group 1 CK01, 2026-11-21; Boss hardens it).
// A falling cat as a small 3D model seen through the yaw camera (the EP15 tokay method, `edu15/tokay.ts`): two body segments joined at the
// waist, FRONT (chest, neck, head, forelegs) and BACK (hips, hind legs, tail), each a tube of elliptic sections with its own roll about the
// spine; capsule legs per pair with a tuck <-> stretch control; an ellipsoid head with its own roll and lift (the head finds "down" first);
// a tabby tail that always sways (never frozen, never a propeller; N1).
// UNITS: world metres. Kit cat sizes (`ANIMALS['cat-orange-tabby']`, shoulder 0.25 m): body waist to nose about 0.32 m, waist to rump 0.19 m,
// nose to rump about 0.48 m, tail 0.28 m (ส้มโอ) or a 0.05 m pom stub (the neighbour, `new: tail-stub`).
// ROLL: degrees about the spine, 0 = belly down (back up), 180 = belly up; both halves use the same sense (about the head-ward spine axis).
// BEND: the waist angle in degrees in the vertical plane through the spine; + lifts both ends (the V of the falling cat), - arches the back.
// Paint order: painter's algorithm over parts (each half's tube, each leg, head, tail) by camera depth; inside a tube only facets facing the
// lens are painted, coloured by their angle round the spine (back = coat with tabby bands, belly = cream) plus one cel shade from `light`.

export type CatAirPose = {
  /** Roll of the FRONT half (deg). */ front: number;
  /** Roll of the BACK half (deg). */ back: number;
  /** Head roll (deg); default = front. The head leads the front half toward belly-down. */ head?: number;
  /** Head lift (deg) about the neck toward the cat's back; when the cat is belly up this tips the face toward the floor. */ headLift?: number;
  /** Waist bend (deg), see BEND. */ bend?: number;
  /** Forelegs 0 = tucked under the chest .. 1 = stretched out toward the belly side, splayed. */ legF: number;
  /** Hind legs, as `legF`. */ legB: number;
  /** 0..1 blend toward relaxed, loosely bent legs (K0: legs floating up from the belly-up body). */ loose?: number;
  /** Lids 0 open .. 1 shut. */ lid?: number;
};
export type CatCoat = {coat: string; dark: string; light: string; eye: string; nose: string; inner: string; shade: string; tailLen: number; stub?: boolean; seed: number};

/** ส้มโอ: kit `cat-orange-tabby` colours (`animals.ts`, `catface.ts`). */
export const SOMO_COAT: CatCoat = {coat: '#e09a4c', dark: '#b8632a', light: '#f4d6aa', eye: '#c9a43a', nose: '#d98c84', inner: '#e8a89a', shade: '#9a5a3a', tailLen: 0.28, seed: 34100};
/** The neighbour's cat: kit `cat-gray-tabby` colours + `new: tail-stub`. */
export const STUB_COAT: CatCoat = {coat: '#9a9690', dark: '#4e4a48', light: '#d8d4cc', eye: '#8fae4a', nose: '#c98c88', inner: '#d8a8a0', shade: '#5e5a5c', tailLen: 0.05, stub: true, seed: 34200};

/** Key poses (VD34-07, design estimates; u = share of the fall). Tail sway is added from `t`. */
export const CAT_KEYS: Record<'K0' | 'K1' | 'K2' | 'K3' | 'K4', CatAirPose & {u: number; label: string}> = {
  K0: {u: 0, label: 'belly up, head turning to the floor, legs loose', front: 180, back: 180, head: 150, headLift: 22, bend: 14, legF: 0.5, legB: 0.5, loose: 1},
  K1: {u: 0.35, label: 'front legs tucked, FRONT 180->40; hind legs out, BACK 180->200', front: 40, back: 200, head: 8, headLift: 12, bend: 28, legF: 0, legB: 1},
  K2: {u: 0.5, label: 'swap: forelegs reach for the floor, hind legs tuck', front: 44, back: 192, head: 4, headLift: 10, bend: 26, legF: 1, legB: 0},
  K3: {u: 0.85, label: 'BACK 200->10 catches up, FRONT 40->50', front: 50, back: 10, head: 6, headLift: 6, bend: 12, legF: 1, legB: 0.45},
  K4: {u: 1, label: 'both belly down, four legs reaching down, back a little arched', front: 0, back: 0, head: 0, headLift: 4, bend: -8, legF: 1, legB: 1},
};

export type CatAirOut = {
  /** Picture hulls of each half's tube (FRONT includes the head), for the VD34-08 outline layer. */
  frontHull: Pt[]; backHull: Pt[];
  box: [number, number, number, number]; longest: number;
  head: Pt | null; paws: (Pt | null)[];
};

type Fr = {o: V3; f: V3; d: V3; l: V3};
const DEG = Math.PI / 180;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const sc = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const rotAbout = (a: V3, k: V3, ang: number): V3 => {
  const c = Math.cos(ang), s = Math.sin(ang);
  return add(add(sc(a, c), sc(cross(k, a), s)), sc(k, dot(k, a) * (1 - c)));
};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const lerp3 = (a: V3, b: V3, u: number): V3 => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
/** World point in a frame: s along `f`, v along `d` (dorsal), w along `l`. */
const at = (F: Fr, s: number, v: number, w: number): V3 => add(F.o, add(sc(F.f, s), add(sc(F.d, v), sc(F.l, w))));

// Sections [s from the waist outward, half-width, half-height (dorsal-ventral)]
const FRONT_S: [number, number, number][] = [[0, 0.053, 0.065], [0.045, 0.058, 0.071], [0.09, 0.061, 0.075], [0.13, 0.058, 0.072], [0.165, 0.05, 0.061], [0.19, 0.038, 0.046], [0.21, 0.032, 0.038]];
const BACK_S: [number, number, number][] = [[0, 0.053, 0.065], [0.045, 0.057, 0.067], [0.09, 0.059, 0.068], [0.125, 0.055, 0.061], [0.15, 0.044, 0.047], [0.165, 0.026, 0.029]];
const FRONT_STRIPES: [number, number][] = [[0.022, 0.034], [0.065, 0.077], [0.108, 0.12], [0.148, 0.158]];
const BACK_STRIPES: [number, number][] = [[0.022, 0.034], [0.062, 0.074], [0.1, 0.112], [0.135, 0.145]];
const sectAt = (S: [number, number, number][], s: number): [number, number] => {
  for (let i = 0; i < S.length - 1; i++) if (s <= S[i + 1][0]) { const u = (s - S[i][0]) / (S[i + 1][0] - S[i][0]); return [lerp(S[i][1], S[i + 1][1], u), lerp(S[i][2], S[i + 1][2], u)]; }
  return [S[S.length - 1][1], S[S.length - 1][2]];
};
const sValues = (S: [number, number, number][], stripes: [number, number][]) => {
  const v = new Set<number>(S.map((x) => x[0]));
  stripes.forEach(([a, b]) => { v.add(a); v.add(b); });
  const end = S[S.length - 1][0];
  for (let s = 0; s < end; s += 0.02) v.add(Math.round(s * 1000) / 1000);
  return [...v].filter((s) => s <= end).sort((a, b) => a - b);
};

/**
 * Paint the falling cat. `waist` the joint between the halves (world m); `heading` the spine direction in the floor plane (deg; 0 = +x,
 * 90 = -z), head toward it. `t` seconds on the ambient clock (tail sway, a slow breath). `light` the key direction (toward the light).
 */
export const paintCatAir = (p: Painter, c: YCam, o: {waist: V3; heading: number; pose: CatAirPose; coat: CatCoat; t: number; light?: V3; tailSway?: number}): CatAirOut => {
  const {pose, coat: K} = o;
  const seed = K.seed;
  const A0: V3 = [Math.cos(o.heading * DEG), 0, -Math.sin(o.heading * DEG)], Y: V3 = [0, 1, 0];
  const b = ((pose.bend ?? 0) * DEG) / 2;
  const cam: V3 = [c.x, c.y, c.z];
  const L = nrm(o.light ?? [-0.45, 0.8, 0.4]);
  const P = (w: V3) => camPoint(c, w, 0.05);
  const depth = (w: V3) => camSpace(c, w).d;
  const all: Pt[] = [];

  // Half frames: f points away from the waist (front: toward the head, back: toward the tail); roll about the head-ward spine axis.
  const half = (sign: 1 | -1, roll: number): Fr => {
    const f = nrm(add(sc(A0, sign * Math.cos(b)), sc(Y, Math.sin(b))));
    const fwd = sc(f, sign); // head-ward
    const d0 = nrm(sub(Y, sc(fwd, dot(Y, fwd))));
    const d = rotAbout(d0, fwd, roll * DEG);
    return {o: o.waist, f, d, l: cross(fwd, d)};
  };
  const FF = half(1, pose.front), FB = half(-1, pose.back);

  type Item = {z: number; draw: () => void};
  const items: Item[] = [];
  const shadeOf = (col: string, n: V3) => (dot(n, L) < -0.05 ? mixColor(col, K.shade, 0.42) : col);
  const line = mixColor(K.dark, INK, 0.45);

  // ---- tubes
  const tube = (F: Fr, S: [number, number, number][], stripes: [number, number][], id: number, extra: Pt[]) => {
    const ss = sValues(S, stripes), N = 16;
    const ring = (s: number) => { const [w, h] = sectAt(S, s); return Array.from({length: N}, (_, j) => { const a = (j / N) * Math.PI * 2; return at(F, s, h * Math.cos(a), w * Math.sin(a)); }); };
    const rings = ss.map(ring);
    const pts: Pt[] = [];
    rings.forEach((r) => r.forEach((w) => { const q = P(w); if (q) pts.push(q); }));
    const facets: {z: number; col: string; q: Pt[]}[] = [];
    for (let i = 0; i < ss.length - 1; i++) {
      const sm = (ss[i] + ss[i + 1]) / 2, striped = stripes.some(([a, bb]) => sm > a && sm < bb);
      const [w, h] = sectAt(S, sm);
      for (let j = 0; j < N; j++) {
        const am = ((j + 0.5) / N) * Math.PI * 2;
        const n = nrm(add(sc(F.d, Math.cos(am) / h), sc(F.l, Math.sin(am) / w)));
        const ctr = at(F, sm, h * Math.cos(am), w * Math.sin(am));
        if (dot(n, sub(cam, ctr)) <= 0) continue;
        const ca = Math.cos(am);
        let col = ca < -0.35 ? K.light : striped && ca > -0.05 ? K.dark : K.coat;
        if (ca >= -0.35 && ca < -0.15) col = mixColor(K.coat, K.light, 0.5);
        const quad = [rings[i][j], rings[i][(j + 1) % N], rings[i + 1][(j + 1) % N], rings[i + 1][j]].map(P);
        if (quad.some((x) => !x)) continue;
        facets.push({z: depth(ctr), col: shadeOf(col, n), q: quad as Pt[]});
      }
    }
    facets.sort((x, y) => y.z - x.z);
    const hl = hull([...pts, ...extra]);
    all.push(...pts);
    return {facets, hl, ptsHull: hull(pts), id};
  };
  const tf = tube(FF, FRONT_S, FRONT_STRIPES, seed + 100, []);
  const tb = tube(FB, BACK_S, BACK_STRIPES, seed + 300, []);
  const drawTube = (T: ReturnType<typeof tube>) => {
    hardFill(p, T.id - 1, K.coat, T.ptsHull); // underlayer: no paper between facets
    T.facets.forEach((fc, i) => hardFill(p, T.id + i, fc.col, fc.q));
    inkLine(p, T.id + 190, T.ptsHull, {color: line, weight: 0.9, curve: 0.25});
  };
  items.push({z: depth(at(FF, 0.11, 0, 0)), draw: () => drawTube(tf)});
  items.push({z: depth(at(FB, 0.1, 0, 0)), draw: () => drawTube(tb)});

  // ---- legs: offsets from the root in (s along the half's head-ward axis, ventral, lateral)
  type LegKey = {knee: V3; paw: V3};
  const FL: Record<'tuck' | 'stretch' | 'loose', LegKey> = {
    tuck: {knee: [-0.045, 0.05, 0.02], paw: [0.035, 0.06, 0.012]},
    stretch: {knee: [0.03, 0.08, 0.02], paw: [0.06, 0.15, 0.045]},
    loose: {knee: [0.045, 0.06, 0.03], paw: [0.035, 0.115, 0.05]},
  };
  const HL: Record<'tuck' | 'stretch' | 'loose', LegKey> = {
    tuck: {knee: [0.065, 0.055, 0.02], paw: [0.0, 0.07, 0.012]},
    stretch: {knee: [0.02, 0.083, 0.028], paw: [-0.045, 0.15, 0.05]},
    loose: {knee: [0.065, 0.07, 0.034], paw: [0.0, 0.115, 0.045]},
  };
  const paws: (Pt | null)[] = [];
  const leg = (F: Fr, fwd: V3, sRoot: number, S: [number, number, number][], keys: typeof FL, u: number, side: 1 | -1, id: number) => {
    const [w, h] = sectAt(S, sRoot);
    const root = at(F, sRoot, -0.35 * h, side * 0.62 * w);
    const k0 = lerp3(keys.tuck.knee, keys.stretch.knee, u), p0 = lerp3(keys.tuck.paw, keys.stretch.paw, u);
    const lo = pose.loose ?? 0;
    const kk = lerp3(k0, keys.loose.knee, lo), pp = lerp3(p0, keys.loose.paw, lo);
    const off = (v: V3): V3 => add(root, add(sc(fwd, v[0]), add(sc(F.d, -v[1]), sc(F.l, side * v[2]))));
    const knee = off(kk), paw = off(pp);
    const z = depth(lerp3(root, knee, 0.5));
    const far = z > depth(at(F, sRoot, 0, 0));
    items.push({z, draw: () => {
      const qr = P(root), qk = P(knee), qp = P(paw);
      if (!qr || !qk || !qp) return;
      const ur = c.f / Math.max(0.05, depth(root)), uk = c.f / Math.max(0.05, depth(knee)), up = c.f / Math.max(0.05, depth(paw));
      const upper = far ? mixColor(K.coat, K.shade, 0.35) : K.coat, lower = far ? mixColor(K.coat, K.shade, 0.3) : mixColor(K.coat, K.light, 0.15);
      const pawC = far ? mixColor(K.light, K.shade, 0.3) : K.light;
      const cu = capsule(qr, qk, 0.056 * ur, 0.04 * uk), cl = capsule(qk, qp, 0.036 * uk, 0.025 * up);
      hardFill(p, id, upper, cu);
      inkLine(p, id + 1, [cu[cu.length - 1], ...cu.slice(0, 7), cu[7]], {color: line, weight: 0.8, closed: false, curve: 0.2});
      hardFill(p, id + 2, lower, cl);
      inkLine(p, id + 3, [cl[cl.length - 1], ...cl.slice(0, 7), cl[7]], {color: line, weight: 0.8, closed: false, curve: 0.2});
      // paw: an oval along the shin (the foot), a little wider than the wrist
      const pr = 0.022 * up, dx = qp[0] - qk[0], dy = qp[1] - qk[1], dl = Math.hypot(dx, dy) || 1, ux = dx / dl, uy = dy / dl;
      const pc: Pt = [qp[0] + ux * pr * 0.35, qp[1] + uy * pr * 0.35];
      const pw = Array.from({length: 14}, (_, i): Pt => { const a = (i / 14) * 6.283, al = 1.3 * pr * Math.cos(a), ac = pr * Math.sin(a); return [pc[0] + ux * al - uy * ac, pc[1] + uy * al + ux * ac]; });
      hardFill(p, id + 4, pawC, pw);
      inkLine(p, id + 5, pw, {color: line, weight: 0.7, curve: 0.3});
    }});
    const q = P(paw);
    paws.push(q);
    [P(knee), q].forEach((x) => x && all.push(x));
  };
  const fwdF = FF.f, fwdB = sc(FB.f, -1);
  leg(FF, fwdF, 0.14, FRONT_S, FL, pose.legF, 1, seed + 500);
  leg(FF, fwdF, 0.14, FRONT_S, FL, pose.legF, -1, seed + 510);
  leg(FB, fwdB, 0.105, BACK_S, HL, pose.legB, 1, seed + 520);
  leg(FB, fwdB, 0.105, BACK_S, HL, pose.legB, -1, seed + 530);

  // ---- tail (back half end; sway on the ambient clock, never frozen)
  const sway = (o.tailSway ?? 12) * Math.sin(o.t * 2.1) * DEG;
  {
    const sEnd = BACK_S[BACK_S.length - 1][0];
    const root = at(FB, sEnd - 0.012, 0.012, 0);
    const n = K.stub ? 3 : 9, seg = K.tailLen / n;
    const chain: V3[] = [root];
    let dir = nrm(add(sc(FB.f, 0.92), sc(FB.d, 0.38)));
    for (let i = 0; i < n; i++) {
      const k = (i + 1) / n;
      dir = nrm(rotAbout(dir, FB.d, sway * 0.35 + (K.stub ? 0 : 0.06)));
      dir = nrm(rotAbout(dir, FB.l, K.stub ? 0 : 0.24 * (1 - 1.8 * k))); // a soft S: up off the rump, then curling back
      chain.push(add(chain[i], sc(dir, seg)));
    }
    items.push({z: depth(chain[Math.floor(n / 2)]), draw: () => {
      const q = chain.map(P);
      for (let i = 0; i < n; i++) {
        const a = q[i], bb = q[i + 1];
        if (!a || !bb) continue;
        const u0 = c.f / Math.max(0.05, depth(chain[i])), u1 = c.f / Math.max(0.05, depth(chain[i + 1]));
        const w0 = K.stub ? 0.042 : lerp(0.04, 0.022, i / n), w1 = K.stub ? 0.036 : lerp(0.04, 0.022, (i + 1) / n);
        const col = K.stub ? (i === n - 1 ? K.dark : K.coat) : i === n - 1 ? K.dark : i % 2 ? K.dark : K.coat;
        const cp = capsule(a, bb, w0 * u0, w1 * u1);
        hardFill(p, seed + 600 + i, col, cp);
      }
      const qs = q.filter((x): x is Pt => !!x);
      if (qs.length > 1) {
        const ends = q[n];
        if (ends) inkLine(p, seed + 640, qs, {color: line, weight: 0.5, closed: false, curve: 0.3});
      }
      qs.forEach((x) => all.push(x));
    }});
  }

  // ---- head
  const sNeck = FRONT_S[FRONT_S.length - 1][0];
  const hRoll = pose.head ?? pose.front;
  const fwdH = FF.f;
  const d0 = nrm(sub(Y, sc(fwdH, dot(Y, fwdH))));
  const dh0 = rotAbout(d0, fwdH, hRoll * DEG);
  const lh = cross(fwdH, dh0);
  const lift = (pose.headLift ?? 0) * DEG;
  const hf = rotAbout(fwdH, lh, lift), dh = rotAbout(dh0, lh, lift);
  const H0 = add(at(FF, sNeck, 0.004, 0), sc(fwdH, 0.012));
  const HC = add(H0, sc(hf, 0.036));
  const HF: Fr = {o: HC, f: hf, d: dh, l: lh};
  const RA = 0.05, RB = 0.056, RC = 0.047; // along f, lateral, dorsal
  const headPts: Pt[] = [];
  const ell3 = (F: Fr, ra: number, rb: number, rc: number, nLat = 9, nLon = 16) => {
    const P3 = (th: number, ph: number): V3 => at(F, ra * Math.cos(th), rc * Math.sin(th) * Math.cos(ph), rb * Math.sin(th) * Math.sin(ph));
    const N3 = (th: number, ph: number): V3 => nrm(add(sc(F.f, Math.cos(th) / ra), add(sc(F.d, (Math.sin(th) * Math.cos(ph)) / rc), sc(F.l, (Math.sin(th) * Math.sin(ph)) / rb))));
    return {P3, N3, nLat, nLon};
  };
  const E = ell3(HF, RA, RB, RC);
  for (let i = 0; i <= E.nLat; i++) for (let j = 0; j < E.nLon; j++) { const q = P(E.P3((i / E.nLat) * Math.PI, (j / E.nLon) * Math.PI * 2)); if (q) headPts.push(q); }
  const lid = pose.lid ?? 0;
  const vis = (n: V3, w: V3, k = 0) => dot(n, nrm(sub(cam, w))) > k;
  const ears = [1, -1].map((s) => {
    const base = add(HC, add(sc(dh, 0.03), add(sc(lh, s * 0.027), sc(hf, -0.006))));
    const b1 = add(base, sc(hf, 0.019)), b2 = add(base, sc(hf, -0.017)), tip = add(base, add(sc(dh, 0.04), add(sc(lh, s * 0.016), sc(hf, -0.004))));
    const nE = nrm(add(sc(hf, 1), sc(lh, s * 0.35)));
    return {pts: [b1, tip, b2], tip, nE, z: depth(add(base, sc(dh, 0.02)))};
  });
  ears.forEach((e) => e.pts.forEach((w) => { const q = P(w); if (q) headPts.push(q); }));
  const headZ = depth(HC);
  items.push({z: headZ - 0.01, draw: () => {
    const drawEar = (e: typeof ears[number], k: number) => {
      const q = e.pts.map(P);
      if (q.some((x) => !x)) return;
      hardFill(p, seed + 700 + k, K.coat, q as Pt[]);
      if (vis(e.nE, e.tip, 0.05)) {
        const cen = lerp3(lerp3(e.pts[0], e.pts[2], 0.5), e.tip, 0.38);
        const qi = e.pts.map((w) => P(lerp3(cen, w, 0.62)));
        if (!qi.some((x) => !x)) hardFill(p, seed + 702 + k, K.inner, qi as Pt[]);
      }
      inkLine(p, seed + 704 + k, q as Pt[], {color: line, weight: 0.8, curve: 0.08});
    };
    ears.forEach((e, k) => { if (e.z > headZ) drawEar(e, k * 10); });
    // skull
    const hh = hull(headPts.slice(0, (E.nLat + 1) * E.nLon));
    hardFill(p, seed + 720, K.coat, hh);
    const facets: {z: number; col: string; q: Pt[]}[] = [];
    for (let i = 0; i < E.nLat; i++) for (let j = 0; j < E.nLon; j++) {
      const th = ((i + 0.5) / E.nLat) * Math.PI, ph = ((j + 0.5) / E.nLon) * Math.PI * 2;
      const n = E.N3(th, ph), w = E.P3(th, ph);
      if (!vis(n, w)) continue;
      const q = [E.P3((i / E.nLat) * Math.PI, (j / E.nLon) * Math.PI * 2), E.P3(((i + 1) / E.nLat) * Math.PI, (j / E.nLon) * Math.PI * 2), E.P3(((i + 1) / E.nLat) * Math.PI, ((j + 1) / E.nLon) * Math.PI * 2), E.P3((i / E.nLat) * Math.PI, ((j + 1) / E.nLon) * Math.PI * 2)].map(P);
      if (q.some((x) => !x)) continue;
      const fwd = dot(n, hf), dors = dot(n, dh);
      let col = K.coat;
      if (fwd > 0.45 && dors < 0.1) col = K.light; // muzzle and chin
      else if (dors < -0.55) col = K.light; // throat
      facets.push({z: depth(w), col: shadeOf(col, n), q: q as Pt[]});
    }
    facets.sort((x, y) => y.z - x.z).forEach((fc, i) => hardFill(p, seed + 730 + i, fc.col, fc.q));
    inkLine(p, seed + 725, hh, {color: line, weight: 0.9, curve: 0.3});
    const faceOn = vis(hf, add(HC, sc(hf, RA)), -0.15);
    // forehead tabby marks
    [-1, 0, 1].forEach((s, k) => {
      const a = add(HC, add(sc(dh, 0.036), add(sc(lh, s * 0.011), sc(hf, 0.018)))), bb = add(HC, add(sc(dh, 0.022), add(sc(lh, s * 0.008), sc(hf, 0.034))));
      const n = nrm(add(sc(dh, 1), sc(hf, 0.7)));
      if (!vis(n, a, 0.05)) return;
      const qa = P(a), qb = P(bb);
      if (qa && qb) inkLine(p, seed + 900 + k, [qa, qb], {color: K.dark, weight: 1.6, closed: false, curve: 0});
    });
    // eyes
    [1, -1].forEach((s, k) => {
      const ctr = add(HC, add(sc(hf, 0.034), add(sc(dh, 0.012), sc(lh, s * 0.022))));
      const n = nrm(add(sc(hf, 0.75), add(sc(dh, 0.15), sc(lh, s * 0.55))));
      if (!vis(n, ctr, 0.12)) return;
      const t1 = nrm(cross(n, dh)), t2 = cross(t1, n);
      const circ = (r1: number, r2: number, sh = 0) => Array.from({length: 14}, (_, i) => { const a = (i / 14) * 6.283; return P(add(ctr, add(sc(t1, r1 * Math.cos(a)), sc(t2, r2 * Math.sin(a) + sh)))); });
      const eye = circ(0.0115, 0.0105 * (1 - 0.92 * lid));
      if (eye.some((x) => !x)) return;
      hardFill(p, seed + 920 + k * 5, K.eye, eye as Pt[]);
      if (lid < 0.8) {
        const pu = circ(0.0042, 0.0085 * (1 - 0.92 * lid));
        if (!pu.some((x) => !x)) hardFill(p, seed + 921 + k * 5, '#2a1a12', pu as Pt[]);
        const gl = P(add(ctr, add(sc(t1, 0.003), sc(t2, 0.004))));
        if (gl) hardFill(p, seed + 922 + k * 5, '#fff6e6', Array.from({length: 8}, (_, i): Pt => [gl[0] + 1.6 * Math.cos(i * 0.785), gl[1] + 1.6 * Math.sin(i * 0.785)]));
      }
      inkLine(p, seed + 923 + k * 5, eye as Pt[], {color: '#3a2214', weight: 0.9, curve: 0.3});
    });
    // nose and mouth
    if (faceOn) {
      const tip = add(HC, add(sc(hf, RA + 0.004), sc(dh, -0.004)));
      const nq = [add(tip, sc(lh, 0.007)), add(tip, sc(lh, -0.007)), add(tip, add(sc(dh, -0.008), sc(hf, -0.002)))].map(P);
      if (!nq.some((x) => !x)) hardFill(p, seed + 940, K.nose, nq as Pt[]);
      const m0 = P(add(tip, sc(dh, -0.009))), m1 = P(add(tip, add(sc(dh, -0.016), sc(lh, 0.009)))), m2 = P(add(tip, add(sc(dh, -0.016), sc(lh, -0.009))));
      if (m0 && m1 && m2) { inkLine(p, seed + 941, [m1, m0, m2], {color: '#5a3424', weight: 0.7, closed: false, curve: 0.4}); }
      // whiskers
      [1, -1].forEach((s, k) => [0, 1, 2].forEach((r) => {
        const a = add(tip, add(sc(dh, -0.008 - 0.003 * r), add(sc(lh, s * 0.012), sc(hf, -0.006))));
        const bb = add(a, add(sc(lh, s * 0.05), add(sc(dh, 0.008 - 0.01 * r), sc(hf, -0.012))));
        const qa = P(a), qb = P(bb);
        if (qa && qb) inkLine(p, seed + 950 + k * 3 + r, [qa, qb], {color: mixColor(K.light, '#ffffff', 0.4), weight: 0.6, closed: false, curve: 0.2});
      }));
    }
    ears.forEach((e, k) => { if (e.z <= headZ) drawEar(e, k * 10); });
    headPts.forEach((x) => all.push(x));
  }});

  items.sort((x, y) => y.z - x.z).forEach((it) => it.draw());
  const xs = all.map((q) => q[0]), ys = all.map((q) => q[1]);
  const box: [number, number, number, number] = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
  return {frontHull: hull([...tf.ptsHull, ...headPts]), backHull: tb.ptsHull, box, longest: Math.round(Math.max(box[2] - box[0], box[3] - box[1])), head: P(HC), paws};
};

/** VD34-08 outline colours: FRONT saffron, BACK teal. */
/** BACK darkened from the brief's #3fb3b0 to #2e9996 at W3 so the halves keep a >= 15 % value step in greyscale (VD34-08 criterion; #3fb3b0 gave 11 %). */
export const HALF_INK = {front: '#f2b134', back: '#2e9996'} as const;
/** The two-half outline (VD34-08): a soft glow stroke under a firm contour round each half's tube, the BACK first so the FRONT seam sits on top. */
export const paintHalfOutlines = (p: Painter, m: CatAirOut, w = 3.2) => {
  ([['back', m.backHull], ['front', m.frontHull]] as const).forEach(([k, h], i) => {
    if (h.length < 3) return;
    inkLine(p, 34900 + i * 4, h, {color: mixColor(HALF_INK[k], '#ffffff', 0.45), weight: w * 1.8, curve: 0.3, still: true});
    inkLine(p, 34901 + i * 4, h, {color: HALF_INK[k], weight: w, curve: 0.3, still: true});
  });
};
