import {test} from 'node:test';
import assert from 'node:assert/strict';
import {HAND_SIZE_BANDS, handDims, measureHand, type HandRatioId} from '../src/painted/kit/hand-size';
import {MID_ACTION_IDS, midCell} from '../src/painted/kit/mid-hands';
import {PEOPLE, type PersonId} from '../src/painted/kit/people';
import {type CastDef} from '../src/painted/kit/cast';

// KIT-HAND-SIZE (24 Nov 2026): the close-shot five-finger hand fits the painted arm it joins, for adults and children (a child's forearm is
// narrowed by its armScale in close shots: user pick "c", 24 Nov 2026).
const everyone = Object.keys(PEOPLE) as PersonId[];
const adults = (Object.keys(PEOPLE) as PersonId[]).filter((id) => (PEOPLE[id] as CastDef).armScale === undefined);

test('the hand model measures as the kit hand at size 1 (BOY: 13.7 cm long, knuckle row 6.5 cm, thenar 7.65 cm)', () => {
  const d = handDims(1);
  assert.ok(Math.abs(d.length - 0.137) < 0.002, `length ${d.length}`);
  assert.ok(Math.abs(d.knuckle - 0.065) < 0.002, `knuckle ${d.knuckle}`);
  assert.ok(Math.abs(d.thenar - 0.0765) < 0.002, `thenar ${d.thenar}`);
});

test('every close-shot hand of every cast and every MID_ACTIONS action is inside the hand-size bands', () => {
  assert.ok(adults.length >= 10, `adults ${adults.length}`);
  for (const person of everyone) {
    const def = PEOPLE[person] as CastDef;
    for (const action of MID_ACTION_IDS) {
      const c = midCell(action, 'front', 0, person);
      c.placed.forEach((q) => {
        const r = measureHand(def, 'close', {size: q.hand.size, foreScale: c.foreScale ?? 1});
        for (const id of Object.keys(HAND_SIZE_BANDS) as HandRatioId[]) {
          const [lo, hi] = HAND_SIZE_BANDS[id];
          assert.ok(r.ratios[id] >= lo && r.ratios[id] <= hi, `${person} ${action} ${q.side}: ${id} ${r.ratios[id].toFixed(3)} not in ${lo}-${hi}`);
        }
      });
    }
  }
});
