import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {CCTV_FILTERS, CctvOverlay, CctvPicture, cctvHold} from '../src/painted/kit/cctv';

test('CCTV picture holds exactly three source frames at 30 fps', () => {
  assert.deepEqual([-1, 0, 1, 2, 3, 4, 5, 6].map((frame) => cctvHold(frame)), [-3, 0, 0, 0, 3, 3, 3, 6]);
});

test('CCTV zoom maps the crop centre to screen centre and blurs only the picture', () => {
  const picture = renderToStaticMarkup(createElement(CctvPicture,
    {tint: 'infrared', zoom: 2.2, centre: [600, 700], blur: 2, children: 'plate'}));
  assert.match(picture, /translate\(540px, 960px\) scale\(2\.2\) translate\(-600px, -700px\)/);
  assert.match(picture, /grayscale\(1\) contrast\(0.88\) brightness\(0.83\) blur\(2px\)/);
  assert.match(CCTV_FILTERS.green, /sepia/);
  const overlay = renderToStaticMarkup(createElement(CctvOverlay,
    {tint: 'infrared', stamp: '02:47', cam: 'CAM 1'}));
  assert.match(overlay, /02:47/);
  assert.match(overlay, /REC.*CAM 1/);
  assert.doesNotMatch(overlay, /filter:|transform:/);
});
