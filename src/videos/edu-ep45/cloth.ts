import * as THREE from 'three';
import type {StageShape, V3} from '../../kit/cards/sets/types';

/**
 * EDU-EP45 SP5 cloth art and geometry (pha khao ma, red and white gingham). Every state is frame-pure; every texture is a constant so the loader list never changes.
 */
const RED = '#c9302c', TINT = '#dd8079', WHITE = '#f6f0e2', INK = '#18161e', BAND = '#7a1f24';
const svgUrl = (w: number, h: number, body: string, vb = `0 0 ${w} ${h}`) => `data:image/svg+xml;charset=utf-8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${vb}">${body}</svg>`)}`;
/** Gingham over [x0, x1] x [y0, y1] with square q (same phase everywhere: squares start at multiples of 2q from x0, y0). */
/** FX3: the unlit planes (lap, drape) are drawn in the colours the lit tied cloth shows under the lane light (measured on CK: 1.14, 1.12, 1.08 x the paint). */
const LIT = {red: '#e5362f', tint: '#fc8f83', white: '#fffcf2'};
const gingham = (x0: number, x1: number, y0: number, y1: number, q: number, lit = false) => {
  const [W0, T0, R0] = lit ? [LIT.white, LIT.tint, LIT.red] : [WHITE, TINT, RED];
  const out = [`<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${W0}"/>`];
  for (let x = x0; x < x1; x += 2 * q) out.push(`<rect x="${x}" y="${y0}" width="${q}" height="${y1 - y0}" fill="${T0}"/>`);
  for (let y = y0; y < y1; y += 2 * q) out.push(`<rect x="${x0}" y="${y}" width="${x1 - x0}" height="${q}" fill="${T0}"/>`);
  for (let x = x0; x < x1; x += 2 * q) for (let y = y0; y < y1; y += 2 * q) out.push(`<rect x="${x}" y="${y}" width="${q}" height="${q}" fill="${R0}"/>`);
  return out.join('');
};

// ---- (c) airborne, A: a chain of 12 planes -------------------------------------------------------------------------------
export const STRIPS = 12, CLOTH_W = 1.8, CLOTH_H = 0.8, STRIP_W = CLOTH_W / STRIPS;
// 800 px per metre: a strip is 120 x 640 px, squares 60 px (7.5 cm) along and 64 px (8 cm) across
/** FX4: the outer 45 mm of an end strip is a fringe (tassels, transparent between), inside it a hem line and two dark red stripe bands; the squares keep their phase. */
const stripTex = (end: -1 | 0 | 1) => {
  const w = end ? 36 : 0, x0 = end < 0 ? w : 0, x1 = end > 0 ? 120 - w : 120, at = (d: number, ww: number) => (end < 0 ? d : 120 - d - ww);
  const body = `<clipPath id="b"><rect x="${x0}" y="0" width="${x1 - x0}" height="640"/></clipPath><g clip-path="url(#b)"><g transform="scale(1 ${64 / 60})">${gingham(0, 120, 0, 600, 60)}</g>`
    + (end ? `<rect x="${at(44, 14)}" y="0" width="14" height="640" fill="${BAND}"/><rect x="${at(66, 14)}" y="0" width="14" height="640" fill="${BAND}"/>` : '') + '</g>'
    + `<rect x="${x0}" y="0" width="${x1 - x0}" height="15" fill="${INK}"/><rect x="${x0}" y="625" width="${x1 - x0}" height="15" fill="${INK}"/>`;
  const fringe = end ? Array.from({length: 16}, (_, i) => `<rect x="${at(i % 2 ? 4 : 0, 36)}" y="${i * 40 + 5}" width="36" height="28" rx="8" fill="${i % 2 ? RED : WHITE}" stroke="${INK}" stroke-width="6"/>`).join('') + `<rect x="${at(32, 8)}" y="0" width="8" height="640" fill="${INK}"/>` : '';
  return svgUrl(120, 640, fringe + body);
};
const TEX = {first: stripTex(-1), mid: stripTex(0), last: stripTex(1)};
export type ClothPose = {c: V3; yaw: number; tilt: number; amp: number; waves: number; speed: number; phase: number; droop: number};
/** SH01 / SH25: centred on (-0.3, 3.0, 0), long axis across the lane (z), face up toward the lens at +x. */
export const CLOTH_FLY: ClothPose = {c: [-0.3, 3.0, 0], yaw: 0, tilt: 0.62, amp: 0.2, waves: 1.15, speed: 0.105, phase: 0.4, droop: 0.12};
/** The bend angle of the chain at strip i (smooth, so neighbours differ by a small step and the polyline never crosses itself). */
const bend = (p: ClothPose, i: number, f: number) => {
  const u = (i + 0.5) / STRIPS, k = 2 * Math.PI * p.waves, a = Math.atan(p.amp * k * Math.cos(k * u - p.speed * f + p.phase) / CLOTH_W);
  return a + p.droop * (1 - 2 * u) * 2;
};
/** The 13 chain points in the plane of the long axis (s) and the wave normal (n), centred. */
export const clothChain = (p: ClothPose, f: number): [number, number][] => {
  const pts: [number, number][] = [[0, 0]];
  for (let i = 0; i < STRIPS; i++) { const a = bend(p, i, f), [s, n] = pts[i]; pts.push([s + STRIP_W * Math.cos(a), n + STRIP_W * Math.sin(a)]); }
  const ms = pts.reduce((t, q) => t + q[0], 0) / pts.length, mn = pts.reduce((t, q) => t + q[1], 0) / pts.length;
  return pts.map(([s, n]) => [s - ms, n - mn]);
};
/**
 * The cloth as 12 rectangles of a cylinder surface: the short axis w is the same for every strip, so neighbours share a
 * whole edge and no gap can open. u0 = long axis (along -z for a lens at +x: screen left to right), w = up, leaned back by `tilt`.
 */
export const clothStrips = (f: number, p: ClothPose = CLOTH_FLY): StageShape[] => {
  const q = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), p.yaw);
  const u0 = new THREE.Vector3(0, 0, -1).applyQuaternion(q), w = new THREE.Vector3(-Math.sin(p.tilt), Math.cos(p.tilt), 0).applyQuaternion(q), n0 = new THREE.Vector3().crossVectors(u0, w);
  const pts = clothChain(p, f).map(([s, n]) => new THREE.Vector3(...p.c).addScaledVector(u0, s).addScaledVector(n0, n));
  return Array.from({length: STRIPS}, (_, i): StageShape => {
    const a = pts[i], b = pts[i + 1], u = b.clone().sub(a).normalize(), nn = new THREE.Vector3().crossVectors(u, w);
    const e = new THREE.Euler().setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, w, nn)), m = a.clone().add(b).multiplyScalar(0.5);
    const face = bend(p, i, f), k = 0.9 + 0.1 * Math.cos(face * 1.6 - 0.6), c = Math.round(255 * Math.min(1, k)).toString(16).padStart(2, '0');
    return {name: `cloth-${i}`, kind: 'plane', pos: [m.x, m.y, m.z], size: [STRIP_W + 0.003, CLOTH_H], rot: [e.x, e.y, e.z], color: `#${c}${c}${c}`, tex: i === 0 ? TEX.first : i === STRIPS - 1 ? TEX.last : TEX.mid, side: 'double', emissive: true, castShadow: false, ...(i === 0 || i === STRIPS - 1 ? {opacity: 0.999} : {})}; // 0.999 turns alpha on for the fringe
  });
};

// ---- (c) B: a three-frame stepped plane ----------------------------------------------------------------------------------
const stepTex = (k: number) => {
  const W = 1440, H = 900, top = (x: number) => 120 + 46 * Math.sin(x / 190 + k * 2.1), n = 48, xs = Array.from({length: n + 1}, (_, i) => 40 + ((W - 80) * i) / n);
  const d = `M${xs.map((x) => `${x.toFixed(1)} ${top(x).toFixed(1)}`).join('L')}L${[...xs].reverse().map((x) => `${x.toFixed(1)} ${(top(x) + 620).toFixed(1)}`).join('L')}Z`;
  const slices = xs.slice(0, -1).map((x, i) => { const w = xs[i + 1] - x; return `<g transform="translate(0 ${(top(x + w / 2) - 120).toFixed(1)})" clip-path="url(#s${i})">${''}<use href="#g"/></g>`; }).join('');
  const defs = `<defs><clipPath id="o"><path d="${d}"/></clipPath><g id="g">${gingham(40, W - 40, 100, 780, 60)}</g>${xs.slice(0, -1).map((x, i) => `<clipPath id="s${i}"><rect x="${x.toFixed(1)}" y="-200" width="${(xs[i + 1] - x + 0.6).toFixed(1)}" height="1400"/></clipPath>`).join('')}</defs>`;
  return svgUrl(W, H, `${defs}<g clip-path="url(#o)">${slices}</g><path d="${d}" fill="none" stroke="${INK}" stroke-width="18" stroke-linejoin="round"/>`);
};
export const STEP_TEX = [0, 1, 2].map(stepTex);

// ---- (b) slip and open on the lap (FX3, VD45-16/17): three unlit planes 0.9 x 0.75 m (1000 px/m), base on the floor, axis on Choet's, card plane + 2 cm -----
const L = (x: number, y: number) => `${(450 + x * 1000).toFixed(0)} ${(750 - y * 1000).toFixed(0)}`;
/** The half waist both open states hang from (m): the side of the seated `choet-market` wrap (hip +-0.135, top 0.266, hem 0.086). */
export const LAP = {waist: [0.135, 0.258], hip: [0.135, 0.266], hem: [0.135, 0.086], tip: [0.41, 0.012]} as const;
const Q = 76; // one check square (px = mm)
const checked = (id: string, d: string, turn: number, cx: number) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})"><g transform="rotate(${turn} ${cx} 620)">${gingham(cx - 10 * Q - Q / 2, cx + 10 * Q, 620 - 10 * Q, 620 + 8 * Q, Q, true)}</g></g><path d="${d}" fill="none" stroke="${INK}" stroke-width="12" stroke-linejoin="round"/>`;
const stroke = (d: string, w = 7) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/** P0: the tied outline with the knot slack and its tails drooping. */
const lap0 = () => {
  const d = `M${L(-0.135, 0.266)}L${L(0.135, 0.266)}Q${L(0.142, 0.18)} ${L(0.135, 0.086)}Q${L(0, 0.066)} ${L(-0.135, 0.086)}Q${L(-0.142, 0.18)} ${L(-0.135, 0.266)}Z`;
  const tail = ([-1, 1] as const).map((s) => { const t = `M${L(0.004 * s, 0.2)}L${L(s * 0.036, 0.205)}Q${L(s * 0.06, 0.13)} ${L(s * 0.075, 0.048)}L${L(s * 0.022, 0.036)}Z`; return checked(`t${s}`, t, s * 10, 450 + s * 48 + Q / 2); }).join('');
  const loops = ([-1, 1] as const).map((s) => `<path d="M${L(0, 0.205)}Q${L(s * 0.05, 0.25)} ${L(s * 0.085, 0.2)}Q${L(s * 0.07, 0.15)} ${L(0, 0.198)}Z" fill="${LIT.red}" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`).join('');
  return svgUrl(900, 750, checked('p0', d, 0, 450) + tail + loops);
};
/** P1 (opened to 0.58 m) and P2 (the open sheet, 0.82 m): two halves that meet under a V notch in front of the zip. */
const lapOpen = (k: 1 | 2, hands = false) => {
  const [wx, wy] = LAP.waist, v = k === 1 ? 0.036 : 0.066, vb = k === 1 ? 0.12 : 0.075;
  const half = (s: 1 | -1) => {
    const p = (x: number, y: number) => L(s * x, y);
    return k === 1
      ? `M${p(v, 0.252)}L${p(wx, wy)}Q${p(0.2, 0.255)} ${p(0.232, 0.222)}L${p(0.29, 0.1)}Q${p(0.24, 0.075)} ${p(0.2, 0.086)}Q${p(0.14, 0.04)} ${p(0.08, 0.045)}Q${p(0.03, 0.02)} ${p(0, 0.03)}L${p(0, vb)}Z`
      : `M${p(v, 0.246)}L${p(wx, wy)}Q${p(0.2, 0.262)} ${p(0.245, 0.23)}Q${p(0.3, 0.14)} ${p(0.41, 0.012)}Q${p(0.35, 0.06)} ${p(0.312, 0.085)}Q${p(0.26, 0.1)} ${p(0.205, 0.082)}Q${p(0.16, 0.03)} ${p(0.115, 0.034)}Q${p(0.06, 0.044)} ${p(0.03, 0.02)}Q${p(0.012, 0.012)} ${p(0, 0.016)}L${p(0, vb)}Z`;
  };
  const fold = (s: 1 | -1) => stroke(k === 1 ? `M${L(s * 0.15, 0.232)}Q${L(s * 0.2, 0.18)} ${L(s * 0.21, 0.11)}` : `M${L(s * 0.16, 0.23)}Q${L(s * 0.225, 0.19)} ${L(s * 0.262, 0.115)}`);
  return svgUrl(900, 750, ([-1, 1] as const).map((s) => checked(`h${s}`, half(s), s * 12, 450) + fold(s) + (hands ? `<circle cx="${450 + s * 215.3}" cy="${750 - 236}" r="48" fill="${INK}"/>` : '')).join(''));
};
/** 3 = P2 with Choet's two `stand` hands (kit anchors, 0.215 m off the axis, 0.236 m up) resting on the cloth. */
export const LAP_TEX = [lap0(), lapOpen(1), lapOpen(2), lapOpen(2, true)];
/** Tone of the unlit planes against the lit tied cloth (measured in the LANE light, see build-notes). */
export const LAP_TINT: V3 = [1, 1, 1];
export const LAP_SIZE: [number, number] = [0.9, 0.75];

// ---- (d) draped on Da's head (FX5): an unlit follow prop 0.8 x 0.8 m (1000 px/m), centred on the head disc, fitted over `perm-short`; profile facing screen right -----
/** Her disc is 328 mm; the curls reach 366, the drape 378 (1.152 x). The face side stays open: the eyes sit at x +60..+235, y -45..+30 in profile. */
const drape = (view: 'right' | 'front') => {
  const c = 400, R = 372, P = (x: number, y: number) => `${c + x} ${c + y}`;
  const shell = view === 'right'
    ? `M${P(246, -196)}Q${P(226, -290)} ${P(160, -336)}A${R} ${R} 0 0 0 ${P(-R, 20)}Q${P(-R - 2, 190)} ${P(-338, 372)}Q${P(-270, 340)} ${P(-214, 376)}Q${P(-160, 344)} ${P(-96, 372)}Q${P(-40, 250)} ${P(-30, 120)}Q${P(-34, -20)} ${P(30, -96)}Q${P(120, -158)} ${P(246, -196)}Z`
    : `M${P(-R + 30, 368)}Q${P(-R, 160)} ${P(-R, 0)}A${R} ${R} 0 0 1 ${P(R, 0)}Q${P(R, 160)} ${P(R - 30, 368)}Q${P(290, 336)} ${P(208, 372)}Q${P(262, 60)} ${P(206, -96)}Q${P(0, -196)} ${P(-206, -96)}Q${P(-262, 60)} ${P(-208, 372)}Q${P(-290, 336)} ${P(-R + 30, 368)}Z`;
  const folds = view === 'right' ? stroke(`M${P(-40, -R + 20)}Q${P(-190, -200)} ${P(-214, 40)}Q${P(-220, 160)} ${P(-206, 300)}`) + stroke(`M${P(120, -300)}Q${P(-60, -180)} ${P(-104, 60)}Q${P(-112, 180)} ${P(-120, 260)}`)
    : stroke(`M${P(-120, -320)}Q${P(-280, -160)} ${P(-296, 280)}`) + stroke(`M${P(120, -320)}Q${P(280, -160)} ${P(296, 280)}`);
  return svgUrl(800, 800, `<clipPath id="d"><path d="${shell}"/></clipPath><g clip-path="url(#d)"><g transform="rotate(-8 400 400)">${gingham(-160, 960, -160, 960, 76, true)}</g></g>${folds}<path d="${shell}" fill="none" stroke="${INK}" stroke-width="14" stroke-linejoin="round"/>`);
};
export const DRAPE_TEX = {right: drape('right'), front: drape('front')};

// ---- (e) profile states for the SIDE shots (EDU-EP45 pass B, SH19/SH21/SH24): unlit follow props at the card scale (640 px/m) ------------------------
const clothShape = (w: number, h: number, d: string, folds: string[], q = 40) =>
  svgUrl(w, h, `<clipPath id="c"><path d="${d}"/></clipPath><g clip-path="url(#c)"><g transform="rotate(-10 ${w / 2} ${h / 2})">${gingham(-w, 2 * w, -h, 2 * h, q, true)}</g></g>${folds.map((f) => stroke(f, 6)).join('')}<path d="${d}" fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round"/>`);
/**
 * P2 seen in profile (facing screen right) on the `floor` legs: 0.4 x 0.3 m (256 x 192 px), centred 0.094 m ahead of the card axis and 0.172 m up, i.e.
 * texture (X, Y) = card px (cx - 68 + X, 1074 + Y): it lies from the waist over the thigh and the raised knee (card px about cx + 100, 1128) and hangs
 * in front of the shin, hem zigzag; the zip side stays open behind it.
 */
export const LAP_SIDE = {tex: clothShape(256, 192, 'M40 120 L92 98 L162 44 Q190 40 200 68 L214 150 Q198 162 184 152 Q170 166 154 152 L138 146 Q112 172 72 170 Q48 176 34 166 Z', ['M150 60 Q176 90 182 140', 'M110 92 Q122 128 118 158']), size: [0.4, 0.3] as [number, number], rel: [0.094, 0.022, 0.02] as V3};
/**
 * SH24 the cloth over both `scoop` forearms in profile. R3 (D45-W5-21, FX15): 0.40 m along the forearms x 0.45 m (256 x 288 px; pass B 0.26 x 0.3 m). The forearm
 * line is texture Y 60 under a rounded top fold that runs from the belly (X 70) to just behind the far mitten (X 254); behind the elbows it droops onto the
 * lap, and the extra length hangs below the forearms toward the shins as two loose layers with a wavy hem at Y 236-252 (just above the floor); no grip
 * (CD08 N/A, VD45-08). Texture X 0 = card px cx - 98, Y 0 = card px 1010 (`CARRY_REL` in shots.ts).
 */
export const CARRY_SIDE = {tex: clothShape(256, 288, 'M70 64 Q72 40 100 40 L230 38 Q254 40 254 66 L250 236 Q238 252 222 240 Q206 254 190 240 Q174 254 158 240 Q142 254 126 240 Q110 254 94 240 Q78 254 62 240 Q46 252 32 240 Q14 250 8 236 Q6 170 30 120 Q50 84 70 64 Z', ['M110 50 Q118 150 112 238', 'M176 48 Q186 150 180 238', 'M60 96 Q40 160 44 234']), size: [0.4, 0.45] as [number, number]};
