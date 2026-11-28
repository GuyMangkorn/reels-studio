// EDU-EP50 W3.1 look-still geometry (Film): each chameleon's projected bounding box, long side, eye tips and the caption band overlap per still.
//   node --import tsx scripts/edu-series/ep50/short/measure-looks.ts [IDs]
import {LOOK_DEFS, paintLook} from '../../../../src/painted/edu50/looks';

const only = process.argv.slice(2);
for (const [id, mk] of Object.entries(LOOK_DEFS)) {
  if (only.length && !only.includes(id)) continue;
  const L = mk();
  paintLook(null, L).forEach((an, i) => {
    const pts = an.drawn.filter((d) => d.bone !== 'perch').flatMap((d) => d.poly);   // the creature only, not its perch copy
    const left = Math.min(...pts.map((q) => q[0])), right = Math.max(...pts.map((q) => q[0])), top = Math.min(...pts.map((q) => q[1])), bottom = Math.max(...pts.map((q) => q[1])), w = right - left, h = bottom - top;
    const eyes = ['eye.L', 'eye.R'].map((n) => { const q = an.pt(n); return q ? `${n} (${q[0].toFixed(0)}, ${q[1].toFixed(0)})` : `${n} -`; }).join(' ');
    console.log(`${id} ${L.actors[i].v.id}: bbox x ${left.toFixed(0)}..${right.toFixed(0)} y ${top.toFixed(0)}..${bottom.toFixed(0)} · long side ${Math.max(w, h).toFixed(0)} px · ${eyes} · below y 1090: ${Math.max(0, bottom - 1090).toFixed(0)} px`);
  });
}
