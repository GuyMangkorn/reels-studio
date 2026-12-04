import type {CamSpec} from '../../photo/kit/camera';
import {DIGV, placeDig, ramp, SIDE, TQL_S, tqlToStage} from './hard-rig';
import {gutTapePoly, type Pt} from './hard-tapes';

/** Pure data of the NAT-EP02 hard batch (no React, no fonts), so tests can import it: shot cameras, tape geometry, pile, dig measurements. */
/** Shot cameras (one source for the shots and the eye-clearance test). */
export const CAMS: Record<string, CamSpec> = {
  'B00-SH01': {about: [540, 900], scale: {from: 1, to: 1.05, f0: 0, f1: 84}, punches: [{at: 54, p: 0.12, about: [540, 900]}]},
  'B01-SH03': {about: [540, 900], scale: {from: 1, to: 1.04, f0: 0, f1: 93}, punches: [{at: 63, p: 0.12, about: [540, 900]}]},
  'B01-SH04': {about: [540, 1000], scale: {from: 1, to: 1.05, f0: 0, f1: 124, ease: 'easeInOutSine'}, punches: [{at: 108, p: 0.12, about: [540, 1000]}]},
  'B02-SH01': {about: [540, 1300], scale: {from: 1, to: 1.05, f0: 0, f1: 93}, punches: [{at: 57, p: 0.12, about: [530, 1306]}]},
  'B03-SH01': {about: [400, 1100], scale: {from: 1, to: 1.04, f0: 0, f1: 80}},
  'B03-SH02': {about: [540, 1100], scale: {from: 0.8, to: 0.84, f0: 0, f1: 91}, punches: [{at: 59, p: 0.12, about: [540, 1100]}]},
  'B04-SH01': {about: [540, 1000], scale: {from: 1, to: 1.04, f0: 0, f1: 84}},
  'B05-SH01': {about: [540, 1000], scale: {from: 1, to: 1.06, f0: 0, f1: 141}, punches: [{at: 76, p: 0.12, about: [540, 1000]}]},
  'B06-SH01': {about: [540, 900], scale: {from: 1, to: 1.03, f0: 0, f1: 22}},
  'B06-SH02': {about: [400, 1100], scale: {from: 1, to: 1.05, f0: 0, f1: 72}, punches: [{at: 46, p: 0.12, about: [470, 1300]}]},
  'B06-SH03': {about: [500, 1250], scale: {from: 1, to: 1.05, f0: 0, f1: 101}, punches: [{at: 61, p: 0.12, about: [560, 1350]}]},
  'B06-SH04': {about: [540, 950], scale: {from: 1, to: 1.05, f0: 0, f1: 86}},
  'B06-SH05': {about: [540, 900], scale: [{from: 1, to: 1.18, f0: 0, f1: 96, ease: 'easeInOutSine'}, {from: 1.18, to: 1.21, f0: 96, f1: 128}], punches: [{at: 79, p: 0.12, about: [540, 900]}]},
};

/**
 * Yellow body tape on the 3q-L cutout (PNG px). Both ends sit on the silhouette (left edge at row 1040 = x 255, right edge at row 1095 = x 1965); the line
 * stays under the mouth (mouth anchor y 854). D1 = the segment length = the on-screen "1 m" (measured in stage px: |ab| x TQL_S).
 */
export const TAPE_A: Pt = {x: 255, y: 1040}, TAPE_B: Pt = {x: 1965, y: 1095};
export const D1_PNG = Math.hypot(TAPE_B.x - TAPE_A.x, TAPE_B.y - TAPE_A.y);
export const D1_STAGE = D1_PNG * TQL_S;
/** Belly exit point of the pink tape (stage px at camera 1): the belly line between the legs on the cutout, PNG (1266, 1445). */
export const BELLY_EXIT = tqlToStage({x: 1266, y: 1445});
export const GUT_POLY = gutTapePoly(7, {x0: BELLY_EXIT.x, y0: BELLY_EXIT.y});

const PILE_W = [68, 76, 84], PILE_IDS = ['scat-cube-a', 'scat-cube-b', 'scat-cube-c'];
/** Pile pop k (0..17): composition frame g = 359 + 3k, shot-local 57 + 3k; positions seeded by k (sheet formulas). */
export const pileCube = (k: number) => ({k, at: 57 + 3 * k, id: PILE_IDS[k % 3], w: PILE_W[k % 3], x: 540 + 270 * Math.sin(2.4 * k), floorY: 1572 + 9 * (k % 5) - 12 * Math.floor(k / 9)});

/**
 * B06-SH03 `wombat-dig` side-L (swap of the side-L fallback). s 0.33 keeps the body length of the old shot (PNG body x 62-1985, 676 px on stage);
 * the near eye sits at stage (260, 1339) so the floor (lowest forepaw, ground_y 1139) stays at y 1480. Measured on the cutout: leading-paw contact PNG (200, 1122),
 * pouch point on the belly line PNG (1250, 905), hind-feet pivot PNG (1750, 1139).
 */
export const DIG = {s: 0.33, eye: [260, 1480 - (1139 - 712) * 0.33] as const, paw: {x: 200, y: 1122}, pouch: {x: 1250, y: 905}, pivot: {x: 1750, y: 1139}};
/** Scrape: nose-down dip of the whole image about the hind feet, 0 to -0.7 deg (about 6 px at the paws), one cycle per 9 f = 3 dirt particles, deepest at each burst start (l30 + 9k); still before l24. */
export const digRot = (l: number) => -0.35 * ramp(l, 24, 30) * (1 + Math.cos((2 * Math.PI * (l - 30)) / 9));
export const digPawStage = (l = 0) => {
  const p = placeDig(DIG.s, DIG.eye[0], DIG.eye[1]);
  const x0 = p.x - (DIGV.w / 2) * DIG.s + DIG.paw.x * DIG.s, y0 = p.floorY - DIGV.ground_y * DIG.s + DIG.paw.y * DIG.s;
  const th = (digRot(l) * Math.PI) / 180, dx = x0 - (p.x - (DIGV.w / 2) * DIG.s + DIG.pivot.x * DIG.s), dy = y0 - (p.floorY - DIGV.ground_y * DIG.s + DIG.pivot.y * DIG.s);
  const px = x0 - dx, py = y0 - dy;
  return {x: px + dx * Math.cos(th) - dy * Math.sin(th), y: py + dx * Math.sin(th) + dy * Math.cos(th)};
};
/** The belly arrow in the 3q-L PNG space (front legs -> hind legs along the belly line); p0/c/p1 measured on the cutout. */
export const TQL_ARROW = {p0: {x: 700, y: 1400}, c: {x: 1300, y: 1560}, p1: {x: 1650, y: 1400}};
