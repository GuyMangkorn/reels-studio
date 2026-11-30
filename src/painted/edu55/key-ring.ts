import type {Prop3D} from '../kit/hand3d';
import {add3, scale3, type V3} from '../kit/space';
import {camPoint, type YCam} from '../kit/ycam';
import type {Pt} from '../kit/painter';

// EDU-EP55-SHORT `new: key ring` (Boss W5.2 P1, 30 Nov 2026; dependency D2, LF55-09): Bank's big ring of 13 identical keys for the five-finger
// `Hands3D` shots (B01-SH05, B01-SH06; P2: B04-SH03). Built from the kit `key` prop (`hand-props3d.ts`, blade on local +y from the bow at the
// origin) at 1.35x, so no kit change: each key is one `Prop3D` whose frame basis carries the scale. The wire ring itself is a crisp vector loop
// (`ringLoop`) the shot lays under the 3D layer. Pure function of its inputs (swing angle from the shot clock). Promote to the kit `PROPS` on a
// second episode (KIT-P01).

export const RING_KEYS = 13;
export const RING_SCALE = 1.35;
/** Wire ring radius, m. */
export const RING_R = 0.024;
const BOW_R = 0.013;
const norm = (v: V3): V3 => { const l = Math.hypot(v[0], v[1], v[2]) || 1; return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];

export type KeyRing = {props: Prop3D[]; /** ring wire points (world) */ loop: V3[]; /** key tips (world) */ tips: V3[]; centre: V3};

/**
 * The ring hanging in the plane facing `normal` (unit-ish, toward the lens), keys fanned over its lower half. `swing` turns the whole bunch
 * about the ring centre (radians, + toward the ring's own `side` = up x normal); each key adds a small lag of its own (`k`) so a shake reads as
 * a jangle, not a rigid fan. `hold` (radians from straight down, default 0): the point of the ring a hand pinches sits at the top.
 */
export const keyRing = (o: {centre: V3; normal: V3; swing?: number; scale?: number; r?: number; fan?: number; lag?: number; /** sideways share of each key's hang (0.55 as built; 1 = radial, fix 2 B01-SH06) */ spread?: number}): KeyRing => {
  const n = norm(o.normal), side = norm(cross([0, 1, 0], n)), up = cross(n, side), sc = o.scale ?? RING_SCALE, r = o.r ?? RING_R;
  const fan = o.fan ?? 0.9, sw = o.swing ?? 0, lag = o.lag ?? 0;
  const at = (a: number, rr: number): V3 => add3(o.centre, add3(scale3(side, rr * Math.sin(a)), scale3(up, -rr * Math.cos(a))));
  const loop = Array.from({length: 28}, (_, i) => at((i / 28) * Math.PI * 2, r));
  const props: Prop3D[] = [], tips: V3[] = [];
  for (let k = 0; k < RING_KEYS; k++) {
    const u = k / (RING_KEYS - 1) - 0.5, a0 = u * fan, a = a0 + sw * (1 + 0.25 * lag * Math.sin(k * 2.1));
    const onRing = at(a0 * 0.85 + sw * 0.6, r);
    // the key hangs from the wire: blade along `dn` (mostly down, fanned), its face turned a little per key so the bunch has depth
    const dn = norm(add3(scale3(side, Math.sin(a) * (o.spread ?? 0.55)), scale3(up, -Math.cos(a))));
    const tw = 0.2 * Math.sin(k * 1.7);
    const z0 = norm(add3(scale3(n, Math.cos(tw)), scale3(cross(dn, n), Math.sin(tw))));
    const x0 = norm(cross(dn, z0)), z1 = cross(x0, dn);
    const oPt = add3(add3(onRing, scale3(dn, BOW_R * sc)), scale3(n, (k % 2 ? 1 : -1) * 0.002));
    props.push({id: 'key', frame: {o: oPt, x: scale3(x0, sc), y: scale3(dn, sc), z: scale3(z1, sc)}});
    tips.push(add3(oPt, scale3(dn, 0.056 * sc)));
  }
  return {props, loop, tips, centre: o.centre};
};

/** The wire ring as picture points through a camera (closed loop). */
export const ringLoop = (c: YCam, ring: KeyRing): Pt[] => ring.loop.map((v) => camPoint(c, v, 0.05)).filter(Boolean) as Pt[];

/** A vector key mark (the same shape as `Vec55` in `shots55.ts`). */
export type KeyVec = {pts: Pt[]; fill?: string; stroke?: string; w?: number; closed?: boolean; under?: boolean};
/**
 * The ring's keys as crisp brass vector shapes through the camera (bow with its hole, blade with four teeth), each key from its `Prop3D`
 * frame, far keys first. At close range the kit `key` mesh (a plain silver bar) read as a grey tassel at 270 px (P1 v3), so the shots draw
 * the keys this way, over the three.js hands (the keys hang below the pinch), the way LF55-04 draws the key blade over the 3D hand.
 */
export const keyRingVec = (c: YCam, ring: KeyRing, o: {fill?: string; hi?: string; ink?: string; w?: number} = {}): KeyVec[] => {
  const fill = o.fill ?? '#d9a531', ink = o.ink ?? '#4a3510', hi = o.hi ?? '#ffe9a6', w = o.w ?? 2.5;
  const items = ring.props.map((pr) => {
    const f = pr.frame, at = (x: number, y: number): V3 => add3(f.o, add3(scale3(f.x, x), scale3(f.y, y)));
    const P = (pts: [number, number][]) => pts.map(([x, y]) => camPoint(c, at(x, y), 0.05)).filter(Boolean) as Pt[];
    const bow = P(Array.from({length: 14}, (_, i) => [0.013 * Math.cos((i / 14) * Math.PI * 2), 0.013 * Math.sin((i / 14) * Math.PI * 2)] as [number, number]));
    const hole = P(Array.from({length: 8}, (_, i) => [0.0035 * Math.cos((i / 8) * Math.PI * 2), -0.006 + 0.0035 * Math.sin((i / 8) * Math.PI * 2)] as [number, number]));
    const blade = P([[-0.0045, 0.009], [-0.0045, 0.058], [0, 0.062], [0.0045, 0.058], [0.0045, 0.052], [0.009, 0.05], [0.0045, 0.046], [0.0045, 0.041], [0.0095, 0.038],
      [0.0045, 0.034], [0.0045, 0.029], [0.008, 0.026], [0.0045, 0.022], [0.0045, 0.009]]);
    const line = P([[-0.0015, 0.012], [-0.0015, 0.054]]);
    const cs = camPoint(c, f.o, 0.05), d = Math.hypot(c.x - f.o[0], c.y - f.o[1], c.z - f.o[2]);
    return {d, cs, marks: [{pts: blade, fill, stroke: ink, w}, {pts: bow, fill, stroke: ink, w}, {pts: hole, fill: '#2a1d10'}, {pts: line, stroke: hi, w: w * 1.2, closed: false}] as KeyVec[]};
  });
  return items.filter((k) => k.cs).sort((a, b) => b.d - a.d).flatMap((k) => k.marks);
};
