// test-scope: shared
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {cardSvg} from '../src/kit/cards/kit/card';
import {CARD_PEOPLE_EDU46, castEdu46} from '../src/kit/cards/kit/cast-edu46';
import {SAILOR1, SAILOR2} from '../src/kit/cards/kit/ship-cat-sheet';
import {POSE_VIEWS} from '../src/kit/cards/kit/poses';
import {validateCard} from '../src/kit/cards/kit/spec';
import {boundsOf} from '../src/kit/cards/sets/props/bounds';
import cushion from '../src/kit/cards/sets/props/furniture/cushions/cushion-round';
import plank from '../src/kit/cards/sets/props/marine/planks/plank-clawed';
import bubble from '../src/kit/cards/sets/props/symbols/bubbles/thought-bubble';
import qmark from '../src/kit/cards/sets/props/symbols/marks/question-mark';

test('EDU-EP46 rn-rating templates are the episode sailors, valid and well-formed in every view', () => {
  const a = castEdu46('rn-rating + rn-jumper, cradle-cat, happy, front'), b = castEdu46('rn-rating-tall + rn-jumper, pat, smug, front');
  for (const c of [a, b]) { validateCard(c, POSE_VIEWS); assert.ok(cardSvg(c).startsWith('<svg')); }
  assert.equal(a.beard, 'full'); assert.equal(b.hat, 'rn-cap-back');
  for (const [t, base] of [[CARD_PEOPLE_EDU46['rn-rating'], SAILOR1], [CARD_PEOPLE_EDU46['rn-rating-tall'], SAILOR2]] as const) {
    for (const k of ['build', 'skin', 'hair', 'beard', 'hat', 'outfit'] as const) assert.equal(t[k], base[k], k);
  }
  for (const view of ['front', 'right', 'left', 'back'] as const) validateCard({...castEdu46('rn-rating'), view}, POSE_VIEWS);
  assert.throws(() => castEdu46('nobody'), /unknown EDU-EP46 person/);
});

test('EDU-EP46 filed props build, rest on the floor and carry no text', () => {
  for (const d of [cushion, plank, bubble, qmark]) {
    const shapes = d.build(d.params), b = boundsOf(d);
    assert.ok(shapes.length >= 1 && Math.abs(b.min.y) < 0.006, d.id);
  }
  assert.equal(plank.build({...plank.params, marks: 0}).length, 4);
  assert.equal(plank.build(plank.params).length, 13);
  assert.ok(cushion.build({...cushion.params, h: 0.12})[0].size[1] === 0.12);
});
