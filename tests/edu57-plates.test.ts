import {test} from 'node:test';
import assert from 'node:assert/strict';
import type {Brush} from '../src/painted/BrushCanvas';
import {makePainter} from '../src/painted/kit/painter';
import {paintMouth} from '../src/painted/edu57/mouth';
import {EDU57_TIMING, EP57_PLATES, type Edu57ShotId} from '../src/painted/edu57/plate';
import {cam as mouthCam} from '../src/painted/edu57/shots/B02-SH03';
import {MEASURE} from '../src/painted/edu57/measure';
import {edu57Shots} from '../src/painted/shots/edu57';

const noop = () => makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: 0, frame: 0});

test('EDU-EP57 W5.2 batches A-E: all 22 plates registered under EDU57-<shot>, each paints first, middle and last frame', () => {
  const ids = edu57Shots.map((s) => s.id).sort();
  assert.deepEqual(ids, EDU57_TIMING.map(([s]) => `EDU57-${s}`).sort());
  for (const [id, a, b] of EDU57_TIMING) {
    const plate = EP57_PLATES[id as Edu57ShotId];
    assert.ok(plate, id);
    for (const L of [0, Math.floor((b - a) / 2), b - a - 1]) plate.paint(noop(), L);
  }
});

test('EDU-EP57 hard batches D-E: every painted arm stays within 1.05 x its bone on every 4th frame', () => {
  const hard = ['B01-SH03', 'B01-SH04', 'B01-SH06', 'B02-SH01', 'B03-SH01', 'B03-SH02', 'B03-SH03', 'B03-SH04', 'B04-SH04', 'B04-SH05', 'B05-SH02', 'B05-SH03', 'B05-SH04'] as const;
  for (const id of hard) {
    const plate = EP57_PLATES[id], [, a, b] = EDU57_TIMING.find(([s]) => s === id)!;
    for (let L = 0; L < b - a; L += 4) {
      for (const k of Object.keys(MEASURE)) delete MEASURE[k];
      plate!.paint(noop(), L);
      for (const [k, v] of Object.entries(MEASURE[id] ?? {})) if (k.endsWith('arm x bone')) assert.ok(Number(v) <= 1.05, `${id} L${L} ${k} = ${v}`);
    }
  }
});

test('EDU-EP57 B02-SH03: the wave never moves a bead (F002), nine beads covered together', () => {
  let a = '', b = '';
  for (const L of [59, 65]) {
    paintMouth(noop(), mouthCam(L), {rec: (kv) => (a = String(kv['bead px']))});
    paintMouth(noop(), mouthCam(L), {wave: L === 59 ? 0 : 0.7, t: L, rec: (kv) => { b = String(kv['bead px']); if (L === 65) assert.equal(kv['beads covered'], 9); }});
    assert.equal(a, b);
  }
});
