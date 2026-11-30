// Hand size check (KIT-HAND-SIZE, 24 Nov 2026): measures a cast's hands on the model and compares them with the arm they join.
// Hand dimensions come from the macro skeleton (`macroSkeleton` on a flat hand: FSPEC finger bases and widths, the PALM outline), the mitten
// from `openHandParts`, the arm from `PLAIN_ARM`, `armBones` and `H` in cast.ts. Used by scripts/hand-size.mjs and tests/hand-size.test.ts.
// Pure functions, no Remotion or Three import.
import {armBones, H, PLAIN_ARM, type CastDef} from './cast';
import {openHandParts} from './draw';
import {macroSkeleton, type HandMacro} from './hands';
import {MID_HAND_SIZE} from './mid-hands';

type V3 = [number, number, number];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const flat = {mcp: 0, pip: 0, dip: 0};

/** A flat five-finger hand of macro size `size` (1 = BOY hand), metres: wrist to middle fingertip, knuckle row, palm with the thenar, own wrist. */
export const handDims = (size: number) => {
  const h: HandMacro = {side: 1, base: 0, size, unit: 0.01, wrist: [0, 0, 0], yaw: 0, pitch: 0, roll: 0,
    fingers: {index: flat, middle: flat, ring: flat, little: flat}, thumb: {cmc: 0, cmcAbd: 0, mcp: 0, ip: 0}};
  const sk = macroSkeleton(h), lat = (q: V3) => dot(sub(q, sk.wrist), sk.toThumb);
  const mcp = (id: 'index' | 'little') => sk.fingers[id].joints[0], r = (id: 'index' | 'little') => sk.fingers[id].radii[0];
  const palm = sk.palm.map(lat);
  return {
    length: dot(sub(sk.fingers.middle.joints[3], sk.wrist), sk.forward),
    knuckle: lat(mcp('index')) + r('index') - (lat(mcp('little')) - r('little')),
    thenar: Math.max(...palm) - Math.min(...palm),
    wrist: Math.abs(palm[0] - palm[palm.length - 1]),
  };
};

/** The rig's open mitten (`Arm.open`, `handScale` 1), metres: length along the hand and width across with the thumb. Body metres, like the arm. */
export const mittenDims = () => {
  const {palm} = openHandParts([0, 0], 0, 1, 1), xs = palm.map((q) => q[0]), ys = palm.map((q) => q[1]);
  return {length: Math.max(...xs) - Math.min(...xs), across: Math.max(...ys) - Math.min(...ys)};
};

/**
 * Bands for a close-shot five-finger hand on the plain arm (adults; children are measured, not asserted, until their size is picked).
 * `thenarFore` is set from the measured adult value at `MID_HAND_SIZE` 1.1 (1.28, the same for every adult: they share the arm) with a small margin.
 */
export const HAND_SIZE_BANDS = {knuckleWrist: [1.2, 1.6], thenarFore: [0, 1.35], lengthBone: [0.55, 0.85], lengthHead: [0, 0.55], lengthMitten: [0, 1.3]} as const;
export type HandRatioId = keyof typeof HAND_SIZE_BANDS;

export type HandSizeRow = {
  path: 'close' | 'mitten'; size: number; k: number; child: boolean;
  hand: {length: number; knuckle: number; thenar: number}; arm: {wrist: number; foreWidest: number; bone: number; head: number; mitten: number};
  ratios: Record<HandRatioId, number>; pass: Record<HandRatioId, boolean>; ok: boolean;
};

/**
 * One cast's hand on one path. `close`: the five-finger hand at absolute macro size `size` (default `MID_HAND_SIZE` x `armScale`, as `placeMidHand`) on the
 * plain arm (`foreScale` narrows the forearm, `FigPose.foreScale`). `mitten`: the rig's open mitten on the same arm (style scale, not banded).
 */
export const measureHand = (def: CastDef, path: HandSizeRow['path'], o: {size?: number; foreScale?: number} = {}): HandSizeRow => {
  const k = def.height / 1.75, size = o.size ?? MID_HAND_SIZE * (def.armScale ?? 1), fs = o.foreScale ?? (path === 'close' ? def.armScale ?? 1 : 1), m = mittenDims();
  const d = path === 'close' ? handDims(size) : {length: m.length, knuckle: m.across, thenar: m.across};
  const arm = {wrist: PLAIN_ARM.wrist * fs, foreWidest: PLAIN_ARM.foreElbow * fs, bone: armBones(def)[1] /* the forearm the close-shot arm draws (user, 30 Nov 2026; was BONE x armScale) */, head: H * (def.headScale ?? 1), mitten: m.length};
  const ratios: Record<HandRatioId, number> = {
    knuckleWrist: d.knuckle / arm.wrist, thenarFore: d.thenar / arm.foreWidest, lengthBone: d.length / arm.bone,
    lengthHead: d.length / arm.head, lengthMitten: d.length / arm.mitten,
  };
  const pass = Object.fromEntries((Object.keys(HAND_SIZE_BANDS) as HandRatioId[]).map((id) => [id, ratios[id] >= HAND_SIZE_BANDS[id][0] - 1e-9 && ratios[id] <= HAND_SIZE_BANDS[id][1] + 1e-9])) as Record<HandRatioId, boolean>;
  return {path, size, k, child: def.armScale !== undefined, hand: {length: d.length, knuckle: d.knuckle, thenar: d.thenar}, arm, ratios, pass, ok: Object.values(pass).every(Boolean)};
};

/** Absolute macro size (height scale included) whose knuckle row is `target` x the plain wrist (x `foreScale`); child candidate b. */
export const sizeForKnuckleWrist = (target: number, foreScale = 1) => (target * PLAIN_ARM.wrist * foreScale) / handDims(1).knuckle;
