// EP52 R3 (Boss): projections of the lap lens candidates (chin, cup, belly hand, knees, shoes) for B01-SH02 / B02-SH02.
//   npx tsx scripts/edu-series/ep52/short/r3/proj-lap.ts
import {camPoint} from '../../../../../src/painted/kit/ycam';
import {trialLegs, type SeatedLegPose} from '../../../../../src/painted/edu52/legs-trial';
import {camFront, NON_SIT, type CamFrontOpts} from '../../../../../src/painted/edu52/set-taxi';
import {NON} from '../../../../../src/painted/edu52/cast52';
const r = (v: any) => (v ? `${v[0].toFixed(0)},${v[1].toFixed(0)}` : 'null');
const POSES: Record<string, SeatedLegPose> = {
  relax: {ankleFwd: 0.56, ankleHalf: 0.14, kneeHalf: 0.14, toeOut: 14},
  mid: {ankleFwd: 0.5, ankleHalf: 0.11, kneeHalf: 0.11, toeOut: 6},
};
const lenses: Record<string, CamFrontOpts> = JSON.parse(process.argv[2] ?? '{}');
const hip = NON_SIT.hip;
for (const [k, o] of Object.entries(lenses)) for (const [pn, pose] of Object.entries(POSES)) {
  const c = camFront(o), L = trialLegs(NON, hip, pose);
  console.log(k, pn, 'chin', r(camPoint(c, [hip[0] + 0.04, 1.1, hip[2]])), 'shoulder', r(camPoint(c, [hip[0], 1.03, hip[2]])), 'cupTop', r(camPoint(c, [0.21, 0.93, -0.26])), 'cupBot', r(camPoint(c, [0.21, 0.72, -0.26])),
    'belly', r(camPoint(c, NON_SIT.belly)), 'belt', r(camPoint(c, [0.07, 0.6, -0.36])), L.map((l) => `${l.side} K${r(camPoint(c, l.knee))} A${r(camPoint(c, l.ankle))} T${r(camPoint(c, l.toe))}`).join(' | '));
}
