import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import {fanTongue, saltDip} from '../src/painted/kit/fair-motions';
import {sliceOutline} from '../src/painted/kit/slice3d';
import {EDU44_TIMING} from '../src/painted/edu44/plate';

const dist = (a: number[], b: number[]) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);

describe('EDU-EP44 W5.2 batch 1 (A04, A05, A02b, timing)', () => {
  it('shot map covers [0, 1752) with no gap', () => {
    let end = 0;
    for (const [, a, b] of EDU44_TIMING) { assert.equal(a, end); assert.ok((b) > (a)); end = b; }
    assert.equal(end, 1752);
  });
  it('A04 fan: down-stroke lowest on the stroke frames, hand in front of the mouth, forearm about one bone', () => {
    const o = {mouth: [-0.6, 1.1, -1.05] as [number, number, number], forward: [0, 0, 1] as [number, number, number], side: [-1, 0, 0] as [number, number, number], first: 40, last: 130};
    const down = fanTongue(o, 50), up = fanTongue(o, 55);
    assert.ok(Math.abs((down.on) - (1)) < 10 ** -5 / 2);
    assert.ok((down.hand[1]) < (up.hand[1]));
    assert.ok((down.hand[2]) > (o.mouth[2] + 0.08));
    for (let f = 40; f <= 130; f++) { const r = fanTongue(o, f); assert.ok((dist(r.hand, r.elbow)) < (0.26 * 1.05)); assert.ok((r.elbow[1]) < (r.hand[1])); }
    assert.equal(fanTongue({...o, rest: [-0.78, 0.8, -0.62]}, 0).on, 0);
  });
  it('A05 dip: contact at the saucer on the dip frame, bite at the mouth, cyclic, small steps', () => {
    const o = {saucer: [0.72, 0.995, -0.78] as [number, number, number], mouth: [0.6, 1.08, -0.98] as [number, number, number], chest: [0.62, 0.98, -0.84] as [number, number, number], dip: 24};
    assert.equal(saltDip(o, 24).contact, true);
    assert.ok((dist(saltDip(o, 24).at, o.saucer)) < (1e-9));
    assert.equal(saltDip(o, 48).key, 'bite');
    assert.equal(saltDip(o, 96).contact, true);
    for (let f = 0; f < 200; f++) assert.ok((dist(saltDip(o, f).at, saltDip(o, f + 1).at)) < (0.04));
  });
  it('A02b slice outline: whole disc stays on the rim; the bite notch pulls rim points inward', () => {
    const r = 0.055, whole = sliceOutline(r), bitten = sliceOutline(r, Math.PI / 2);
    for (const [x, y] of whole) assert.ok(Math.abs((Math.hypot(x, y)) - (r)) < 10 ** -6 / 2);
    const top = bitten[18]; // a = 90 deg
    assert.ok((Math.hypot(top[0], top[1])) < (r * 0.7));
  });
});

describe('EDU-EP44 W5.2 batch 3 (G7 ride path, G8 inserts)', () => {
  it('B05-SH04 scooter path: rest L 0–6, sheet keys, front drops only past the riser end, gone right by L 165', async () => {
    const {scooterX, scooterY, cam} = await import('../src/painted/edu44/shots/B05-SH04');
    const {camPoint} = await import('../src/painted/kit/ycam');
    const {SCOOTER} = await import('../src/painted/kit/scooter');
    assert.equal(scooterX(0), -1.2); assert.equal(scooterX(6), -1.2);
    assert.ok(Math.abs((scooterX(44)) - (-1.04)) < 10 ** -2 / 2); assert.ok(Math.abs((scooterX(92)) - (-0.36)) < 10 ** -1 / 2); assert.ok(Math.abs((scooterX(105)) - (-0.1)) < 10 ** -1 / 2);
    for (let L = 0; L < 183; L++) assert.ok((scooterX(L + 1)) >= (scooterX(L)));
    assert.equal(scooterY(140), 0.15); assert.ok((scooterY(160)) < (0.15));
    const rear = camPoint(cam(165), [scooterX(165) - SCOOTER.len / 2, 0.15, -2.85]);
    assert.ok((rear![0]) > (1080));
  });
  it('G8 inserts paint every frame without throwing (no-op brush) and register their plates', async () => {
    const {makePainter} = await import('../src/painted/kit/painter');
    const {EP44_PLATES} = await import('../src/painted/edu44/plate');
    await import('../src/painted/shots/edu44');
    const brush = new Proxy({}, {get: () => () => undefined}) as never;
    for (const [id, n] of [['B01-SH06', 58], ['B02-SH03', 143], ['B05-SH02', 104]] as const) {
      const plate = EP44_PLATES[id]!;
      assert.equal(typeof (plate.overlay), 'function');
      for (let f = 0; f < n; f++) plate.paint(makePainter(brush, {t: f / 30, frame: f}), f);
    }
  });
});
