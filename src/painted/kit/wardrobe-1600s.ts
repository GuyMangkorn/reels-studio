import type {CastDef, FigAnchors, Outfit} from './cast';
import {ell, hardFill, inkLine, washAt} from './draw';
import {mixColor, type Painter, type Pt} from './painter';
import type {OutfitInfo} from './wardrobe';

// 1600s wardrobe, wigs and face decals (EDU-EP47-SHORT W3.1, Boss, 26 Nov 2026; EDU-EP47-BRIEF-R1 cast table). New file beside `wardrobe.ts`
// (same reason as wardrobe-1850s.ts: editing `wardrobe.ts` re-hashes every pinned scene that imports it). The base outfit is the kit rig's
// `Outfit`; the period details the rig has no field for (lace ruff, flat collar, short cape, slashed sleeves, coif, periwig, upturned
// moustache, bruise decals) are painted after the figure from its anchors by `paint1600s`, the `held` hook of `paintFigureAt`.
// Colours are parameters (kit rule): the gentleman guest wears `count-1600s` with `{doublet: '#2f4a7a', cape: false}`.

export const OUTFIT_1600S_IDS = ['count-1600s', 'physician-1600s', 'gown-1600s'] as const;
export type Outfit1600sId = (typeof OUTFIT_1600S_IDS)[number];

export type Look1600s = {doublet: string; lining: string; cape: string | false; ruff: string};
export const COUNT_LOOK: Look1600s = {doublet: '#7a2333', lining: '#efe2c4', cape: '#1c1719', ruff: '#f6f1e6'};
export const PHYSICIAN_LOOK: Look1600s = {doublet: '#3a3236', lining: '#3a3236', cape: false, ruff: '#f3eee4'};
/** The lady's gown (EDU-EP47 ball): `doublet` is the silk bodice and skirt colour, `ruff` the lace collar. */
export const GOWN_LOOK: Look1600s = {doublet: '#7f9cbc', lining: '#c9d8e6', cape: false, ruff: '#f8f4ea'};
const lookOf = (id: Outfit1600sId): Look1600s => (id === 'count-1600s' ? COUNT_LOOK : id === 'gown-1600s' ? GOWN_LOOK : PHYSICIAN_LOOK);

const outfitOf = (id: Outfit1600sId, k: Look1600s): Outfit =>
  id === 'gown-1600s'
    ? {shoulder: 0.34, shirt: k.doublet, sleeve: k.doublet, longSleeves: true, jacket: k.doublet, skirt: mixColor(k.doublet, '#2c3e66', 0.12), skirtHem: 0.02, pants: k.doublet, shoes: '#d9d0c0'}
    : id === 'count-1600s'
    ? {shoulder: 0.4, shirt: k.doublet, sleeve: k.doublet, longSleeves: true, jacket: k.doublet, pants: '#3a2a2e', shoes: '#241a16', gear: {belt: {color: '#3a2418', buckle: '#c9a24a'}, pouch: '#6b4a2e'}}
    : {shoulder: 0.38, shirt: k.doublet, sleeve: k.doublet, longSleeves: true, jacket: k.doublet, pants: '#2a2428', shoes: '#151213', gear: {overcoat: {color: '#2e282c', hem: 0.1}}};

export const WARDROBE_1600S_INFO: Record<Outfit1600sId, OutfitInfo> = {
  'count-1600s': {group: 'traditional', description: '1600s nobleman (EDU-EP47 count): burgundy doublet with slashed sleeves showing cream lining, white lace ruff, dark breeches and hose (the rig has no two-tone leg: the cream breeches of the brief are an open item), buckled shoes, short black cape on the left shoulder; doublet and cape colours are parameters.'},
  'gown-1600s': {group: 'traditional', description: '1600s lady (EDU-EP47 ball): pale blue silk bodice and floor-length skirt, white lace falling collar, a pearl string; wear with a curled periwig in her own hair colour; colours are parameters.'},
  'physician-1600s': {group: 'traditional', description: '1600s apothecary (EDU-EP47 doctor): black ankle-length gown, white flat collar, black coif cap; opaque base under the black (DF-20261031-painted-opaque-cast).'},
};

/** `dress()` for the 1600s outfits: keeps the wearer's build and head. */
export const dress1600s = (def: CastDef, id: Outfit1600sId, look?: Partial<Look1600s>): CastDef => {
  const k = {...lookOf(id), ...look};
  const o = outfitOf(id, k);
  if (o.gear?.overcoat) o.gear = {...o.gear, overcoat: {...o.gear.overcoat, hem: o.gear.overcoat.hem * (def.height / 1.7)}};
  return {...def, outfit: {...o, shoulder: def.outfit.shoulder}};
};

export type View1600s = 'front' | 'back' | 'left' | 'right';
export type Wear1600s = {
  id: Outfit1600sId; view: View1600s; u: number; seed: number; look?: Partial<Look1600s>;
  /** Periwig on the head (`askew` tilts it, radians-ish 0..0.3); false = no wig (the rig's own hair shows). */
  wig?: {color?: string; askew?: number} | false;
  moustache?: boolean;
  /** Bruise clock VD47-07: 0 none, 1 left-cheek bruise, 2 + forehead plaster, 3 + black right eye; `powder` the ballroom white layer. */
  bruise?: 0 | 1 | 2 | 3; powder?: boolean;
  /** Close-up bruise (LF-SHOP fix r1: the soft wash read as blush at 270 px): an uneven purple-black swelling under the eye with a green-yellow
   *  edge and a red graze. Off by default so frames passed with the soft bruise (LF-DUSK) are unchanged. */
  bruiseClose?: boolean;
  /** Mud specks on ruff and doublet (B02 same day). */
  mud?: boolean;
  /** The cape torn at the hem (ending); `rim` the back-light colour inked along the torn hem. */
  torn?: boolean; rim?: string;
  coif?: boolean;
};

const WIG = '#5a3a24';
const INKC = '#2a1d16';
/** Head frame from the anchors: centre, half height (head top to chin / 2) and the facing sign in profile (-1 faces screen left). */
const headFrame = (a: FigAnchors) => {
  const hh = (a.chin - a.headTop) / 2;
  return {cx: a.head[0], cy: a.headTop + hh, hh};
};
const curls = (cx: number, cy: number, rx: number, ry: number, n: number, r: number): Pt[] => {
  const pts: Pt[] = [];
  for (let i = 0; i < n * 3; i++) {
    const t = (i / (n * 3)) * Math.PI * 2, bump = 1 + 0.09 * Math.abs(Math.sin((i * Math.PI) / 3)) * r;
    pts.push([cx + rx * bump * Math.cos(t), cy + ry * bump * Math.sin(t)]);
  }
  return pts;
};

/** The long curled periwig: a crown over the head top and two curl masses falling to the shoulders (front), one mass behind the face (profile), or the whole back of the head (back). */
export const paintPeriwig = (p: Painter, a: FigAnchors, w: Wear1600s) => {
  const wig = w.wig;
  if (!wig) return;
  const col = wig.color ?? WIG, dark = mixColor(col, '#140c08', 0.35), lit = mixColor(col, '#e8b77a', 0.25);
  const {cx, cy, hh} = headFrame(a), s = w.seed + 300, sk = wig.askew ?? 0;
  const off = sk * hh;
  const blob = (id: number, x: number, y: number, rx: number, ry: number, c: string) => {
    const pts = curls(x, y, rx, ry, 7, 1);
    hardFill(p, id, c, pts);
    inkLine(p, id + 1, pts, {weight: Math.max(0.5, hh / 160), color: INKC});
  };
  const shY = (a.lShoulder[1] + a.rShoulder[1]) / 2;
  if (w.view === 'back') {
    blob(s, cx + off, cy - 0.15 * hh, 0.98 * hh, 0.92 * hh, col);
    blob(s + 2, cx - 0.55 * hh + off, (cy + shY) / 2 + 0.25 * hh, 0.55 * hh, 0.95 * hh, dark);
    blob(s + 4, cx + 0.55 * hh + off, (cy + shY) / 2 + 0.25 * hh, 0.55 * hh, 0.95 * hh, dark);
    blob(s + 6, cx + off, (cy + shY) / 2 + 0.1 * hh, 0.7 * hh, 0.95 * hh, col);
    return;
  }
  // Ringlet: one curl as a small lobe with a lit arc on its upper side, so the mass reads as curls, not a flat slab (LF-SHOP fix, 26 Nov 2026).
  const ring = (id: number, x: number, y: number, r: number, c: string) => {
    const pts = ell(x, y, r, r * 1.15, 12);
    hardFill(p, id, c, pts);
    inkLine(p, id + 1, pts, {weight: Math.max(0.4, hh / 220), color: INKC});
    inkLine(p, id + 2, [[x - 0.55 * r, y - 0.2 * r], [x - 0.1 * r, y - 0.75 * r], [x + 0.5 * r, y - 0.45 * r]], {closed: false, weight: Math.max(0.4, hh / 200), color: lit, curve: 0.6});
  };
  if (w.view === 'front') {
    // Side masses: a dark under-layer, then two columns of ringlets from the temple to the shoulder, framing the face (inner edge 0.72 hh).
    for (const sd of [-1, 1]) {
      blob(s + (sd > 0 ? 10 : 20), cx + sd * 1.02 * hh + off, cy + 0.6 * hh, 0.4 * hh, 1.15 * hh, dark);
      for (let i = 0; i < 5; i++) {
        const y = cy - 0.25 * hh + i * 0.42 * hh;
        ring(s + 100 + (sd > 0 ? 0 : 60) + i * 6, cx + sd * (0.86 + 0.05 * (i % 2)) * hh + off, y, 0.17 * hh, i % 2 ? col : mixColor(col, lit, 0.3));
        ring(s + 103 + (sd > 0 ? 0 : 60) + i * 6, cx + sd * (1.16 - 0.04 * (i % 2)) * hh + off, y + 0.2 * hh, 0.18 * hh, i % 2 ? mixColor(col, dark, 0.4) : col);
      }
    }
    // Crown: a high dome with a centre part; the hairline sweeps from the part (0.8 hh above centre) down to each temple, so the forehead shows.
    const crown: Pt[] = [];
    for (let i = 0; i <= 24; i++) { const t = Math.PI + (i / 24) * Math.PI; crown.push([cx + off + 1.02 * hh * Math.cos(t), cy - 0.3 * hh + 0.86 * hh * Math.sin(t)]); }
    for (let i = 0; i <= 12; i++) { const t = i / 12, sd = t < 0.5 ? 1 : -1, k = t < 0.5 ? t * 2 : (1 - t) * 2; crown.push([cx + off + sd * (1.02 - 1.0 * k) * hh, cy - (0.3 + 0.5 * Math.pow(k, 0.7)) * hh]); }
    hardFill(p, s + 30, col, crown);
    inkLine(p, s + 31, crown, {weight: Math.max(0.5, hh / 160), color: INKC});
    // Curl rows over the crown, the part line, and the hairline curls.
    for (let i = 0; i < 9; i++) { const t = Math.PI * (1.12 + (i / 8) * 0.76); ring(s + 200 + i * 3, cx + off + 0.78 * hh * Math.cos(t), cy - 0.36 * hh + 0.72 * hh * Math.sin(t), 0.13 * hh, i % 2 ? col : mixColor(col, lit, 0.3)); }
    inkLine(p, s + 240, [[cx + off, cy - 1.1 * hh], [cx + off, cy - 0.8 * hh]], {closed: false, weight: Math.max(0.5, hh / 150), color: dark});
    for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) ring(s + 250 + (sd > 0 ? 0 : 20) + i * 3, cx + off + sd * (0.3 + i * 0.24) * hh, cy - (0.78 - i * 0.16) * hh, 0.1 * hh, mixColor(col, lit, 0.2));
    return;
  }
  const back = w.view === 'left' ? 1 : -1; // the back of the head is toward screen right when facing left
  blob(s + 50, cx + back * 0.35 * hh + off, cy - 0.35 * hh, 0.95 * hh, 0.72 * hh, col);
  blob(s + 52, cx + back * 0.62 * hh + off, cy + 0.55 * hh, 0.5 * hh, 1.05 * hh, dark);
  blob(s + 54, cx + back * 0.32 * hh + off, cy + 0.35 * hh, 0.38 * hh, 0.75 * hh, col);
};

/** A periwig lying loose on a surface (in the puddle), centre `c`, size `r` px (half width), flattened by `squash`. Fix r1 (EDU-EP47 viewer
 *  check: the ringlet mat read as dung or bread rolls): the wig's own shape, a domed crown cap with a centre part and its dark lining showing at
 *  the open base, and the long ringlet locks fanning out from it in columns of small curls, so it reads as a wig at 270 px. */
export const paintLooseWig = (p: Painter, seed: number, c: Pt, r: number, squash = 0.45, color = WIG) => {
  const dark = mixColor(color, '#140c08', 0.55), lit = mixColor(color, '#e8b77a', 0.3), lw = Math.max(0.5, r / 110), k = Math.max(0.7, squash * 1.5);
  // Silhouette of an empty wig (inverted U): crown dome on top, two lappets of big ringlets spreading down left and right, and the dark
  // hollow where the head goes between them.
  const top: Pt = [c[0], c[1] - 0.38 * r * k];
  const hollow = ell(c[0], c[1] - 0.02 * r * k, 0.34 * r, 0.36 * r * k, 16);
  hardFill(p, seed, dark, ell(c[0], c[1] + 0.05 * r * k, 0.7 * r, 0.55 * r * k, 18));
  for (const sd of [-1, 1]) {
    for (let i = 4; i >= 0; i--) {
      const t = i / 4, x = c[0] + sd * (0.42 + 0.5 * t) * r, y = top[1] + (0.15 + 1.05 * t) * r * k, rr = (0.2 - 0.03 * t) * r;
      const pts = ell(x, y, rr, rr * k * 0.85, 12);
      hardFill(p, seed + 10 + (sd + 1) * 5 + i, i % 2 ? color : mixColor(color, lit, 0.35), pts);
      inkLine(p, seed + 30 + (sd + 1) * 5 + i, pts, {weight: lw, color: INKC});
      const sp: Pt[] = [];
      for (let q = 0; q <= 12; q++) { const a = q * 0.8, rad = rr * 0.7 * (1 - q / 16); sp.push([x + rad * Math.cos(a), y + rad * Math.sin(a) * k * 0.85]); }
      inkLine(p, seed + 50 + (sd + 1) * 5 + i, sp, {closed: false, weight: lw, color: i % 2 ? lit : dark, curve: 0.5});
    }
  }
  hardFill(p, seed + 2, '#1e130c', hollow); inkLine(p, seed + 3, hollow, {weight: lw, color: INKC});
  const dome: Pt[] = [];
  for (let i = 0; i <= 16; i++) { const t = Math.PI + (i / 16) * Math.PI; dome.push([top[0] + 0.5 * r * Math.cos(t), top[1] + 0.12 * r * k + 0.42 * r * k * Math.sin(t)]); }
  dome.push([top[0] + 0.38 * r, top[1] + 0.26 * r * k], [top[0] - 0.38 * r, top[1] + 0.26 * r * k]);
  hardFill(p, seed + 4, color, dome); inkLine(p, seed + 5, dome, {weight: lw * 1.3, color: INKC});
  inkLine(p, seed + 6, [[top[0], top[1] - 0.28 * r * k], [top[0], top[1] + 0.2 * r * k]], {closed: false, weight: lw * 1.3, color: dark});
  for (const sd of [-1, 1]) inkLine(p, seed + 7 + sd, [[top[0] + sd * 0.08 * r, top[1] - 0.25 * r * k], [top[0] + sd * 0.3 * r, top[1] - 0.12 * r * k], [top[0] + sd * 0.42 * r, top[1] + 0.12 * r * k]], {closed: false, weight: lw * 1.5, color: lit, curve: 0.6});
};

/** Lace ruff (count) or flat collar (physician) at the neck, cape on the LEFT shoulder, slashed sleeve hints, coif, moustache, bruises, mud. */
export const paint1600s = (p: Painter, a: FigAnchors, w: Wear1600s) => {
  const k = {...lookOf(w.id), ...w.look};
  const {cx, cy, hh} = headFrame(a), s = w.seed + 100, lw = Math.max(0.5, hh / 150);
  const shY = (a.lShoulder[1] + a.rShoulder[1]) / 2, neckY = a.chin + 0.12 * hh;
  const prof = w.view === 'left' || w.view === 'right', face = w.view === 'left' ? -1 : 1;
  // Cape first (behind the ruff): hangs from the LEFT shoulder (front: screen right; back: screen left; profile: down the back).
  if (k.cape) {
    const ls = a.lShoulder, len = 2.4 * hh, capeC = k.cape;
    let pts: Pt[];
    if (prof) {
      const bx = cx - face * 0.4 * hh;
      pts = [[bx - face * 0.05 * hh, shY - 0.1 * hh], [bx - face * 0.3 * hh, shY + 0.2 * hh], [bx - face * 0.42 * hh, shY + len], [bx + face * 0.2 * hh, shY + len * 0.95], [bx + face * 0.25 * hh, shY + 0.1 * hh]];
    } else {
      const out = w.view === 'front' ? 1 : -1, sx = ls[0];
      pts = [[sx - out * 0.3 * hh, ls[1] - 0.12 * hh], [sx + out * 0.3 * hh, ls[1] - 0.05 * hh], [sx + out * 0.5 * hh, ls[1] + len], [sx - out * 0.25 * hh, ls[1] + len * 1.02], [sx - out * 0.45 * hh, ls[1] + 0.4 * hh]];
      if (w.view === 'front') pts.push([sx - out * 0.42 * hh, ls[1] + 0.05 * hh]);
    }
    let tatter: Pt[] | null = null;
    if (w.torn) {
      // Ragged hem (ending, LF-DUSK fix): four deep notches, then a strip hanging below the hem, so the tear reads at 360 px.
      const b = pts[2], c2 = pts[3], L = (k: number, dy: number): Pt => [b[0] + (c2[0] - b[0]) * k, b[1] + (c2[1] - b[1]) * k + dy * hh];
      pts.splice(3, 0, L(0.16, -0.55), L(0.3, -0.05), L(0.42, -0.7), L(0.56, 0.0), L(0.7, -0.5), L(0.84, -0.1));
      tatter = [L(0.52, -0.1), L(0.6, -0.05), L(0.66, 0.75), L(0.6, 0.85), L(0.56, 0.5)];
    }
    hardFill(p, s, capeC, pts);
    inkLine(p, s + 1, pts, {weight: lw, color: '#0e0b0c'});
    if (tatter) { hardFill(p, s + 8, capeC, tatter); inkLine(p, s + 9, tatter, {weight: lw, color: '#0e0b0c'}); if (w.rim) { inkLine(p, s + 10, pts.slice(2, 10), {closed: false, weight: lw * 1.6, color: w.rim}); inkLine(p, s + 11, tatter.slice(1, 4), {closed: false, weight: lw * 1.6, color: w.rim}); } }
    if (w.mud) for (let i = 0; i < 5; i++) hardFill(p, s + 2 + i, '#5e4a33', ell(pts[2][0] + (pts[3][0] - pts[2][0]) * (0.15 + i * 0.17), pts[2][1] - (0.1 + (i % 3) * 0.12) * hh, 0.035 * hh, 0.025 * hh, 8));
  }
  // Slashed sleeves: three cream slits on each visible upper arm (count only).
  if (w.id === 'count-1600s' && w.view !== 'back') {
    for (const [sh, up] of [[a.rShoulder, a.rUpper], [a.lShoulder, a.lUpper]] as const) {
      if (sh === a.lShoulder && k.cape) continue; // under the cape
      if (prof && sh === (face < 0 ? a.rShoulder : a.lShoulder)) continue;
      for (let i = 0; i < 3; i++) {
        const u = 0.3 + i * 0.22, x = sh[0] + (up[0] - sh[0]) * u, y = sh[1] + (up[1] - sh[1]) * u;
        hardFill(p, s + 20 + i, k.lining, ell(x + (i - 1) * 0.08 * hh, y, 0.05 * hh, 0.16 * hh, 8));
      }
    }
  }
  // Neck wear.
  if (w.id === 'count-1600s') {
    const rx = prof ? 0.62 * hh : 0.98 * hh, ry = 0.3 * hh, x0 = prof ? cx - face * 0.12 * hh : cx;
    const pts: Pt[] = [];
    for (let i = 0; i < 40; i++) { const t = (i / 40) * Math.PI * 2, b = 1 + 0.07 * Math.abs(Math.sin(i * 1.6)); pts.push([x0 + rx * b * Math.cos(t), neckY + ry * b * Math.sin(t)]); }
    hardFill(p, s + 30, k.ruff, pts);
    for (let i = 0; i < 14; i++) { const t = Math.PI * (0.05 + (i / 13) * 0.9); inkLine(p, s + 31 + i, [[x0 + 0.35 * rx * Math.cos(t), neckY + 0.3 * ry * Math.sin(t)], [x0 + rx * Math.cos(t), neckY + ry * Math.sin(t)]], {closed: false, weight: lw * 0.6, color: '#b9b0a2'}); }
    inkLine(p, s + 46, pts, {weight: lw, color: '#8f8577'});
    if (w.mud) for (let i = 0; i < 4; i++) hardFill(p, s + 47 + i, '#7a5e40', ell(x0 + (i - 1.5) * 0.4 * rx, neckY + (0.1 + (i % 2) * 0.35) * ry, 0.03 * hh, 0.022 * hh, 8));
  } else if (w.id === 'gown-1600s') {
    // Lace falling collar over the shoulders (scalloped edge) and a pearl string at the neckline.
    const wd = prof ? 0.62 * hh : 1.15 * hh, x0 = prof ? cx - face * 0.08 * hh : cx, y0 = neckY + 0.02 * hh;
    const pts: Pt[] = [[x0 - wd * 0.55, y0 - 0.08 * hh], [x0 + wd * 0.55, y0 - 0.08 * hh]];
    for (let i = 0; i <= 10; i++) { const t = i / 10, x = x0 + wd - 2 * wd * t; pts.push([x, y0 + (0.42 + (i % 2) * 0.07) * hh - 0.12 * hh * Math.abs(1 - 2 * t)]); }
    hardFill(p, s + 30, k.ruff, pts);
    inkLine(p, s + 31, pts, {weight: lw, color: '#9a9488'});
    for (let i = 0; i < 9; i++) { const t = i / 8; hardFill(p, s + 32 + i, '#fbf8f0', ell(x0 + (t - 0.5) * wd * 1.1, y0 + 0.52 * hh + 0.12 * hh * Math.sin(t * Math.PI), 0.045 * hh, 0.045 * hh, 8)); }
  } else {
    const wd = prof ? 0.5 * hh : 0.9 * hh, x0 = prof ? cx - face * 0.1 * hh : cx;
    const pts: Pt[] = [[x0 - wd, neckY - 0.08 * hh], [x0 + wd, neckY - 0.08 * hh], [x0 + wd * 0.8, neckY + 0.24 * hh], [x0, neckY + 0.18 * hh], [x0 - wd * 0.8, neckY + 0.24 * hh]];
    hardFill(p, s + 30, k.ruff, pts);
    inkLine(p, s + 31, pts, {weight: lw, color: '#8f8577'});
  }
  if (w.coif) {
    const pts: Pt[] = [];
    for (let i = 0; i <= 20; i++) { const t = Math.PI + (i / 20) * Math.PI; pts.push([cx + 0.98 * hh * Math.cos(t), cy - 0.25 * hh + 0.82 * hh * Math.sin(t)]); }
    pts.push([cx + 0.98 * hh, cy - 0.12 * hh], [cx - 0.98 * hh, cy - 0.12 * hh]);
    hardFill(p, s + 60, '#1a1618', pts);
    inkLine(p, s + 61, pts, {weight: lw, color: '#0b090a'});
  }
  // Ballroom face powder: thin white washes on the skin, painted before the wig so the wig covers any spill. Front: forehead, cheeks and nose over
  // eyes and mouth clear. Profile: no forehead zone (the periwig covers it) and thinner cheek and nose washes, so no disc reads (fix round 5).
  // The bruises are painted after it and stay readable.
  if (w.powder && w.view !== 'back') {
    const pw = '#f7f3ec', zones: [number, number, number, number][] = prof
      ? [[cx + face * 0.34 * hh, cy + 0.3 * hh, 0.26 * hh, 0.2 * hh], [cx + face * 0.62 * hh, cy + 0.12 * hh, 0.1 * hh, 0.14 * hh]]
      : [[cx, cy - 0.5 * hh, 0.55 * hh, 0.2 * hh], [cx - 0.42 * hh, cy + 0.3 * hh, 0.22 * hh, 0.18 * hh], [cx + 0.42 * hh, cy + 0.3 * hh, 0.22 * hh, 0.18 * hh], [cx, cy + 0.12 * hh, 0.08 * hh, 0.16 * hh]];
    zones.forEach(([x, y, rx, ry], i) => washAt(p, s + 90 + i, pw, prof ? 20 : 42, ell(x, y, rx, ry, 16), 0.3, 0.2));
  }
  paintPeriwig(p, a, w);
  if (w.view === 'back') return;
  // Face decals (front: the count's LEFT cheek is screen right; profile facing left shows the left side).
  const fx = (dx: number) => (prof ? cx + face * dx * 0.6 * hh : cx + dx * hh);
  const b = w.bruise ?? 0, show = (front: boolean) => !prof || front;
  // Soft layered washes, not a hard decal: plum core, mauve spread, a yellowing edge (LF-SHOP fix: the hard fill read as a sticker).
  // In profile the layers are stronger, so it reads as a bruise on the cheek and not as a pale disc (fix round 5).
  const bruiseAt = (id: number, x: number, y: number, rx: number, ry: number) => {
    const g = prof ? 1.8 : 1;
    washAt(p, id, '#a3a05a', 16 * g, ell(x, y, rx * 1.25, ry * 1.25, 16), 0.35, 0.3);
    washAt(p, id + 1, '#8a5a8c', 50 * g, ell(x, y, rx, ry, 16), 0.3, 0.3);
    washAt(p, id + 2, '#5e3462', 44 * g, ell(x + 0.1 * rx, y + 0.08 * ry, rx * 0.55, ry * 0.5, 12), 0.25, 0.25);
  };
  const blot = (id: number, color: string, op: number, x: number, y: number, rx: number, ry: number, j: number) => {
    const pts = ell(x, y, rx, ry, 18).map(([px, py], i): Pt => { const k = 1 + j * Math.sin(i * 2.7 + id) * Math.cos(i * 1.3); return [x + (px - x) * k, y + (py - y) * k]; });
    washAt(p, id, color, op, pts, 0.12, 0.15);
  };
  if (b >= 1 && w.bruiseClose && show(w.view !== 'right')) {
    // On the LEFT cheekbone below and outside the eye (screen right in a front view): green-yellow edge, violet body, plum core, swelling rim.
    // LF-SHOP fix r2 (viewer check r2: over the eye it read as a glitch or an eye wound): moved down and out, clear of the eye, no red strokes.
    const x = prof ? cx + face * 0.3 * hh : fx(0.44), y = cy + 0.21 * hh, r = 0.14 * hh;
    blot(s + 80, '#9da04e', 34, x, y + 0.02 * hh, r * 1.3, r * 0.95, 0.12);
    blot(s + 81, '#5e3068', 110, x, y, r, r * 0.72, 0.16);
    blot(s + 82, '#2e1530', 120, x + 0.02 * hh, y - 0.01 * hh, r * 0.55, r * 0.4, 0.2);
    inkLine(p, s + 83, ell(x, y, r * 1.02, r * 0.74, 18).slice(9, 17), {closed: false, weight: lw * 0.9, color: '#4f2a4c', curve: 0.5});
  } else if (b >= 1 && show(w.view !== 'right')) bruiseAt(s + 80, prof ? cx + face * 0.36 * hh : fx(0.46), cy + 0.24 * hh, (prof ? 0.14 : 0.17) * hh, (prof ? 0.11 : 0.13) * hh);
  if (b >= 2) {
    const x = prof ? cx + face * 0.45 * hh : cx + 0.28 * hh, y = cy - 0.48 * hh;
    const pl: Pt[] = [[x - 0.2 * hh, y - 0.04 * hh], [x + 0.2 * hh, y - 0.1 * hh], [x + 0.22 * hh, y + 0.04 * hh], [x - 0.18 * hh, y + 0.1 * hh]];
    hardFill(p, s + 84, '#eadcc0', pl);
    inkLine(p, s + 85, pl, {weight: lw * 0.7, color: '#a8957a'});
    inkLine(p, s + 86, [[x - 0.06 * hh, y - 0.07 * hh], [x - 0.05 * hh, y + 0.07 * hh]], {closed: false, weight: lw * 0.5, color: '#c9b593'});
    inkLine(p, s + 87, [[x + 0.06 * hh, y - 0.09 * hh], [x + 0.07 * hh, y + 0.05 * hh]], {closed: false, weight: lw * 0.5, color: '#c9b593'});
  }
  if (b >= 3 && (!prof || w.view === 'right')) {
    // The black right eye: a dark wash round the socket and a thin ring, so the rig's eye still reads through it.
    const x = prof ? cx + 0.58 * hh : cx - 0.36 * hh, y = cy + 0.0 * hh; // profile: round the eye, clear of the wig (fix round 5)
    // Profile: smaller, and only the lower arc of the ring, so it reads as a black eye and not as a monocle or a disc on the wig.
    washAt(p, s + 88, '#3f2a46', prof ? 60 : 38, ell(x, y + 0.02 * hh, (prof ? 0.17 : 0.25) * hh, (prof ? 0.14 : 0.2) * hh, 16), 0.25, 0.25);
    const ring = ell(x, y + 0.02 * hh, (prof ? 0.16 : 0.22) * hh, (prof ? 0.13 : 0.17) * hh, 18);
    inkLine(p, s + 89, prof ? ring.slice(1, 9) : ring, {closed: !prof, weight: lw * 1.4, color: '#4f3350'});
  }
  // The moustache goes on top of the bruises, so a wash never veils its line (fix round 5).
  if (w.moustache) {
    const my = cy + 0.38 * hh;
    if (!prof) for (const sd of [-1, 1]) inkLine(p, s + 70 + sd, [[cx + sd * 0.04 * hh, my], [cx + sd * 0.2 * hh, my + 0.02 * hh], [cx + sd * 0.32 * hh, my - 0.04 * hh], [cx + sd * 0.36 * hh, my - 0.12 * hh]], {closed: false, weight: lw * 2.2, color: '#3a2618', curve: 0.6});
    else inkLine(p, s + 70, [[cx + face * 0.62 * hh, my], [cx + face * 0.48 * hh, my + 0.01 * hh], [cx + face * 0.4 * hh, my - 0.1 * hh]], {closed: false, weight: lw * 2.2, color: '#3a2618', curve: 0.6});
  }
};
