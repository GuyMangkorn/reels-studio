import type {CSSProperties, ReactNode} from 'react';
import {AbsoluteFill, Sequence} from 'remotion';
import {byAnchor} from '../../photo/kit/camera';
import {GooglyEyes, type EyeMood} from '../../photo/kit/GooglyEyes';
import {photoView} from '../../photo/kit/manifest';
import {PhotoAnimal} from '../../photo/kit/PhotoAnimal';
import {PhotoShot, Plate, WorldLayer} from '../../photo/kit/PhotoShot';
import {Mark} from '../nat-ep01/common';
import {GutCard} from './hard-gut';

/**
 * NAT-EP02-PIC-COVERS (Cover W6c.1, 4 Dec 2026): five cover pictures WITHOUT text, one per picture idea (cover-design skill, pick 1).
 * Overlay `nat02-cover-pics`, 30 f per scene, the picture is scene frame 15 (stills at 15, 45, 75, 105, 135). Photo-kit cutouts only
 * (public/photo-kit): wombat front view with the film's googly eyes, scat-cube-a/b/c, plates bush-burrow-dusk and rock-ledge-day,
 * the film's gut card (hard-gut.tsx). Nothing here is in an episode shot file; the film's composition does not import this file.
 *
 * Hook sheet (script R1.2; Boat fact-check short/fact-check.md):
 *  Promise: the viewer finds out why and how a wombat's poop is a cube (L02 confirms, L06-L08 how, L11-L13 why it is left on rocks).
 *  Stakes: no danger to a body; the stake is a wrong belief ("a dice") and the viewer's disgust vs curiosity: L01 breaks it (the dice is poop).
 *  Gaps: (1) is that a dice? L01-L02. (2) can poop really be a cube? L02. (3) how many a day? L05 (80-100). (4) who shapes it, the bottom? L06-L07
 *  (the gut, from inside). (5) how long is that gut? L09 (6-9 m vs a 1 m body), yes/no-ish. (6) why leave it on rocks? L11-L13.
 *  Never shown: the word "อึ" and the shaping inside the gut (L01, L06-L08).
 *
 * Calm band for the headline in every picture: y 300-620 (top), x 60-960. Safe zone y 240-1680, x < 960 (CV06).
 */
export const COVER_PICS = [
  {id: 'CV-A-face', note: 'Face and emotion: the wombat looks into the lens with huge googly eyes, a cube floats at its chest.'},
  {id: 'CV-B-cube', note: 'Subject close: one giant rounded cube in the foreground, the wombat peeks over it with eyes crossed on it.'},
  {id: 'CV-C-scale', note: 'Scale shock: a tiny wombat, wide-eyed, against the film\'s gut card that coils on and on.'},
  {id: 'CV-D-odd', note: 'Odd view: the cube\'s-eye view, the wombat looms from above in a dark vignette, half-lid, looking down.'},
  {id: 'CV-E-heap', note: 'Extreme number: a heap of cubes (80 to 100 a day), the wombat smug behind it on the rock.'},
] as const;

export const FRONT = photoView('wombat', 'front');
export const FRONT_MID = {x: (FRONT.eyes[0].x + FRONT.eyes[1].x) / 2, y: (FRONT.eyes[0].y + FRONT.eyes[1].y) / 2};
export const CUBE = photoView('scat-cube-a', '3q-L');
const F = 15;

const Eyes = ({look = [{x: 0, y: 0}, {x: 0, y: 0}], mood = 'normal', scale}: {
  look?: readonly [{x: number; y: number}, {x: number; y: number}]; mood?: EyeMood; scale: number;
}) => <svg style={{position: 'absolute', inset: 0, overflow: 'visible'}} width={FRONT.w} height={FRONT.h} viewBox={`0 0 ${FRONT.w} ${FRONT.h}`}>
  {FRONT.eyes.map((e, i) => <GooglyEyes key={i} eyes={[e]} look={look[i]} mood={mood} scale={scale} frame={F}/>)}
</svg>;

export const Wombat = ({s, ex, ey, ...eyes}: {s: number; ex: number; ey: number; look?: readonly [{x: number; y: number}, {x: number; y: number}]; mood?: EyeMood; scale: number}) =>
  <PhotoAnimal id="wombat" view="front" {...byAnchor(FRONT, s, FRONT_MID, ex, ey)} motions={[]} shadow={false} eyes={false} frame={F}
    front={<Eyes {...eyes}/>}/>;

export const Cube = ({id = 'scat-cube-a', x, floorY, w, rotate = 0}: {id?: string; x: number; floorY: number; w: number; rotate?: number}) =>
  <PhotoAnimal id={id} view="3q-L" x={x} floorY={floorY} width={w} motions={[]} eyes={false} shadow={false} rotate={rotate} frame={F}/>;

const Vignette = ({a, y = '45%', inner = 45}: {a: number; y?: string; inner?: number}) =>
  <AbsoluteFill style={{background: `radial-gradient(ellipse 95% 70% at 50% ${y}, rgba(0,0,0,0) ${inner}%, rgba(8,4,2,${a}) 100%)`}}/>;
const EdgeTop = ({a, h = 760}: {a: number; h?: number}) =>
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: h, background: `linear-gradient(to bottom, rgba(10,6,3,${a}), rgba(10,6,3,0))`} as CSSProperties}/>;

/** A: front view s 0.92, eyes at y 1010 (ears about y 600), band above is the blurred forest. Cube floats at the chest. */
export const PicA = () => <PhotoShot frames={30}>
  <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={12}/>
  <WorldLayer>
    <Wombat s={0.92} ex={540} ey={1010} scale={3.4}/>
  </WorldLayer>
  <WorldLayer factor={1.15}>
    <Cube x={540} floorY={1560 + 150 * (CUBE.h / CUBE.w)} w={300} rotate={-6}/>
  </WorldLayer>
  <EdgeTop a={0.45}/>
  <Vignette a={0.45}/>
</PhotoShot>;

/** B: giant cube foreground (w 760, centred, bottom y 1700), wombat head s 0.6 behind, eyes crossed down at the cube. */
const PicB = () => <PhotoShot frames={30}>
  <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={14}/>
  <WorldLayer>
    <Wombat s={0.62} ex={540} ey={800} scale={3.0} look={[{x: 0.6, y: 0.85}, {x: -0.6, y: 0.85}]}/>
  </WorldLayer>
  <WorldLayer factor={1.15}>
    <Cube x={540} floorY={1690} w={700} rotate={-4}/>
  </WorldLayer>
  <EdgeTop a={0.4}/>
  <Vignette a={0.4}/>
</PhotoShot>;

/** C: the film's gut card (end state, g 900) on the blurred burrow, a small wide-eyed wombat at the lower right looking up at it. */
const PicC = () => <PhotoShot frames={30}>
  <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={14} dim={0.25}/>
  <GutCard g={900} m={[1, 0, 0, 1, 0, -20]}/>
  <WorldLayer>
    <Wombat s={0.55} ex={790} ey={1400} scale={3.4} mood="scared" look={[{x: -0.6, y: -0.8}, {x: -0.6, y: -0.8}]}/>
  </WorldLayer>
  <EdgeTop a={0.35} h={680}/>
</PhotoShot>;

/** D: dark dim plate, heavy vignette, wombat head big and low (s 1.2, eyes y 1130), bored half-lids looking down, the cube blurred at the bottom edge. */
const PicD = () => <PhotoShot frames={30}>
  <Plate id="bush-burrow-dusk" zoom={1.1} top={-200} blur={16} dim={0.55}/>
  <WorldLayer>
    <Wombat s={1.2} ex={540} ey={1140} scale={3.2} mood="bored" look={[{x: 0, y: 0.9}, {x: 0, y: 0.9}]}/>
  </WorldLayer>
  <AbsoluteFill style={{background: 'linear-gradient(to bottom, rgba(20,8,0,0.35), rgba(60,20,0,0.15))', mixBlendMode: 'multiply'}}/>
  <EdgeTop a={0.75} h={820}/>
  <Vignette a={0.8} y="55%" inner={30}/>
</PhotoShot>;

/** Seeded heap: rows from the back (y 1290) to the front (y 1690), three cube variants, tilted. */
const rnd = (n: number) => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const HEAP = (() => {
  const rows = [{y: 1420, n: 3, w: 190}, {y: 1500, n: 4, w: 200}, {y: 1585, n: 5, w: 215}, {y: 1690, n: 5, w: 235}];
  const out: {id: string; x: number; y: number; w: number; rot: number}[] = [];
  rows.forEach((r, ri) => {
    for (let k = 0; k < r.n; k++) {
      const seed = ri * 10 + k;
      const span = (r.n - 1) * (r.w * 0.82);
      out.push({id: ['scat-cube-a', 'scat-cube-b', 'scat-cube-c'][Math.floor(rnd(seed) * 3)], x: 540 - span / 2 + k * r.w * 0.82 + (rnd(seed + 50) - 0.5) * 28,
        y: r.y + (rnd(seed + 90) - 0.5) * 24, w: r.w * (0.93 + rnd(seed + 7) * 0.14), rot: (rnd(seed + 3) - 0.5) * 34});
    }
  });
  return out;
})();
/** E: day rock plate, the wombat peeks over a heap of cubes (eyes smug half-lid at the lens). */
const PicE = () => <PhotoShot frames={30}>
  <Plate id="rock-ledge-day" zoom={1.15} top={0} blur={4}/>
  <WorldLayer>
    <Wombat s={0.6} ex={540} ey={900} scale={3.2} mood="bored"/>
  </WorldLayer>
  <WorldLayer factor={1.15}>
    {HEAP.map((c, i) => <Cube key={i} id={c.id} x={c.x} floorY={c.y} w={c.w} rotate={c.rot}/>)}
  </WorldLayer>
  <EdgeTop a={0.35} h={700}/>
</PhotoShot>;

const BODY: Record<(typeof COVER_PICS)[number]['id'], () => ReactNode> = {
  'CV-A-face': PicA, 'CV-B-cube': PicB, 'CV-C-scale': PicC, 'CV-D-odd': PicD, 'CV-E-heap': PicE,
};

/** Overlay `nat02-cover-pics`. */
export const NatEp02CoverPics = () => <AbsoluteFill style={{background: '#000'}}>
  {COVER_PICS.map((s, i) => {
    const Body = BODY[s.id];
    return <Sequence key={s.id} from={i * 30} durationInFrames={30} name={s.id}>
      <Body/>
      <Mark/>
    </Sequence>;
  })}
</AbsoluteFill>;
