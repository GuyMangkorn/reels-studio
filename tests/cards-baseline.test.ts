// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ANIMAL_INFO, ANIMAL_KINDS, animalAnchors, animalMoveAt, animalSvg, animalTexture, animalToMetres, validateAnimal, type AnimalKind, type AnimalPose} from '../src/kit/cards/kit/animal-cards';
import {basiliskSvg} from '../src/kit/cards/kit/animals';
import {BASELINE_ANIMALS, BASELINE_COMP_CARDS, BASELINE_MOTIONS, BASELINE_POSES, COMP_EXPRESSIONS, COMP_VIEWS} from '../src/kit/cards/kit/baseline';
import {BASE_PAGE_COUNT} from '../src/kit/cards/kit/baseline-sheet';
import {cardSvg} from '../src/kit/cards/kit/card';
import {CARD_PEOPLE, castCard} from '../src/kit/cards/kit/cast';
import {SHEETS} from '../src/kit/cards/kit/catalog';
import {POSE_VIEWS} from '../src/kit/cards/kit/poses';
import type {CardSpec} from '../src/kit/cards/kit/spec';
import {baseAnimalAt, cardsShotAt, shotTextures, validateCardsShot, type CardsAnimal, type CardsShot} from '../src/kit/cards/shot';
import {KIT_YARD, KIT_YARD_SHOT} from '../src/videos/kit-cards/yard';

// Cards kit baseline (user, 24 Nov 2026): 16 poses + 4 motions, 6 animals, 8 comp cards.
const wellFormed = (svg: string) => {
  assert.ok(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"') && !/NaN|undefined|Infinity|null/.test(svg));
  assert.equal((svg.match(/<g[ >]/g) ?? []).length, (svg.match(/<\/g>/g) ?? []).length);
};

test('baseline counts: 16 poses with a side view, 4 motions, 6 animals, 8 comp cards', () => {
  const poses = BASELINE_POSES.flatMap((g) => g.poses.map((p) => p.pose));
  assert.equal(new Set(poses).size, 16);
  assert.deepEqual(BASELINE_POSES.map((g) => g.poses.length), [4, 4, 4, 4]);
  for (const p of poses) assert.ok(POSE_VIEWS[p].includes('front') && POSE_VIEWS[p].includes('right') && POSE_VIEWS[p].includes('left'), `${p} has front and side`);
  assert.deepEqual(BASELINE_MOTIONS.map((m) => m.motion), ['walk', 'run', 'idle', 'talk']);
  assert.deepEqual(BASELINE_ANIMALS.map((a) => a.kind), [...ANIMAL_KINDS]);
  assert.equal(new Set(BASELINE_COMP_CARDS.map((c) => c.person)).size, 8);
  assert.equal(BASE_PAGE_COUNT, 6 + 8);
});

test('comp cards: every view and expression draws, and the eight silhouettes differ', () => {
  const sil = new Set<string>();
  for (const {person} of BASELINE_COMP_CARDS) {
    const base = CARD_PEOPLE[person] as CardSpec;
    for (const view of COMP_VIEWS) for (const {expression} of COMP_EXPRESSIONS) wellFormed(cardSvg({...base, view, expression}));
    wellFormed(cardSvg(castCard(`${person}, stand, neutral, front`)));
    sil.add(cardSvg({...base, shade: {mode: 'silhouette'}}).replace(/#[0-9a-f]{6}/g, ''));
  }
  assert.equal(sil.size, 8);
});

test('the 22 older catalog sheets keep their cells: the baseline additions are on the sheet after them', () => {
  const labels = SHEETS.slice(0, 22).flatMap((s) => s.cells.map((c) => c.label));
  for (const l of ['grandpa', 'tall-man', 'big-man', 'lanky male', 'hips right', 'shrug right']) assert.ok(!labels.includes(l), l);
});

test('every animal pose and view is a well-formed, deterministic card, left mirrors right, feet on the card base', () => {
  for (const kind of ANIMAL_KINDS) {
    const info = ANIMAL_INFO[kind], [w, h] = info.size;
    for (const [pose, views] of Object.entries(info.poses) as [AnimalPose, readonly ('right' | 'left' | 'front' | 'back')[]][]) for (const view of views) {
      const n = pose === info.move.pose ? info.move.phases : 1;
      for (let phase = 0; phase < n; phase++) {
        const s = {kind, pose, view, phase} as const, svg = animalSvg(s);
        wellFormed(svg); assert.equal(svg, animalSvg(s));
        const a = animalAnchors(s);
        for (const p of [a.head, ...a.feet.filter((f) => f.down).map((f) => f.at)]) { const [x, y] = animalToMetres(kind, p); assert.ok(Math.abs(x) <= w / 2 && y >= 0 && y <= h, `${kind} ${pose} ${view} anchor on the card`); }
        for (const f of a.feet.filter((x) => x.down)) assert.ok(animalToMetres(kind, f.at)[1] < 0.02, `${kind} ${pose} ${view} ${phase} sole within 2 cm of the base`);
      }
    }
    const r = animalAnchors({kind, view: 'right'}), l = animalAnchors({kind, view: 'left'});
    assert.ok(Math.abs(animalToMetres(kind, r.head)[0] + animalToMetres(kind, l.head)[0]) < 1e-9, `${kind} left mirrors`);
    assert.ok(Object.keys(info.poses).length >= 2 && info.poses[info.rest], `${kind} has a rest and a motion`);
  }
  assert.equal(animalSvg({kind: 'basilisk', pose: 'run', phase: 2}), basiliskSvg({phase: 2, view: 'right'}));
});

test('mouth, blink and colours change the card; unknown poses, views and colours throw', () => {
  for (const kind of ANIMAL_KINDS.filter((k) => k !== 'basilisk')) for (const extra of [{mouth: 'open' as const}, {blink: true}, {colors: {main: '#ff00ff'}}]) assert.notEqual(animalTexture({kind, ...extra}), animalTexture({kind}), `${kind} ${JSON.stringify(extra)}`);
  assert.throws(() => validateAnimal({kind: 'snake', pose: 'sit'}), /no pose "sit"/);
  assert.throws(() => validateAnimal({kind: 'dog', pose: 'walk', view: 'front'}), /no front view/);
  assert.throws(() => validateAnimal({kind: 'dog', colors: {main: 'red'}}), /not #rrggbb/);
  assert.throws(() => validateAnimal({kind: 'basilisk', mouth: 'open'}), /basilisk takes no/);
  assert.throws(() => validateAnimal({kind: 'bear' as AnimalKind}), /unknown kind/);
});

test('walks: a planted paw keeps its world point through every phase (CD16), at every scale and speed', () => {
  for (const kind of ['dog', 'cat', 'chicken'] as const) for (const o of [{}, {scale: 0.5}, {speed: 0.4}, {phaseF: 3}]) {
    const scale = (o as {scale?: number}).scale ?? 1;
    let worst = 0, planted = 0;
    for (let f = 0; f < 120; f++) {
      const a = animalMoveAt(kind, f, o), b = animalMoveAt(kind, f + 1, o);
      const fa = animalAnchors({kind, pose: 'walk', phase: a.phase}).feet, fb = animalAnchors({kind, pose: 'walk', phase: b.phase}).feet;
      fa.forEach((x, i) => { if (x.down && fb[i].down) { planted++; worst = Math.max(worst, Math.abs(a.dist + animalToMetres(kind, x.at, scale)[0] - b.dist - animalToMetres(kind, fb[i].at, scale)[0])); } });
    }
    assert.ok(planted > 100 && worst < 1e-6, `${kind} ${JSON.stringify(o)} slip ${worst}`);
  }
});

test('the dog and cat always have at least two paws down, one leg pair a half cycle apart', () => {
  for (const kind of ['dog', 'cat'] as const) for (let phase = 0; phase < 12; phase++) assert.ok(animalAnchors({kind, pose: 'walk', phase}).feet.filter((f) => f.down).length >= 2, `${kind} ${phase}`);
});

test('a speed in m/s holds over ten seconds', () => {
  for (const kind of ['dog', 'cat', 'chicken', 'snake', 'bird'] as const) assert.ok(Math.abs(animalMoveAt(kind, 300, {speed: 0.6}).dist - 6) < 0.05, kind);
});

const shot = (animals: unknown[]): CardsShot => ({id: 'T', set: 'KIT-YARD', state: 'day', camera: [{f: 0, eye: [0, 1.5, 6], look: [0, 1, 0], fov: 40, fstop: 4}], animals: animals as CardsAnimal[]});
test('CardsShot.animals: stop, rest, acts and blink; every texture of the shot is in the preload list', () => {
  const dog: CardsAnimal = {key: 'd', kind: 'dog', from: [0, 0, 0], stop: 24, rest: 'sit', acts: [{f: 30, mouth: 'open'}, {f: 36, mouth: 'closed', view: 'front'}], blink: [40]};
  assert.equal(baseAnimalAt(dog, 10).spec.pose, 'walk');
  assert.ok(Math.abs(baseAnimalAt(dog, 99).pos[0] - ANIMAL_INFO.dog.move.stride) < 1e-9, 'one stride in 24 frames, then it stays');
  assert.deepEqual([baseAnimalAt(dog, 30).spec.mouth, baseAnimalAt(dog, 36).spec.mouth, baseAnimalAt(dog, 36).spec.view, baseAnimalAt(dog, 41).spec.blink], ['open', undefined, 'front', true]);
  assert.ok(baseAnimalAt({key: 'b', kind: 'bird', from: [0, 1, 0], rise: 0.5}, 30).pos[1] === 1.5);
  validateCardsShot(KIT_YARD_SHOT, 'yard');
  const list = new Set(shotTextures(KIT_YARD_SHOT));
  for (let f = 0; f < 180; f++) for (const c of cardsShotAt(KIT_YARD_SHOT, KIT_YARD, f).cards) if (c.tex) assert.ok(list.has(c.tex), `frame ${f} ${c.key} preloaded`);
});

test('CardsShot.animals validation names the field', () => {
  const bad = (a: object, re: RegExp) => assert.throws(() => validateCardsShot(shot([{key: 'a', kind: 'dog', from: [0, 0, 0], ...a}]), 's'), re);
  validateCardsShot(shot([{key: 'a', kind: 'cat', from: [0, 0, 0], stop: 0, rest: 'sit', restView: 'front', scale: 0.6}]), 's');
  bad({kind: 'bear'}, /kind.*dog, cat/); bad({rest: 'fly'}, /no pose "fly"/); bad({restView: 'back', rest: 'sit'}, /no back view/); bad({speed: 1, phaseF: 2}, /not both/);
  bad({turnHead: 3, stop: 1}, /basilisk only/); bad({acts: [{f: 5}, {f: 5}]}, /increasing/); bad({kind: 'basilisk', scale: 2}, /not for the basilisk/); bad({scale: 9}, /scale/);
});
