// EDU-EP51 W5.1 scene-sheet geometry (Film): each world-space shot's start/key/end camera through the episode painter (no-op, no pixels):
// Jay's (and the viewers') head, seated lead, hands; key props projected through the same ycam (hy 760). Values feed short/storyboard.md (BOARD-R3).
//   node --import tsx scripts/edu-series/ep51/short/measure-sheet.ts [SHOT-IDs]
import {MEASURE, sofaShot, lineupShot} from '../../../../src/painted/edu51/looks';
import {orbit} from '../../../../src/painted/edu51/set';
import {camPoint, type YCam} from '../../../../src/painted/kit/ycam';
import type {Painter} from '../../../../src/painted/kit/painter';
import type {V3} from '../../../../src/painted/kit/space';

type Pose = 'sit' | 'wince' | 'spill' | 'curl' | 'lineup';
type C = [V3, number, number, number, number, number?];
const SHOTS: [string, Pose, C[]][] = [
  ['B01-SH01', 'wince', [[[0, 0.95, -0.30], 1.95, -14, 1.02, 1150, -4], [[0, 0.95, -0.30], 1.70, -10, 1.02, 1150, -4]]],
  ['B01-SH02', 'wince', [[[0.30, 0.80, -0.20], 1.75, 8, 0.85, 1250, 0], [[0.30, 0.80, -0.20], 1.60, 4, 0.85, 1250, 0]]],
  ['B02-SH01', 'sit', [[[0, 0.95, -0.30], 1.70, -10, 1.02, 1150, -4], [[0.10, 0.80, -0.40], 3.40, -22, 1.20, 1000, -8]]],
  ['B02-SH02', 'sit', [[[0, 0.95, -0.30], 3.00, -20, 1.10, 1000, -8], [[0, 0.95, -0.30], 1.95, -14, 1.02, 1150, -4]]],
  ['B02-SH03', 'spill', [[[0.25, 0.70, -0.20], 2.40, 18, 0.95, 1050, -12], [[0.25, 0.70, -0.20], 2.25, 24, 0.95, 1050, -12]]],
  ['B02-SH04', 'spill', [[[0, 0.95, -0.30], 1.80, -10, 1.02, 1150, -4], [[0, 0.95, -0.30], 1.70, -14, 1.02, 1150, -4], [[0.30, 0.85, -0.35], 1.62, -4, 1.00, 1150, -4], [[0.30, 0.85, -0.35], 1.60, -4, 1.00, 1150, -4]]],
  ['B03-SH01', 'spill', [[[0.30, 1.12, -0.42], 1.80, -6, 1.10, 1150, 0], [[0.30, 1.12, -0.42], 1.40, 0, 1.10, 1150, 0]]],
  ['B03-SH02', 'spill', [[[0.45, 1.05, -0.40], 1.85, 12, 1.10, 1150, 0], [[0.45, 1.05, -0.40], 1.70, 6, 1.10, 1150, 0]]],
  ['B03-SH03', 'lineup', [[[0.22, 0.75, -0.25], 3.60, -15, 1.0, 1000, -3], [[0.22, 0.75, -0.25], 3.45, -15, 1.0, 1000, -3]]],
  ['B03-SH04', 'lineup', [[[1.10, 0.85, -0.30], 2.40, 6, 1.05, 1100, 0], [[1.10, 0.85, -0.30], 1.85, 12, 1.05, 1100, 0]]],
  ['B04-SH01', 'spill', [[[0, 0.95, -0.30], 1.90, -16, 1.02, 1150, -4], [[0, 0.95, -0.30], 1.75, -11, 1.02, 1150, -4]]],
  ['B04-SH03', 'curl', [[[0.05, 0.85, -0.35], 2.10, -8, 1.00, 1100, -4], [[0.05, 0.85, -0.35], 1.95, -12, 1.00, 1100, -4]]],
  ['B05-SH01', 'curl', [[[0.25, 0.60, -0.35], 1.80, 20, 0.75, 1150, -4], [[0.25, 0.60, -0.35], 1.65, 26, 0.75, 1150, -4]]],
  ['B05-SH02', 'curl', [[[0.10, 0.45, -0.20], 2.00, 20, 0.90, 1050, -10], [[0.10, 0.45, -0.20], 3.40, 10, 2.30, 1050, -30]]],
];
const PTS: Record<string, V3> = {bowlFloor: [-0.14, 0.04, 0.20], phoneDown: [-0.36, 0.46, -0.10], curlHead: [0.62, 0.66, -0.42], curlKnees: [-0.15, 0.56, -0.12], lamp: [1.30, 1.15, -0.40], spotJay: [1.35, 0.0, -0.30]};
const stub: any = new Proxy(function () {}, {get: (_t, k) => (k === 'alpha' ? 1 : k === 't' || k === 'frame' ? 0 : stub), apply: () => stub});
const r = (v: number) => v.toFixed(0);
const only = process.argv.slice(2);
for (const [id, pose, cams] of SHOTS) {
  if (only.length && !only.includes(id)) continue;
  cams.forEach((c, k) => {
    const cam: YCam = orbit(...(c as [V3, number, number, number, number, number]));
    (pose === 'lineup' ? lineupShot(cam) : sofaShot(cam, pose))(stub as Painter);
    const figs = MEASURE.map(({who, a, u}) => {
      if (who === 'JAY-CURL') return `${who} head (${r(a.head[0])}, ${r(a.head[1])})`;
      const hip = a.feet[1] - 0.38 * u;
      return `${who} head (${r(a.head[0])}, ${r(a.head[1])}) top ${r(a.headTop)} chin ${r(a.chin)} lead ${r(hip - a.headTop)} rH (${r(a.rHand[0])}, ${r(a.rHand[1])}) lH (${r(a.lHand[0])}, ${r(a.lHand[1])}) feet y ${r(a.feet[1])}`;
    });
    const pts = Object.entries(PTS).filter(([n]) => pose === 'lineup' ? n === 'spotJay' : n !== 'spotJay').map(([n, p]) => { const q = camPoint(cam, p); return q ? `${n} (${r(q[0])}, ${r(q[1])})` : `${n} behind`; });
    console.log(`${id} cam${k}: ${figs.join(' | ')} || ${pts.join(' ')}`);
  });
}
