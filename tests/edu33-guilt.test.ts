import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {test} from 'node:test';
import {drawAnimal, type AnimalDef, type AnimalPose} from '../src/painted/kit/animals';
import {ANIMALS} from '../src/painted/kit/animals-catalog';
import type {Painter} from '../src/painted/kit/painter';

const callLog = (def: AnimalDef, pose: AnimalPose, t: number) => {
  const log: string[] = [];
  const rec = (name: string) => (...args: unknown[]) => { log.push(JSON.stringify([name, ...args])); };
  const brush = new Proxy({}, {get: (_, key) => rec('brush.' + String(key))});
  const p = {brush, t, frame: Math.round(t * 30), alpha: 1, wash: rec('wash'), flat: rec('flat'),
    ink: rec('ink'), inkStill: rec('inkStill'), group: rec('group')} as unknown as Painter;
  drawAnimal(p, 33, def, [540, 1180], 650, pose, t);
  return log.join('\n');
};

test('legacy animal call logs match the pre-guilt checkout', () => {
  const hash = createHash('sha256');
  for (const def of Object.values(ANIMALS)) {
    for (const soft of [false, true]) {
      for (const view of ['front', 'left', 'right'] as const) {
        for (const state of ['stand', 'sit', 'lie'] as const) {
          for (const acting of [{}, {mouth: 'open', walk: 0.2, wag: 0.6, lid: 0.2, look: -0.3, catLook: 0.4}] as const) {
            const pose = {view, state, ...acting};
            const plain = callLog({...def, soft}, pose, 0.31);
            assert.equal(callLog({...def, soft}, {...pose, guilt: 0}, 0.31), plain);
            hash.update(plain).update('\n\n');
          }
        }
      }
    }
  }
  assert.equal(hash.digest('hex'), 'e5851b4af6bee1995a8656dd04e8e6426304d66deae9798952a13a3b85512216');
});

test('guilt is graded, clamps and remains deterministic across a return to rest', () => {
  for (const id of ['dog-golden', 'dog-thai', 'dog-black-lab'] as const) {
    const def = {...ANIMALS[id], soft: true};
    const pose = {view: 'front', state: 'sit'} as const;
    const plain = callLog(def, pose, 0.31);
    const mild = callLog(def, {...pose, guilt: 0.5}, 0.31);
    const full = callLog(def, {...pose, guilt: 1}, 0.31);
    assert.equal(new Set([plain, mild, full]).size, 3);
    assert.equal(callLog(def, {...pose, guilt: -1}, 0.31), plain);
    assert.equal(callLog(def, {...pose, guilt: 2}, 0.31), full);
    assert.equal(callLog(def, {...pose, guilt: 0}, 0.31), plain);
    assert.equal(callLog(def, {...pose, guilt: 0.5}, 0.31), mild);
  }
});

test('guilt leaves cats and unsupported dog poses alone', () => {
  const cat = ANIMALS['cat-orange-tabby'];
  const dog = ANIMALS['dog-golden'];
  for (const [def, pose] of [
    [cat, {view: 'front', state: 'sit'}],
    [dog, {view: 'left', state: 'sit'}],
    [dog, {view: 'front', state: 'stand'}],
  ] as const) {
    assert.equal(callLog(def, {...pose, guilt: 1}, 0.31), callLog(def, pose, 0.31));
  }
});
