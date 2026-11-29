import {ThreeCanvas} from '@remotion/three';
import {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {Hands3D, threeCamOf, type Hand3DArm} from './hand3d';
import {outlineMat, toon} from './hand-props3d';
import type {V3} from './space';
import type {YCam} from './ycam';

// Iced black coffee to go, filed from EDU-EP52-SHORT (KIT-P01, W8.4, 29 Nov 2026): a copy of src/painted/edu52/cup52.tsx, which keeps its own
// code. A clear 16 oz-style plastic cup of black coffee with ice, flat clear lid, black straw, condensation beads and an optional white DECAF
// sticker. Meshes in their own ThreeCanvas under `Hands3D` (fingers round the front of the cup read over it), with a depth stand-in so the
// thumb behind it is hidden (the `CupLayer` pattern, slush-cup3d.tsx).

/** `base`: bottom centre (world m); `toward`: the point the straw leans to (horizontal only, the drinker's chest or hip). */
export type IcedCoffee = {base: V3; axis: V3; level?: number; decaf?: boolean; toward: V3; /** straw wobble about its lean, degrees */ wobble?: number};
/** Straw: tip 0.035 m above the lid top, 15 degrees from the cup axis toward his chest. */
export const ICED_STRAW = {above: 0.035, lean: 15};
/** Cup size (m) and the grip height as a share of it. */
export const ICED_CUP = {h: 0.14, rTop: 0.042, rBase: 0.031, gripAt: 0.45};
/** World point of the straw tip, for the caption-band check (the same construction as `icedCoffeeGroup`, upright cup). */
export const icedStrawTip = (s: IcedCoffee): V3 => {
  const tw = s.toward, hx = tw[0] - s.base[0], hz = tw[2] - s.base[2], hl = Math.hypot(hx, hz) || 1, ln = ICED_STRAW.lean * Math.PI / 180;
  const t = ICED_STRAW.above * Math.tan(ln);
  return [s.base[0] + (hx / hl) * t, s.base[1] + ICED_CUP.h + 0.006 + ICED_STRAW.above, s.base[2] + (hz / hl) * t];
};

const srgb = (hex: string) => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace);
const basic = (hex: string, o: Partial<THREE.MeshBasicMaterialParameters> = {}) => new THREE.MeshBasicMaterial({color: srgb(hex), ...o});
const withInk = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, ink: number) => { g.add(new THREE.Mesh(geo, mat)); if (ink > 0) g.add(new THREE.Mesh(geo, outlineMat(ink))); };

/** DECAF sticker: width and its turn from the lens direction, degrees. */
const STICKER = {w: 0.062, turn: 14};
let DECAF: THREE.CanvasTexture | null = null;
const decafTex = () => {
  if (DECAF || typeof document === 'undefined') return DECAF;
  const cv = document.createElement('canvas'); cv.width = 256; cv.height = 128;
  const x = cv.getContext('2d')!;
  x.fillStyle = '#fbfaf5'; x.beginPath(); x.roundRect(6, 6, 244, 116, 22); x.fill();
  // EP52 legs pass (draft fault B04-SH04a local 50–76): at 60 px the word ran to the card's edge, where the wrap and the 14° turn
  // foreshorten it most, and the F read as r; 52 px held to 196 px keeps all five letters inside the flatter middle of the wrap
  x.fillStyle = '#141414'; x.font = '900 52px Arial, Helvetica, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('DECAF', 124, 68, 196);
  DECAF = new THREE.CanvasTexture(cv); DECAF.colorSpace = THREE.SRGBColorSpace;
  return DECAF;
};

/** The cup group in world metres; `eye` turns the sticker toward the lens. */
export const icedCoffeeGroup = (s: IcedCoffee, eye: V3, ink = 0.0011): THREE.Group => {
  const out = new THREE.Group(), local = new THREE.Group(), {h, rTop, rBase} = ICED_CUP, lv = s.level ?? 0.9;
  const prof = (k: number, sc = 1) => Array.from({length: 9}, (_, i) => new THREE.Vector2((rBase + ((rTop - rBase) * k * i) / 8) * sc, (k * h * i) / 8));
  // black coffee to the level: near-black body, an amber rim where the light passes (the side away from the lens reads darker)
  withInk(local, new THREE.LatheGeometry([new THREE.Vector2(0, 0), ...prof(lv, 0.96)], 28), toon('#1e130d', 0.55), 0);
  const top = new THREE.CircleGeometry((rBase + (rTop - rBase) * lv) * 0.96, 28); top.rotateX(-Math.PI / 2); top.translate(0, lv * h, 0);
  local.add(new THREE.Mesh(top, basic('#3a2414')));
  // amber only as a thin band under the ice where the light passes (LF-TAXI t3: a half-height amber layer read as milk coffee)
  local.add(new THREE.Mesh(new THREE.LatheGeometry(prof(lv, 0.975).slice(7), 28), basic('#7a4520', {transparent: true, opacity: 0.22, depthWrite: false})));
  // ice: clear cubes at the top of the coffee
  for (let i = 0; i < 5; i++) {
    const a = i * 1.37, rr = rTop * 0.45 * (i % 2 ? 1 : 0.55), cube = new THREE.BoxGeometry(0.022, 0.02, 0.022);
    cube.rotateY(a); cube.rotateX(0.4 * i); cube.translate(Math.cos(a) * rr, lv * h - 0.006 - (i % 3) * 0.008, Math.sin(a) * rr);
    local.add(new THREE.Mesh(cube, basic('#dfe9ee', {transparent: true, opacity: 0.75})));
  }
  // clear cup wall (inked outline only reads as the plastic edge) and the flat clear lid with its rim
  const wall = new THREE.LatheGeometry(prof(1), 28);
  local.add(new THREE.Mesh(wall, basic('#eef6f8', {transparent: true, opacity: 0.16, depthWrite: false, side: THREE.DoubleSide})));
  local.add(new THREE.Mesh(wall, outlineMat(ink)));
  const lid = new THREE.CylinderGeometry(rTop * 1.04, rTop * 1.04, 0.008, 28); lid.translate(0, h + 0.002, 0);
  withInk(local, lid, basic('#f1f7f9', {transparent: true, opacity: 0.35, depthWrite: false}), ink * 0.8);
  // condensation beads on the wall, white highlights (none under the sticker: it is drawn over them, EP52 F05)
  const toEye = Math.atan2(eye[0] - s.base[0], eye[2] - s.base[2]), turn = toEye + STICKER.turn * Math.PI / 180;
  for (let i = 0; i < 22; i++) {
    const a = i * 2.39996, y = h * (0.15 + 0.7 * ((i * 0.618) % 1)), r = rBase + (rTop - rBase) * (y / h) + 0.0012;
    const off = Math.atan2(Math.sin(Math.PI / 2 - a - turn), Math.cos(Math.PI / 2 - a - turn));
    if (s.decaf && Math.abs(off) < 0.85 && Math.abs(y - h * 0.8) < STICKER.w * 0.25 + 0.005) continue;
    const b = new THREE.SphereGeometry(0.0022 + 0.001 * (i % 3), 8, 6); b.translate(Math.cos(a) * r, y, Math.sin(a) * r);
    local.add(new THREE.Mesh(b, basic('#ffffff', {transparent: true, opacity: 0.8})));
  }
  // DECAF sticker on the upper half, facing the lens
  if (s.decaf && decafTex()) {
    // at 0.8 of the height, clear of the grip; turned to screen right, away from the knuckles (EP52 F05; before: 18 degrees left, `D` covered)
    const st = new THREE.Group(), w = STICKER.w, r = rBase + (rTop - rBase) * 0.8 + 0.004;
    const plane = new THREE.CylinderGeometry(r, r, w * 0.5, 24, 1, true, -0.75, 1.5); plane.translate(0, h * 0.8, 0);
    const face = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({map: decafTex()!, side: THREE.FrontSide, transparent: true, alphaTest: 0.5}));
    face.renderOrder = 2;
    st.add(face);
    st.rotation.y = turn;
    local.add(st);
  }
  local.position.set(...s.base);
  local.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(...s.axis).normalize());
  out.add(local);
  // black straw (S2, BOARD-R4): through the lid centre, its tip ICED_STRAW.above over the lid top, leaning ICED_STRAW.lean degrees from the cup
  // axis toward his chest (`toward`, default the NON-SIT hip; horizontal only), so the tip stays under the caption band on the front lenses
  const tw = s.toward, hx = tw[0] - s.base[0], hz = tw[2] - s.base[2], hl = Math.hypot(hx, hz) || 1, ln = (ICED_STRAW.lean + (s.wobble ?? 0)) * Math.PI / 180;
  const dir = new THREE.Vector3((hx / hl) * Math.sin(ln), Math.cos(ln), (hz / hl) * Math.sin(ln)), lidTop = h + 0.006;
  const mid = new THREE.Vector3(s.base[0], s.base[1] + lidTop, s.base[2]);
  const lo = mid.clone().addScaledVector(dir, -(lidTop - h * 0.35) / Math.cos(ln)), hi = mid.clone().addScaledVector(dir, ICED_STRAW.above / Math.cos(ln));
  const L = lo.distanceTo(hi), straw = new THREE.CylinderGeometry(0.0034, 0.0034, L, 10); straw.translate(0, L / 2, 0);
  straw.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir)); straw.translate(lo.x, lo.y, lo.z);
  withInk(out, straw, toon('#1a1a1c', 0.3), ink * 0.8);
  return out;
};

/** The cup under the five-finger hands: the cup's canvas, then `Hands3D` with the hands and a depth stand-in for the cup. */
export const IcedCoffeeHands = ({cam, cup, arms}: {cam: YCam; cup: IcedCoffee; arms: Hand3DArm[]}) => {
  const camera = useMemo(() => threeCamOf(cam), [cam]);
  const scene = useMemo(() => icedCoffeeGroup(cup, [cam.x, cam.y, cam.z]), [cup, cam]);
  useEffect(() => () => scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }), [scene]);
  const at = (k: number): V3 => [cup.base[0] + cup.axis[0] * ICED_CUP.h * k, cup.base[1] + cup.axis[1] * ICED_CUP.h * k, cup.base[2] + cup.axis[2] * ICED_CUP.h * k];
  return (
    <>
      <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} camera={camera} linear flat dpr={1} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true}}>
        <primitive object={scene} />
      </ThreeCanvas>
      <Hands3D cam={cam} arms={arms} occluders={[{capsule: [at(0.05), at(0.95)], r: (ICED_CUP.rBase + ICED_CUP.rTop) * 0.45}]} />
    </>
  );
};
