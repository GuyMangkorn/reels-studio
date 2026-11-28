// EDU-EP50 W5.1 pre-handoff projection check (EDU-EP50-BOARD-R2): creature bbox and eye points for each branch shot's start and end camera,
// with the built creatures at the sheet's snout positions (poses are the nearest look-still state; walk and climb shots use the end placement).
//   node --import tsx scripts/edu-series/ep50/short/measure-sheet.ts
import {orbit, paintLook, LookDef} from '../../../../src/painted/edu50/looks';
import {CHAM_VARIANTS, ChamPose, ChamVariant} from '../../../../src/painted/survival/beast-chameleon';
import {brTop} from '../../../../src/painted/edu50/set';

const {KHIAO: K, TO, FEMALE: F} = CHAM_VARIANTS;
type A = [string, ChamVariant, number, 0 | 1, ChamPose];
const act = ([, v, x, h, pose]: A) => { const ax = x + (h === 0 ? -1 : 1) * 0.0865 * (v.L / 0.30); return {v, place: {at: [ax, 0] as [number, number], heading: h * Math.PI, ground: brTop(ax), seed: 1}, pose: () => pose}; };
const rest: ChamPose = {tail: 'coil', coil: 0.85, tailSide: -1}, show: ChamPose = {...rest, display: 1}, flat: ChamPose = {...rest, flatten: 1, slump: 0.4, tailSide: 1};
const Ks: A = ['KHIAO', K, -0.08, 0, rest], Kd: A = ['KHIAO', K, -0.08, 0, show], Kadv: A = ['KHIAO', K, 0.05, 0, show], Kturn: A = ['KHIAO', K, -0.04, 1, show], Kslump: A = ['KHIAO', K, -0.04, 1, {...rest, slump: 1, tailSide: 1}], Kflat: A = ['KHIAO', K, -0.04, 1, flat];
const Ta: A = ['TO', TO, 0.40, 1, {...rest, tailSide: 1}], Ts: A = ['TO', TO, 0.14, 1, {...show, tailSide: 1}], Tb: A = ['TO', TO, 0.22, 1, {...rest, tailSide: 1}], Fm: A = ['FEMALE', F, -0.12, 0, rest], Fn: A = ['FEMALE', F, -0.08, 0, rest];
type C = Parameters<typeof orbit>;
const SHOTS: [string, A[], C, C][] = [
  ['B01-SH02', [Ks], [[-0.20, 0.02, 0], 0.55, 10, 0.10, 1300, -8], [[-0.20, 0.02, 0], 0.65, 10, 0.10, 1300, -8]],
  ['B01-SH03', [Kd], [[-0.11, 0.045, 0], 0.30, -35, 0.02, 1300, 5], [[-0.11, 0.045, 0], 0.26, -35, 0.02, 1300, 5]],
  ['B02-SH01', [Ks], [[-0.20, 0.03, 0], 0.55, -10, 0.12, 1200, -8], [[-0.20, 0.03, 0], 0.48, -10, 0.12, 1200, -8]],
  ['B02-SH02', [Ks, Ta], [[0.30, 0.00, 0], 0.95, -15, 0.00, 1100, 0], [[0.22, 0.03, 0], 0.95, -15, 0.02, 1100, 0]],
  ['B02-SH03', [Ks], [[-0.11, 0.045, 0], 0.28, -25, 0.06, 1300, 0], [[-0.11, 0.045, 0], 0.25, -25, 0.06, 1300, 0]],
  ['B02-SH04', [Ta], [[0.425, 0.075, 0], 0.42, 40, 0.03, 1200, 6], [[0.425, 0.075, 0], 0.38, 40, 0.03, 1200, 6]],
  ['B02-SH05', [Ks], [[-0.11, 0.045, 0], 0.22, -20, 0.05, 1300, 0], [[-0.11, 0.045, 0], 0.19, -10, 0.05, 1300, 0]],
  ['B02-SH06', [Ks], [[-0.20, 0.03, 0], 0.45, -15, 0.07, 1200, 0], [[-0.20, 0.03, 0], 0.50, -15, 0.07, 1200, 0]],
  ['B03-SH01', [Ta], [[0.43, 0.08, 0], 0.40, 30, 0.06, 1200, 0], [[0.43, 0.08, 0], 0.36, 30, 0.06, 1200, 0]],
  ['B03-SH02', [Kadv, Ts], [[0.15, 0.03, 0], 0.78, 0, 0.05, 1200, 0], [[0.15, 0.03, 0], 0.78, 12, 0.05, 1200, 0]],
  ['B04-SH01', [Fm, Kadv, Ts], [[0.02, 0.03, 0], 0.80, -8, 0.06, 1100, 0], [[0.02, 0.03, 0], 0.80, -2, 0.06, 1100, 0]],
  ['B04-SH02', [Kturn, Fm, Tb], [[-0.06, 0.045, 0], 0.40, 25, 0.06, 1200, 0], [[-0.06, 0.045, 0], 0.36, 25, 0.06, 1200, 0]],
  ['B04-SH03', [Fm, Kturn, Tb], [[-0.135, 0.04, 0], 0.30, -30, 0.05, 1200, 0], [[-0.135, 0.04, 0], 0.25, -30, 0.05, 1200, 0]],
  ['B04-SH04', [Kslump, Tb, Fn], [[0.06, 0.03, 0], 0.32, 20, 0.07, 1200, 0], [[0.06, 0.03, 0], 0.42, 20, 0.10, 1200, 0]],
  ['B05-SH01', [Kflat], [[0.07, 0.00, 0], 0.32, -10, 0.05, 1200, 0], [[0.07, 0.00, 0], 0.28, -10, 0.05, 1200, 0]],
  ['B05-SH02', [Kflat], [[0.07, 0.00, 0], 0.40, -10, 0.10, 1100, -10], [[0.07, 0.00, 0], 0.75, -10, 0.43, 1100, -35]],
];
for (const [id, actors, a, b] of SHOTS) for (const [tag, c] of [['start', a], ['end', b]] as const) {
  const cam = orbit(...(c as C));
  const L: LookDef = {paper: '#000', t: 0, cam, actors: actors.map(act)};
  console.log(`${id} ${tag}: ` + paintLook(null, L).map((an, i) => {
    const pts = an.drawn.filter((d) => d.bone !== 'perch').flatMap((d) => d.poly);
    const xs = pts.map((q) => q[0]), ys = pts.map((q) => q[1]);
    const eyes = ['eye.L', 'eye.R'].map((n) => an.pt(n)).filter(Boolean).map((q) => `${q![0].toFixed(0)},${q![1].toFixed(0)}`).join(' ');
    return `${actors[i][0]} x ${Math.min(...xs).toFixed(0)}..${Math.max(...xs).toFixed(0)} y ${Math.min(...ys).toFixed(0)}..${Math.max(...ys).toFixed(0)} eyes ${eyes}`;
  }).join(' | '));
}
