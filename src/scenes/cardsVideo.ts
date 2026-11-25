import type {CrimeSet} from '../kit/cards/sets/types';
import type {Timeline} from './types';

/**
 * Cards in 3D with the Blender (EEVEE) renderer: the shot data stays `Scene.cards3d`; `scripts/cards-blender.mjs` renders it
 * headless and the scene plays the result from `Scene.cardsVideo`. Choice and rules: docs/delivery-workflow.md#cards-renderer.
 */

/** A set modelled in Blender: `blend` is a repository path; its mesh objects are drawn together with
 * `StageSet.shapes` (library props, `src/kit/cards/sets/props/`) and replace `ground`. Sky, fog, ambient, sun and lights come from `build()`. The three.js renderer ignores `blend`. */
export type BlendSet<S extends string = string> = CrimeSet<S> & {blend: string};
export const blendOf = (set: CrimeSet): string | undefined => (set as Partial<BlendSet>).blend;

/** `public/` path of the rendered video of one shot. */
export const cardsVideoSrc = (dir: string, shotId: string) => `blender/${dir}/${shotId}.mp4`;

/** Plays every cards shot of a timeline from its EEVEE render in `public/blender/<dir>/`; with `only`, just those shot ids. */
export const onBlender = (timeline: Timeline, dir: string, only?: readonly string[]): Timeline =>
  timeline.map((s) => (s.cards3d && (!only || only.includes(s.cards3d.id)) ? {...s, cardsVideo: cardsVideoSrc(dir, s.cards3d.id)} : s));
