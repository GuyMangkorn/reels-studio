import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {REF_CARD_ENTER, REF_CARD_EXIT, REF_CARD_RISE, refCardLayout, refCardMarks, refCardMotion, refCardSchedule, refCardWindow, type RefCard} from '../src/videos/ref-photo-card';
import {REF_CARDS56} from '../src/videos/edu-ep56/ref-cards56';
import {EP56_LINES} from '../src/videos/edu-ep56/captions.data';
import {rangeOf, type Shot56} from '../src/painted/edu56/shots56';

const card = {src: 'x.jpg', offsetSec: 0.5, holdSec: 3.5};
const shot = {start: 1000, end: 1300};

test('window: enter at line + offset, full hold plus enter and exit', () => {
  assert.deepEqual(refCardWindow(card, 1004, 30, shot, 1200), {from: 1019, hold: 105, to: 1019 + REF_CARD_ENTER + 105 + REF_CARD_EXIT});
  assert.equal(refCardWindow(card, 900, 30, shot)!.from, 1000, 'never before the shot');
});

test('window: clamps to 0.3 s before the cut and 0.5 s after the line, drops under 2 s', () => {
  assert.equal(refCardWindow(card, 1160, 30, shot)!.to, 1291);
  assert.equal(refCardWindow(card, 1004, 30, shot, 1090)!.to, 1105);
  assert.equal(refCardWindow(card, 1220, 30, shot), null);
  assert.equal(refCardWindow({...card, src: ''}, 1004, 30, shot), null, 'empty src draws nothing');
});

test('schedule: no photo and cards under 8 s apart drop', () => {
  const base = REF_CARDS56[0];
  const make = (id: string, line: string, src = base.src): RefCard => ({...base, id, line, src, shot: 's'});
  const {placed, dropped} = refCardSchedule([make('a', 'l1'), make('b', 'l2'), make('c', 'l3'), make('d', 'l3', '')],
    {l1: {start: 0, end: 400}, l2: {start: 180, end: 600}, l3: {start: 600, end: 900}}, 30, () => ({start: 0, end: 2000}));
  assert.deepEqual(placed.map((p) => p.card.id), ['a', 'c']);
  assert.deepEqual(dropped, [{id: 'd', reason: 'no photo'}, {id: 'b', reason: 'too close'}]);
});

test('every slot box is clear of the channel label, the gauge and the caption band', () => {
  for (const c of REF_CARDS56.filter((c) => c.src)) for (const slot of c.slots) {
    const b = refCardLayout(c, slot)!;
    assert.ok(b, `${c.id} ${slot}`);
    // 2 degrees of rotation widens the box by about h*0.0175 across and w*0.0175 down.
    const w = b.w * b.k, h = b.h * b.k, x0 = b.x - 10, x1 = b.x + w + 10, y0 = b.y - 10, y1 = b.y + h + 10;
    // The channel mark and story label hold x ≤ 258, y ≤ 176.
    assert.ok(b.x > 282 || y0 - REF_CARD_RISE.pill > 170, `${c.id} ${slot} label`);
    // The tape sits mid-card, above the top edge.
    assert.ok(!(b.x + (w + REF_CARD_RISE.tapeWidth) / 2 > 1610 && b.y - REF_CARD_RISE.tape < 360), `${c.id} ${slot} tape on gauge`);
    assert.ok(y1 <= 860, `${c.id} ${slot} caption band ${y1}`);
    assert.ok(!(x1 > 1610 && b.y < 360), `${c.id} ${slot} gauge`);
    assert.ok(x0 >= 0 && x1 <= 1920);
    assert.ok(b.pw <= 494 && b.ph <= 350 && b.pw <= c.size[0] && b.ph <= c.size[1], `${c.id} no upscale`);
    assert.equal(b.creditLines, b.creditSize >= 14 ? b.creditLines : 0, `${c.id} credit size`);
  }
});

test('share-alike prints keep their whole aspect', () => {
  for (const c of REF_CARDS56.filter((c) => c.licence.includes('SA'))) {
    assert.ok(c.whole && !c.cropped, c.id);
    const b = refCardLayout(c, c.slots[0])!;
    assert.ok(Math.abs(b.pw / b.ph - c.size[0] / c.size[1]) < 0.01, c.id);
  }
});

test('motion is a pure function: hidden at the ends, still while held', () => {
  const w = {from: 0, hold: 60, to: 78};
  assert.equal(refCardMotion(0, w, 'L').opacity, 0);
  assert.deepEqual(refCardMotion(10, w, 'R'), {dx: 0, scale: 1, rot: 2, opacity: 1});
  assert.ok(Math.abs(refCardMotion(7, w, 'L').scale - 1.02) < 1e-9);
  assert.equal(refCardMotion(77, w, 'L').opacity, 0);
});

test('EP56 data: RC01-RC15, real shots, every photo locked and credited', () => {
  assert.deepEqual(REF_CARDS56.map((c) => c.id), Array.from({length: 15}, (_, i) => `RC${String(i + 1).padStart(2, '0')}`));
  const lock = JSON.parse(readFileSync(new URL('../src/videos/edu-ep56/assets.lock.json', import.meta.url), 'utf8'));
  const notice = readFileSync(new URL('../public/ref/edu56/NOTICE', import.meta.url), 'utf8');
  for (const c of REF_CARDS56) {
    assert.ok(rangeOf(c.shot as Shot56).n > 0, c.shot);
    assert.ok(c.pill.startsWith('ภาพจริง'), c.id);
    if (!c.src) continue;
    assert.ok(lock[`public/${c.src}`], `${c.id} not locked`);
    assert.ok(c.credit && c.licence && notice.includes(c.src.split('/').pop()!), c.id);
  }
  assert.deepEqual(REF_CARDS56.filter((c) => !c.src).map((c) => c.id), ['RC02', 'RC06', 'RC15']);
});

test('marks follow the cover-crop, stay inside the photo and never sit on a share-alike print', () => {
  assert.deepEqual(refCardMarks({size: [200, 100], marks: [{x: 0.5, y: 0.5, r: 0.1}]}, {pw: 100, ph: 100}), [{cx: 50, cy: 50, r: 20}]);
  for (const c of REF_CARDS56.filter((c) => c.marks)) {
    assert.ok(!c.licence.includes('SA'), c.id);
    const b = refCardLayout(c, c.slots[0])!;
    for (const m of refCardMarks(c, b)) assert.ok(m.cx - m.r >= 0 && m.cx + m.r <= b.pw && m.cy - m.r >= 0 && m.cy <= b.ph, c.id);
  }
});

test('EP56 schedule on the locked voice: the placed cards are the frames the card sound plays at', () => {
  const {placed, dropped} = refCardSchedule(REF_CARDS56, EP56_LINES, 30, (s) => rangeOf(s as Shot56));
  const sheet = JSON.parse(readFileSync(new URL('../scripts/edu-series/ep56/sound-cues.json', import.meta.url), 'utf8'));
  const cue = sheet.cues.find((c: {cue: string}) => c.cue === 'SFX-REFCARD-IN');
  assert.deepEqual(cue.placedFrames, placed.map((p) => ({card: p.card.id, frame: p.window.from})));
  assert.deepEqual(cue.droppedCards, dropped);
});
