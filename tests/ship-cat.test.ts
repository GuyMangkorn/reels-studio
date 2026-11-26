import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {animalAnchors, animalSvg, animalTexture, type AnimalSpec} from '../src/kit/cards/kit/animal-cards';
import {SHIP_CAT_POSES, SHIP_CAT_VIEWS} from '../src/kit/cards/kit/ship-cat';
import {SHIP_IDS, shipSvg} from '../src/kit/cards/sets/ships';

// EDU-EP46 D1/D4 (25 Nov 2026). Hash of the baseline specs measured on the kit before the ship cat (reels-kit 105f685).
const BASE: AnimalSpec[] = [{kind: 'cat'}, {kind: 'cat', view: 'front'}, {kind: 'cat', pose: 'stand', view: 'back'}, {kind: 'cat', pose: 'walk', phase: 5}, {kind: 'cat', pose: 'sit', view: 'left', blink: true, mouth: 'open', colors: {main: '#1d1b22', belly: '#f4f1ea', mark: '#1d1b22', accent: '#e7a3a8'}}, {kind: 'dog'}];
test('baseline animals unchanged byte for byte', () => {
  assert.equal(createHash('sha256').update(BASE.map((s) => animalSvg(s)).join('|')).digest('hex'), '89ae16203dd587109e570659e730497a68f2609dd3d9d8ff5f2060f526534df5');
});
test('every ship-cat pose and view draws, deterministic, with distinct textures per face and state', () => {
  for (const pose of SHIP_CAT_POSES) for (const view of SHIP_CAT_VIEWS[pose]) {
    const s: AnimalSpec = {kind: 'cat', pose: pose as AnimalSpec['pose'], view, look: 'A'};
    assert.equal(animalSvg(s), animalSvg(s));
    assert.match(animalSvg(s), /^<svg /);
  }
  const t = (o: Partial<AnimalSpec>) => animalTexture({kind: 'cat', pose: 'sit', view: 'front', ...o});
  assert.equal(new Set([t({}), t({look: 'A'}), t({face: 'alarm'}), t({state: 'soaked'}), t({look: 'C'})]).size, 5);
});
test('ship-cat anchors: grip on held and cradle, rest on melt', () => {
  assert.ok(animalAnchors({kind: 'cat', pose: 'held', look: 'A'}).grip);
  assert.ok(animalAnchors({kind: 'cat', pose: 'cradle', look: 'A'}).grip);
  assert.ok(animalAnchors({kind: 'cat', pose: 'melt', look: 'A'}).rest);
});
test('ship-cat validation', () => {
  assert.throws(() => animalSvg({kind: 'cat', pose: 'held', view: 'right'}), /no right view/);
  assert.throws(() => animalSvg({kind: 'cat', look: 'Z' as never}), /look/);
  assert.throws(() => animalSvg({kind: 'cat', face: 'alarm', colors: {main: '#000000'}}), /not colors/);
});
test('ship cards carry no text', () => {
  for (const id of SHIP_IDS) assert.doesNotMatch(shipSvg(id), /<text/);
});

// EDU-EP46 D2/D6 pass 2 (25 Nov 2026): RN rating outfit, cap and hold poses; the over layer and the held-cat placement.
import {cardOverTexture, cardTexture} from '../src/kit/cards/kit/card';
import {HOLD_POSES, holdAt} from '../src/kit/cards/kit/hold';
import type {CardSpec} from '../src/kit/cards/kit/spec';
const RN: CardSpec = {build: 'adult', skin: 'light', hair: 'crop', beard: 'full', hat: 'rn-cap', outfit: 'rn-jumper'};
test('rn-jumper and rn-cap draw in every view, with no text element', () => {
  for (const view of ['front', 'right', 'left', 'back'] as const) for (const hat of ['rn-cap', 'rn-cap-back'] as const) {
    const url = cardTexture({...RN, hat, view}); assert.ok(url.startsWith('data:image/svg+xml')); assert.ok(!decodeURIComponent(url).includes('<text'));
  }
  assert.ok(cardTexture({...RN, build: 'tall', hat: 'rn-cap-back'}));
});
test('over layer: only the layer poses have one', () => {
  assert.equal(cardOverTexture(RN), undefined);
  for (const pose of ['cradle-cat', 'lift-down', 'pat'] as const) assert.ok(cardOverTexture({...RN, pose})); // pat: B46-07, the patting forearm and mitten with a paper gap on the black cat
  assert.equal(cardOverTexture({...RN, pose: 'pat', view: 'right'}), undefined); // profile: the layer is front only
});
test('holdAt: the cat sits on the forearm at the chest, between the mittens, under the patting hand', () => {
  assert.deepEqual([...HOLD_POSES], ['cradle-cat', 'lift-down', 'pat']);
  const [u, ny] = holdAt({...RN, pose: 'cradle-cat'}, {kind: 'cat', pose: 'cradle', view: 'front'}, 0.6);
  assert.ok(Math.abs(u - 0.128) < 0.01 && Math.abs(ny - 0.836) < 0.01, `cradle base ${u}, ${ny}`);
  const [lu] = holdAt({...RN, pose: 'lift-down'}, {kind: 'cat', pose: 'held', view: 'front'}, 0.6);
  assert.ok(Math.abs(lu) < 1e-9);
  const [pu, pny] = holdAt({...RN, pose: 'pat'}, {kind: 'cat', pose: 'sit', view: 'front'}, 0.6);
  assert.ok(pu < -0.3 && pny > 0.3 && pny < 0.6, `pat base ${pu}, ${pny}`);
  assert.throws(() => holdAt({...RN, pose: 'stand'}, {kind: 'cat', pose: 'cradle', view: 'front'}, 0.6));
});

// EDU-EP46 B46-09 / B46-10 (26 Nov 2026): faces blink and meow, the blink and open-mouth flags on the ship cat; the arms-down card.
import {SHIP_CAT_FACES} from '../src/kit/cards/kit/ship-cat';
import {ARMS_DOWN_SIZE, armsDownAt, armsDownJoints, armsDownSvg, armsDownTexture} from '../src/kit/cards/kit/forearms';
import {animalToMetres} from '../src/kit/cards/kit/animal-cards';
import {validateCardsShot} from '../src/kit/cards/shot';
test('ship-cat faces blink and meow draw distinct, front and right, and the flags reach the head', () => {
  assert.ok(SHIP_CAT_FACES.includes('blink') && SHIP_CAT_FACES.includes('meow'));
  for (const view of ['front', 'right'] as const) {
    const t = (o: Partial<AnimalSpec>) => animalTexture({kind: 'cat', pose: 'sit', view, look: 'A', ...o});
    assert.equal(new Set([t({face: 'deadpan'}), t({face: 'blink'}), t({face: 'meow'}), t({face: 'content'})]).size, 4);
    assert.equal(animalSvg({kind: 'cat', pose: 'sit', view, look: 'A', face: 'deadpan', blink: true}), animalSvg({kind: 'cat', pose: 'sit', view, look: 'A', face: 'blink'}));
    assert.equal(animalSvg({kind: 'cat', pose: 'sit', view, look: 'A', face: 'deadpan', mouth: 'open'}), animalSvg({kind: 'cat', pose: 'sit', view, look: 'A', face: 'meow'}));
  }
  assert.doesNotThrow(() => animalSvg({kind: 'cat', pose: 'cling', state: 'soaked', face: 'meow'}));
  assert.equal(animalSvg({kind: 'cat', pose: 'cling', look: 'A'}), animalSvg({kind: 'cat', pose: 'cling', look: 'A', face: 'deadpan'})); // deadpan unchanged by the new faces
});
test('sailor1-forearms: deterministic, no text, adult bones, mittens meet the held cat grip', () => {
  assert.equal(armsDownSvg().toString(640, 1280), armsDownSvg().toString(640, 1280));
  assert.ok(!decodeURIComponent(armsDownTexture()).includes('<text'));
  assert.deepEqual(ARMS_DOWN_SIZE, [0.5, 1.0]);
  const j = armsDownJoints();
  assert.ok(Math.abs(j.upper - 0.30) < 0.01 && Math.abs(j.fore - 0.28) < 0.01, `bones ${j.upper} ${j.fore}`);
  assert.ok(j.hand[0] < 0, 'RIGHT arm drawn on screen left (person faces the lens)');
  const cat: AnimalSpec = {kind: 'cat', pose: 'held', view: 'front', look: 'A', state: 'soaked'}, [u, ny] = armsDownAt(cat, 0.8);
  const grip = animalToMetres('cat', animalAnchors(cat).grip!, 0.8);
  assert.ok(Math.abs(u - grip[0]) < 1e-9 && Math.abs(ny + j.hand[1] - grip[1]) < 1e-9);
  assert.throws(() => armsDownAt({kind: 'cat', pose: 'sit', look: 'A'}, 0.8), /grip/);
});
test('a prop may follow an animal by its key (B46-10)', () => {
  const shot = {id: 'T', set: 'X', camera: [{f: 0, eye: [0, 1, 2], look: [0, 0, 0], fov: 40, fstop: 16}], animals: [{key: 'cat', kind: 'cat', from: [0, 0, 0], stop: 0, look: 'A'}],
    props: [{key: 'arms', tex: armsDownTexture(), size: ARMS_DOWN_SIZE, follow: {cast: 'cat', rel: [{f: 0, pos: [0, 0.2, 0.1]}]}}]};
  assert.doesNotThrow(() => validateCardsShot(shot, 'shot'));
  assert.throws(() => validateCardsShot({...shot, props: [{...shot.props[0], follow: {cast: 'dog', rel: [{f: 0, pos: [0, 0, 0]}]}}]}, 'shot'), /cast card or animal/);
});
