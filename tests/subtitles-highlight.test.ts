import {test} from 'node:test';
import assert from 'node:assert/strict';
import {parseSubtitleTokens, popScaleAt} from '../src/scenes/Subtitles';
import {validateVideoStyle} from '../src/scenes/media';

test('parseSubtitleTokens leaves plain text untouched and parses *accent* and **danger**', () => {
  assert.deepEqual(parseSubtitleTokens('ลิฟต์ขาด กระโดดตอนท้าย รอดมั้ย?'), [
    {text: 'ลิฟต์ขาด กระโดดตอนท้าย รอดมั้ย?', emphasis: 'none'},
  ]);
  assert.deepEqual(parseSubtitleTokens('ถ้าคุณ *ตัวเล็ก* เท่ามด\nโลกจะ **อันตราย** แค่ไหน?'), [
    {text: 'ถ้าคุณ ', emphasis: 'none'},
    {text: 'ตัวเล็ก', emphasis: 'accent'},
    {text: ' เท่ามด\nโลกจะ ', emphasis: 'none'},
    {text: 'อันตราย', emphasis: 'danger'},
    {text: ' แค่ไหน?', emphasis: 'none'},
  ]);
});

test('popScaleAt punches up to peak at frame 3 and settles to rest by frame 9', () => {
  assert.equal(popScaleAt(-1, 1.2, 30, 1.04), 1);
  assert.equal(popScaleAt(0, 1.2, 30, 1.04), 1);
  assert.ok(Math.abs(popScaleAt(3, 1.2, 30, 1.04) - 1.2) < 1e-6);
  assert.ok(Math.abs(popScaleAt(9, 1.2, 30, 1.04) - 1.04) < 1e-6);
  assert.equal(popScaleAt(30, 1.2, 30, 1.04), 1.04);
  assert.equal(popScaleAt(3, 1, 30, 1), 1);
});

test('validateVideoStyle accepts valid subtitle pop/highlight options and rejects invalid values', () => {
  validateVideoStyle({captionStyle: {highlightColor: '#FFD166', dangerColor: '#FF5A5F', popScale: 1.18, karaoke: true}}, 'ok');
  assert.throws(() => validateVideoStyle({captionStyle: {popScale: 2.0}}, 'bad'), /captionStyle\.popScale/);
  assert.throws(() => validateVideoStyle({captionStyle: {karaoke: 'yes' as unknown as boolean}}, 'bad'), /captionStyle\.karaoke/);
});
