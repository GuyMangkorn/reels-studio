// Turns one `Scene.cards3d` shot into plain data for Blender (scripts/cards-blender/render.py): per-frame cards, camera and
// grade, the set's triangles and lights. Pure: no file access, so tests can call it.
import {createHash} from 'node:crypto';
import * as THREE from 'three';
import {shadowAway} from '../../src/kit/cards/sets/render';
import type {CrimeSet, StageSet, StageShape, V3} from '../../src/kit/cards/sets/types';
import {cardsShotAt, type CardsShot} from '../../src/kit/cards/shot';
import {blendOf} from '../../src/scenes/cardsVideo';

export const CANVAS = 2048;
/** Blender world: (x, -z, y). */
const B = (p: readonly number[]): V3 => [p[0], -p[2], p[1]];
const r5 = (n: number) => Math.round(n * 1e5) / 1e5;
export const texId = (t: string) => (t.startsWith('data:') ? createHash('sha1').update(t).digest('hex').slice(0, 16) : t);
const linear = (c: string, gain = 1): V3 => new THREE.Color(c).multiplyScalar(gain).toArray().map(r5) as V3;

/** Share of the 2048 px texture canvas an SVG data URL covers, drawn from its top left corner at its own size (at most the canvas). */
export const texCover = (t: string): {w: number; h: number; cw: number; ch: number} => {
  if (!t.startsWith('data:')) return {w: 0, h: 0, cw: 1, ch: 1};
  const body = t.slice(t.indexOf(',') + 1), head = t.slice(0, t.indexOf(',')).includes(';base64') ? Buffer.from(body, 'base64').toString('utf8') : decodeURIComponent(body);
  const tag = /<svg[^>]*>/.exec(head)?.[0] ?? '';
  const box = /viewBox=["'][-\d.]+[ ,]+[-\d.]+[ ,]+([\d.]+)[ ,]+([\d.]+)/.exec(tag);
  const w = Number(/\swidth=["']([\d.]+)/.exec(tag)?.[1] ?? box?.[1]), h = Number(/\sheight=["']([\d.]+)/.exec(tag)?.[1] ?? box?.[2]);
  if (!(w > 0 && h > 0)) throw new Error('cards-blender: a texture SVG has no size');
  const k = Math.min(1, CANVAS / Math.max(w, h));
  return {w: w * k, h: h * k, cw: (w * k) / CANVAS, ch: (h * k) / CANVAS};
};

// Same primitives as `geometryOf` in src/kit/cards/sets/render.tsx (not exported there).
const geometryOf = (s: StageShape): THREE.BufferGeometry => {
  const z = s.size, seg = s.segments;
  switch (s.kind) {
    case 'box': return new THREE.BoxGeometry(z[0], z[1], z[2]);
    case 'cyl': return new THREE.CylinderGeometry(z[0], z[2] ?? z[0], z[1], seg ?? 12, 1, !!s.open);
    case 'cone': return new THREE.CylinderGeometry(z[2] ?? 0, z[0], z[1], seg ?? 16, 1, !!s.open);
    case 'plane': return new THREE.PlaneGeometry(z[0], z[1]);
    case 'prism': {
      const [w, h, d] = z, g = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-w / 2, -h / 2), new THREE.Vector2(w / 2, -h / 2), new THREE.Vector2(0, h / 2)]), {depth: d, bevelEnabled: false});
      return g.translate(0, 0, -d / 2);
    }
    case 'sphere': return new THREE.IcosahedronGeometry(z[0], seg ?? 1);
    case 'torus': return new THREE.TorusGeometry(z[0], z[1], 8, seg ?? 24);
    case 'sprite': return new THREE.PlaneGeometry(z[0], z[1]);
  }
};

export type MeshSpec = {mat: string; cast: boolean; pos: number[]; nor: number[]; uv: number[]; idx: number[]};
export type MatSpec = {kind: 'lit' | 'unlit' | 'add'; color: V3; tex?: string; opacity: number; double: boolean; fog: boolean};
type Cards = {tex: string; quad: [number, number]; pos: V3; yaw: number; sx: number; sy: number; lit: boolean; shadow: boolean; tint: V3; away: V3}[];
export type ShotSpec = {
  id: string; width: number; height: number; fps: number; blend?: string; state: string; hide: string[];
  mats: Record<string, MatSpec>; meshes: MeshSpec[]; envs: unknown[]; textures: Record<string, {src: string; cover: [number, number]}>;
  frames: {env: number; meshes: number[]; cards: Cards; eye: V3; look: V3; focus: number; fov: number; fstop: number; grade?: unknown}[];
};

/** What the EEVEE route does not draw; a shot that uses one stays on three.js. */
export const unsupported = (set: StageSet, grade?: {chroma?: number; band?: unknown; weave?: readonly number[]; soft?: number}): string[] => [
  ...(set.rain ? ['rain'] : []),
  ...(grade?.chroma ? ['grade.chroma'] : []), ...(grade?.band ? ['grade.band'] : []), ...(grade?.weave?.some(Boolean) ? ['grade.weave'] : []), ...(grade?.soft ? ['grade.soft'] : []),
  ...set.lights.filter((l) => (l.decay ?? 2) !== 2).map((l) => `light ${l.name} decay`),
];

/** The data for shot-local frames `frames` (default every frame of `count`). */
export const shotSpec = (shot: CardsShot, set: CrimeSet, o: {width: number; height: number; fps: number; frames: readonly number[]}): ShotSpec => {
  const out: ShotSpec = {id: shot.id, width: o.width, height: o.height, fps: o.fps, blend: blendOf(set), state: shot.state ?? set.states[0], hide: shot.hide ?? [], mats: {}, meshes: [], envs: [], textures: {}, frames: []};
  const meshKeys = new Map<string, number>(), envKeys = new Map<string, number>();
  const tex = (t: string) => {
    const id = texId(t);
    if (!out.textures[id]) {const c = texCover(t); out.textures[id] = {src: t, cover: [c.cw, c.ch]};}
    return id;
  };
  const matOf = (s: StageShape): string => {
    const m: MatSpec = {kind: s.blend === 'add' ? 'add' : s.emissive || s.kind === 'sprite' ? 'unlit' : 'lit', color: linear(s.color, s.emissive || s.blend === 'add' || s.kind === 'sprite' ? s.glow ?? 1 : 1), ...(s.tex ? {tex: tex(s.tex)} : {}),
      opacity: s.opacity ?? 1, double: s.side === 'double' || s.kind === 'plane' || s.kind === 'sprite' || s.blend === 'add', fog: s.blend !== 'add' && s.kind !== 'sprite'};
    const k = createHash('sha1').update(JSON.stringify(m)).digest('hex').slice(0, 10);
    out.mats[k] = m;
    return k;
  };
  const meshOf = (s: StageShape, eye: V3): number => {
    const key = JSON.stringify(s) + (s.kind === 'sprite' ? eye.join() : '');
    const had = meshKeys.get(key);
    if (had !== undefined) return had;
    const g = geometryOf(s), q = new THREE.Quaternion();
    if (s.kind === 'sprite') q.setFromRotationMatrix(new THREE.Matrix4().lookAt(new THREE.Vector3(...eye), new THREE.Vector3(...s.pos), new THREE.Vector3(0, 1, 0)));
    else q.setFromEuler(new THREE.Euler(...(s.rot ?? [0, 0, 0])));
    const m4 = new THREE.Matrix4().compose(new THREE.Vector3(...s.pos), q, new THREE.Vector3(...(s.scale ?? [1, 1, 1])));
    g.applyMatrix4(m4);
    const p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv, cover = s.tex ? out.textures[tex(s.tex)].cover : [1, 1];
    const pos: number[] = [], nor: number[] = [], uv: number[] = [];
    for (let i = 0; i < p.count; i++) {
      pos.push(...B([p.getX(i), p.getY(i), p.getZ(i)]).map(r5)); nor.push(...B([n.getX(i), n.getY(i), n.getZ(i)]).map(r5));
      uv.push(r5(u.getX(i) * cover[0]), r5(1 - (1 - u.getY(i)) * cover[1]));
    }
    const lit = !s.emissive && s.blend !== 'add' && s.kind !== 'sprite', opacity = s.opacity ?? 1;
    out.meshes.push({mat: matOf(s), cast: lit && (s.castShadow ?? opacity >= 0.5), pos, nor, uv, idx: g.index ? [...g.index.array] : [...Array(p.count).keys()]});
    g.dispose();
    meshKeys.set(key, out.meshes.length - 1);
    return out.meshes.length - 1;
  };
  for (const f of o.frames) {
    const at = cardsShotAt(shot, set, f, o.fps), bad = unsupported(at.set, at.grade);
    if (bad.length) throw new Error(`cards-blender ${shot.id} frame ${f}: not supported in EEVEE: ${bad.join(', ')}; keep this shot on three.js`);
    const g = at.set.ground, shapes: StageShape[] = [...at.set.shapes];
    if (g && !out.blend) shapes.unshift({name: '__ground', kind: 'plane', pos: [0, g.y ?? 0, 0], rot: [-Math.PI / 2, 0, 0], size: [g.size ?? 80, g.size ?? 80], color: g.color, castShadow: false});
    const s = at.set.sun, env = {sky: linear(at.set.sky), fog: {...at.set.fog, color: linear(at.set.fog.color)}, ambient: {sky: linear(at.set.ambient.sky), ground: linear(at.set.ambient.ground), intensity: at.set.ambient.intensity},
      sun: s && {dir: B(s.dir), color: linear(s.color), intensity: s.intensity, cast: s.castShadow ?? true},
      lights: at.set.lights.map((l) => ({kind: l.kind, pos: B(l.pos), target: B(l.target ?? [l.pos[0], 0, l.pos[2]]), color: linear(l.color), intensity: l.intensity, angle: l.angle ?? Math.PI / 4, penumbra: l.penumbra ?? 0.5, cast: !!l.castShadow}))};
    const ek = JSON.stringify(env);
    if (!envKeys.has(ek)) {envKeys.set(ek, out.envs.length); out.envs.push(env);}
    const c = at.camera;
    out.frames.push({
      env: envKeys.get(ek)!, meshes: shapes.map((x) => meshOf(x, c.eye)),
      cards: [...(at.set.cards ?? []), ...at.cards].map((k) => ({tex: tex(k.tex), quad: k.size, pos: B(k.pos).map(r5) as V3, yaw: r5(k.yaw ?? 0), sx: r5(k.sx ?? 1), sy: r5(k.sy ?? 1), lit: k.lit ?? true, shadow: k.shadow ?? true, tint: k.tint ?? [1, 1, 1], away: B(shadowAway(at.set, k.pos)).map(r5) as V3})),
      eye: B(c.eye), look: B(c.look), focus: new THREE.Vector3(...c.focus).distanceTo(new THREE.Vector3(...c.eye)), fov: c.fov, fstop: c.fstop, grade: at.grade,
    });
  }
  return out;
};
