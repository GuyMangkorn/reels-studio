// EP52 R3 (Boss): solved hip / knee / ankle points (Oₜ) of the seated leg poses, for hand-on-thigh targets.
import {trialLegs, LEGS_RELAX, LEGS_SIT, LEGS_TENSE} from '../../../../../src/painted/edu52/legs-trial';
import {NON_SIT} from '../../../../../src/painted/edu52/set-taxi';
import {NON} from '../../../../../src/painted/edu52/cast52';
const f = (v: number[]) => v.map((x) => x.toFixed(3)).join(',');
for (const [n, p] of Object.entries({LEGS_RELAX, LEGS_SIT, LEGS_TENSE})) for (const l of trialLegs(NON, NON_SIT.hip, p)) console.log(n, l.side, 'H', f(l.hip), 'K', f(l.knee), 'A', f(l.ankle));
