import {camPoint} from '../../../../../src/painted/kit/ycam';
import {camTrial, trialLegs, LEGS_HOLD, LEGS_RELAX, TRIAL_LENS} from '../../../../../src/painted/edu52/legs-trial';
import {NON_SIT, NON_LEAN} from '../../../../../src/painted/edu52/set-taxi';
import {NON} from '../../../../../src/painted/edu52/cast52';
import {legScale} from '../../../../../src/painted/kit/cast';
console.log('bone', (0.336*legScale(NON)).toFixed(3));
const r = (v:any)=>v? `${v[0].toFixed(0)},${v[1].toFixed(0)}`:'null';
for (const k of Object.keys(TRIAL_LENS) as (keyof typeof TRIAL_LENS)[]) for (const [nm, hip, pose] of [['hold',NON_LEAN.hip,LEGS_HOLD],['relax',NON_SIT.hip,LEGS_RELAX]] as const) {
  const c = camTrial(k), L = trialLegs(NON, hip as any, pose);
  console.log(k, nm, 'head', r(camPoint(c,[hip[0],1.5,hip[2]])), 'cup', r(camPoint(c,NON_SIT.cupGrip)), L.map(l=>`${l.side} H${r(camPoint(c,l.hip))} K${r(camPoint(c,l.knee))} A${r(camPoint(c,l.ankle))} T${r(camPoint(c,l.toe))} k=${l.knee.map(x=>x.toFixed(2))}`).join(' | '));
}
