import {ThreeCanvas} from '@remotion/three';
import {useMemo} from 'react';
import * as THREE from 'three';
import {PINEAPPLE, FAIR_DIMS} from './fair-props';
import {threeCamOf, type Occluder3D} from './hand3d';
import {outlineMat, toon} from './hand-props3d';
import type {Frame3} from './hand-props';
import type {V3} from './space';
import type {YCam} from './ycam';

// A02b pineapple slice as a Three.js mesh for the five-finger hand (Boss, EDU-EP44-SHORT W5.2, 24 Nov 2026; proposed until kit intake). New file:
// `hand-props3d.ts` (pinned by other episodes) is not edited. The slice is a ring-less round: a yellow face, a pale core, the rind edge with a
// ring of brown eye spots, an optional bite notch. `Hands3D` cannot hold a non-catalog prop, so the slice draws in its own `SliceLayer3D` under
// the `Hands3D` layer, and `sliceOccluder` gives `Hands3D` a depth-only disc so fingers behind the slice are hidden while a thumb in front shows.
// Frame: `o` the slice centre, `x`/`y` the face plane (y = up the slice), `z` the face normal toward the viewer.

export type Slice3D = {frame: Frame3; /** Bite notch at this angle (radians in the face plane from +x, counter-clockwise); absent = whole. */ bite?: number; /** Bite radius as a share of the slice radius (default 0.45). */ biteR?: number; r?: number};

/** Outline of the slice face in its plane: a circle, scalloped where the bite circle cuts it. */
export const sliceOutline = (r: number, bite?: number, biteR = 0.45, n = 72): [number, number][] => {
  const pts: [number, number][] = [];
  const bc: [number, number] | null = bite === undefined ? null : [Math.cos(bite) * r * 1.02, Math.sin(bite) * r * 1.02], br = biteR * r;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    let x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (bc) { const dx = x - bc[0], dy = y - bc[1], d = Math.hypot(dx, dy) || 1e-6; if (d < br) { x = bc[0] + (dx / d) * br; y = bc[1] + (dy / d) * br; } } // onto the bite circle: a concave notch
    pts.push([x, y]);
  }
  return pts;
};

/** One slice as a Three group placed by its frame. `ink`: outline width (m). */
export const sliceMesh = (s: Slice3D, ink = 0.0016): THREE.Group => {
  const g = new THREE.Group(), r = s.r ?? FAIR_DIMS.sliceR, t = FAIR_DIMS.sliceT * 0.8;
  const shape = new THREE.Shape(sliceOutline(r, s.bite, s.biteR).map(([x, y]) => new THREE.Vector2(x, y)));
  const geo = new THREE.ExtrudeGeometry(shape, {depth: t, bevelEnabled: true, bevelThickness: 0.002, bevelSize: 0.002, bevelSegments: 2, curveSegments: 24});
  geo.translate(0, 0, -t / 2);
  g.add(new THREE.Mesh(geo, [toon(PINEAPPLE.flesh, 0.2), toon(PINEAPPLE.side, 0.1)]));
  if (ink > 0) g.add(new THREE.Mesh(geo, outlineMat(ink)));
  // core: a pale disc proud of both faces
  const core = new THREE.CylinderGeometry(r * 0.24, r * 0.24, t + 0.003, 24).rotateX(Math.PI / 2);
  g.add(new THREE.Mesh(core, toon(PINEAPPLE.core, 0)));
  // the rind ring of eye spots on both faces, skipped inside the bite
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2, rr = r * 0.86;
    if (s.bite !== undefined && Math.abs(Math.atan2(Math.sin(a - s.bite), Math.cos(a - s.bite))) < 0.75) continue;
    for (const side of [1, -1]) {
      const dot = new THREE.SphereGeometry(r * 0.06, 8, 6).scale(1, 1, 0.35).translate(Math.cos(a) * rr, Math.sin(a) * rr, side * (t / 2 + 0.001));
      g.add(new THREE.Mesh(dot, toon(PINEAPPLE.eye, 0)));
    }
  }
  const f = s.frame, v = (a: V3) => new THREE.Vector3(...a);
  g.applyMatrix4(new THREE.Matrix4().makeBasis(v(f.x), v(f.y), v(f.z)).setPosition(v(f.o)));
  return g;
};

/** Depth-only disc for `Hands3D` occluders: hides finger parts behind the slice face. */
export const sliceOccluder = (s: Slice3D): Occluder3D => {
  const r = (s.r ?? FAIR_DIMS.sliceR) * 0.97;
  return {frame: s.frame, half: [r, r, FAIR_DIMS.sliceT * 0.4], shape: 'ellipsoid'};
};

/** An upright slice frame facing `normal` (unit, roughly horizontal) with its up axis tilted back by `lean` degrees. */
export const sliceFrame = (o: V3, normal: V3, lean = 0): Frame3 => {
  const n = new THREE.Vector3(...normal).normalize(), up = new THREE.Vector3(0, 1, 0);
  const x = new THREE.Vector3().crossVectors(up, n).normalize(), y = new THREE.Vector3().crossVectors(n, x).normalize();
  const L = (lean * Math.PI) / 180, y2 = y.clone().multiplyScalar(Math.cos(L)).addScaledVector(n, -Math.sin(L)), z2 = new THREE.Vector3().crossVectors(x, y2).normalize();
  return {o, x: x.toArray() as V3, y: y2.toArray() as V3, z: z2.toArray() as V3};
};

/** Slices through the kit camera on a transparent canvas, to lay under a `Hands3D` layer over the painted plate. */
export const SliceLayer3D = ({cam, slices, ink = 0.0016, width = 1080, height = 1920}: {cam: YCam; slices: Slice3D[]; ink?: number; width?: number; height?: number}) => {
  const camera = useMemo(() => threeCamOf(cam, width, height), [cam, width, height]);
  const scene = useMemo(() => { const s = new THREE.Group(); slices.forEach((q) => s.add(sliceMesh(q, ink))); return s; }, [slices, ink]);
  return (
    <ThreeCanvas width={width} height={height} style={{position: 'absolute', left: 0, top: 0}} camera={camera} linear flat dpr={1} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}>
      <primitive object={scene} />
    </ThreeCanvas>
  );
};
