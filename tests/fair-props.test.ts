import {describe, it} from 'node:test';
import assert from 'node:assert/strict';
import type {Brush} from '../src/painted/BrushCanvas';
import {FAIR_DIMS, discPts} from '../src/painted/kit/fair-props';
import {makePainter} from '../src/painted/kit/painter';
import {PEOPLE} from '../src/painted/kit/people';
import {rideScooter, SCOOTER} from '../src/painted/kit/scooter';
import {TONGUE, TONGUE_FACES} from '../src/painted/kit/tongue-out';
import {dressFair, OUTFIT_FAIR_IDS, WARDROBE_FAIR_INFO} from '../src/painted/kit/wardrobe-fair';
import {LOOK_DEFS, MEASURE} from '../src/painted/edu44/looks';

// EDU-EP44 A02, A03, A06, A07, A09 kit modules and the W3.1 look painters (Boss, 23 Nov 2026).
describe('EDU-EP44 fair kit', () => {
  it('keeps the brief dimensions (VD44-15)', () => {
    assert.ok(Math.abs((FAIR_DIMS.sliceR * 2) - (0.11)) < 0.005);
    assert.ok(Math.abs((FAIR_DIMS.sliceT * FAIR_DIMS.stackN) - (0.16)) < 0.005);
    assert.deepEqual([FAIR_DIMS.trayW, FAIR_DIMS.trayD], [0.6, 0.4]);
    assert.deepEqual([SCOOTER.len, SCOOTER.seatY, SCOOTER.barY], [1.85, 0.78, 1.02]);
    assert.equal(discPts([0, 0, 0], [1, 0, 0], [0, 0, 1], 0.1, 8).every(([x, , z]) => Math.abs(Math.hypot(x, z) - 0.1) < 1e-9), true);
  });
  it('keeps the tongue pink, never red (VD44-10)', () => {
    for (const c of [TONGUE.pink, TONGUE.pinkShade]) {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      assert.ok((g / r) > (0.5));
      assert.ok((b / r) > (0.5));
    }
    assert.equal(TONGUE_FACES.yai.tears ?? 0, 0);
    assert.ok((TONGUE_FACES.lek.tears) > (0));
  });
  it('dresses the three fair outfits and keeps the person shoulder', () => {
    for (const id of OUTFIT_FAIR_IDS) assert.ok((WARDROBE_FAIR_INFO[id].description.length) > (20));
    const lek = dressFair(PEOPLE['man-elder'], 'fair-uncle');
    assert.equal(lek.outfit.shoulder, PEOPLE['man-elder'].outfit.shoulder);
    assert.equal(lek.outfit.jacket, '#5b7a9c');
  });
  it('puts the rider within arm reach of the grips', () => {
    const cam = {x: 0, y: 0.85, z: 3.1, yaw: 0, f: 1050, hy: 560};
    const o = rideScooter(cam, PEOPLE['woman-elder'], [0, 0, 0], 1);
    assert.equal(o?.view, 'right');
    assert.equal(o?.fig?.rArm?.exact, true);
    const hipX = SCOOTER.seatX + 0.02, shoulder = [hipX, SCOOTER.seatY + 0.5];
    assert.ok((Math.hypot(SCOOTER.gripX - shoulder[0], SCOOTER.barY - shoulder[1])) < (0.52));
  });
  it('paints every look headless and records its measures', () => {
    for (const [id, make] of Object.entries(LOOK_DEFS)) {
      const d = make();
      d.paint(makePainter(new Proxy({}, {get: () => () => undefined}) as Brush, {t: d.t, frame: 0}));
      assert.ok(MEASURE[id] !== undefined, id);
    }
    assert.ok((MEASURE['LF-TENT']['mc lead px']) >= (480));
    assert.ok((MEASURE['LF-FACE']['lek visible lead px']) >= (480));
    assert.ok((MEASURE['LF-HOOK']['hero slice bottom y']) < (1090));
  });
});
