import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makePainter, type Painter} from '../src/painted/kit/painter';
import {PEOPLE} from '../src/painted/kit/people';
import {PLATES} from '../src/painted/kit/plates';
import {OUTFIT_EDU52_IDS, WARDROBE_EDU52_INFO, dressEdu52, paleSick} from '../src/painted/kit/wardrobe-edu52';
import * as K from '../src/painted/kit/legs-seated3d';
import * as KC from '../src/painted/kit/iced-coffee-cup3d';
import {NON, NON_PALE} from '../src/painted/edu52/cast52';
import * as E from '../src/painted/edu52/legs-trial';
import * as EC from '../src/painted/edu52/cup52';
import {camFront, CUP52, NON_SIT} from '../src/painted/edu52/set-taxi';
import {edu52PlateShots} from '../src/painted/shots/edu52-plates';

// EDU-EP52 kit intake (KIT-P01, W8.4, 29 Nov 2026): the kit copies match the delivered episode code mark for mark; the sets are plates.

type Brush = Parameters<typeof makePainter>[0];
const marks = (fn: (p: Painter) => void) => {
  const log: string[] = [];
  const brush = new Proxy({}, {get: (_t, name) => (...args: unknown[]) => { log.push(`${String(name)}${JSON.stringify(args)}`); }}) as Brush;
  fn(makePainter(brush, {t: 0.4, frame: 12}));
  return log;
};

test('EDU-EP52 intake: office-shirt and the pale-sick tint are NON and NON_PALE', () => {
  assert.deepEqual(OUTFIT_EDU52_IDS.map((id) => !!WARDROBE_EDU52_INFO[id]), [true]);
  assert.deepEqual(dressEdu52(PEOPLE['man-parted']), NON);
  assert.deepEqual(paleSick(dressEdu52(PEOPLE['man-parted'])), NON_PALE);
});

test('EDU-EP52 intake: joined seated legs paint the same marks', () => {
  const hip = NON_SIT.hip, cam = camFront(E.TRIAL_LENS.front);
  for (const pose of ['LEGS_HOLD', 'LEGS_RELAX', 'LEGS_SIT', 'LEGS_TENSE'] as const) {
    assert.deepEqual(K[pose], E[pose]);
    assert.deepEqual(K.seatedLegs(NON, hip, K[pose]), E.trialLegs(NON, hip, E[pose]));
    const a = marks((p) => { K.paintSeatContact(p, cam, hip); K.paintSeatedLegsJoined(p, cam, NON, hip, K[pose]); });
    assert.ok(a.length > 20, pose);
    assert.deepEqual(a, marks((p) => { E.paintTrialSeatShadow(p, cam, hip); E.paintTrialLegs(p, cam, NON, hip, E[pose]); }), pose);
    assert.equal(K.seatedLegsVisible(cam, NON, hip, K[pose]), E.trialLegsVisible(cam, NON, hip, E[pose]));
  }
  assert.deepEqual(K.mixLegs(K.LEGS_SIT, K.LEGS_TENSE, 0.3), E.mixLegs(E.LEGS_SIT, E.LEGS_TENSE, 0.3));
  assert.deepEqual(K.aboveBelt(cam, NON, hip), E.trialAboveBelt(cam, NON, hip));
});

test('EDU-EP52 intake: the iced coffee cup builds the same meshes', () => {
  assert.deepEqual(KC.ICED_CUP, CUP52);
  assert.deepEqual(KC.ICED_STRAW, EC.STRAW52);
  const spec = {base: NON_SIT.cupGrip, axis: [0, 1, 0] as [number, number, number], decaf: true, toward: NON_SIT.hip, wobble: 2};
  const shape = (g: {traverse: (f: (o: any) => void) => void; updateMatrixWorld: (f: boolean) => void}) => {
    g.updateMatrixWorld(true);
    const out: unknown[] = [];
    g.traverse((o) => out.push([o.type, o.matrixWorld.elements.join(), o.geometry ? Array.from(o.geometry.attributes.position.array).join() : '', o.material?.color?.getHexString() ?? '', o.material?.opacity ?? '']));
    return out;
  };
  assert.deepEqual(shape(KC.icedCoffeeGroup(spec, [1, 1.2, 0])), shape(EC.cup52Group(spec, [1, 1.2, 0])));
  assert.deepEqual(KC.icedStrawTip(spec), EC.strawTip52(spec));
});

test('EDU-EP52 intake: four set plates are registered and paint', () => {
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-52-'));
  assert.equal(mine.length, 4);
  for (const p of mine) assert.ok(edu52PlateShots.some((s) => s.id === p.shot), p.id);
});
