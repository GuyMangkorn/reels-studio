// test-scope: shared
import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createElement} from 'react';
import {renderToStaticMarkup} from 'react-dom/server';
import {COVER_FRAME, COVER_SAFE_LONG, type Cover, CoverSvg, coverSafeIssues, coversTimeline, coversVideo} from '../src/videos/cover-overlay';

const style = {accent: '#ffd23f', scrimY: 1000};
const draw = (cover: Cover, format?: 'short' | 'long', s = style) => renderToStaticMarkup(createElement(CoverSvg, {cover, style: s, format}));
const grade: Cover['layout'] = {grade: {edge: {side: 'bottom', size: 300, opacity: 0.8}, desat: 0.3, tint: {color: '#123', opacity: 0.2}, vignette: 0.5, grain: 0.2, scanlines: 0.1}};
const base: Cover = {id: 'A', plate: 'x', local: 15, lines: [{text: 'หัวข้อ', y: 400, size: 200}, {text: 'รอง', y: 560, size: 100, accent: true}], layout: grade};

test('short cover (default) keeps the 1080x1920 frame and every coordinate', () => {
  const svg = draw(base);
  assert.equal(svg, draw(base, 'short'));
  assert.match(svg, /viewBox="0 0 1080 1920"/);
  assert.match(svg, /<rect x="0" y="1000" width="1080" height="920"/);
  assert.match(svg, /<rect x="0" y="1620" width="1080" height="300" fill="url\(#cover-edge\)"/);
  assert.equal([...svg.matchAll(/<rect width="1080" height="1920"/g)].length, 5);
  assert.match(svg, /<text x="540" y="400" text-anchor="middle" font-size="200"/);
  assert.doesNotMatch(svg, /<image/);
});

test('long cover draws on 1920x1080 with centre, edge, scrim and full-frame grade scaled to it', () => {
  const svg = draw(base, 'long');
  assert.deepEqual(COVER_FRAME.long, {w: 1920, h: 1080});
  assert.match(svg, /viewBox="0 0 1920 1080"/);
  assert.match(svg, /<rect x="0" y="1000" width="1920" height="80"/);
  assert.match(svg, /<rect x="0" y="780" width="1920" height="300" fill="url\(#cover-edge\)"/);
  assert.equal([...svg.matchAll(/<rect width="1920" height="1080"/g)].length, 5);
  assert.match(svg, /<text x="960" y="400" text-anchor="middle" font-size="200"/);
  const side = draw({...base, layout: {grade: {edge: {side: 'right', size: 400, opacity: 1}}}}, 'long');
  assert.match(side, /<rect x="1520" y="0" width="400" height="1080" fill="url\(#cover-edge\)"/);
  const look = draw({...base, look: {rule: {color: '#fff', w: 200, h: 10, y: 100}}, lines: [{text: 'ก', y: 400, size: 200, look: {weight: 900}}]}, 'long');
  assert.match(look, /<text x="960" y="400"/);
  assert.match(look, /<rect x="860" y="100" width="200" height="10"/);
});

test('image cover draws the picture full-frame under the text and paints no plate', () => {
  const cover: Cover = {id: 'P', plate: 'P', image: 'covers/p.png', local: 15, lines: [], scrim: false};
  const svg = draw(cover, 'long');
  assert.match(svg, /^<svg[^>]*><image href="[^"]*covers\/p\.png" x="0" y="0" width="1920" height="1080" preserveAspectRatio="xMidYMid slice"><\/image>/);
  const [scene] = coversTimeline([cover]);
  assert.equal(scene.painted, undefined);
  assert.ok(coversTimeline([base])[0].painted);
});

test('coversVideo takes a format; short stays as registered before', () => {
  const short = coversVideo('X', [base], style), long = coversVideo('X', [base], style, 'long');
  assert.deepEqual([short.id, short.format, short.overlayProps], ['X-COVERS', 'short', {covers: [base], style}]);
  assert.deepEqual([long.id, long.format, long.overlayProps], ['X-COVERS', 'long', {covers: [base], style, format: 'long'}]);
});

test('coverSafeIssues: 16:9 margin, duration-badge corner and size floors', () => {
  const at = (lines: Cover['lines']): Cover => ({...base, lines});
  assert.deepEqual(coverSafeIssues(at([{text: 'ใหญ่มาก', y: 300, size: 200, x: 96, anchor: 'start'}, {text: 'รอง', y: 440, size: 100, x: 96, anchor: 'start'}]), 'long'), []);
  assert.deepEqual(coverSafeIssues(at([{text: 'ยาวเกินไปมากมาย', y: 300, size: 200, x: 96, anchor: 'start'}]), 'long').map((s) => s.split(': ')[1]), ['outside the 64px margin']);
  const {badge} = COVER_SAFE_LONG;
  const corner = coverSafeIssues(at([{text: 'มุม', y: badge.y + 160, size: 160, x: 1900, anchor: 'end'}]), 'long');
  assert.ok(corner.some((s) => /duration-badge/.test(s)));
  assert.ok(coverSafeIssues(at([{text: 'เล็ก', y: 300, size: 80}]), 'long').some((s) => /floor/.test(s)));
  assert.ok(coverSafeIssues(at([{text: 'กลาง', y: 300, size: 120}]), 'long').some((s) => /headline/.test(s)));
  assert.deepEqual(coverSafeIssues(at([{text: 'เล็ก', y: 1900, size: 20}]), 'short'), []);
});
