// EP52 R3 round 2 (Film apply): projections of the taxi tail (kit sedan R coords, x 1.12 at the kerb stop) for the street lens.
//   npx tsx scripts/edu-series/ep52/short/r3/proj-tail.ts
import {camPoint} from '../../../../../src/painted/kit/ycam';
import {camStreet, taxiCam, TAXI_AT} from '../../../../../src/painted/edu52/set-street';
for (const u of [52 / 92, 1]) {
  const c = taxiCam(camStreet({pivot: [-23.6, 0.95, -2.4], yaw: 104 - 2 * u, r: 4.3 - 0.3 * u, eye: 1.4, pitch: -3, f: 1350, hy: 860}), TAXI_AT.kerb);
  console.log('u', u.toFixed(2));
  for (const [x, y] of [[-2.2, 0.86], [-2.25, 0.7], [-2.24, 0.42], [-2.12, 0.28]]) console.log(` x ${x} y ${y}:`, [-0.85, -0.6, -0.4, -0.2, 0, 0.4].map((z) => { const q = camPoint(c, [x, y, z]); return q ? `z${z}=${q[0].toFixed(0)},${q[1].toFixed(0)}` : `z${z}=null`; }).join(' '));
}
