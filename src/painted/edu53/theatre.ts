import {ell, hardFill, inkLine, washAt} from '../kit/draw';
import {mixColor, type Painter, type Pt} from '../kit/painter';

// EDU-EP53-SHORT INSERT-THEATRE (Film W3.1 look pass, 29 Nov 2026; EDU-EP53-BRIEF-R1 VD53-08 and "Set plans"). Board space T, px, origin
// top-left, y down, 1080 x 1700, seen through a picture-stage window `win` (centre, zoom; zoom 1 shows 1080 x 1920 of board). A small comic
// stage whose floor is a soft pink tongue (one centre groove, no papillae, no zones), red velvet curtains with gold trim, two warm spots, a
// dark plum house; cast SWEET (wrapped pink candy), SOUR (lemon wedge), BITTER (bitter gourd), mittens at board scale, wordless.
// Below the stage front: the wooden apron with footlights and a row of audience-seat backs, so the frame has three depth layers (UT12).

export const TH = {house: '#2a1f33', houseLift: '#4a3658', curtain: '#b0303a', curtainDark: '#7e1f2a', gold: '#d8a83a', tongue: '#f2a3a8', tongueShade: '#e2878f',
  groove: '#c96a74', spot: '#fff1c4', apron: '#5a3a2a', seat: '#3c2a40', sweet: '#ff8fb8', sweetDark: '#d9668f', sour: '#ffe14a', sourRind: '#f2c21a',
  bitter: '#4f7a3a', wart: '#3a5c2a', ink: '#2b211c'} as const;

export type Win = {cx: number; cy: number; zoom: number};
export type TheatreState = {win: Win; draft?: boolean; /** house value lift 0..1 (T2) */ lift?: number; /** curtain fullness 0..1 */ full?: number;
  /** spot on Sweet 0.35..1 */ sweetSpot: number; /** Sweet x (default 540) and cast size factor (default 1) */ sweetX?: number; castScale?: number; /** Sour's x on stage (board px); null = off stage */ sourX: number | null; /** Bitter dragged: its x (null = off) */ bitterX: number | null;
  /** W5.2 H2 (Boss, 29 Nov 2026; BOARD-R2 B03-SH03/SH04), all optional (absent = the look frame): Sweet off stage; Sour's spot 0..1 (default 1);
   *  Sour's acting (`SourOpts`) and its bob in board px; Bitter sitting 0..1 (lets go of Sour's grip from 0.5); the test glass. */
  sweetOff?: boolean; sourSpot?: number; sour?: SourOpts; sourDy?: number; bitterSit?: number; glass?: TestGlass};
/** The test glass (B03-SH03): a plain clear glass of water with a fat white foam head, board px; `rise` 0..1 lifts the foam 12 px; `spot` its own spotlight 0..1. */
export type TestGlass = {x: number; spot: number; rise: number};
/** Test glass size in board px (BOARD-R2 asked 319 px; 170 + foam keeps the rim at Sour's reach, AN07; recorded in build-notes H2). */
export const GLASS_H = 170, GLASS_BASE = 1194;
/** SOUR acting (board): `lean` radians toward screen right (default the stride lean 0.3); `legs` stride or stand; `walk` phase in cycles
 *  (stride legs swing); `rim` two screen points for both mittens (on the glass rim) instead of the arms' default; `mood` face override;
 *  `puff` cheeks 0..1; `tinge` grey-olive creeping in from the rind 0..1 (to 60 % of the wedge). */
export type SourOpts = {lean?: number; legs?: 'stride' | 'stand'; walk?: number; rim?: [Pt, Pt]; mood?: 'grin' | 'smile' | 'puff' | 'grimace'; puff?: number; tinge?: number; look?: Pt};

/** Fix round 0 (T0-1): stage floor far edge, apron top, spot pool line and the cast's drop, board px. */
export const FLOOR_BACK = 1097, APRON_Y = 1338, POOL_Y = 1204, CAST_DY = 22;

export const theatreMap = (w: Win) => ([x, y]: Pt): Pt => [540 + (x - w.cx) * w.zoom, 960 + (y - w.cy) * w.zoom];

export const paintTheatre = (p: Painter, s: TheatreState) => {
  const M = theatreMap(s.win), z = s.win.zoom, d = !!s.draft, lift = s.lift ?? 0, full = s.full ?? 0;
  const P = (pts: Pt[]) => pts.map(M);
  const fill = (seed: number, col: string, pts: Pt[], tex = 0.3) => { const q = P(pts); hardFill(p, seed, col, q); if (!d) washAt(p, seed + 1, mixColor(col, '#000000', 0.15), 60, q, 0.15, tex); return q; };
  const house = mixColor(TH.house, TH.houseLift, lift);
  // house beyond the stage, back wall with a soft lit arch
  fill(53900, house, [[-400, -600], [1480, -600], [1480, 2400], [-400, 2400]], 0.2);
  // Fix round 0 (T0-1, UT01): the plum backdrop runs down to the stage's far edge (FLOOR_BACK), so it sits behind the heads, not the feet
  fill(53902, mixColor(house, '#5b4366', 0.5), [[170, 220], [910, 220], [910, FLOOR_BACK], [170, FLOOR_BACK]], 0.4);
  // spot cones (behind the cast) continue down to their pools on the floor; Sweet's spot A dims, Sour's spot B follows Sour
  const cone = (seed: number, x: number, k: number) => { if (k <= 0) return; const q = P([[x - 40, 120], [x + 40, 120], [x + 150, POOL_Y], [x - 150, POOL_Y]]);
    washAt(p, seed, TH.spot, 95 * k, q, d ? 0 : 0.35, d ? 0 : 0.1); };
  const SX = s.sweetX ?? 540, S = s.castScale ?? 1;
  if (!s.sweetOff) cone(53910, SX, s.sweetSpot);
  if (s.sourX !== null) cone(53912, s.sourX, s.sourSpot ?? 1);
  if (s.glass) cone(53914, s.glass.x, s.glass.spot);
  // The stage floor in perspective (fix round 0, T0-1: the flat tongue read as an upright banner): a wooden deck from the far edge FLOOR_BACK
  // to the apron, and on it the tongue lying flat: far edge narrow (about 600 screen px), sides opening toward the lens, a rounded tip about
  // 850 screen px wide at board y 1323 (screen ~1320), one centre groove converging to the back. No knobs, no straight upright edges.
  fill(53918, mixColor(TH.apron, '#a8764e', 0.45), [[120, FLOOR_BACK], [960, FLOOR_BACK], [1010, APRON_Y], [70, APRON_Y]], 0.4);
  if (!d) for (let i = 1; i < 6; i++) { const t = i / 6; inkLine(p, 54030 + i, P([[120 + (70 - 120) * t, FLOOR_BACK + (APRON_Y - FLOOR_BACK) * t * t], [960 + (1010 - 960) * t, FLOOR_BACK + (APRON_Y - FLOOR_BACK) * t * t]]), {weight: 0.7 * z, color: mixColor(TH.apron, '#3a2418', 0.4), closed: false, still: true}); }
  const tongue: Pt[] = [[279, FLOOR_BACK + 4], [540, FLOOR_BACK - 6], [801, FLOOR_BACK + 4], [850, 1160], [895, 1215]];
  for (let i = 0; i <= 20; i++) { const a = (Math.PI * i) / 20; tongue.push([540 + Math.cos(a) * 366, 1240 + Math.sin(a) * 83]); }
  tongue.push([185, 1215], [230, 1160]);
  fill(53920, TH.tongue, tongue, 0.25);
  if (!d) { washAt(p, 53922, TH.tongueShade, 120, P([[279, FLOOR_BACK], [330, FLOOR_BACK], [250, 1240], [180, 1240]]), 0.4, 0.2); washAt(p, 53923, TH.tongueShade, 120, P([[801, FLOOR_BACK], [750, FLOOR_BACK], [830, 1240], [900, 1240]]), 0.4, 0.2);
    washAt(p, 53926, mixColor(TH.tongue, '#ffffff', 0.35), 90, P(ell(540, 1270, 210, 30, 18)), 0.3, 0.1); }
  inkLine(p, 53924, P([[540, FLOOR_BACK + 4], [539, 1160], [541, 1250], [540, 1300]]), {weight: 1.4 * z, color: TH.groove, closed: false});
  inkLine(p, 53925, P(tongue), {weight: 1.2 * z, color: '#a8545e'});
  // spot pools on the tongue
  const pool = (seed: number, x: number, k: number) => { const q = P(ell(x, POOL_Y, 150 * Math.max(1, S * 0.85), 40, 22)); washAt(p, seed, '#fff6dc', 150 * k, q, d ? 0 : 0.3, d ? 0 : 0.1); };
  if (!s.sweetOff) pool(53930, SX, s.sweetSpot);
  if (s.sourX !== null) pool(53931, s.sourX, s.sourSpot ?? 1);
  if (s.glass) pool(53932, s.glass.x, s.glass.spot);
  // the cast, back to front, each scaled by `castScale` about its own feet (look pass: board estimates 150-170 px read too small)
  // Cast feet sit CAST_DY lower than the board estimates (inside the floor, screen y ~1170-1200).
  const about = (fx: number, fy: number): Map => (q) => M([fx + (q[0] - fx) * S, fy + CAST_DY + (q[1] - fy) * S]);
  if (!s.sweetOff) paintSweet(p, (q) => M([SX + (q[0] - 540) * S, 1182 + CAST_DY + (q[1] - 1182) * S]), z * S, s.sweetSpot, d);
  // T0-2: one straight, taut line from Bitter's LEFT shoulder through the shared grip to Sour's RIGHT shoulder (grip at 40 % from Bitter)
  const sdy = s.sourDy ?? 0, sit = s.bitterSit ?? 0;
  const bM = s.bitterX !== null ? about(s.bitterX, 1190) : null, sM = s.sourX !== null ? ((q: Pt) => about(s.sourX!, 1170)([q[0], q[1] + sdy / S])) : null;
  const bSh = bM && s.bitterX !== null ? bM(bitterShoulder(s.bitterX)) : null, sSh = sM && s.sourX !== null ? sM(sourShoulder(s.sourX)) : null;
  const grip: Pt | null = bSh && sSh && sit < 0.5 ? [bSh[0] + (sSh[0] - bSh[0]) * 0.4, bSh[1] + (sSh[1] - bSh[1]) * 0.4] : null;
  if (s.glass) paintTestGlass(p, M, z, s.glass, d);
  if (bM && s.bitterX !== null) paintBitter(p, bM, z * S, s.bitterX, d, grip, sit);
  if (sM && s.sourX !== null) paintSour(p, sM, z * S, s.sourX, grip, d, s.sour);
  // stage apron (its top now below the tongue tip), footlights and the seat row
  fill(53940, TH.apron, [[70, APRON_Y], [1010, APRON_Y], [1030, 1520], [50, 1520]], 0.45);
  for (let i = 0; i < 7; i++) { const x = 190 + i * 117; const q = P(ell(x, APRON_Y + 20, 26, 9, 12)); hardFill(p, 53942 + i, '#ffe3a0', q); if (!d) washAt(p, 53950 + i, '#fff1c4', 70, P(ell(x, APRON_Y + 4, 70, 26, 14)), 0.35, 0.1); }
  for (let i = 0; i < 6; i++) { const x = 90 + i * 180; fill(53960 + i * 3, TH.seat, [[x - 80, 2100], [x - 70, 1590], [x + 70, 1590], [x + 80, 2100]], 0.3); inkLine(p, 53962 + i * 3, P([[x - 70, 1592], [x + 70, 1592]]), {weight: 1.2 * z, color: '#5c4560', closed: false}); }
  // curtains, gold arch and trim (drawn last: they frame the stage)
  const cw = 170 + full * 60;
  for (const side of [-1, 1]) {
    const x0 = side < 0 ? -200 : 1080 - cw, x1 = side < 0 ? cw : 1280;
    fill(53970 + (side > 0 ? 10 : 0), TH.curtain, [[x0, 100], [x1, 100], [side < 0 ? x1 - 40 : x0 + 40, 900], [side < 0 ? x1 + 10 : x0 - 10, 1510], [x0, 1510]], 0.35);
    for (let k = 0; k < 4; k++) { const fx = side < 0 ? x1 - 30 - k * 45 : x0 + 30 + k * 45; inkLine(p, 53990 + k + (side > 0 ? 10 : 0), P([[fx, 130], [fx + side * 10, 700], [fx - side * 6, 1490]]), {weight: 2 * z, color: TH.curtainDark, closed: false}); }
  }
  fill(54020, TH.curtain, [[-200, 100], [1280, 100], [1280, 220], [900, 250], [540, 230], [180, 250], [-200, 220]], 0.3);
  inkLine(p, 54022, P([[-200, 222], [180, 252], [540, 232], [900, 252], [1280, 222]]), {weight: 5 * z, color: TH.gold, closed: false});
  fill(54024, mixColor(TH.gold, '#7a5a1a', 0.2), [[-200, 60], [1280, 60], [1280, 110], [-200, 110]], 0.2);
};

type Map = (q: Pt) => Pt;
const stroke = (p: Painter, id: number, M: Map, pts: Pt[], w: number, col: string = TH.ink, closed = true) => inkLine(p, id, pts.map(M), {weight: w, color: col, closed});
const face = (p: Painter, id: number, M: Map, z: number, c: Pt, r: number, mood: 'smile' | 'faint' | 'grin' | 'frown', look: Pt = [0, 0]) => {
  for (const sx of [-1, 1]) hardFill(p, id + (sx > 0 ? 1 : 0), TH.ink, ell(...M([c[0] + sx * r * 0.36 + look[0] * r * 0.1, c[1] - r * 0.12 + look[1] * r * 0.1]), r * 0.1 * z, r * 0.13 * z, 10));
  const m = mood === 'frown' ? [[c[0] - r * 0.28, c[1] + r * 0.36], [c[0], c[1] + r * 0.26], [c[0] + r * 0.28, c[1] + r * 0.36]]
    : [[c[0] - r * 0.3, c[1] + r * 0.22], [c[0], c[1] + r * (mood === 'faint' ? 0.3 : mood === 'grin' ? 0.46 : 0.4)], [c[0] + r * 0.3, c[1] + r * 0.22]];
  stroke(p, id + 2, M, m as Pt[], 1.6 * z, TH.ink, false);
  if (mood === 'frown') for (const sx of [-1, 1]) stroke(p, id + 3 + (sx > 0 ? 1 : 0), M, [[c[0] + sx * r * 0.18, c[1] - r * 0.3], [c[0] + sx * r * 0.52, c[1] - r * 0.4]], 2 * z, TH.ink, false);
};
const mitten = (p: Painter, id: number, M: Map, z: number, at: Pt, r: number, col: string) => { const q = M(at); hardFill(p, id, col, ell(q[0], q[1], r * z, r * 0.85 * z, 10)); inkLine(p, id + 1, ell(q[0], q[1], r * z, r * 0.85 * z, 10), {weight: 1 * z, color: TH.ink}); };
const limb = (p: Painter, id: number, M: Map, z: number, pts: Pt[], col: string = TH.ink) => stroke(p, id, M, pts, 3.2 * z, col, false);

/** SWEET at (540, 1150), 150 px tall: a wrapped pink candy bowing a little; `k` its spot (value drops with it, never hidden). */
export const paintSweet = (p: Painter, M: Map, z: number, k: number, d: boolean) => {
  const dim = (col: string) => mixColor(col, '#000000', (1 - k) * 0.34); // fix round 0 (M): lower value only, keep the #ff8fb8 hue (was a mauve mix)
  const c: Pt = [540, 1075];
  hardFill(p, 54100, dim('#6b4a5a'), ell(...M([540, 1182]), 70 * z, 14 * z, 14));
  limb(p, 54101, M, z, [[515, 1128], [510, 1182]], dim(TH.ink)); limb(p, 54102, M, z, [[565, 1128], [570, 1182]], dim(TH.ink));
  for (const sx of [-1, 1]) { const w: Pt[] = [[c[0] + sx * 56, c[1] - 7], [c[0] + sx * 72, c[1] - 9], [c[0] + sx * 112, c[1] - 46], [c[0] + sx * 104, c[1] - 16], [c[0] + sx * 116, c[1]], [c[0] + sx * 104, c[1] + 16], [c[0] + sx * 112, c[1] + 46], [c[0] + sx * 72, c[1] + 9], [c[0] + sx * 56, c[1] + 7]];
    hardFill(p, 54103 + (sx > 0 ? 1 : 0), dim(TH.sweetDark), w.map(M)); stroke(p, 54105 + (sx > 0 ? 1 : 0), M, w, 1.1 * z, dim('#8a3a5a'));
    for (const t of [-30, 0, 30]) stroke(p, 54140 + t + (sx > 0 ? 100 : 0), M, [[c[0] + sx * 72, c[1]], [c[0] + sx * 108, c[1] + t]], 0.8 * z, dim('#8a3a5a'), false);
    hardFill(p, 54112 + (sx > 0 ? 1 : 0), dim('#e0709a'), ell(...M([c[0] + sx * 64, c[1]]), 9 * z, 12 * z, 10)); }
  hardFill(p, 54107, dim(TH.sweet), ell(...M(c), 62 * z, 52 * z, 22));
  if (!d) { washAt(p, 54108, dim('#ffd0e2'), 160, ell(...M([c[0] - 20, c[1] - 22]), 22 * z, 12 * z, 12), 0.1, 0.1); for (const x of [-30, 0, 30]) stroke(p, 54110 + x, M, [[c[0] + x - 8, c[1] - 48], [c[0] + x + 10, c[1] + 48]], 0.8 * z, dim('#ffc2d8'), false); }
  stroke(p, 54109, M, ell(c[0], c[1], 62, 52, 22), 1.3 * z, dim('#8a3a5a'));
  limb(p, 54120, M, z, [[488, 1090], [470, 1118]], dim(TH.ink)); limb(p, 54121, M, z, [[592, 1090], [610, 1118]], dim(TH.ink));
  mitten(p, 54122, M, z, [468, 1122], 9, dim('#ffffff')); mitten(p, 54124, M, z, [612, 1122], 9, dim('#ffffff'));
  face(p, 54130, M, z, [c[0], c[1] + 4], 44, k < 0.6 ? 'faint' : 'smile');
};

/** SOUR, a lemon wedge with a face, mitten arms and stubby legs, at x (feet y 1170), 160 px tall, striding toward screen right and leaning
 *  17 deg into it (fix round 0, T0-2), RIGHT arm straight back to the shared grip (its right is screen left as it faces three-quarter
 *  toward screen right), LEFT arm swinging down and forward, clear of Sweet. `grip` is a screen point (null: arm trails behind). */
const SOUR_LEAN = 0.3;
const sourRot = (x: number, lean = SOUR_LEAN) => { const c: Pt = [x + 8, 1170 - 92]; return (q: Pt): Pt => { const dx = q[0] - c[0], dy = q[1] - c[1]; return [c[0] + dx * Math.cos(lean) - dy * Math.sin(lean), c[1] + dx * Math.sin(lean) + dy * Math.cos(lean)]; }; };
export const sourShoulder = (x: number): Pt => sourRot(x)([x + 8 - 46, 1170 - 92 + 4]);
export const paintSour = (p: Painter, M: Map, z: number, x: number, grip: Pt | null, d: boolean, o: SourOpts = {}) => {
  const feet = 1170, c: Pt = [x + 8, feet - 92], rot = sourRot(x, o.lean ?? SOUR_LEAN);
  hardFill(p, 54200, '#6b4a5a', ell(...M([x + 4, feet + 4]), 70 * z, 12 * z, 14));
  if (o.legs === 'stand') {
    // standing on both stubby feet (H2): two straight legs under the wedge
    limb(p, 54201, M, z, [[x - 8, feet - 40], [x - 12, feet - 2]]); limb(p, 54202, M, z, [[x + 22, feet - 40], [x + 26, feet - 2]]);
    for (const [fx, k] of [[x - 16, 0], [x + 32, 1]] as [number, number][]) hardFill(p, 54203 + k, TH.ink, ell(...M([fx, feet]), 13 * z, 6 * z, 10));
  } else if (o.walk !== undefined) {
    // march (H2, B03-SH04): the two legs swing about the hips in opposite phase, the forward foot lifts
    const sw = Math.sin(2 * Math.PI * o.walk);
    for (const [k, s] of [[0, 1], [1, -1]] as [number, number][]) {
      const hx = x + (k ? 20 : -6), fx = hx + 28 * s * sw, lift = Math.max(0, s * Math.cos(2 * Math.PI * o.walk)) * 10;
      limb(p, 54201 + k, M, z, [[hx, feet - 40], [(hx + fx) / 2 + 6, feet - 20 - lift], [fx, feet - 2 - lift]]);
      hardFill(p, 54203 + k, TH.ink, ell(...M([fx + 4, feet - lift]), 13 * z, 6 * z, 10));
    }
  } else {
    // stride: back leg straight and pushing (screen left), front leg forward with the knee bent toward screen right; weight going onto it
    limb(p, 54201, M, z, [[x - 6, feet - 40], [x - 36, feet - 2]]); limb(p, 54202, M, z, [[x + 20, feet - 40], [x + 40, feet - 22], [x + 44, feet - 2]]);
    for (const [fx, k] of [[x - 40, 0], [x + 50, 1]] as [number, number][]) { hardFill(p, 54203 + k, TH.ink, ell(...M([fx, feet]), 13 * z, 6 * z, 10)); }
  }
  const R = 72, arc = (r: number) => Array.from({length: 17}, (_, i) => { const a = Math.PI + (Math.PI * i) / 16; return rot([c[0] + Math.cos(a) * r, c[1] + 30 + Math.sin(a) * r]); });
  const rind = [...arc(R), rot([c[0] + R, c[1] + 30]), rot([c[0] - R, c[1] + 30])];
  hardFill(p, 54210, TH.sourRind, rind.map(M));
  hardFill(p, 54211, TH.sour, [...arc(R - 9), rot([c[0] + R - 9, c[1] + 30]), rot([c[0] - R + 9, c[1] + 30])].map(M));
  hardFill(p, 54212, '#fff7c8', [...arc(R - 20), rot([c[0] + R - 20, c[1] + 30])].map(M));
  if (!d) for (let i = 1; i < 6; i++) { const a = Math.PI + (Math.PI * i) / 6; stroke(p, 54213 + i, M, [rot([c[0], c[1] + 28]), rot([c[0] + Math.cos(a) * (R - 22), c[1] + 30 + Math.sin(a) * (R - 22)])], 0.9 * z, '#e8c84a', false); }
  // tinge (H2): a grey-olive band creeping in from the rind arc toward the centre, to 60 % of the wedge
  if ((o.tinge ?? 0) > 0.01) { const t = o.tinge!, ri = (R - 2) * (1 - 0.6 * t), band = [...arc(R - 2), ...arc(ri).reverse()];
    washAt(p, 54226, '#8a8f5a', 200, band.map(M), 0.15, 0.1); }
  stroke(p, 54220, M, rind, 1.4 * z, '#a88a10');
  if (o.rim) {
    // both mittens on the glass rim (H2): arms from either shoulder to the two rim points
    const shL = M(rot([c[0] - 46, c[1] + 4])), shR = M(rot([c[0] + 50, c[1] + 6]));
    for (const [k, sh, g] of [[0, shL, o.rim[0]], [1, shR, o.rim[1]]] as [number, Pt, Pt][]) {
      inkLine(p, 54221 + k * 4, [sh, g], {weight: 3.2 * z, color: TH.ink, closed: false});
      hardFill(p, 54222 + k * 4, '#ffffff', ell(g[0], g[1], 11 * z, 9.4 * z, 10)); inkLine(p, 54223 + k * 4, ell(g[0], g[1], 11 * z, 9.4 * z, 10), {weight: 1 * z, color: TH.ink});
    }
  } else {
    // RIGHT arm: shoulder straight to the grip (screen points, taut); LEFT arm swinging down and forward. Without a grip (H2 stand) both
    // arms hang a little out from the wedge.
    const sh = M(sourShoulder(x)), g = grip ?? (o.legs === 'stand' || o.walk !== undefined ? M(rot([c[0] - 62, c[1] + 46])) : M([x - 70, feet - 70]));
    inkLine(p, 54221, [sh, g], {weight: 3.2 * z, color: TH.ink, closed: false});
    hardFill(p, 54222, '#ffffff', ell(g[0], g[1], 11 * z, 9.4 * z, 10)); inkLine(p, 54223, ell(g[0], g[1], 11 * z, 9.4 * z, 10), {weight: 1 * z, color: TH.ink});
    const fr: Pt = o.legs === 'stand' ? rot([c[0] + 64, c[1] + 46]) : [x + 56, feet - 40];
    limb(p, 54224, M, z, [rot([c[0] + 50, c[1] + 6]), fr]);
    mitten(p, 54225, M, z, fr, 11, '#ffffff');
  }
  const fc = rot([c[0] + 6, c[1] - 6]);
  if (o.mood === 'puff' || o.mood === 'grimace') sourFace(p, M, z, fc, o.mood, o.puff ?? 0);
  else face(p, 54230, M, z, fc, 40, o.mood ?? 'grin', o.look ?? [1, 0]);
};
/** Sour's mouthful and grimace faces (H2): `puff` round cheeks with a closed bulging mouth and wide eyes; `grimace` squeezed > < eyes, a
 *  wavy clenched mouth and wrinkle marks. */
const sourFace = (p: Painter, M: Map, z: number, c: Pt, mood: 'puff' | 'grimace', puff: number) => {
  const r = 40;
  if (mood === 'puff') {
    for (const sx of [-1, 1]) { const q = M([c[0] + sx * r * (0.5 + 0.12 * puff), c[1] + r * 0.3]); const e = ell(q[0], q[1], r * (0.22 + 0.1 * puff) * z, r * (0.2 + 0.08 * puff) * z, 14);
      hardFill(p, 54240 + (sx > 0 ? 1 : 0), '#ffd23a', e); washAt(p, 54242 + (sx > 0 ? 1 : 0), '#f59a5a', 90, e, 0.2, 0.1); inkLine(p, 54244 + (sx > 0 ? 1 : 0), e, {weight: 1.1 * z, color: '#a88a10'}); }
    for (const sx of [-1, 1]) hardFill(p, 54246 + (sx > 0 ? 1 : 0), TH.ink, ell(...M([c[0] + sx * r * 0.34, c[1] - r * 0.16]), r * 0.12 * z, r * 0.16 * z, 10));
    stroke(p, 54248, M, [[c[0] - r * 0.14, c[1] + r * 0.34], [c[0], c[1] + r * 0.28], [c[0] + r * 0.14, c[1] + r * 0.34]], 1.6 * z, TH.ink, false);
  } else {
    for (const sx of [-1, 1]) stroke(p, 54250 + (sx > 0 ? 1 : 0), M, [[c[0] + sx * r * 0.18, c[1] - r * 0.3], [c[0] + sx * r * 0.44, c[1] - r * 0.14], [c[0] + sx * r * 0.18, c[1] - r * 0.02]], 2.2 * z, TH.ink, false);
    const w: Pt[] = Array.from({length: 9}, (_, i) => [c[0] - r * 0.36 + (r * 0.72 * i) / 8, c[1] + r * 0.32 + (i % 2 ? -1 : 1) * r * 0.07]);
    stroke(p, 54252, M, w, 1.8 * z, TH.ink, false);
    for (const sx of [-1, 1]) stroke(p, 54253 + (sx > 0 ? 1 : 0), M, [[c[0] + sx * r * 0.62, c[1] - r * 0.1], [c[0] + sx * r * 0.74, c[1] + r * 0.02]], 1.2 * z, '#a88a10', false);
  }
};
/** The test glass (H2, B03-SH03): clear, a light water tint, a darker outline, a fat white foam head over the rim (`rise` lifts it 12 px). */
const paintTestGlass = (p: Painter, M: Map, z: number, g: TestGlass, d: boolean) => {
  const x = g.x, b = GLASS_BASE, t = b - GLASS_H, wb = 48, wt = 62;
  hardFill(p, 54400, '#3a2a40', ell(...M([x, b + 2]), 70 * z, 11 * z, 14));
  const wall: Pt[] = [[x - wb, b], [x + wb, b], [x + wt, t], [x - wt, t]];
  hardFill(p, 54401, '#cfe6ee', wall.map(M)); washAt(p, 54402, "#ffffff", 120, ([[x - wt + 10, t + 14], [x - wt + 26, t + 14], [x - wb + 22, b - 12], [x - wb + 8, b - 12]] as Pt[]).map(M), 0.1, 0.05);
  const wl = t + 22, water: Pt[] = [[x - wb + 5, b - 6], [x + wb - 5, b - 6], [x + wt - 4, wl], [x - wt + 4, wl]];
  hardFill(p, 54403, '#a9d3e2', water.map(M)); if (!d) washAt(p, 54404, '#e8f6fb', 110, ell(...M([x - 18, (wl + b) / 2]), 10 * z, 48 * z, 10), 0.1, 0.05);
  for (let i = 0; i < 6; i++) { const q = M([x - 30 + ((i * 23) % 60), b - 20 - ((i * 37) % 110)]); inkLine(p, 54405 + i, ell(q[0], q[1], 3.5 * z, 3.5 * z, 8), {weight: 0.8 * z, color: '#ffffff'}); }
  inkLine(p, 54412, wall.map(M), {weight: 1.6 * z, color: '#5f7d8a'});
  // the foam head: overlapping white puffs from the water line to over the rim
  const fy = t - 12 * g.rise;
  [[-48, 6, 24], [-20, -4, 28], [12, -8, 30], [42, 2, 24], [-34, -24, 20], [0, -30, 24], [30, -22, 20], [-8, -46, 16]].forEach(([dx, dy, r], k) => {
    const q = M([x + dx, fy + dy]), e = ell(q[0], q[1], r * z, r * 0.86 * z, 14);
    hardFill(p, 54420 + k * 2, '#fbfbf7', e); inkLine(p, 54421 + k * 2, e, {weight: 1 * z, color: '#9fb0b8'});
  });
};

/** BITTER, a grumpy warty bitter gourd, dragged: leaning back 17 deg on its heels (fix round 0, T0-2), both feet planted toward Sour with two
 *  short drag marks behind the heels, LEFT arm straight out to the shared grip (`grip`, screen point, on the line to Sour's shoulder), RIGHT
 *  arm folded across its belly, cross frown at the audience. 170 px tall, feet at y 1190. */
const BITTER_LEAN = -0.3;
const bitterRot = (x: number) => { const c: Pt = [x - 8, 1190 - 96]; return (q: Pt): Pt => { const dx = q[0] - c[0], dy = q[1] - c[1]; return [c[0] + dx * Math.cos(BITTER_LEAN) - dy * Math.sin(BITTER_LEAN), c[1] + dx * Math.sin(BITTER_LEAN) + dy * Math.cos(BITTER_LEAN)]; }; };
export const bitterShoulder = (x: number): Pt => bitterRot(x)([x - 8 + 30, 1190 - 96 + 2]);
export const paintBitter = (p: Painter, M: Map, z: number, x: number, d: boolean, grip: Pt | null = null, sit = 0) => {
  if (sit >= 0.5) { paintBitterSit(p, M, z, x, d, sit); return; }
  const feet = 1190, c: Pt = [x - 8, feet - 96], rot = bitterRot(x);
  hardFill(p, 54300, '#6b4a5a', ell(...M([x, feet + 4]), 56 * z, 11 * z, 14));
  // two short drag marks behind the heels (screen left, away from Sour)
  for (const [hx, k] of [[x + 2, 0], [x + 30, 1]] as [number, number][]) inkLine(p, 54306 + k, [M([hx - 40, feet + 3 + k * 4]), M([hx - 8, feet + 2 + k * 4])], {weight: 2.2 * z, color: '#c97e86', closed: false});
  // heels digging: both legs braced forward (screen right), feet planted
  limb(p, 54301, M, z, [[x - 16, feet - 34], [x + 4, feet - 2]]); limb(p, 54302, M, z, [[x + 10, feet - 34], [x + 32, feet - 2]]);
  for (const [fx, k] of [[x + 8, 0], [x + 36, 1]] as [number, number][]) hardFill(p, 54303 + k, TH.ink, ell(...M([fx, feet]), 12 * z, 6 * z, 10));
  const body: Pt[] = Array.from({length: 26}, (_, i) => { const t = (i / 26) * 2 * Math.PI, w = 40 * (0.75 + 0.25 * Math.cos(t)) , h = 78; return rot([c[0] + Math.sin(t) * w * (Math.cos(t) < 0 ? 0.8 : 1), c[1] - Math.cos(t) * h]); });
  hardFill(p, 54310, TH.bitter, body.map(M));
  if (!d) washAt(p, 54311, '#7aa05e', 120, ell(...M(rot([c[0] - 12, c[1] - 20])), 12 * z, 40 * z, 12), 0.15, 0.2);
  [[-20, -50], [14, -38], [-6, -14], [22, 4], [-24, 14], [6, 32], [-12, 52], [20, 46], [0, -64]].forEach(([dx, dy], k) => {
    const q = M(rot([c[0] + dx, c[1] + dy])); hardFill(p, 54320 + k, TH.wart, ell(q[0], q[1], 5 * z, 4 * z, 8)); });
  stroke(p, 54335, M, body, 1.4 * z, '#24381a');
  stroke(p, 54336, M, [rot([c[0], c[1] - 78]), rot([c[0] + 4, c[1] - 94])], 3 * z, '#6a5a2a', false);
  // LEFT arm straight to the grip (Sour's mitten covers its hand); RIGHT arm folded across the belly
  inkLine(p, 54340, [M(bitterShoulder(x)), grip ?? M([x + 56, feet - 92])], {weight: 3.2 * z, color: TH.ink, closed: false});
  limb(p, 54341, M, z, [rot([c[0] - 32, c[1] + 4]), rot([c[0] - 10, c[1] + 22]), rot([c[0] + 14, c[1] + 16])]);
  mitten(p, 54342, M, z, rot([c[0] + 16, c[1] + 14]), 9, '#ffffff');
  face(p, 54350, M, z, rot([c[0] - 2, c[1] - 28]), 30, 'frown', [-0.6, 0]);
};

/** BITTER sitting (H2, B03-SH04 end): plonked down on the tongue, upright, legs straight out toward screen right, both arms crossed over its
 *  belly, cross frown at the audience. `sit` 0.5..1 eases the drop (the body 40 px down at 1). */
const paintBitterSit = (p: Painter, M: Map, z: number, x: number, d: boolean, sit: number) => {
  const k = (sit - 0.5) / 0.5, feet = 1190, c: Pt = [x - 8, feet - 96 + 34 * k];
  hardFill(p, 54300, '#6b4a5a', ell(...M([x + 10, feet + 4]), 64 * z, 12 * z, 14));
  for (const [hx, kk] of [[x - 6, 0], [x + 14, 1]] as [number, number][]) { limb(p, 54301 + kk, M, z, [[hx, feet - 30], [hx + 36, feet - 8]]); hardFill(p, 54303 + kk, TH.ink, ell(...M([hx + 42, feet - 10]), 7 * z, 11 * z, 10)); }
  const body: Pt[] = Array.from({length: 26}, (_, i) => { const t = (i / 26) * 2 * Math.PI, w = 40 * (0.75 + 0.25 * Math.cos(t)); return [c[0] + Math.sin(t) * w * (Math.cos(t) < 0 ? 0.8 : 1), c[1] - Math.cos(t) * 78] as Pt; });
  hardFill(p, 54310, TH.bitter, body.map(M));
  if (!d) washAt(p, 54311, '#7aa05e', 120, ell(...M([c[0] - 12, c[1] - 20]), 12 * z, 40 * z, 12), 0.15, 0.2);
  [[-20, -50], [14, -38], [-6, -14], [22, 4], [-24, 14], [6, 32], [-12, 52], [20, 46], [0, -64]].forEach(([dx, dy], kk) => { const q = M([c[0] + dx, c[1] + dy]); hardFill(p, 54320 + kk, TH.wart, ell(q[0], q[1], 5 * z, 4 * z, 8)); });
  stroke(p, 54335, M, body, 1.4 * z, '#24381a');
  stroke(p, 54336, M, [[c[0], c[1] - 78], [c[0] + 4, c[1] - 94]], 3 * z, '#6a5a2a', false);
  // arms crossed: each from its shoulder across the belly to a mitten under the other elbow
  limb(p, 54340, M, z, [[c[0] - 32, c[1] + 2], [c[0] - 12, c[1] + 20], [c[0] + 18, c[1] + 12]]);
  limb(p, 54341, M, z, [[c[0] + 32, c[1] + 2], [c[0] + 12, c[1] + 24], [c[0] - 18, c[1] + 16]]);
  mitten(p, 54342, M, z, [c[0] + 20, c[1] + 12], 9, '#ffffff'); mitten(p, 54344, M, z, [c[0] - 20, c[1] + 16], 9, '#ffffff');
  face(p, 54350, M, z, [c[0] - 2, c[1] - 28], 30, 'frown', [0, 0]);
};
