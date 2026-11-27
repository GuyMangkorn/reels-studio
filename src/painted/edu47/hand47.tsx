import {ThreeCanvas} from '@remotion/three';
import {useMemo} from 'react';
import * as THREE from 'three';
import {Hands3D, threeCamOf} from '../kit/hand3d';
import {outlineMat, toon} from '../kit/hand-props3d';
import type {V3} from '../kit/space';
import type {YCam} from '../kit/ycam';
import type {GobletSpec, SpoonSpec} from './spoon47';

// SP47-1 meshes: the silver serving spoon with its heaped brown powder (#9a6a3c, the brightest warm thing near the face), toon-shaded with an ink
// hull like the kit props, in its own ThreeCanvas UNDER the `Hands3D` layer (the fingers wrap the handle from the lens side, so hand-over-spoon
// is the right order without a per-pixel sort; the bowl at the lips is clear of the hand). Kit candidate: hand-props3d `serving-spoon` at intake.

const v3 = (a: V3) => new THREE.Vector3(...a);
const COUNT_SKIN = '#efc9a3';
const SILVER = '#c9ccd2', POWDER = '#9a6a3c', POWDER_LIT = '#b98450';
const withInk = (g: THREE.Group, geo: THREE.BufferGeometry, mat: THREE.Material, ink: number) => { g.add(new THREE.Mesh(geo, mat)); g.add(new THREE.Mesh(geo, outlineMat(ink))); };
export const spoonGroup = (s: SpoonSpec, ink = 0.0012): THREE.Group => {
  const g = new THREE.Group();
  // Local frame: y along the handle (bowl -> grip is -y), z the bowl opening.
  const y = v3(s.dir).negate().normalize(), z0 = v3(s.up), x = new THREE.Vector3().crossVectors(y, z0).normalize(), z = new THREE.Vector3().crossVectors(x, y).normalize();
  const local = new THREE.Group();
  // Handle: flat tapered bar from the bowl neck (y -0.04) to the end (y -0.19).
  const h = new THREE.CylinderGeometry(0.0045, 0.0065, 0.15, 12); h.scale(1.6, 1, 0.55); h.translate(0, -0.115, 0); withInk(local, h, toon(SILVER), ink);
  // Bowl: lower half-ellipsoid (0.09 long x 0.06 wide x 0.02 deep), opening +z.
  const b = new THREE.SphereGeometry(1, 28, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2); b.rotateX(-Math.PI / 2); b.scale(0.03, 0.045, 0.02); withInk(local, b, toon(SILVER, 0.3), ink);
  // Heaped powder: a dome over the bowl rim, a little lumpy.
  const p = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2); p.rotateX(Math.PI / 2); p.scale(0.029, 0.044, 0.03);
  const pos = p.attributes.position; for (let i = 0; i < pos.count; i++) { const k = 1 + 0.06 * Math.sin(pos.getX(i) * 400) * Math.cos(pos.getY(i) * 300); pos.setZ(i, pos.getZ(i) * k); }
  p.computeVertexNormals(); withInk(local, p, toon(POWDER, 0.35), ink);
  // Heap texture (fix pass: the smooth dome read orange and flat): a peak and loose lumps of lighter and darker grit on the mound.
  const pk = new THREE.SphereGeometry(1, 14, 8); pk.scale(0.014, 0.02, 0.014); pk.translate(0.002, 0.004, 0.022); withInk(local, pk, toon(POWDER_LIT, 0.3), ink * 0.7);
  for (let i = 0; i < 14; i++) {
    const a = i * 2.399, r = 0.006 + 0.0016 * i, gx = Math.cos(a) * r * 0.75, gy = Math.sin(a) * r * 1.05, gz = 0.026 * Math.sqrt(Math.max(0, 1 - (gx / 0.028) ** 2 - (gy / 0.042) ** 2));
    const g2 = new THREE.SphereGeometry(0.0032 + 0.0012 * (i % 3), 8, 6); g2.translate(gx, gy, gz); local.add(new THREE.Mesh(g2, toon(i % 3 ? '#7e532c' : POWDER_LIT, 0.2)));
  }
  local.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(v3(s.bowl)));
  g.add(local);
  return g;
};
/** Cone between two world points (radii ra at a, rb at b), toon + ink hull. */
const cone = (g: THREE.Group, a: V3, b: V3, ra: number, rb: number, hex: string, ink: number) => {
  const A = v3(a), B = v3(b), L = A.distanceTo(B), geo = new THREE.CylinderGeometry(rb, ra, L, 20, 1, false);
  geo.applyMatrix4(new THREE.Matrix4().makeTranslation(0, L / 2, 0));
  geo.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())));
  geo.applyMatrix4(new THREE.Matrix4().makeTranslation(A.x, A.y, A.z));
  withInk(g, geo, toon(hex, 0.25), ink);
};
/** LF-SHOP fix r1 (viewer check: the hand floated over the collar with no forearm): the coat sleeve from the elbow to the wrist and a white
 *  turned-back lace cuff at the wrist, so the arm reads as one chain from the painted upper arm (rig, `exact` to the same elbow) to the 3D hand. */
export const forearmGroup = (s: SpoonSpec, sleeve = '#7a2333', ink = 0.0012): THREE.Group => {
  const g = new THREE.Group(), w = v3(s.wrist), e = v3(s.elbow), d = e.clone().sub(w).normalize();
  const at = (k: number): V3 => { const q = w.clone().addScaledVector(d, k); return [q.x, q.y, q.z]; };
  cone(g, at(0.03), s.elbow, 0.029, 0.037, sleeve, ink);
  cone(g, at(-0.008), at(0.035), 0.037, 0.032, '#f1ebdf', ink);
  return g;
};
/** R3-10: the thumb pad over the spoon handle, opposite the index finger (the pinch skeleton's own thumb is hidden behind the palm from the lens):
 *  a skin capsule from the heel of the hand over the handle to just past the pinch point, toward the lens, in its own canvas above `Hands3D`. */
export const thumbGroup = (s: SpoonSpec, ink = 0.0016): THREE.Group => {
  const g = new THREE.Group(), skin = new THREE.MeshBasicMaterial({color: new THREE.Color().setStyle(COUNT_SKIN, THREE.LinearSRGBColorSpace)}), P = (dx: number, dy: number, dz: number): V3 => [s.pinch[0] + dx, s.pinch[1] + dy, s.pinch[2] + dz];
  const pts: V3[] = [P(0.034, -0.006, -0.012), P(0.014, 0.019, -0.022), P(-0.012, 0.014, -0.02)], rs = [0.0105, 0.0095, 0.0078];
  const ball = (a: V3, r: number) => { const geo = new THREE.SphereGeometry(r, 18, 12); geo.translate(...a); withInk(g, geo, skin, ink); };
  pts.forEach((a, i) => ball(a, rs[i]));
  for (let i = 0; i < 2; i++) { const A = v3(pts[i]), B = v3(pts[i + 1]), geo = new THREE.CylinderGeometry(rs[i + 1], rs[i], A.distanceTo(B), 18, 1, true); geo.translate(0, A.distanceTo(B) / 2, 0); geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize())); geo.translate(A.x, A.y, A.z); g.add(new THREE.Mesh(geo, skin)); g.add(new THREE.Mesh(geo, outlineMat(ink))); }
  return g;
};
export const SpoonLayer = ({cam, s}: {cam: YCam; s: SpoonSpec}) => {
  const camera = useMemo(() => threeCamOf(cam), [cam]);
  const scene = useMemo(() => { const g = new THREE.Group(); g.add(forearmGroup(s)); g.add(spoonGroup(s)); return g; }, [s]);
  const thumb = useMemo(() => thumbGroup(s), [s]);
  return (
    <>
      <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} camera={camera} linear flat dpr={1} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}>
        <primitive object={scene} />
      </ThreeCanvas>
      <Hands3D cam={cam} arms={[{hand: s.hand, elbow: s.elbow, handOnly: true}]} />
      <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} camera={threeCamOf(cam)} linear flat dpr={1} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}>
        <primitive object={thumb} />
      </ThreeCanvas>
    </>
  );
};

/** W5.2 B02-SH05: the goblet (glass bowl with red wine, stem, foot) and the spoon standing in it, along `g.axis` from the rim. */
export const gobletGroup = (g: GobletSpec, ink = 0.0012): THREE.Group => {
  const out = new THREE.Group(), y = v3(g.axis), x = new THREE.Vector3(1, 0, 0).sub(y.clone().multiplyScalar(y.x)).normalize(), z = new THREE.Vector3().crossVectors(x, y);
  const local = new THREE.Group(), glass = new THREE.MeshBasicMaterial({color: new THREE.Color('#dfe9ea'), transparent: true, opacity: 0.45, depthWrite: false});
  // bowl: open cup from the rim (y 0) down 0.09; wine inside to 0.03 below the rim; stem and foot below.
  const bowl = new THREE.LatheGeometry([0, 0.012, 0.026, 0.036, 0.04, 0.042].map((r, i) => new THREE.Vector2(r, -0.09 + i * 0.018)), 24);
  local.add(new THREE.Mesh(bowl, glass)); local.add(new THREE.Mesh(bowl, outlineMat(ink)));
  const wine = new THREE.LatheGeometry([0, 0.012, 0.026, 0.035, 0.038].map((r, i) => new THREE.Vector2(r * 0.94, -0.088 + i * 0.0145)), 24);
  withInk(local, wine, toon('#6e1322', 0.3), ink * 0.5);
  const top = new THREE.CircleGeometry(0.037, 24); top.rotateX(-Math.PI / 2); top.translate(0, -0.03, 0); local.add(new THREE.Mesh(top, toon('#8e2232', 0.3)));
  const stem = new THREE.CylinderGeometry(0.0055, 0.0065, 0.06, 10); stem.translate(0, -0.12, 0); withInk(local, stem, toon('#dfe9ea', 0.3), ink);
  const foot = new THREE.CylinderGeometry(0.035, 0.036, 0.005, 24); foot.translate(0, -0.152, 0); withInk(local, foot, toon('#dfe9ea', 0.3), ink);
  // the spoon left standing in it: handle out of the wine, leaning to his right (world +x, screen left) clear of the nose
  const h = new THREE.CylinderGeometry(0.0045, 0.006, 0.13, 10); h.scale(1.5, 1, 0.55); h.translate(0, 0.0, 0); h.rotateZ(-0.45); h.translate(0.03, -0.01, 0.0); withInk(local, h, toon(SILVER), ink);
  local.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(v3(g.rim)));
  out.add(local);
  return out;
};
export const GobletLayer = ({cam, g}: {cam: YCam; g: GobletSpec}) => {
  const camera = useMemo(() => threeCamOf(cam), [cam]);
  const scene = useMemo(() => { const s = new THREE.Group(); s.add(forearmGroup(g as unknown as SpoonSpec)); s.add(gobletGroup(g)); return s; }, [g]);
  return (
    <>
      <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} camera={camera} linear flat dpr={1} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}>
        <primitive object={scene} />
      </ThreeCanvas>
      <Hands3D cam={cam} arms={[{hand: g.hand, elbow: g.elbow, handOnly: true}]} />
    </>
  );
};
