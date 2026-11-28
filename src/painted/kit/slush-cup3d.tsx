// Copied from EDU-EP41-SHORT (KIT-P01 intake, W8.4, 28 Nov 2026); the episode keeps src/painted/edu41/ unchanged and does not import this file.
import {ThreeCanvas} from '@remotion/three';
import {useEffect, useMemo} from 'react';
import * as THREE from 'three';
import {Hands3D, threeCamOf, type Hand3DArm, type Occluder3D} from './hand3d';
import {outlineMat, toon} from './hand-props3d';
import type {V3} from './space';
import type {YCam} from './ycam';
import {cupR, PAO_TONE, type CupSpec} from './slush-cup';

const cupAt = (s: CupSpec, k: number): V3 => [s.base[0] + s.axis[0] * s.size.h * k, s.base[1] + s.axis[1] * s.size.h * k, s.base[2] + s.axis[2] * s.size.h * k];

// SP41-1 meshes: the clear slush cup (lathe body, clear dome lid, red slush to `level` with ice flecks, condensation beads, price sticker and
// snowflake-cup icon), the straw to the lips, and PAO's bare forearm (short-sleeve uniform) from the painted elbow to the 3D wrist. Drawn in
// their own ThreeCanvas UNDER `Hands3D`, so the fingers that wrap the front of the cup read over it (EP47 spoon order). Source: edu41/hand41.tsx.

const v3 = (a: V3) => new THREE.Vector3(...a);
const withInk = (g: THREE.Object3D, geo: THREE.BufferGeometry, mat: THREE.Material, ink: number) => { g.add(new THREE.Mesh(geo, mat)); if (ink > 0) g.add(new THREE.Mesh(geo, outlineMat(ink))); };
const basic = (hex: string, o: Partial<THREE.MeshBasicMaterialParameters> = {}) => new THREE.MeshBasicMaterial({color: new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace), ...o});
const cone = (g: THREE.Group, a: V3, b: V3, ra: number, rb: number, mat: THREE.Material, ink: number) => {
  const A = v3(a), B = v3(b), L = A.distanceTo(B), geo = new THREE.CylinderGeometry(rb, ra, L, 20, 1, false);
  geo.translate(0, L / 2, 0);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()));
  geo.translate(A.x, A.y, A.z);
  withInk(g, geo, mat, ink);
};
let PRICE: THREE.CanvasTexture | null = null, ICON: THREE.CanvasTexture | null = null;
/** M2 (STOP-R2-M2, W5.2): the snowflake-cup icon as a drawn icon: butter-yellow disc, white cup silhouette, six-arm snowflake. Cached once. */
const iconTex = () => {
  if (ICON || typeof document === 'undefined') return ICON;
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 128;
  const x = cv.getContext('2d'); if (!x) return null;
  x.fillStyle = '#f2c84b'; x.beginPath(); x.arc(64, 64, 60, 0, Math.PI * 2); x.fill(); x.strokeStyle = '#b8901e'; x.lineWidth = 4; x.stroke();
  x.fillStyle = '#ffffff'; x.beginPath(); x.moveTo(30, 34); x.lineTo(74, 34); x.lineTo(67, 104); x.lineTo(37, 104); x.closePath(); x.fill();
  x.strokeStyle = '#ffffff'; x.lineWidth = 5; x.beginPath(); x.moveTo(56, 34); x.lineTo(64, 14); x.stroke();
  x.strokeStyle = '#4a9fd0'; x.lineWidth = 4;
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3; x.beginPath(); x.moveTo(90, 72); x.lineTo(90 + Math.cos(a) * 24, 72 + Math.sin(a) * 24); x.stroke(); }
  ICON = new THREE.CanvasTexture(cv); ICON.colorSpace = THREE.SRGBColorSpace; return ICON;
};
const priceTex = () => {
  if (PRICE) return PRICE;
  if (typeof document === 'undefined') return null;
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 72;
  const x = cv.getContext('2d'); if (!x) return null;
  x.fillStyle = '#ffffff'; x.fillRect(0, 0, 128, 72); x.strokeStyle = '#d8262f'; x.lineWidth = 5; x.strokeRect(3, 3, 122, 66);
  x.fillStyle = '#d8262f'; x.font = 'bold 44px Arial'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('20.-', 64, 38);
  PRICE = new THREE.CanvasTexture(cv); PRICE.colorSpace = THREE.SRGBColorSpace; return PRICE;
};

export const cupGroup = (s: CupSpec, ink = 0.0011, eye?: V3): THREE.Group => {
  const out = new THREE.Group(), local = new THREE.Group(), S = s.size, cr = Math.min(1, Math.max(0, s.crushed ?? 0)), h = S.h * (1 - 0.08 * cr);
  // SP41-1 crushed state (W5.2): the fist squeezes the body into an hourglass (waist 0.45 of the radius at 0.5 h), bottom zigzag creases.
  const pinch = (t: number) => 1 - cr * 0.55 * Math.exp(-(((t - 0.5) / 0.2) ** 2));
  const prof = (k: number, r0 = S.rBase, r1 = S.rTop) => Array.from({length: 9}, (_, i) => new THREE.Vector2((r0 + ((r1 - r0) * i) / 8) * pinch((k * i) / 8), (k * h * i) / 8));
  // Slush body to the level (a heaped dome above the rim at level 1), ice flecks on the near surface.
  const lv = cr > 0 ? 0.07 : Math.min(1, Math.max(0, s.level)), top = lv * h, rAt = S.rBase + (S.rTop - S.rBase) * lv;
  if (s.surfY !== undefined && cr === 0 && lv > 0.005) {
    // W5.4 F-37: the tipped drain. The full inside of the cup in slush, clipped by the world plane y = surfY (kept below it), both faces
    // drawn so the cut reads as a flat level surface; no flecks (they would float above the cut).
    const m = basic(S.slush, {side: THREE.DoubleSide}); m.clippingPlanes = [new THREE.Plane(new THREE.Vector3(0, -1, 0), s.surfY)]; // built-in shader: clipping works (the toon shader has none)
    withInk(local, new THREE.LatheGeometry([new THREE.Vector2(0, 0), ...prof(0.99, S.rBase * 0.97, S.rTop * 0.97), new THREE.Vector2(0, 0.99 * h)], 28), m, 0);
  } else if (lv > 0.02) {
    const sl = new THREE.LatheGeometry([new THREE.Vector2(0, 0), ...prof(lv, S.rBase * 0.97, rAt * 0.97)], 28);
    withInk(local, sl, toon(S.slush, 0.35), 0);
    const cap = lv > 0.97 ? new THREE.SphereGeometry(rAt * 0.97, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2) : new THREE.CircleGeometry(rAt * 0.97, 28);
    if (lv > 0.97) cap.scale(1, 0.62, 1); else cap.rotateX(-Math.PI / 2);
    if (lv <= 0.97 && s.surfTilt) cap.rotateX(s.surfTilt); // W5.2 batch B: the slosh (B02-SH02)
    cap.translate(0, top + (s.shiver ?? 0), 0); withInk(local, cap, toon(S.slushLit, 0.3), 0);
    for (let i = 0; i < 46; i++) {
      const a = i * 2.399, yy = ((i * 37) % 100) / 100 * top * (lv > 0.97 ? 1.25 : 1), rr = yy > top ? Math.sqrt(Math.max(0, 1 - ((yy - top) / (rAt * 0.6)) ** 2)) * rAt * 0.95 : (S.rBase + (S.rTop - S.rBase) * (yy / h)) * 0.99;
      const fl = new THREE.SphereGeometry(0.0026 + 0.0012 * (i % 3), 6, 4); fl.translate(Math.cos(a) * rr, yy, Math.sin(a) * rr); local.add(new THREE.Mesh(fl, basic(i % 4 ? '#ffffff' : '#ffd6da')));
    }
  }
  // Clear plastic wall (F-10): a faint cool sheen with an ink hull, a pale rim line and one vertical highlight stripe beside the sticker.
  const wall = new THREE.LatheGeometry(prof(1), 28, 0, Math.PI * 2);
  local.add(new THREE.Mesh(wall, basic('#e8f4f8', {transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide}))); // M2: wall alpha 0.18 -> 0.08, the red reads through
  // W5.2: an inverted-hull ink on the clear wall shows its far side through the empty top of a part-drunk cup as a dark band (seen on the
  // level 0.55-0.85 frames). With the lens position known, the wall is inked by its two silhouette lines and a base ring instead.
  // W5.2 batch B (open item 4): the crushed cup takes the same silhouette ink, traced down the pinched profile (the hull read dark grey).
  if (eye) {
    const Y = v3(s.axis).normalize(), X = new THREE.Vector3().crossVectors(Y, new THREE.Vector3(0, 0, 1)).normalize(), Z = new THREE.Vector3().crossVectors(X, Y).normalize();
    const v = v3(eye).sub(v3(s.base)), phi = Math.atan2(v.dot(X), v.dot(Z)), dark = basic('#3d5a5c'), pr = prof(1);
    for (const a of [phi + Math.PI / 2, phi - Math.PI / 2]) for (let i = 0; i < pr.length - 1; i++) cone(local, [Math.sin(a) * pr[i].x, pr[i].y, Math.cos(a) * pr[i].x], [Math.sin(a) * pr[i + 1].x, pr[i + 1].y, Math.cos(a) * pr[i + 1].x], ink * 0.9, ink * 0.9, dark, 0);
    const br = new THREE.TorusGeometry(S.rBase, ink * 0.9, 4, 28); br.rotateX(Math.PI / 2); local.add(new THREE.Mesh(br, dark));
  } else local.add(new THREE.Mesh(wall, outlineMat(ink)));
  const rim = new THREE.TorusGeometry(S.rTop, 0.0024, 6, 36); rim.rotateX(Math.PI / 2); rim.translate(0, h, 0); local.add(new THREE.Mesh(rim, basic('#ffffff')));
  { const a = s.face + 0.75, st = new THREE.PlaneGeometry(0.005, h * 0.82); st.translate(0, h * 0.48, 0); st.rotateY(a); st.translate(Math.sin(a) * S.rTop * 0.84, 0, Math.cos(a) * S.rTop * 0.84); local.add(new THREE.Mesh(st, basic('#ffffff', {transparent: true, opacity: 0.6, side: THREE.DoubleSide}))); }
  // Condensation beads.
  for (let i = 0; i < 22; i++) { const a = 0.2 + i * 0.37, yy = 0.04 * h + ((i * 53) % 90) / 100 * h, rr = (S.rBase + (S.rTop - S.rBase) * (yy / h)) * 1.01; const b = new THREE.SphereGeometry(0.0016 + 0.0008 * (i % 2), 6, 4); b.translate(Math.sin(a) * rr, yy, Math.cos(a) * rr); local.add(new THREE.Mesh(b, basic('#ffffff', {transparent: true, opacity: 0.85}))); }
  // Dome lid: clear half sphere over the rim (the red heap shows through it).
  const lid = new THREE.SphereGeometry(S.rTop * 1.02, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2); lid.scale(1, 0.62 * (1 - 0.75 * cr), 1); if (cr > 0) lid.rotateZ(0.25 * cr); lid.translate(0, h, 0);
  local.add(new THREE.Mesh(lid, basic('#eef8fb', {transparent: true, opacity: 0.2, depthWrite: false, side: THREE.DoubleSide})));
  // W5.2 batch B: the lid's inverted-hull ink read as a dark grey disc when seen from above (B06-SH01); a thin ring at the lid base instead.
  { const lr = new THREE.TorusGeometry(S.rTop * 1.03, ink * 0.8, 4, 36); lr.rotateX(Math.PI / 2); lr.translate(0, h, 0); local.add(new THREE.Mesh(lr, basic('#4f6a6e'))); }
  // Price sticker "20.-" and the snowflake-cup icon on the upper third, turned to the lens (`face`), above the fingers (F-10).
  const onWall = (geo: THREE.BufferGeometry, k: number, da: number) => { const a = s.face + da, r = cupRz(S, k) + 0.0015; geo.rotateY(a); geo.translate(Math.sin(a) * r, h * k, Math.cos(a) * r); return geo; };
  const tex = priceTex();
  if (tex && S.h > 0.15) local.add(new THREE.Mesh(onWall(new THREE.PlaneGeometry(0.05, 0.028), 0.74, -0.12), new THREE.MeshBasicMaterial({map: tex})));
  const it = iconTex();
  local.add(new THREE.Mesh(onWall(new THREE.PlaneGeometry(0.025, 0.025), S.h > 0.15 ? 0.88 : 0.62, S.h > 0.15 ? 0.22 : 0), it ? new THREE.MeshBasicMaterial({map: it, transparent: true}) : basic('#f2c84b')));
  if (cr > 0) for (let i = 0; i < 3; i++) { const z = new THREE.TorusGeometry(S.rBase * 1.01, 0.0012, 4, 20, Math.PI * 0.9); z.rotateX(Math.PI / 2); z.rotateY(s.face + 0.5); z.translate(0, h * (0.06 + i * 0.05), 0); local.add(new THREE.Mesh(z, basic('#ffffff'))); }
  // Local frame: y the cup axis, z toward the lens side (the axis x world +z, then squared).
  const y = v3(s.axis), z0 = new THREE.Vector3(0, 0, 1), x = new THREE.Vector3().crossVectors(y, z0).normalize(), z = new THREE.Vector3().crossVectors(x, y).normalize();
  local.applyMatrix4(new THREE.Matrix4().makeBasis(x, y, z).setPosition(v3(s.base)));
  out.add(local);
  // Straw: white, from inside the cup (0.3 h on the axis) through the lid to the lips.
  const lo: V3 = [s.base[0] + s.axis[0] * h * 0.3, s.base[1] + s.axis[1] * h * 0.3, s.base[2] + s.axis[2] * h * 0.3];
  if (cr > 0) {
    // Crushed: the straw stands 0.05 m out of the caved lid, then bends about 40 deg toward the cup's local +x.
    const up: V3 = [s.base[0] + s.axis[0] * (h + 0.05), s.base[1] + s.axis[1] * (h + 0.05), s.base[2] + s.axis[2] * (h + 0.05)];
    const tip: V3 = [up[0] + 0.04 * Math.cos(0.7) * 0.9, up[1] + 0.06 * Math.cos(0.7), up[2] + 0.02];
    cone(out, lo, up, 0.0032, 0.0032, basic('#fbfbf7'), ink * 0.8); cone(out, up, tip, 0.0032, 0.0032, basic('#fbfbf7'), ink * 0.8);
  } else if (s.strawBend) {
    // W5.2 batch B: the straw kinks at the lid by `strawBend` (B03-SH02 fast sucking): the lid point pushed sideways off the lo -> lips line.
    const k: V3 = [s.base[0] + s.axis[0] * (h + 0.02), s.base[1] + s.axis[1] * (h + 0.02), s.base[2] + s.axis[2] * (h + 0.02)], d = Math.hypot(s.lips[0] - k[0], s.lips[1] - k[1], s.lips[2] - k[2]) * Math.tan(s.strawBend);
    const kk: V3 = [k[0] + d * 0.7, k[1], k[2] + d * 0.7];
    cone(out, lo, kk, 0.0032, 0.0032, basic('#fbfbf7'), ink * 0.8); cone(out, kk, s.lips, 0.0032, 0.0032, basic('#fbfbf7'), ink * 0.8);
  } else cone(out, lo, s.lips, 0.0032, 0.0032, basic('#fbfbf7'), ink * 0.8);
  return out;
};
const cupRz = (S: CupSpec['size'], k: number) => S.rBase + (S.rTop - S.rBase) * k;
/** PAO's bare forearm from the 3D wrist to the painted elbow (skin, slightly wider at the elbow). */
export const forearmGroup = (s: CupSpec, ink = 0.0012): THREE.Group => {
  const g = new THREE.Group(), w = v3(s.wrist), e = v3(s.elbow), d = e.clone().sub(w).normalize(), at = (k: number): V3 => { const q = w.clone().addScaledVector(d, k); return [q.x, q.y, q.z]; };
  cone(g, at(0.01), s.elbow, 0.024, 0.031, toon(PAO_TONE.skin, 0.25), ink);
  // Round elbow cap (AN15: the outside of the bend is one curve, no cut end where the 3D forearm meets the painted upper arm).
  const cap = new THREE.SphereGeometry(0.031, 20, 14); cap.translate(e.x, e.y, e.z); withInk(g, cap, toon(PAO_TONE.skin, 0.25), ink);
  return g;
};
/** `forearm` (default false since fix r1 F-06): the 3D forearm; off, the rig's painted forearm (face skin value and outline) runs to the wrist. */
/** W5.2: `hands` adds other five-finger arms to the same `Hands3D` (B01-SH04 LEFT index tap, B02-SH02 LEFT palm, B03-SH02 LEFT palm under
 *  the base), `occluders` adds depth stand-ins. Geometry is rebuilt when the spec changes (level animation) and disposed on change. */
export const CupLayer = ({cam, s, forearm = false, hands = [], occluders = []}: {cam: YCam; s: CupSpec; forearm?: boolean; hands?: Hand3DArm[]; occluders?: Occluder3D[]}) => {
  const camera = useMemo(() => threeCamOf(cam), [cam]);
  const scene = useMemo(() => { const g = new THREE.Group(); if (forearm) g.add(forearmGroup(s)); g.add(cupGroup(s, 0.0011, [cam.x, cam.y, cam.z])); return g; }, [s, forearm, cam]);
  useEffect(() => () => scene.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); }), [scene]);
  return (
    <>
      <ThreeCanvas width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}} camera={camera} linear flat dpr={1} gl={{alpha: true, antialias: true, preserveDrawingBuffer: true, localClippingEnabled: true}}>
        <primitive object={scene} />
      </ThreeCanvas>
      {/* Fix r1 F-07: a depth-only stand-in for the cup in the hand's canvas, so the thumb on the far side of the cup is hidden and only the
          fingers round its front read (the cup canvas lies under Hands3D and cannot hide a finger by itself). */}
      <Hands3D cam={cam} arms={[{hand: s.hand, elbow: s.elbow, handOnly: true}, ...hands]} occluders={[{capsule: [cupAt(s, 0.04), cupAt(s, 0.96)], r: cupR(s.size, 0.3 * s.size.h) * 0.9 * (1 - 0.6 * (s.crushed ?? 0))}, ...occluders]} />
    </>
  );
};
