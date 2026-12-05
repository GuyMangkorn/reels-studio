import {mittenThumbSide} from '../kit/hand-gestures';
import type {Painter} from '../kit/painter';
import type {V3} from '../kit/space';
import type {Item} from '../kit/world';
import type {YCam} from '../kit/ycam';
import {camPoint} from '../kit/ycam';
import {add, BANK_DEF, figItem, GIRL, halo, KID, LUNG, SCHOOLGIRL, type ArmW, type FigSpec, type Legs} from './figs67';
import {paintShoe, type Shoe, shoeBend} from './macro';
import {bankRightShoe, MACRO_CAM} from './looks';
import {GIRL_AT, nlY, paintEscSet, POST_LUNG, rider, type EscOpts} from './set';
import {camAt, groundAt, PLATE_SET, rideState, scrub, type CamMark} from './plate';
import {FOOT_BACK, TAN30} from './set';

// EDU-EP67-SHORT W5.2 cast items and the macro family (Boss, 5 Dec 2026). Shot files pick these by ID and set where, when and how.
// BANK `man-spiky + new: student-backpack + new: jeans-cuffed`; brush-rub (D6): left heel x 0.10 carries the weight, right heel x 0.412 (D3)
// with the sole flat and the outer heel in the bristle tips, pelvis x 0.20, right knee 0.04 m out; scrub along z, period 15 f.

/** D6 brush-rub legs for Bank: `sc` = scrub offset (m) of the right foot along z. */
export const rubLegs = (sc: number, shoe: Legs['shoe'] = 'sneaker'): Legs => ({r: {x: 0.412, dz: sc, toe: -0.12}, l: {x: 0.1}, shoe, kneeOut: {r: 0.04}});
/** Standing legs at feet x (world), toes straight. */
export const standLegs = (xr: number, xl: number, shoe: Legs['shoe'], o: Partial<Legs> = {}): Legs => ({r: {x: xr}, l: {x: xl}, shoe, ...o});

const STRAP = (at: V3, fz: 1 | -1): {hand: V3; elbow: V3} => ({hand: add(at, [0.1 * -fz, 1.13, 0.1 * fz]), elbow: add(at, [0.21 * -fz, 0.97, 0.02 * fz])});
/** Bank's RIGHT fist on the strap at the chest (hand line: mitten fist, shows back, knuckles up). */
export const strapArm = (at: V3, fz: 1 | -1 = -1): ArmW => { const s = STRAP(at, fz); return {to: s.hand, via: s.elbow, fist: mittenThumbSide('right', 'back')}; };

export type BankOpts = Partial<Omit<FigSpec, 'id' | 'who' | 'def' | 'at' | 'facing' | 'seed'>> & {facing?: [number, number]};
/** BANK at ground point `at` (pelvis), facing up the escalator by default, backpack on, episode legs. */
export const bank = (id: string, at: V3, o: BankOpts): Item => figItem({id, who: 'bank', def: BANK_DEF, at, facing: o.facing ?? [0, -1], seed: 6701, backpack: true, face: 'smug', ...o});
export const lung = (id: string, o: Partial<FigSpec> = {}): Item => figItem({id, who: 'lung', def: LUNG, at: POST_LUNG, facing: [0, 1], pose: 'P44', face: 'tired', seed: 6702, ...o});
export const girl = (id: string, o: Partial<FigSpec> = {}): Item => figItem({id, who: 'girl', def: GIRL, at: GIRL_AT, facing: [-1, 0], pose: 'P10', face: 'neutral', seed: 6703, phone: true, ...o});
export const schoolgirl = (id: string, o: Partial<FigSpec> = {}): Item => figItem({id, who: 'schoolgirl', def: SCHOOLGIRL, at: GIRL_AT, facing: [0, 1], pose: 'P01', face: 'happy', seed: 6704, ...o});
/** THE KID, child brush-rub (D6 scaled): left heel x 0.12, right foot x 0.40 (outer flip-flop edge at the bristle tips x 0.446, 5.6 cm from the gap). */
export const kidRubLegs = (sc: number): Legs => ({r: {x: 0.4, dz: sc, toe: -0.1}, l: {x: 0.12}, shoe: 'flip', cuff: false, kneeOut: {r: 0.03}});
export const kid = (id: string, at: V3, o: Partial<FigSpec>): Item => figItem({id, who: 'kid', def: KID, at, facing: [0, -1], pose: 'P01', face: 'smug', seed: 6705, ...o});

/** Sun halo behind a figure's head (ENV-GLOW stand-in) as an item drawn just before it. */
export const haloItem = (at: V3, h: number, r: number, seed: number): Item => ({at, bias: 0.05, draw: (p: Painter, c: YCam) => { const q = camPoint(c, add(at, [0, h, 0])); if (q) halo(p, q, r, seed); }});

// ------------------------------------------------------------------------------------------------------------------- macro family
/** CAM-MACRO as written (`pos (0.14, 0.669, -1.75), yaw 36.9, pitch -26.6, f 900, hy 760`) at s_ref 1.00. */
export const MACRO_MARK: CamMark = [0.14, 0.75 - FOOT_BACK * TAN30, -1.75, 36.9, -26.6, 900, 760];
/** The macro camera for a rider at s (rides: the mark moved along the incline by s - 1.00), pushed `push` m along the view. */
export const macroCam = (s: number, push: number): YCam => camAt(MACRO_MARK, MACRO_MARK, 0, {push, ride: s - 1.0});
/** The B01-SH01 macro plate for Bank's right shoe at s; at s 1.00, push 0 and no scrub it is LF67-MACRO exactly. */
export const paintMacro = (p: Painter, c: YCam, s: number, right: Shoe, o: {extra?: Item[]; set?: Partial<EscOpts>} = {}) => {
  const r = rider(s, 0.08), left: Shoe = {kind: right.kind, heel: [0.08, r[1], r[2] + FOOT_BACK + 0.04], yaw: -0.08};
  paintEscSet(p, c, {...rideState(s), cleat: 0.012, rightOnly: true, sMin: s - 0.8, sMax: s + 2.2, brushFine: 0.006, bend: shoeBend(right), ...o.set,
    items: [{at: [left.heel[0], left.heel[1], left.heel[2] - 0.14], draw: (q) => paintShoe(q, c, left, {seed: 67460, cuff: true, near: 0.3})}, {at: [0.4, r[1], r[2]], draw: (q) => paintShoe(q, c, right, {seed: 67400, cuff: true})}, ...(o.extra ?? [])]});
};
export {bankRightShoe, MACRO_CAM, groundAt, nlY, PLATE_SET, scrub};
