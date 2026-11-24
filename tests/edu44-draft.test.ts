import {test} from 'node:test';
import assert from 'node:assert/strict';
import {EDU44_TIMING} from '../src/painted/edu44/plate';
import {EP44_CAPTION_CARDS, pose} from '../src/videos/edu-ep44/captions';
import episode from '../src/videos/edu-ep44';
import type {VideoDefinition} from '../src/videos/types';

test('EDU-EP44-SHORT W5.3: registers the delivery composition, the plates cut and one composition per shot', () => {
  const videos: VideoDefinition[] = episode.videos;
  const ids = videos.map((v) => v.id);
  assert.ok(ids.includes('EDU-EP44-SHORT'));
  assert.ok(ids.includes('EDU44-W53-PLATES'));
  assert.equal(ids.filter((id) => id.endsWith('-ONLY')).length, EDU44_TIMING.length);
  assert.equal(new Set(ids).size, ids.length);
  const short = videos.find((v) => v.id === 'EDU-EP44-SHORT')!;
  assert.equal(short.overlay, 'edu44');
  assert.equal(short.narration?.src, 'narration/EDU-EP44-SHORT-narration-v1.wav');
});

test('EDU-EP44-SHORT W5.3: caption cards are ordered inside [0, 1752); K00A at rest on frame 0, pop-in and fade-out per EC05', () => {
  let prev = 0;
  for (const [a, b, text] of EP44_CAPTION_CARDS) {
    assert.ok(a >= prev && b > a && b <= 1752, `card ${text}`);
    assert.ok(text.split('\n').length <= 2);
    prev = b;
  }
  const rest = pose(0)!;
  assert.deepEqual([rest.opacity, rest.dy, rest.scale], [1, 0, 1]);
  const k00b = pose(24)!;   // first frame of a card that follows another: popped down, not yet at rest
  assert.ok(k00b.dy > 10 && k00b.scale < 0.95);
  assert.equal(pose(29)!.dy, 0);
  assert.ok(pose(1138)!.opacity < 0.5);   // K19, the last card before the bell, fades out
  assert.equal(pose(1150), null);          // the bell gap has no card
  assert.equal(pose(1700), null);          // the ending hold carries chrome only
});
