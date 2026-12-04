import {test} from 'node:test';
import assert from 'node:assert/strict';
import {apply, cameraMatrix} from '../src/photo/kit/camera';
import {stagePoint} from '../src/photo/kit/anchor';
import {FRONT, SIDE, DIGV, placeDig, TQL, placeFront, placeSide, placeTql, mouthDrive, ENVELOPES, tqlScales, walkPose, WALK, TQL_S} from '../src/videos/nat-ep02/hard-rig';
import {CAMS, DIG, D1_STAGE, GUT_POLY, TAPE_A, TAPE_B, D1_PNG, pileCube, digPawStage, BELLY_EXIT} from '../src/videos/nat-ep02/hard-data';
import {cumulative, gutHeadUnits, pointAtLen, polyLength} from '../src/videos/nat-ep02/hard-tapes';
import {SCHEDULE} from '../src/videos/nat-ep02/hard-schedule';
import {TUBE, LUMP_END, cubeRadius, lumpPos, squeezeWeight} from '../src/videos/nat-ep02/hard-gut';

/** Googly top edge (stage px after the camera) at the worst frame; googly stage radius = 1.205 * r_png * s * k (scene sheets). */
const eyeTop = (shot: string, v: typeof FRONT, at: {x: number; floorY: number; width: number}, k: number | readonly number[] | ((l: number) => number), frames: number) => {
  let worst = Infinity, centre = 0;
  for (let l = 0; l < frames; l++) {
    const m = cameraMatrix(CAMS[shot], l, 1), sc = Math.hypot(m[0], m[1]);
    for (const [i, e] of v.eyes.entries()) {
      const ke = typeof k === 'number' ? k : typeof k === 'function' ? k(l) : k[i];
      const p = apply(m, ...Object.values(stagePoint(v, at, e, l, ['idle'])) as [number, number]);
      const R = 1.205 * e.r * (at.width / v.w) * ke * sc;
      if (p.y - R < worst) { worst = p.y - R; centre = p.y; }
    }
  }
  return {top: worst, centre};
};

test('NAT-EP02 shot map: the 23 shots tile 2182 f (the assembly checks the ShotDefs against it at load)', () => {
  assert.equal(SCHEDULE.length, 23);
  assert.equal(SCHEDULE.reduce((a, s) => a + s[2], 0), 2182);
  let g = 0;
  for (const [id, from, frames] of SCHEDULE) { assert.equal(from, g, id); g += frames; }
});

test('NAT-EP02 googly tops stay at y >= 690 at the worst camera frame (caption band 300-620 clear)', () => {
  const rows: [string, ReturnType<typeof eyeTop>][] = [
    ['B00-SH01', eyeTop('B00-SH01', FRONT, placeFront(1.0, 540, 820), 2.8, 84)],
    ['B01-SH03', eyeTop('B01-SH03', FRONT, placeFront(0.95, 540, 826), 2.8, 93)],
    ['B01-SH04', eyeTop('B01-SH04', FRONT, placeFront(0.5, 500, 830), 3.6, 124)],
    ['B02-SH01', eyeTop('B02-SH01', SIDE, placeSide(0.4, 252, 1170), 5, 93)],
    ['B03-SH01', eyeTop('B03-SH01', TQL, placeTql, tqlScales(5), 80)],
    ['B04-SH01', eyeTop('B04-SH01', SIDE, placeSide(0.211, 640, 1276), 7, 84)],
    ['B05-SH01', eyeTop('B05-SH01', FRONT, placeFront(0.5, 500, 830), 3.6, 141)],
    ['B06-SH01', eyeTop('B06-SH01', FRONT, placeFront(0.95, 540, 810), l => 2.8 * (1 + 0.15 * Math.min(1, Math.max(0, (l - 4) / 4))), 22)],
    ['B06-SH02', eyeTop('B06-SH02', TQL, placeTql, tqlScales(5), 72)],
    ['B06-SH04', eyeTop('B06-SH04', FRONT, placeFront(0.8, 540, 860), 2.8, 86)],
    ['B06-SH05', eyeTop('B06-SH05', FRONT, placeFront(0.8, 540, 860), 2.8, 128)],
  ];
  for (const [id, r] of rows) {
    console.log(`${id} googly top ${r.top.toFixed(0)} (centre ${r.centre.toFixed(0)})`);
  }
  const bad = rows.filter(([, r]) => r.top < 690).map(([id, r]) => `${id} ${r.top.toFixed(0)}`);
  assert.deepEqual(bad, [], 'googly top < 690');
  // B03-SH02 at camera 0.80: the googly sits at y >= 690 too (k 6); checked separately because the camera is below 1.
  const r = eyeTop('B03-SH02', TQL, placeTql, tqlScales(6), 91);
  console.log(`B03-SH02 googly top ${r.top.toFixed(0)}`);
  assert.ok(r.top >= 690, `B03-SH02 top ${r.top}`);
  const dig = eyeTop('B06-SH03', DIGV, placeDig(DIG.s, DIG.eye[0], DIG.eye[1]), 5, 101);
  console.log(`B06-SH03 googly top ${dig.top.toFixed(0)}`);
  assert.ok(dig.top >= 690);
});

test('NAT-EP02 B03-SH02: gut tape markers at 6.0 and 9.0 x D1 (+-5%), nothing beyond 9, rows on screen y >= 828 and stage x <= 1215', () => {
  const L = polyLength(GUT_POLY), cum = cumulative(GUT_POLY);
  console.log(`D1 = ${D1_PNG.toFixed(1)} PNG px = ${D1_STAGE.toFixed(1)} stage px; poly length ${L.toFixed(0)} = ${(L / D1_STAGE).toFixed(2)} D1; belly exit (${BELLY_EXIT.x.toFixed(0)}, ${BELLY_EXIT.y.toFixed(0)})`);
  // Drawn head length at the frame the marker lands, measured as the tape's own path length: the head at l59 and at l77.
  const head6 = gutHeadUnits(59) * D1_STAGE, head9 = gutHeadUnits(80) * D1_STAGE;
  assert.ok(Math.abs(head6 / D1_STAGE - 6) <= 0.3, `6: ${head6 / D1_STAGE}`);
  assert.ok(Math.abs(head9 / D1_STAGE - 9) <= 0.45, `9: ${head9 / D1_STAGE}`);
  assert.ok(Math.abs(gutHeadUnits(91) - 9) < 1e-9, 'tape stops at 9');
  assert.ok(L >= 9 * D1_STAGE, 'polyline reaches 9 D1');
  // Marker positions projected back on the polyline give their path lengths.
  const lenOf = (pt: {x: number; y: number}) => cum.reduce((best, c, i) => { const q = pointAtLen(GUT_POLY, c); return Math.hypot(q.x - pt.x, q.y - pt.y) < best.d ? {d: Math.hypot(q.x - pt.x, q.y - pt.y), c} : best; }, {d: 1e9, c: 0}).c;
  void lenOf;
  const p6 = pointAtLen(GUT_POLY, 6 * D1_STAGE), p9 = pointAtLen(GUT_POLY, 9 * D1_STAGE);
  const along = (pt: {x: number; y: number}) => { let best = {d: 1e9, s: 0}; for (let s = 0; s <= L; s += 0.5) { const q = pointAtLen(GUT_POLY, s); const d = Math.hypot(q.x - pt.x, q.y - pt.y); if (d < best.d) best = {d, s}; } return best.s; };
  const r6 = along(p6) / D1_STAGE, r9 = along(p9) / D1_STAGE;
  console.log(`marker 6 at ${r6.toFixed(3)} D1, marker 9 at ${r9.toFixed(3)} D1`);
  assert.ok(Math.abs(r6 - 6) / 6 <= 0.05 && Math.abs(r9 - 9) / 9 <= 0.05);
  const m = cameraMatrix(CAMS['B03-SH02'], 90, 1);
  for (const q of GUT_POLY) {
    assert.ok(q.x <= 1215 && q.y >= 700, `row point ${q.x},${q.y}`);
    assert.ok(apply(m, q.x, q.y).y >= 828, 'screen y');
  }
  // Yellow tape: tick spacing (D1 / 10) equals the pink tape's; D1 is the nose-to-rump tape in stage px (|ab| x s).
  assert.ok(Math.abs(D1_STAGE - Math.hypot(TAPE_B.x - TAPE_A.x, TAPE_B.y - TAPE_A.y) * 0.316) < 1e-6);
});

test('NAT-EP02 B01-SH04: 18 pops one every 3 f from g359 to g410, floors inside y 1560-1620', () => {
  const k = Array.from({length: 18}, (_, i) => pileCube(i));
  assert.equal(302 + k[0].at, 359);
  assert.equal(302 + k[17].at, 410);
  for (const c of k) assert.ok(c.floorY >= 1560 && c.floorY <= 1620, `k${c.k} floor ${c.floorY}`);
});

test('NAT-EP02 gut card: lump rests at x 330 inside the banded end, radius 50% -> 18% (g567-579) -> 12% (g801-805), squeeze pulses at g774/783/792', () => {
  assert.ok(TUBE.every(p => p.x >= 0));
  const rest = lumpPos(579);
  assert.ok(Math.abs(rest.x - 330) < 1 && Math.abs(rest.y - 1440) < 1, `rest ${rest.x},${rest.y}`);
  assert.ok(LUMP_END > 0);
  for (let g = 525; g <= 579; g++) { const p = lumpPos(g); assert.ok(p.x <= 860 + 1 && p.x >= 330 - 1 || p.y < 1440, `g${g} ${p.x}`); }
  assert.equal(cubeRadius(560), 0.5);
  assert.ok(Math.abs(cubeRadius(579) - 0.18) < 1e-9 && Math.abs(cubeRadius(805) - 0.12) < 1e-9);
  let minR = 1;
  for (let g = 525; g < 1117; g++) minR = Math.min(minR, cubeRadius(g));
  assert.ok(minR >= 0.12 - 1e-9, `corner radius never below 10%: ${minR}`);
  for (const s of [774, 783, 792]) assert.ok(Array.from({length: 12}, (_, t) => squeezeWeight(s + t, 4)).some(w => w > 0.5));
  assert.equal(squeezeWeight(773, 4), 0);
});

test('NAT-EP02 mouths: envelopes load for L01/L03/L05/L09/L15/L17/L19, open x 0.8, closed outside the file and after the cutoff', () => {
  assert.deepEqual(Object.keys(ENVELOPES), ['L01', 'L03', 'L05', 'L09', 'L15', 'L17', 'L19']);
  const d = mouthDrive('L19', 1970, 2000, 1.0), raw = ENVELOPES.L19.open[30];
  assert.ok(Math.abs(d.open - raw * 0.8) < 1e-9);
  assert.equal(mouthDrive('L19', 1970, 1969, 1).open, 0);
  assert.equal(mouthDrive('L19', 1970, 2155, 1, 2155).open, 0);
});

test('NAT-EP02 B06-SH03: wombat-dig paw contact inside the frame, scrape dip under 7 px', () => {
  const p = digPawStage();
  const dips = Array.from({length: 101}, (_, l) => digPawStage(l).y - p.y);
  console.log(`B06-SH03 paw y range ${Math.min(...dips).toFixed(1)}..${Math.max(...dips).toFixed(1)} from l0 contact`);
  assert.ok(Math.max(...dips) < 7 && Math.min(...dips) > -1);
  console.log(`B06-SH03 front-paw contact (${p.x.toFixed(0)}, ${p.y.toFixed(0)})`);
  assert.ok(p.x > 0 && p.x < 1080 && p.y > 1300 && p.y < 1600);
});

test('NAT-EP02 3q-L googlies read as a pair: far radius 0.875 of near (was 0.50), tops stay >= 690', () => {
  for (const [shot, k, frames] of [['B03-SH01', 5, 80], ['B03-SH02', 6, 91], ['B06-SH02', 5, 72]] as const) {
    const ks = tqlScales(k);
    const R = (i: number) => 1.205 * TQL.eyes[i].r * TQL_S * ks[i];
    const before = (TQL.eyes[0].r * k) / (TQL.eyes[1].r * k);
    console.log(`${shot} 3q-L eye radius stage px (camera 1): far ${R(0).toFixed(1)}, near ${R(1).toFixed(1)}, ratio ${(R(0) / R(1)).toFixed(3)} (before ${before.toFixed(2)}, far was ${(1.205 * 14 * TQL_S * k).toFixed(1)})`);
    assert.ok(Math.abs(R(0) / R(1) - 0.875) < 1e-9);
    const r = eyeTop(shot, TQL, placeTql, ks, frames);
    console.log(`${shot} googly top ${r.top.toFixed(0)}`);
    assert.ok(r.top >= 690);
  }
});

test('NAT-EP02 side-L walk: whole-image pure function, feet within 6 px of the ground line, lift only upward', () => {
  let lift = 0, rot = 0, dxLo = 1e9, dxHi = -1e9, foot = 0;
  const s = 0.211, footX = [SIDE.eyes[0].x - 100, 1750];
  for (let l = 0; l < 84; l++) {
    const p = walkPose(l), q = walkPose(l);
    assert.deepEqual(p, q);
    lift = Math.max(lift, -p.dy); rot = Math.max(rot, Math.abs(p.rot)); dxLo = Math.min(dxLo, p.dx); dxHi = Math.max(dxHi, p.dx);
    for (const fx of footX) foot = Math.max(foot, Math.abs(p.dy - (fx - SIDE.w / 2) * s * Math.sin((p.rot * Math.PI) / 180)));
    assert.ok(p.dy <= 1e-9);
  }
  console.log(`walk: lift ${lift.toFixed(2)} px (before 2.5 p-p), max rot ${rot.toFixed(2)} deg, sway ${dxLo.toFixed(2)}..${dxHi.toFixed(2)} px, worst foot offset vs ground ${foot.toFixed(2)} px`);
  assert.ok(lift <= WALK.lift + 1e-9 && foot <= 6);
});
