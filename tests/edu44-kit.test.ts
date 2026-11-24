import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {PLATES} from '../src/painted/kit/plates';
import {OUTFIT_FAIR_IDS, WARDROBE_FAIR, WARDROBE_FAIR_INFO} from '../src/painted/kit/wardrobe-fair';
import {PEOPLE} from '../src/painted/kit/people';
import {edu44Shots} from '../src/painted/shots/edu44';

// EDU-EP44 kit intake (KIT-P01, W8.4, 24 Nov 2026): the filed assets stay registered where the catalogs look for them, and no kit module imports the episode.
test('EDU-EP44 intake: the three fair plates point at registered EDU44 shots', () => {
  const ids = new Set(edu44Shots.map((s) => s.id));
  const mine = PLATES.filter((p) => p.id.startsWith('PL-EDU-44-'));
  assert.deepEqual(mine.map((p) => p.id), ['PL-EDU-44-FAIR-TENT', 'PL-EDU-44-STACKS-CLOSE', 'PL-EDU-44-SCOOTER-CRATE']);
  for (const p of mine) { assert.ok(ids.has(p.shot), p.shot); assert.equal(p.palette.length, 5); }
});

test('EDU-EP44 intake: the fair outfits are listed, described and worn by kit people (no new person)', () => {
  assert.deepEqual([...OUTFIT_FAIR_IDS], ['fair-uncle', 'yai-floral', 'fair-mc']);
  for (const id of OUTFIT_FAIR_IDS) { assert.ok(WARDROBE_FAIR[id]); assert.ok(WARDROBE_FAIR_INFO[id].description.length > 20); }
  for (const id of ['man-elder', 'woman-elder', 'man-spiky']) assert.ok(PEOPLE[id as keyof typeof PEOPLE]);
});

test('EDU-EP44 intake: kit modules do not import the episode', () => {
  for (const f of ['fair-props', 'scooter', 'tongue-out', 'wardrobe-fair', 'fair-motions', 'slice3d']) {
    const src = readFileSync(new URL(`../src/painted/kit/${f}.${f === 'slice3d' ? 'tsx' : 'ts'}`, import.meta.url), 'utf8');
    assert.ok(!/from '\.\.\/edu44/.test(src), f);
  }
});
